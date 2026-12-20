// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address who) external view returns (uint256);
    function decimals() external view returns (uint8);
}

/// @title SealedLaunch
/// @notice Commit-reveal token sale at a fixed price with pro-rata allocation when oversubscribed.
/// @dev One contract = one launch. Amounts are in WHOLE tokens; the contract moves amount * 10**decimals.
///      Commit hides the amount; wallet addresses, timing and the fixed deposit are public.
///      After reveal every amount is public. UNAUDITED. Intended for BSC testnet only.
contract SealedLaunch {
    string public constant VERSION = "sealed-v1";

    IERC20 public immutable token;
    uint256 public immutable unit;
    address public immutable creator;
    uint256 public immutable supply;      // whole tokens for sale
    uint256 public immutable price;       // wei per whole token
    uint256 public immutable deposit;     // wei, fixed, paid at commit
    uint64 public immutable commitEnd;
    uint64 public immutable revealEnd;
    bytes32 public immutable rulesHash;

    bool public funded;
    bool public settled;
    bool public unsoldWithdrawn;
    uint256 public totalDemand;
    uint256 public commitCount;
    uint256 public revealCount;
    uint256 public creatorBalance;

    struct Bid { bytes32 hash; uint256 amount; bool revealed; bool claimed; }
    mapping(address => Bid) public bids;

    uint256 private _lock = 1;

    event Funded(uint256 tokenUnits);
    event Committed(address indexed bidder, bytes32 commitment); // no amount: it stays hidden
    event Revealed(address indexed bidder, uint256 amount);       // amount becomes public here
    event Settled(uint256 totalDemand, uint256 forfeitedDeposits);
    event Claimed(address indexed bidder, uint256 allocation, uint256 cost, uint256 refund);

    error WrongPhase(); error NotCreator(); error AlreadyFunded(); error NotFunded();
    error WrongPayment(); error AlreadyCommitted(); error NoCommit(); error AlreadyRevealed();
    error BadReveal(); error ZeroValue(); error NotSettled(); error AlreadySettled();
    error NothingToClaim(); error NothingToWithdraw(); error BadParams();
    error TokenTransferFailed(); error EthTransferFailed(); error Reentrancy();

    modifier nonReentrant() {
        if (_lock != 1) revert Reentrancy();
        _lock = 2; _; _lock = 1;
    }
    modifier onlyCreator() { if (msg.sender != creator) revert NotCreator(); _; }

    constructor(IERC20 token_, uint256 supply_, uint256 price_, uint256 deposit_, uint64 commitEnd_, uint64 revealEnd_) {
        if (supply_ == 0 || price_ == 0 || deposit_ == 0) revert BadParams();
        if (commitEnd_ <= block.timestamp || revealEnd_ <= commitEnd_) revert BadParams();
        token = token_; creator = msg.sender; supply = supply_; price = price_; deposit = deposit_;
        commitEnd = commitEnd_; revealEnd = revealEnd_;
        unit = 10 ** uint256(token_.decimals());
        rulesHash = keccak256(abi.encode(VERSION, block.chainid, address(this), address(token_), supply_, price_, deposit_, commitEnd_, revealEnd_));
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
        _pull(msg.sender, amt);
        if (token.balanceOf(address(this)) < amt) revert TokenTransferFailed();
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

    /// @notice Receive allocated tokens and the refund (escrow - cost + deposit).
    function claim() external nonReentrant {
        if (!settled) revert NotSettled();
        Bid storage b = bids[msg.sender];
        if (!b.revealed || b.claimed) revert NothingToClaim();
        uint256 alloc = allocationOf(b.amount);
        uint256 cost = alloc * price;
        uint256 refund = b.amount * price - cost + deposit;
        b.claimed = true;
        creatorBalance += cost;
        if (alloc > 0) _push(msg.sender, alloc * unit);
        _send(msg.sender, refund);
        emit Claimed(msg.sender, alloc, cost, refund);
    }

    /// @notice Creator withdraws tokens that nobody demanded. Rounding dust (< revealCount whole tokens) stays locked.
    function withdrawUnsold() external onlyCreator nonReentrant {
        if (!settled) revert NotSettled();
        if (unsoldWithdrawn) revert NothingToWithdraw();
        unsoldWithdrawn = true;
        uint256 unsold = totalDemand < supply ? supply - totalDemand : 0;
        if (unsold == 0) revert NothingToWithdraw();
        _push(creator, unsold * unit);
    }

    /// @notice Creator withdraws proceeds accrued from claims and forfeited deposits.
    function withdrawCreator() external onlyCreator nonReentrant {
        if (!settled) revert NotSettled();
        uint256 amt = creatorBalance;
        if (amt == 0) revert NothingToWithdraw();
        creatorBalance = 0;
        _send(creator, amt);
    }

    function _pull(address from, uint256 amt) private {
        (bool ok, bytes memory r) = address(token).call(abi.encodeCall(IERC20.transferFrom, (from, address(this), amt)));
        if (!ok || (r.length != 0 && !abi.decode(r, (bool)))) revert TokenTransferFailed();
    }
    function _push(address to, uint256 amt) private {
        (bool ok, bytes memory r) = address(token).call(abi.encodeCall(IERC20.transfer, (to, amt)));
        if (!ok || (r.length != 0 && !abi.decode(r, (bool)))) revert TokenTransferFailed();
    }
    function _send(address to, uint256 amt) private {
        (bool ok, ) = to.call{value: amt}("");
        if (!ok) revert EthTransferFailed();
    }
}
