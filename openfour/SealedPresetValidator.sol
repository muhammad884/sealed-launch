// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {OpenFourTypes} from "../libraries/OpenFourTypes.sol";
import {IOpenFourPresetValidator} from "../interfaces/IOpenFourPresetValidator.sol";

/// @title SealedPresetValidator
/// @notice Creation-time checks for the Sealed preset. OpenFour-tree version: copy it to
///         developer/startup/contracts/validators/. The standalone Foundry version lives in src/.
/// @dev UNAUDITED. Checks only what can be read from `TokenInitParams` without decoding other modules' parameters.
///      Not yet checked here: raiseAmount == saleAmount x price (needs the curve params layout).
///      `tradeParams` must be abi.encode(address allowedBuyer), the SealedTradeModule config.
contract SealedPresetValidator is IOpenFourPresetValidator {
    address public immutable quoteAsset; // required quote asset; zero means any quote asset is accepted
    uint256 public immutable pinnedMaxSupply;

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
        if (quoteAsset != address(0) && p.quoteAsset != quoteAsset) revert BadQuote();
        if (p.tradeParams.length != 32) revert BadTradeParams();
        address buyer = abi.decode(p.tradeParams, (address));
        if (buyer == address(0) || buyer.code.length == 0) revert BadBuyer();
    }
}
