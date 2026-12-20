// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {OpenFourTypes} from "./OpenFourTypes.sol";
import {IOpenFourPresetValidator} from "./IOpenFourPresetValidator.sol";

/// @title SealedPresetValidator
/// @notice Creation-time checks for the Sealed preset (token sale bought in one go by a launcher after a sealed-bid stage).
/// @dev UNAUDITED. Checks only what can be read from `TokenInitParams` without decoding other modules' parameters.
///      Not yet checked here (needs the curve module's exact params layout): raiseAmount == saleAmount x price.
///      That relation is still protected by SealedRail.finalize(), which reverts if the tokens received are short.
///      `tradeParams` is the SealedTradeModule's parameter blob: abi.encode(address allowedBuyer).
contract SealedPresetValidator is IOpenFourPresetValidator {
    address public immutable quoteAsset; // quote asset the preset allows
    uint256 public immutable pinnedMaxSupply; // total supply every token of this preset must have (base units)

    error BadSupply();
    error BadSale();
    error BadRaise();
    error BadQuote();
    error BadTradeParams();
    error BadBuyer();
    error BadParams();

    constructor(address quoteAsset_, uint256 pinnedMaxSupply_) {
        if (pinnedMaxSupply_ == 0) revert BadParams();
        quoteAsset = quoteAsset_;
        pinnedMaxSupply = pinnedMaxSupply_;
    }

    function validate(uint256, OpenFourTypes.TokenInitParams calldata p) external view override {
        if (p.maxSupply != pinnedMaxSupply) revert BadSupply();
        if (p.saleAmount == 0 || p.saleAmount > p.maxSupply) revert BadSale();
        if (p.raiseAmount == 0) revert BadRaise();
        if (p.quoteAsset != quoteAsset) revert BadQuote();
        if (p.tradeParams.length != 32) revert BadTradeParams();
        address buyer = abi.decode(p.tradeParams, (address));
        if (buyer == address(0) || buyer.code.length == 0) revert BadBuyer();
    }
}
