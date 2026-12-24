// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "forge-std/Test.sol";
import "../src/OpenFourLauncher.sol";
import "../src/SealedRail.sol";
import "./Mock.sol";

contract LTPolicy {
    address public allowedBuyer;
    function set(address a) external { allowedBuyer = a; }
}

/// Stand-in for OpenFour Core: creates a token, sells it for `cost` wei and refunds the rest.
contract LTCore is IOpenFourCoreLite {
    MockERC20 public token;
    address public creator;
    address public policy;
    address public quote;
    uint256 public presetId;
    uint256 public maxSupply;
    uint256 public saleUnits;
    uint256 public cost;
    uint256 public shortBy;
    uint256 public createFeeReceived;
    string public name = "Sealed";
    uint256 private badWord = type(uint256).max;
    uint256 private badValue;

    function setup(address policy_, address quote_, uint256 presetId_, uint256 maxSupply_, uint256 saleUnits_) external {
        policy = policy_; quote = quote_; presetId = presetId_; maxSupply = maxSupply_; saleUnits = saleUnits_;
    }
    function setCost(uint256 c) external { cost = c; }
    function setShortBy(uint256 s) external { shortBy = s; }
    function setName(string calldata n) external { name = n; }
    function tamper(uint256 word, uint256 value) external { badWord = word; badValue = value; }

    function createToken(bytes memory, bytes memory) external payable returns (address) {
        createFeeReceived = msg.value;
        creator = msg.sender;
        token = new MockERC20();
        return address(token);
    }

    function buyByBudget(address, uint256, uint256 minAmountOut, uint256, bytes calldata) external payable {
        require(msg.value >= cost, "budget");
        token.mint(msg.sender, minAmountOut - shortBy);
        (bool ok, ) = msg.sender.call{value: msg.value - cost}("");
        require(ok, "refund");
    }

    /// Same flat layout as the real getter: 20 head words, then the two strings.
    function tokens(address) external view {
        uint256[20] memory w;
        w[1] = uint256(uint160(creator));
        w[2] = presetId;
        w[4] = 640; // offset of name
        w[5] = 704; // offset of symbol
        w[6] = maxSupply;
        w[7] = saleUnits;
        w[9] = uint256(uint160(quote));
        w[12] = uint256(uint160(policy));
        w[17] = 1;
        if (badWord < 20) w[badWord] = badValue;
        bytes memory r = abi.encodePacked(w, bytes(name).length, bytes32(bytes(name)), uint256(3), bytes32("SLD"));
        assembly {
            return(add(r, 0x20), mload(r))
        }
    }
}

contract LTRail {
    uint256 public price;
    constructor(uint256 p) { price = p; }
    function run(OpenFourLauncher l, uint256 saleAmount, bytes calldata data) external payable {
        l.launch{value: msg.value}(saleAmount, data);
    }
}

