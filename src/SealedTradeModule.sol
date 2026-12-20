// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {OpenFourTypes, ParamDescriptor, ModuleEncodeSchema} from "./OpenFourTypes.sol";

/// @title SealedTradeModule
/// @notice Trade policy for the Sealed preset: exactly one address (the launcher) may buy, and nobody may sell.
/// @dev UNAUDITED. Follows the structure of OpenFour's FairLaunchTradeModule reference: `init`, `descriptor`,
///      `evaluate`, `moduleEncodeSchema`, `getInitParams`. It does not inherit the official interfaces yet
///      (they are not vendored here); the function signatures match the reference module.
///      `evaluate` is view-only and reports business rejections as `allowed = false` with ABI-encoded `revertData`.
///      Initialization uses a manual guard instead of OpenZeppelin's Initializable: the implementation locks itself
///      in the constructor, and clones start unlocked.
contract SealedTradeModule {
    /// @dev Encoded into `TradeResult.revertData`. Never `revert` these from `evaluate`.
    error SealedTradeSellDisabled();
    error SealedTradeBuyerNotAllowed(address trader, address allowedBuyer);

    /// @notice ABI-encoded configuration supplied through token creation params: abi.encode(TradeConfig).
    /// @param allowedBuyer The only address allowed to buy (the launcher contract).
    struct TradeConfig {
        address allowedBuyer;
    }

    address public boundToken;
    address public fourCore;
    address public allowedBuyer;
    bool private _initialized;
    bytes private _initParams;
    string private _moduleVersion;

    constructor() {
        _initialized = true; // the implementation contract can never be initialized
    }

    /// @notice Initializes this module clone for one OpenFour token.
    function init(address token, address fourCore_, bytes calldata rawParams, string calldata moduleVersion_) external {
        require(!_initialized, "SealedTrade: already initialized");
        _initialized = true;
        require(fourCore_ != address(0), "SealedTrade: zero fourCore");
        TradeConfig memory c = abi.decode(rawParams, (TradeConfig));
        require(c.allowedBuyer != address(0), "SealedTrade: zero buyer");

        boundToken = token;
        fourCore = fourCore_;
        allowedBuyer = c.allowedBuyer;
        _initParams = rawParams;
        _moduleVersion = moduleVersion_;
    }

    /// @notice Stable registry tag and the version captured at initialization.
    function descriptor() external view returns (bytes8 tagId, string memory tag, string memory version) {
        tag = "module.trade.sealed_launch";
        return (bytes8(keccak256(bytes(tag))), tag, _moduleVersion);
    }

    /// @notice Buys are allowed only from `allowedBuyer`, up to everything still for sale. Sells are never allowed.
    /// @dev No extra fee tiers: OpenFour's own protocol fees still apply on top.
    function evaluate(OpenFourTypes.TradeContext calldata ctx) external view returns (OpenFourTypes.TradeResult memory) {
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

    /// @notice Describes the ABI layout expected by `init`.
    function moduleEncodeSchema() external pure returns (ModuleEncodeSchema memory) {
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

    /// @notice The raw ABI-encoded params used to initialize this clone.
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
