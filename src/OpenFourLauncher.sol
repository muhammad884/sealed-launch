// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ILauncher, IRailERC20} from "./SealedRail.sol";

/// @dev The two OpenFourCore functions this launcher calls. Signatures copied from the published IOpenFourCore.
interface IOpenFourCoreLite {
    function createToken(bytes memory createArgs, bytes memory signature) external payable returns (address token);
    function buyByBudget(address token, uint256 maxPayAmount, uint256 minAmountOut, uint256 options, bytes calldata proof)
        external
        payable;
}

interface IBuyerPolicy {
    function allowedBuyer() external view returns (address);
}

interface IRailPrice {
    function price() external view returns (uint256);
}

/// @title OpenFourLauncher
/// @notice Adapter between SealedRail and OpenFour Core. After the sealed stage it creates the token through Core,
///         checks Core's own record of the new token against pinned rules, buys the whole sale with the raise,
///         and hands the tokens to the rail.
/// @dev UNAUDITED. Not run on a public chain.
///
///      `data` (passed by whoever calls SealedRail.finalize) is abi.encode(bytes createArgs, bytes signature, uint256 createValue):
///      the signed creation request, and how much of msg.value goes to `createToken` (the creation fee).
///      The rest of msg.value is the buy budget and must be at least the raise, so the fee is paid by the finalize caller. The launcher does not decode `createArgs`; it checks the result
///      instead. The buy must spend at least `minSpendBps` of the raise (sale amount x rail price), so a very cheap
///      curve cannot send almost the whole raise to `owner`. Anything left over goes to `owner`.
contract OpenFourLauncher is ILauncher {
    uint256 public constant UNIT = 1e18;
    uint256 public constant BPS = 10_000;

    IOpenFourCoreLite public immutable core;
    address public immutable owner; // the creator: binds the rail once and receives leftover BNB
    uint256 public immutable presetId; // the Sealed preset
    uint256 public immutable pinnedMaxSupply; // base units
    address public immutable quoteAsset;
    bytes32 public immutable metaHash; // keccak256(abi.encode(name, symbol)) the creator expects
    uint256 public immutable minSpendBps; // smallest share of the raise the buy must spend; bidders can read it

    address public rail;
    bool public launched;

    error NotOwner();
    error NotRail();
    error AlreadyBound();
    error AlreadyLaunched();
    error BadToken(string reason);
    error BadParams();
    error Short();
    error Underspent();
    error TransferFailed();
    error CoreCallFailed();

    constructor(
        IOpenFourCoreLite core_,
        address owner_,
        uint256 presetId_,
        uint256 pinnedMaxSupply_,
        address quoteAsset_,
        bytes32 metaHash_,
        uint256 minSpendBps_
    ) {
        if (minSpendBps_ == 0 || minSpendBps_ > BPS) revert BadParams();
        core = core_;
        owner = owner_;
        presetId = presetId_;
        pinnedMaxSupply = pinnedMaxSupply_;
        quoteAsset = quoteAsset_;
        metaHash = metaHash_;
        minSpendBps = minSpendBps_;
    }

    /// @notice Refunds of unspent BNB from Core arrive here.
    receive() external payable {}

    /// @notice One-time link to the rail. Bidders should check that `rail()` equals the rail they bid in.
    function bindRail(address rail_) external {
        if (msg.sender != owner) revert NotOwner();
        if (rail != address(0)) revert AlreadyBound();
        if (rail_ == address(0)) revert NotRail();
        rail = rail_;
    }

    function launch(uint256 saleAmount, bytes calldata data) external payable returns (address token, uint256 tokensReceived) {
        if (msg.sender != rail) revert NotRail();
        if (launched) revert AlreadyLaunched();
        launched = true;
        uint256 budget;
        (token, budget) = _create(saleAmount, data);
        _verify(token, saleAmount);
        tokensReceived = _buy(token, budget, saleAmount);
        _refundLeftover();
    }

    function _create(uint256 saleAmount, bytes calldata data) private returns (address token, uint256 budget) {
        (bytes memory createArgs, bytes memory signature, uint256 createValue) = abi.decode(data, (bytes, bytes, uint256));
        // the creation fee must come from extra BNB sent by the finalize caller, never from the bidders' raise
        if (createValue > msg.value || msg.value - createValue < _raise(saleAmount)) revert BadToken("create value");
        budget = msg.value - createValue;
        token = core.createToken{value: createValue}(createArgs, signature);
    }

    function _buy(address token, uint256 budget, uint256 saleAmount) private returns (uint256 got) {
        uint256 want = saleAmount * UNIT;
        uint256 beforeBal = IRailERC20(token).balanceOf(address(this));
        uint256 bnbBefore = address(this).balance;
        core.buyByBudget{value: budget}(token, budget, want, 0, "");
        _checkSpend(bnbBefore - address(this).balance, saleAmount);
        got = IRailERC20(token).balanceOf(address(this)) - beforeBal;
        if (got < want) revert Short();
        if (!IRailERC20(token).transfer(rail, got)) revert TransferFailed();
    }

    function _checkSpend(uint256 spent, uint256 saleAmount) private view {
        if (spent * BPS < _raise(saleAmount) * minSpendBps) revert Underspent();
    }

    function _raise(uint256 saleAmount) private view returns (uint256) {
        return saleAmount * IRailPrice(rail).price();
    }

    function _refundLeftover() private {
        uint256 left = address(this).balance;
        if (left == 0) return;
        (bool ok, ) = owner.call{value: left}("");
        if (!ok) revert TransferFailed();
    }

    /// @dev Reads Core's own record `tokens(token)` and refuses anything that does not match the pinned rules.
    ///      Word positions follow OpenFour's RuntimeConfig getter: 1 creator, 2 presetId, 4 name, 5 symbol,
    ///      6 maxSupply, 7 saleAmount, 9 quoteAsset, 12 tradeModule, 17 exists, 18 paused, 19 antiSniperEnabled.
    function _verify(address token, uint256 saleAmount) private view {
        (bool ok, bytes memory r) = address(core).staticcall(abi.encodeWithSignature("tokens(address)", token));
        if (!ok) revert CoreCallFailed();
        if (_w(r, 17) != 1) revert BadToken("exists");
        if (_w(r, 1) != uint256(uint160(address(this)))) revert BadToken("creator");
        if (_w(r, 2) != presetId) revert BadToken("preset");
        if (_w(r, 6) != pinnedMaxSupply) revert BadToken("supply");
        if (_w(r, 7) != saleAmount * UNIT) revert BadToken("sale");
        if (_w(r, 9) != uint256(uint160(quoteAsset))) revert BadToken("quote");
        if (_w(r, 19) != 0) revert BadToken("antiSniper");
        if (_w(r, 18) != 0) revert BadToken("paused");
        if (keccak256(abi.encode(string(_str(r, 4)), string(_str(r, 5)))) != metaHash) revert BadToken("metadata");
        if (IBuyerPolicy(address(uint160(_w(r, 12)))).allowedBuyer() != address(this)) revert BadToken("buyer");
    }

    /// @dev Word `i` of the flat return data.
    function _w(bytes memory b, uint256 i) private pure returns (uint256 v) {
        if (b.length < 32 * (i + 1)) revert BadToken("short data");
        assembly ("memory-safe") {
            v := mload(add(add(b, 0x20), mul(i, 0x20)))
        }
    }

    /// @dev The dynamic string whose offset sits in word `idx`.
    function _str(bytes memory b, uint256 idx) private pure returns (bytes memory s) {
        uint256 off = _w(b, idx);
        if (b.length < off + 32) revert BadToken("short data");
        uint256 len;
        assembly ("memory-safe") {
            len := mload(add(add(b, 0x20), off))
        }
        if (b.length < off + 32 + len) revert BadToken("short data");
        s = new bytes(len);
        for (uint256 i = 0; i < len; i++) {
            s[i] = b[off + 32 + i];
        }
    }
}
