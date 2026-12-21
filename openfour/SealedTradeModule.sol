// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Initializable} from "@openzeppelin/contracts/proxy/utils/Initializable.sol";
import {IOpenFourTradeModule} from "../../interfaces/IOpenFourTradeModule.sol";
import {IOpenFourModuleSchema} from "../../interfaces/IOpenFourModuleSchema.sol";
import {OpenFourTypes, ParamDescriptor, ModuleEncodeSchema} from "../../libraries/OpenFourTypes.sol";

/// @title SealedTradeModule
/// @notice Trade policy for the Sealed preset: only one address (the launcher) may buy, and nobody may sell.
/// @dev UNAUDITED. This is the OpenFour-tree version: it inherits the official interfaces and OpenZeppelin's
///      Initializable, and follows the structure of FairLaunchTradeModule. Copy it to
///      developer/startup/contracts/modules/trade/. The standalone Foundry version lives in src/SealedTradeModule.sol.
///      Ordinary rejection is `allowed = false` plus ABI-encoded `revertData`; never `revert` from `evaluate`.
contract SealedTradeModule is Initializable, IOpenFourTradeModule, IOpenFourModuleSchema {
    error SealedTradeSellDisabled();
    error SealedTradeBuyerNotAllowed(address trader, address allowedBuyer);

    /// @notice ABI-encoded trade configuration supplied through token creation params.
    /// @param allowedBuyer The only address allowed to buy (the launcher contract).
    struct TradeConfig {
        address allowedBuyer;
    }

    address public boundToken;
    address public fourCore;
    address public allowedBuyer;
    bytes private _initParams;
    string private _moduleVersion;

    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    function init(address token, address fourCore_, bytes calldata rawParams, string calldata moduleVersion_)
        external
        override
        initializer
    {
        require(fourCore_ != address(0), "SealedTrade: zero fourCore");
        TradeConfig memory c = abi.decode(rawParams, (TradeConfig));
        require(c.allowedBuyer != address(0), "SealedTrade: zero buyer");

        boundToken = token;
        fourCore = fourCore_;
        allowedBuyer = c.allowedBuyer;
        _initParams = rawParams;
        _moduleVersion = moduleVersion_;
    }

    function descriptor() external view override returns (bytes8 tagId, string memory tag, string memory version) {
        tag = "module.trade.sealed_launch";
        return (bytes8(keccak256(bytes(tag))), tag, _moduleVersion);
    }

    /// @notice Buys are allowed only from `allowedBuyer`, up to everything still for sale. Sells are never allowed.
    function evaluate(OpenFourTypes.TradeContext calldata ctx)
        external
        view
        override
        returns (OpenFourTypes.TradeResult memory)
    {
        require(fourCore != address(0), "SealedTrade: not initialized");
        require(ctx.token == boundToken, "SealedTrade: wrong token");

        if (!ctx.isBuy) {
            return _blocked(abi.encodeWithSelector(SealedTradeSellDisabled.selector));
        }
        if (ctx.trader != allowedBuyer) {
            return _blocked(abi.encodeWithSelector(SealedTradeBuyerNotAllowed.selector, ctx.trader, allowedBuyer));
        }
        return OpenFourTypes.TradeResult({
            allowed: true,
            minAmount: 0,
            maxAmount: ctx.remainingForSale,
            fees: new OpenFourTypes.FeeTier[](0),
            revertData: ""
        });
    }

    function moduleEncodeSchema() external pure override returns (ModuleEncodeSchema memory) {
        ParamDescriptor[] memory p = new ParamDescriptor[](1);
        p[0] = ParamDescriptor({
            name: "allowedBuyer",
            abiType: "address",
            decimals: 0,
            optional: false,
            title: "Allowed buyer (launcher contract)",
            defaultValue: "",
            hint: "The only address allowed to buy. Nobody can sell.",
            minValue: "",
            maxValue: ""
        });
        return ModuleEncodeSchema("trade", 1, p);
    }

    function getInitParams() external view returns (bytes memory) {
        return _initParams;
    }

    function _blocked(bytes memory revertData) internal pure returns (OpenFourTypes.TradeResult memory) {
        return OpenFourTypes.TradeResult({
            allowed: false,
            minAmount: 0,
            maxAmount: 0,
            fees: new OpenFourTypes.FeeTier[](0),
            revertData: revertData
        });
    }
}
