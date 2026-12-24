// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

interface IRailERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function balanceOf(address who) external view returns (uint256);
}

/// @notice Adapter that creates the token and buys the sale. The real one will talk to OpenFour Core.
/// @dev launch() must create the token, buy `saleAmount` whole tokens and send them to msg.sender.
///      msg.value is the raise plus any extra BNB the finalize caller sent (for example a creation fee).
///      `data` is an opaque payload from the finalize caller (for OpenFour: the signed creation request).
interface ILauncher {
    function launch(uint256 saleAmount, bytes calldata data) external payable returns (address token, uint256 tokensReceived);
}

/// @title SealedRail
/// @notice Sealed-bid stage (commit, reveal, settle) that collects BNB, then launches the token through a launcher
///         adapter and lets bidders claim pro-rata. There is no token escrow: the token is created after the bids.
/// @dev UNAUDITED. Testnet only. The launcher receives the raise and is trusted code fixed at deployment.
///      The escape hatch (refund) covers a launcher that fails, not one that is malicious.
///
///      Rounding: a bidder pays ceil(amount * sold * price / totalDemand) and receives
///      floor(amount * sold * UNIT / totalDemand) base units when oversubscribed. Rounding favours the contract
///      by a few wei, so it is never short and no whole-token dust is left.
contract SealedRail {
    string public constant VERSION = "sealed-rail-v1";
    uint64 public constant MIN_WINDOW = 30 minutes;
    uint64 public constant FINALIZE_WINDOW = 3 days;
    uint256 public constant UNIT = 1e18; // base units per whole token (assumes 18 decimals)

    struct Params {
        ILauncher launcher;
        uint256 supply;   // maximum whole tokens for sale
        uint256 price;    // wei per whole token
        uint256 deposit;  // wei, fixed, paid at commit
        uint256 maxBid;   // whole tokens per wallet, 1..supply
        uint64 commitEnd;
        uint64 revealEnd;
    }

    ILauncher public immutable launcher;
    address public immutable creator;
    uint256 public immutable supply;
    uint256 public immutable price;
    uint256 public immutable deposit;
    uint256 public immutable maxBid;
    uint64 public immutable commitEnd;
    uint64 public immutable revealEnd;
    bytes32 public immutable rulesHash;

    bool public settled;
    bool public finalized;
    address public token;           // set by finalize()
    uint256 public tokensReceived;  // base units
    uint256 public sold;            // whole tokens, set by settle()
    uint256 public totalDemand;
    uint256 public commitCount;
    uint256 public revealCount;
    uint256 public claimedCount;
    uint256 public creatorBalance;
    uint256 public tokensOwed;
    mapping(address => uint256) public owed;

    struct Bid { bytes32 hash; uint256 amount; bool revealed; bool claimed; }
    mapping(address => Bid) public bids;

    uint256 private _lock = 1;

    event Committed(address indexed bidder, bytes32 commitment);
    event Revealed(address indexed bidder, uint256 amount);
    event Settled(uint256 totalDemand, uint256 sold, uint256 forfeitedDeposits);
    event Finalized(address indexed token, uint256 sold, uint256 raise, uint256 tokensReceived);
    event Claimed(address indexed bidder, uint256 tokenUnits, uint256 cost, uint256 refund);
    event Refunded(address indexed bidder, uint256 amount);
    event TokensPending(address indexed bidder, uint256 tokenUnits);
    event TokensClaimed(address indexed bidder, uint256 tokenUnits);
    event CreatorWithdrawn(uint256 amount);
    event DustSwept(uint256 tokenUnits);

    error WrongPhase(); error NotCreator(); error WrongPayment(); error AlreadyCommitted();
    error NoCommit(); error AlreadyRevealed(); error BadReveal(); error ZeroValue();
    error NotSettled(); error AlreadySettled(); error NotFinalized(); error AlreadyFinalized();
    error FinalizeExpired(); error NothingToLaunch(); error LaunchMismatch();
    error NothingToClaim(); error NothingToWithdraw(); error BadParams(); error BidTooLarge();
    error TokenTransferFailed(); error EthTransferFailed(); error Reentrancy();

    modifier nonReentrant() {
        if (_lock != 1) revert Reentrancy();
        _lock = 2; _; _lock = 1;
    }
    modifier onlyCreator() { if (msg.sender != creator) revert NotCreator(); _; }

    constructor(Params memory p) {
        if (address(p.launcher).code.length == 0) revert BadParams();
        if (p.supply == 0 || p.price == 0 || p.deposit == 0) revert BadParams();
        if (p.maxBid == 0 || p.maxBid > p.supply) revert BadParams();
        if (uint256(p.commitEnd) < block.timestamp + MIN_WINDOW) revert BadParams();
        if (uint256(p.revealEnd) < uint256(p.commitEnd) + MIN_WINDOW) revert BadParams();
        launcher = p.launcher; creator = msg.sender;
        supply = p.supply; price = p.price; deposit = p.deposit; maxBid = p.maxBid;
        commitEnd = p.commitEnd; revealEnd = p.revealEnd;
        rulesHash = keccak256(abi.encode(VERSION, block.chainid, address(this), msg.sender, p));
    }

    function commitmentOf(address wallet, uint256 amount, bytes32 salt) public view returns (bytes32) {
        return keccak256(abi.encode(VERSION, block.chainid, address(this), wallet, amount, salt));
    }

    function commit(bytes32 commitment) external payable {
        if (block.timestamp >= commitEnd) revert WrongPhase();
        if (msg.value != deposit) revert WrongPayment();
        if (commitment == bytes32(0)) revert ZeroValue();
        Bid storage b = bids[msg.sender];
        if (b.hash != bytes32(0)) revert AlreadyCommitted();
        b.hash = commitment;
        commitCount++;
        emit Committed(msg.sender, commitment);
    }

    /// @notice Open the commitment and pay amount * price in full (escrow, partly refunded at claim).
    function reveal(uint256 amount, bytes32 salt) external payable {
        if (block.timestamp < commitEnd || block.timestamp >= revealEnd) revert WrongPhase();
        Bid storage b = bids[msg.sender];
        if (b.hash == bytes32(0)) revert NoCommit();
        if (b.revealed) revert AlreadyRevealed();
        if (amount == 0) revert ZeroValue();
        if (amount > maxBid) revert BidTooLarge();
        if (commitmentOf(msg.sender, amount, salt) != b.hash) revert BadReveal();
        if (msg.value != amount * price) revert WrongPayment();
        b.revealed = true; b.amount = amount;
        totalDemand += amount; revealCount++;
        emit Revealed(msg.sender, amount);
    }

    /// @notice Close the bidding. Deposits of bidders who never revealed are forfeited to the creator.
    function settle() external {
        if (block.timestamp < revealEnd) revert WrongPhase();
        if (settled) revert AlreadySettled();
        settled = true;
        sold = totalDemand < supply ? totalDemand : supply;
        uint256 forfeited = (commitCount - revealCount) * deposit;
        creatorBalance += forfeited;
        emit Settled(totalDemand, sold, forfeited);
    }

    /// @notice Anyone can launch once, within FINALIZE_WINDOW after the reveal window.
    /// @dev `data` goes to the launcher unchanged, and so does any BNB sent with the call.
    function finalize(bytes calldata data) external payable nonReentrant {
        if (!settled) revert NotSettled();
        if (finalized) revert AlreadyFinalized();
        if (sold == 0) revert NothingToLaunch();
        if (block.timestamp >= uint256(revealEnd) + FINALIZE_WINDOW) revert FinalizeExpired();
        finalized = true;
        uint256 raise = sold * price;
        (address t, uint256 got) = launcher.launch{value: raise + msg.value}(sold, data);
        if (t == address(0) || got < sold * UNIT) revert LaunchMismatch();
        // do not trust the reported amount: the tokens must really be here
        if (IRailERC20(t).balanceOf(address(this)) < got) revert LaunchMismatch();
        token = t; tokensReceived = got;
        emit Finalized(t, sold, raise, got);
    }

    /// @notice BNB a bidder pays for `amount` (rounded up when oversubscribed).
    function costOf(uint256 amount) public view returns (uint256) {
        if (totalDemand <= supply) return amount * price;
        return _ceilDiv(amount * supply * price, totalDemand);
    }

    /// @notice Token base units a bidder receives for `amount` (rounded down when oversubscribed).
    function tokensOf(uint256 amount) public view returns (uint256) {
        if (totalDemand <= supply) return amount * UNIT;
        return (amount * supply * UNIT) / totalDemand;
    }

    /// @notice Receive the tokens and the BNB refund (escrow - cost + deposit).
    /// @dev The refund is never blocked by the token: failed token transfers are recorded in `owed`.
    function claim() external nonReentrant {
        if (!settled) revert NotSettled();
        Bid storage b = bids[msg.sender];
        if (!b.revealed || b.claimed) revert NothingToClaim();
        if (!finalized) revert NotFinalized();
        uint256 cost = costOf(b.amount);
        uint256 units = tokensOf(b.amount);
        uint256 refund = b.amount * price - cost + deposit;
        b.claimed = true;
        claimedCount++;
        if (units > 0 && !_xfer(msg.sender, units)) {
            owed[msg.sender] = units;
            tokensOwed += units;
            emit TokensPending(msg.sender, units);
        }
        _send(msg.sender, refund);
        emit Claimed(msg.sender, units, cost, refund);
    }

    /// @notice Escape hatch: if the launch never happened within FINALIZE_WINDOW, revealers get everything back.
    function refund() external nonReentrant {
        if (block.timestamp < uint256(revealEnd) + FINALIZE_WINDOW || finalized) revert WrongPhase();
        Bid storage b = bids[msg.sender];
        if (!b.revealed || b.claimed) revert NothingToClaim();
        b.claimed = true;
        claimedCount++;
        uint256 amt = b.amount * price + deposit;
        _send(msg.sender, amt);
        emit Refunded(msg.sender, amt);
    }

    function claimTokens() external nonReentrant {
        uint256 units = owed[msg.sender];
        if (units == 0) revert NothingToClaim();
        owed[msg.sender] = 0;
        tokensOwed -= units;
        if (!_xfer(msg.sender, units)) revert TokenTransferFailed();
        emit TokensClaimed(msg.sender, units);
    }

    /// @notice After every revealer has claimed, the creator recovers leftover tokens (rounding dust).
    function sweepDust() external onlyCreator nonReentrant {
        if (!finalized) revert NotFinalized();
        if (claimedCount != revealCount || tokensOwed != 0) revert WrongPhase();
        uint256 bal = IRailERC20(token).balanceOf(address(this));
        if (bal == 0) revert NothingToWithdraw();
        if (!_xfer(creator, bal)) revert TokenTransferFailed();
        emit DustSwept(bal);
    }

    /// @notice Creator withdraws forfeited deposits, only after the launch happened (or if nobody revealed).
    /// @dev If the launch fails, the forfeited deposits stay in the contract.
    function withdrawCreator() external onlyCreator nonReentrant {
        if (!settled) revert NotSettled();
        if (!finalized && sold != 0) revert NotFinalized();
        uint256 amt = creatorBalance;
        if (amt == 0) revert NothingToWithdraw();
        creatorBalance = 0;
        _send(creator, amt);
        emit CreatorWithdrawn(amt);
    }

    function _ceilDiv(uint256 a, uint256 b) private pure returns (uint256) {
        return a == 0 ? 0 : (a - 1) / b + 1;
    }

    /// @dev Token transfer that never reverts and never copies more than 32 bytes of return data.
    function _xfer(address to, uint256 amt) private returns (bool ok) {
        bytes memory data = abi.encodeCall(IRailERC20.transfer, (to, amt));
        address t = token;
        assembly ("memory-safe") {
            ok := call(gas(), t, 0, add(data, 0x20), mload(data), 0, 0x20)
            if ok {
                let n := returndatasize()
                if n { ok := and(iszero(lt(n, 0x20)), iszero(iszero(mload(0)))) }
            }
        }
    }

    function _send(address to, uint256 amt) private {
        (bool ok, ) = to.call{value: amt}("");
        if (!ok) revert EthTransferFailed();
    }
}
