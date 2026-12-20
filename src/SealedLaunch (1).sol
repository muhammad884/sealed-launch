// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address who) external view returns (uint256);
    function decimals() external view returns (uint8);
}

/// @title SealedLaunch (v2)
/// @notice Commit-reveal token sale at a fixed price with pro-rata allocation when oversubscribed.
/// @dev One contract = one launch. Amounts are in WHOLE tokens; the contract moves amount * 10**decimals.
///      Commit hides the amount; wallet addresses, timing and the fixed deposit are public.
///      After reveal every amount is public. UNAUDITED. Intended for BSC testnet only.
///
///      v2 changes:
///       - MIN_WINDOW: commit and reveal windows must each last at least 30 minutes (stops
///         a creator from making the reveal window too short and keeping the deposits).
///       - maxBid: per-wallet cap in whole tokens (limits cheap demand inflation).
///       - A token that blocks transfers can no longer trap a bidder's BNB refund: tokens
///         that fail to send are recorded in `owed` and pulled later with claimTokens().
///       - sweepDust(): once every revealer has claimed, the creator can recover rounding dust.
///       - fund() checks the balance actually received (rejects fee-on-transfer tokens).
///       - rulesHash also commits to the creator and maxBid. Withdrawals emit events.
contract SealedLaunch {
    string public constant VERSION = "sealed-v2";
    uint64 public constant MIN_WINDOW = 30 minutes;

    struct Params {
        IERC20 token;
        uint256 supply;   // whole tokens for sale
        uint256 price;    // wei per whole token
        uint256 deposit;  // wei, fixed, paid at commit
        uint256 maxBid;   // whole tokens per wallet, 1..supply
        uint64 commitEnd;
        uint64 revealEnd;
    }

    IERC20 public immutable token;
    uint256 public immutable unit;
    address public immutable creator;
    uint256 public immutable supply;
    uint256 public immutable price;
    uint256 public immutable deposit;
    uint256 public immutable maxBid;
    uint64 public immutable commitEnd;
    uint64 public immutable revealEnd;
    bytes32 public immutable rulesHash;

    bool public funded;
    bool public settled;
    bool public unsoldWithdrawn;
    uint256 public totalDemand;
    uint256 public commitCount;
    uint256 public revealCount;
    uint256 public claimedCount;
    uint256 public creatorBalance;
    uint256 public tokensOwed;                 // token units waiting for claimTokens()
    mapping(address => uint256) public owed;   // per bidder

    struct Bid { bytes32 hash; uint256 amount; bool revealed; bool claimed; }
    mapping(address => Bid) public bids;

    uint256 private _lock = 1;

    event Funded(uint256 tokenUnits);
    event Committed(address indexed bidder, bytes32 commitment); // no amount: it stays hidden
    event Revealed(address indexed bidder, uint256 amount);       // amount becomes public here
    event Settled(uint256 totalDemand, uint256 forfeitedDeposits);
    event Claimed(address indexed bidder, uint256 allocation, uint256 cost, uint256 refund);
    event TokensPending(address indexed bidder, uint256 tokenUnits);
    event TokensClaimed(address indexed bidder, uint256 tokenUnits);
    event UnsoldWithdrawn(uint256 tokenUnits);
    event CreatorWithdrawn(uint256 amount);
    event DustSwept(uint256 tokenUnits);

    error WrongPhase(); error NotCreator(); error AlreadyFunded(); error NotFunded();
    error WrongPayment(); error AlreadyCommitted(); error NoCommit(); error AlreadyRevealed();
    error BadReveal(); error ZeroValue(); error NotSettled(); error AlreadySettled();
    error NothingToClaim(); error NothingToWithdraw(); error BadParams(); error BidTooLarge();
    error TokenTransferFailed(); error EthTransferFailed(); error Reentrancy();

    modifier nonReentrant() {
        if (_lock != 1) revert Reentrancy();
        _lock = 2; _; _lock = 1;
    }
    modifier onlyCreator() { if (msg.sender != creator) revert NotCreator(); _; }

    constructor(Params memory p) {
        if (p.supply == 0 || p.price == 0 || p.deposit == 0) revert BadParams();
        if (p.maxBid == 0 || p.maxBid > p.supply) revert BadParams();
        if (uint256(p.commitEnd) < block.timestamp + MIN_WINDOW) revert BadParams();
        if (uint256(p.revealEnd) < uint256(p.commitEnd) + MIN_WINDOW) revert BadParams();
        token = p.token; creator = msg.sender;
        supply = p.supply; price = p.price; deposit = p.deposit; maxBid = p.maxBid;
        commitEnd = p.commitEnd; revealEnd = p.revealEnd;
        unit = 10 ** uint256(p.token.decimals());
        rulesHash = keccak256(abi.encode(VERSION, block.chainid, address(this), msg.sender, p));
    }

    /// @notice Hash a bidder must submit at commit. Fixed-width fields, bound to chain, contract and wallet.
    function commitmentOf(address wallet, uint256 amount, bytes32 salt) public view returns (bytes32) {
        return keccak256(abi.encode(VERSION, block.chainid, address(this), wallet, amount, salt));
    }

    /// @notice Creator escrows the full supply. Approve this contract first.
    function fund() external onlyCreator nonReentrant {
        if (funded) revert AlreadyFunded();
        funded = true;
        uint256 amt = supply * unit;
        uint256 before = token.balanceOf(address(this));
        _pull(msg.sender, amt);
        if (token.balanceOf(address(this)) - before < amt) revert TokenTransferFailed();
        emit Funded(amt);
    }

    function commit(bytes32 commitment) external payable {
        if (!funded) revert NotFunded();
        if (block.timestamp >= commitEnd) revert WrongPhase();
        if (msg.value != deposit) revert WrongPayment();
        if (commitment == bytes32(0)) revert ZeroValue();
        Bid storage b = bids[msg.sender];
        if (b.hash != bytes32(0)) revert AlreadyCommitted();
        b.hash = commitment;
        commitCount++;
        emit Committed(msg.sender, commitment);
    }

    /// @notice Open the commitment and pay amount * price in full (escrow, refunded if not allocated).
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

    /// @notice Anyone may close the launch after the reveal window. Deposits of non-revealers are forfeited to the creator.
    function settle() external {
        if (block.timestamp < revealEnd) revert WrongPhase();
        if (settled) revert AlreadySettled();
        settled = true;
        uint256 forfeited = (commitCount - revealCount) * deposit;
        creatorBalance += forfeited;
        emit Settled(totalDemand, forfeited);
    }

    function allocationOf(uint256 amount) public view returns (uint256) {
        return totalDemand <= supply ? amount : (amount * supply) / totalDemand;
    }

    /// @notice Receive the BNB refund (escrow - cost + deposit) and the allocated tokens.
    /// @dev The refund is never blocked by the token: if the token transfer fails, the units are
    ///      recorded in `owed` and can be pulled later with claimTokens().
    function claim() external nonReentrant {
        if (!settled) revert NotSettled();
        Bid storage b = bids[msg.sender];
        if (!b.revealed || b.claimed) revert NothingToClaim();
        uint256 alloc = allocationOf(b.amount);
        uint256 cost = alloc * price;
        uint256 refund = b.amount * price - cost + deposit;
        b.claimed = true;
        claimedCount++;
        creatorBalance += cost;
        if (alloc > 0) {
            uint256 units = alloc * unit;
            if (!_xfer(msg.sender, units)) {
                owed[msg.sender] = units;
                tokensOwed += units;
                emit TokensPending(msg.sender, units);
            }
        }
        _send(msg.sender, refund);
        emit Claimed(msg.sender, alloc, cost, refund);
    }

    /// @notice Pull tokens whose transfer failed during claim().
    function claimTokens() external nonReentrant {
        uint256 units = owed[msg.sender];
        if (units == 0) revert NothingToClaim();
        owed[msg.sender] = 0;
        tokensOwed -= units;
        _push(msg.sender, units);
        emit TokensClaimed(msg.sender, units);
    }

    /// @notice Creator withdraws tokens that nobody demanded.
    function withdrawUnsold() external onlyCreator nonReentrant {
        if (!settled) revert NotSettled();
        if (unsoldWithdrawn) revert NothingToWithdraw();
        unsoldWithdrawn = true;
        uint256 unsold = totalDemand < supply ? supply - totalDemand : 0;
        if (unsold == 0) revert NothingToWithdraw();
        _push(creator, unsold * unit);
        emit UnsoldWithdrawn(unsold * unit);
    }

    /// @notice After every revealer has claimed and nothing is owed, recover rounding dust (and any leftover tokens).
    function sweepDust() external onlyCreator nonReentrant {
        if (!settled) revert NotSettled();
        if (claimedCount != revealCount || tokensOwed != 0) revert WrongPhase();
        uint256 bal = token.balanceOf(address(this));
        if (bal == 0) revert NothingToWithdraw();
        unsoldWithdrawn = true;
        _push(creator, bal);
        emit DustSwept(bal);
    }

    /// @notice Creator withdraws proceeds accrued from claims and forfeited deposits.
    function withdrawCreator() external onlyCreator nonReentrant {
        if (!settled) revert NotSettled();
        uint256 amt = creatorBalance;
        if (amt == 0) revert NothingToWithdraw();
        creatorBalance = 0;
        _send(creator, amt);
        emit CreatorWithdrawn(amt);
    }

    function _pull(address from, uint256 amt) private {
        (bool ok, bytes memory r) = address(token).call(abi.encodeCall(IERC20.transferFrom, (from, address(this), amt)));
        if (!ok || (r.length != 0 && !abi.decode(r, (bool)))) revert TokenTransferFailed();
    }

    /// @dev Token transfer that never reverts and never copies more than 32 bytes of return data
    ///      (a hostile token cannot burn the caller's gas with a huge return value).
    function _xfer(address to, uint256 amt) private returns (bool ok) {
        bytes memory data = abi.encodeCall(IERC20.transfer, (to, amt));
        address t = address(token);
        assembly ("memory-safe") {
            ok := call(gas(), t, 0, add(data, 0x20), mload(data), 0, 0x20)
            if ok {
                let n := returndatasize()
                if n { ok := and(iszero(lt(n, 0x20)), iszero(iszero(mload(0)))) }
            }
        }
    }

    function _push(address to, uint256 amt) private {
        if (!_xfer(to, amt)) revert TokenTransferFailed();
    }

    function _send(address to, uint256 amt) private {
        (bool ok, ) = to.call{value: amt}("");
        if (!ok) revert EthTransferFailed();
    }
}
