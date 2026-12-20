// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "forge-std/Test.sol";
import "../src/SealedPresetValidator.sol";

contract SealedPresetValidatorTest is Test {
    address constant QUOTE = address(0xB0B0);
    uint256 constant MAX_SUPPLY = 1_000_000_000e18;

    SealedPresetValidator v;

    function setUp() public {
        v = new SealedPresetValidator(QUOTE, MAX_SUPPLY);
    }

    /// A parameter set the validator accepts. The test contract itself stands in for the launcher (it has code).
    function _ok() internal view returns (OpenFourTypes.TokenInitParams memory p) {
        p = OpenFourTypes.TokenInitParams(
            "Name", "SYM", "ipfs://x", MAX_SUPPLY, 500_000_000e18, 50 ether, QUOTE,
            bytes32(0), "", "", "", abi.encode(address(this)), "", ""
        );
    }

    function test_AcceptsValidParams() public view {
        v.validate(1, _ok());
    }

    function test_RejectsWrongSupply() public {
        OpenFourTypes.TokenInitParams memory p = _ok();
        p.maxSupply = MAX_SUPPLY - 1;
        vm.expectRevert(SealedPresetValidator.BadSupply.selector);
        v.validate(1, p);
    }

    function test_RejectsZeroOrOversizedSale() public {
        OpenFourTypes.TokenInitParams memory p = _ok();
        p.saleAmount = 0;
        vm.expectRevert(SealedPresetValidator.BadSale.selector);
        v.validate(1, p);
        p.saleAmount = MAX_SUPPLY + 1;
        vm.expectRevert(SealedPresetValidator.BadSale.selector);
        v.validate(1, p);
    }

    function test_RejectsZeroRaise() public {
        OpenFourTypes.TokenInitParams memory p = _ok();
        p.raiseAmount = 0;
        vm.expectRevert(SealedPresetValidator.BadRaise.selector);
        v.validate(1, p);
    }

    function test_RejectsWrongQuote() public {
        OpenFourTypes.TokenInitParams memory p = _ok();
        p.quoteAsset = address(0xDEAD);
        vm.expectRevert(SealedPresetValidator.BadQuote.selector);
        v.validate(1, p);
    }

    function test_RejectsBadTradeParams() public {
        OpenFourTypes.TokenInitParams memory p = _ok();
        p.tradeParams = hex"1234";
        vm.expectRevert(SealedPresetValidator.BadTradeParams.selector);
        v.validate(1, p);
    }

    function test_RejectsBuyerThatIsNotAContract() public {
        OpenFourTypes.TokenInitParams memory p = _ok();
        p.tradeParams = abi.encode(address(0xBEEF)); // an EOA
        vm.expectRevert(SealedPresetValidator.BadBuyer.selector);
        v.validate(1, p);
        p.tradeParams = abi.encode(address(0));
        vm.expectRevert(SealedPresetValidator.BadBuyer.selector);
        v.validate(1, p);
    }

    function test_ConstructorRejectsZeroSupply() public {
        vm.expectRevert(SealedPresetValidator.BadParams.selector);
        new SealedPresetValidator(QUOTE, 0);
    }
}
