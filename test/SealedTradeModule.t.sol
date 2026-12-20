// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "forge-std/Test.sol";
import {OpenFourTypes, ModuleEncodeSchema} from "../src/OpenFourTypes.sol";
import {SealedTradeModule} from "../src/SealedTradeModule.sol";

contract SealedTradeModuleTest is Test {
    address constant TOKEN = address(0x7070);
    address constant CORE = address(0xC0DE);
    address constant LAUNCHER = address(0x1A0C);
    address constant OTHER = address(0xBAD);

    SealedTradeModule impl;
    SealedTradeModule m;

    function setUp() public {
        impl = new SealedTradeModule();
        m = SealedTradeModule(_clone(address(impl)));
        m.init(TOKEN, CORE, abi.encode(SealedTradeModule.TradeConfig(LAUNCHER)), "1.0.0");
    }

    /// EIP-1167 minimal proxy, the way OpenFour deploys per-token module instances.
    function _clone(address implementation) internal returns (address instance) {
        bytes memory code = abi.encodePacked(
            hex"3d602d80600a3d3981f3363d3d373d3d3d363d73", implementation, hex"5af43d82803e903d91602b57fd5bf3"
        );
        assembly {
            instance := create(0, add(code, 0x20), mload(code))
        }
        require(instance != address(0), "clone failed");
    }

    function _ctx(address token, address trader, bool isBuy, uint256 remaining)
        internal
        pure
        returns (OpenFourTypes.TradeContext memory)
    {
        return OpenFourTypes.TradeContext(token, trader, 100e18, isBuy, 1, 1, remaining, 0, 0, "");
    }

    function test_InitSetsState() public view {
        assertEq(m.boundToken(), TOKEN);
        assertEq(m.fourCore(), CORE);
        assertEq(m.allowedBuyer(), LAUNCHER);
        assertEq(m.getInitParams(), abi.encode(SealedTradeModule.TradeConfig(LAUNCHER)));
    }

    function test_InitTwiceReverts() public {
        vm.expectRevert(bytes("SealedTrade: already initialized"));
        m.init(TOKEN, CORE, abi.encode(SealedTradeModule.TradeConfig(LAUNCHER)), "1.0.0");
    }

    function test_ImplementationCannotBeInitialized() public {
        vm.expectRevert(bytes("SealedTrade: already initialized"));
        impl.init(TOKEN, CORE, abi.encode(SealedTradeModule.TradeConfig(LAUNCHER)), "1.0.0");
    }

    function test_InitRejectsZeroCoreOrBuyer() public {
        SealedTradeModule a = SealedTradeModule(_clone(address(impl)));
        vm.expectRevert(bytes("SealedTrade: zero fourCore"));
        a.init(TOKEN, address(0), abi.encode(SealedTradeModule.TradeConfig(LAUNCHER)), "1.0.0");
        SealedTradeModule b = SealedTradeModule(_clone(address(impl)));
        vm.expectRevert(bytes("SealedTrade: zero buyer"));
        b.init(TOKEN, CORE, abi.encode(SealedTradeModule.TradeConfig(address(0))), "1.0.0");
    }

    function test_AllowsBuyFromLauncher() public view {
        OpenFourTypes.TradeResult memory r = m.evaluate(_ctx(TOKEN, LAUNCHER, true, 500e18));
        assertTrue(r.allowed);
        assertEq(r.minAmount, 0);
        assertEq(r.maxAmount, 500e18);
        assertEq(r.fees.length, 0);
        assertEq(r.revertData.length, 0);
    }

    function test_BlocksBuyFromAnyoneElse() public view {
        OpenFourTypes.TradeResult memory r = m.evaluate(_ctx(TOKEN, OTHER, true, 500e18));
        assertFalse(r.allowed);
        assertEq(
            r.revertData,
            abi.encodeWithSelector(SealedTradeModule.SealedTradeBuyerNotAllowed.selector, OTHER, LAUNCHER)
        );
    }

    function test_BlocksAllSells() public view {
        OpenFourTypes.TradeResult memory r = m.evaluate(_ctx(TOKEN, LAUNCHER, false, 500e18));
        assertFalse(r.allowed);
        assertEq(r.revertData, abi.encodeWithSelector(SealedTradeModule.SealedTradeSellDisabled.selector));
    }

    function test_WrongTokenReverts() public {
        vm.expectRevert(bytes("SealedTrade: wrong token"));
        m.evaluate(_ctx(address(0x9999), LAUNCHER, true, 500e18));
    }

    function test_UninitializedCloneReverts() public {
        SealedTradeModule fresh = SealedTradeModule(_clone(address(impl)));
        vm.expectRevert(bytes("SealedTrade: not initialized"));
        fresh.evaluate(_ctx(TOKEN, LAUNCHER, true, 500e18));
    }

    function test_DescriptorAndSchema() public view {
        (bytes8 tagId, string memory tag, string memory version) = m.descriptor();
        assertEq(tag, "module.trade.sealed_launch");
        assertEq(version, "1.0.0");
        assertEq(tagId, bytes8(keccak256(bytes(tag))));
        ModuleEncodeSchema memory s = m.moduleEncodeSchema();
        assertEq(s.kind, "trade");
        assertEq(s.params.length, 1);
        assertEq(s.params[0].name, "allowedBuyer");
    }

    /// The validator expects tradeParams to be exactly 32 bytes: abi.encode(address). The module's config encodes the same way.
    function test_ConfigEncodingMatchesValidatorExpectation() public view {
        assertEq(abi.encode(SealedTradeModule.TradeConfig(LAUNCHER)).length, 32);
        assertEq(abi.encode(SealedTradeModule.TradeConfig(LAUNCHER)), abi.encode(LAUNCHER));
    }
}