contract OpenFourLauncherTest is Test {
    uint256 constant PRICE = 0.0002 ether;
    uint256 constant SALE = 1000;
    uint256 constant RAISE = SALE * PRICE;
    uint256 constant PRESET = 7;
    uint256 constant MAX_SUPPLY = 1_000_000e18;
    uint256 constant MIN_BPS = 5000;
    address constant QUOTE = address(0xBEEF);

    address creator = address(0xC0FFEE);

    LTCore core;
    LTPolicy policy;
    LTRail rail;
    OpenFourLauncher launcher;

    function setUp() public {
        core = new LTCore();
        policy = new LTPolicy();
        rail = new LTRail(PRICE);
        launcher = _launcher(MIN_BPS);
        policy.set(address(launcher));
        core.setup(address(policy), QUOTE, PRESET, MAX_SUPPLY, SALE * 1e18);
        core.setCost(RAISE / 2);
        vm.prank(creator);
        launcher.bindRail(address(rail));
    }

    function _launcher(uint256 bps) internal returns (OpenFourLauncher) {
        bytes32 meta = keccak256(abi.encode(string("Sealed"), string("SLD")));
        return new OpenFourLauncher(core, creator, PRESET, MAX_SUPPLY, QUOTE, meta, bps);
    }

    function _data(uint256 createValue) internal pure returns (bytes memory) {
        return abi.encode(bytes(""), bytes(""), createValue);
    }

    function _bad(string memory reason) internal pure returns (bytes memory) {
        return abi.encodeWithSelector(OpenFourLauncher.BadToken.selector, reason);
    }

    function _run() internal {
        rail.run{value: RAISE}(launcher, SALE, _data(0));
    }

    function test_LaunchSendsTokensToRailAndLeftoverToCreator() public {
        _run();
        assertTrue(launcher.launched());
        assertEq(core.token().balanceOf(address(rail)), SALE * 1e18);
        assertEq(creator.balance, RAISE / 2);
        assertEq(address(launcher).balance, 0);
    }

    function test_SpendBelowMinimumReverts() public {
        core.setCost(RAISE / 2 - 1);
        vm.expectRevert(OpenFourLauncher.Underspent.selector);
        _run();
        assertFalse(launcher.launched());
        assertEq(creator.balance, 0);
    }

    function test_CreateFeeIsNotCountedAsSpend() public {
        uint256 fee = 0.01 ether;
        rail.run{value: RAISE + fee}(launcher, SALE, _data(fee));
        assertEq(core.createFeeReceived(), fee);
        assertEq(creator.balance, RAISE / 2);
    }

    function test_CreateValueAboveBalanceReverts() public {
        vm.expectRevert(_bad("create value"));
        rail.run{value: RAISE}(launcher, SALE, _data(RAISE + 1));
    }

    function test_CreateFeeCannotComeFromRaise() public {
        vm.expectRevert(_bad("create value"));
        rail.run{value: RAISE}(launcher, SALE, _data(1));
    }

    function test_ShortDeliveryReverts() public {
        core.setShortBy(1);
        vm.expectRevert(OpenFourLauncher.Short.selector);
        _run();
    }

    function test_OnlyRailCanLaunch() public {
        vm.expectRevert(OpenFourLauncher.NotRail.selector);
        launcher.launch(SALE, _data(0));
    }

    function test_CannotLaunchTwice() public {
        _run();
        vm.expectRevert(OpenFourLauncher.AlreadyLaunched.selector);
        _run();
    }

    function test_BindRailOnlyOwnerAndOnce() public {
        OpenFourLauncher l = _launcher(MIN_BPS);
        vm.expectRevert(OpenFourLauncher.NotOwner.selector);
        l.bindRail(address(rail));
        vm.startPrank(creator);
        vm.expectRevert(OpenFourLauncher.NotRail.selector);
        l.bindRail(address(0));
        l.bindRail(address(rail));
        vm.expectRevert(OpenFourLauncher.AlreadyBound.selector);
        l.bindRail(address(rail));
        vm.stopPrank();
    }

    function test_ConstructorRejectsBadMinSpend() public {
        vm.expectRevert(OpenFourLauncher.BadParams.selector);
        _launcher(0);
        vm.expectRevert(OpenFourLauncher.BadParams.selector);
        _launcher(10_001);
    }

    function _expectTamperRevert(uint256 word, uint256 value, string memory reason) internal {
        core.tamper(word, value);
        vm.expectRevert(_bad(reason));
        _run();
    }

    function test_RejectsWrongCoreRecord() public {
        vm.deal(address(this), 100 ether);
        _expectTamperRevert(17, 0, "exists");
        _expectTamperRevert(1, 1, "creator");
        _expectTamperRevert(2, PRESET + 1, "preset");
        _expectTamperRevert(6, MAX_SUPPLY + 1, "supply");
        _expectTamperRevert(7, 1, "sale");
        _expectTamperRevert(9, 1, "quote");
        _expectTamperRevert(19, 1, "antiSniper");
        _expectTamperRevert(18, 1, "paused");
    }

    function test_RejectsWrongName() public {
        core.setName("Fake");
        vm.expectRevert(_bad("metadata"));
        _run();
    }

    function test_RejectsWrongBuyer() public {
        policy.set(address(0xBAD));
        vm.expectRevert(_bad("buyer"));
        _run();
    }

    /// The real rail, the real launcher and the mock Core together.
    function test_WorksWithSealedRail() public {
        OpenFourLauncher l = _launcher(MIN_BPS);
        policy.set(address(l));
        uint64 ce = uint64(block.timestamp + 1 hours);
        SealedRail r = new SealedRail(
            SealedRail.Params(ILauncher(address(l)), SALE, PRICE, 0.001 ether, SALE, ce, ce + 1 hours)
        );
        vm.prank(creator);
        l.bindRail(address(r));

        address alice = address(0xA11CE);
        vm.deal(alice, 1 ether);
        bytes32 h = r.commitmentOf(alice, SALE, bytes32("salt"));
        vm.prank(alice);
        r.commit{value: 0.001 ether}(h);
        vm.warp(ce);
        vm.prank(alice);
        r.reveal{value: RAISE}(SALE, bytes32("salt"));
        vm.warp(r.revealEnd());
        r.settle();
        r.finalize(_data(0));
        vm.prank(alice);
        r.claim();

        assertEq(core.token().balanceOf(alice), SALE * 1e18);
        assertEq(creator.balance, RAISE / 2);
    }
}
