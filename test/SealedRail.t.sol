// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "forge-std/Test.sol";
import "../src/SealedRail.sol";

contract RailToken {
    mapping(address => uint256) public balanceOf;
    bool public blocked;
    function mint(address to, uint256 a) external { balanceOf[to] += a; }
    function setBlocked(bool b) external { blocked = b; }
    function transfer(address to, uint256 a) external returns (bool) {
        require(!blocked, "blocked");
        balanceOf[msg.sender] -= a; balanceOf[to] += a; return true;
    }
}

/// Stand-in for the real OpenFour launcher: mints the sale to the caller and keeps the BNB.
contract MockLauncher is ILauncher {
    RailToken public token = new RailToken();
    bool public fail;
    bool public lie;
    uint256 public shortBy;
    uint256 public bnbReceived;
    function setFail(bool f) external { fail = f; }
    function setLie(bool l) external { lie = l; }
    function setShortBy(uint256 s) external { shortBy = s; }
    function launch(uint256 saleAmount, bytes calldata) external payable returns (address, uint256) {
        require(!fail, "launch failed");
        bnbReceived += msg.value;
        uint256 amt = saleAmount * 1e18 - shortBy;
        if (!lie) token.mint(msg.sender, amt);
        return (address(token), amt);
    }
}

contract SealedRailTest is Test {
    uint256 constant SUPPLY = 1000;
    uint256 constant PRICE = 0.01 ether;
    uint256 constant DEPOSIT = 0.1 ether;
    uint256 constant MAXBID = 800;
    bytes32 constant SA = keccak256("alice-salt");
    bytes32 constant SB = keccak256("bob-salt");

    address creator = address(0xC0FFEE);
    address alice = address(0xA11CE);
    address bob = address(0xB0B);

    MockLauncher launcher;
    SealedRail rail;

    function setUp() public {
        vm.deal(alice, 1000 ether);
        vm.deal(bob, 1000 ether);
        launcher = new MockLauncher();
        rail = _deploy();
    }

    function _params(address l, uint64 ce, uint64 re) internal pure returns (SealedRail.Params memory) {
        return SealedRail.Params(ILauncher(l), SUPPLY, PRICE, DEPOSIT, MAXBID, ce, re);
    }

    function _deploy() internal returns (SealedRail r) {
        uint64 ce = uint64(block.timestamp + 1 hours);
        SealedRail.Params memory p = _params(address(launcher), ce, ce + 1 hours);
        vm.prank(creator);
        r = new SealedRail(p);
    }

    function _commit(address who, uint256 amt, bytes32 salt) internal {
        bytes32 h = rail.commitmentOf(who, amt, salt);
        vm.prank(who);
        rail.commit{value: DEPOSIT}(h);
    }

    function _reveal(address who, uint256 amt, bytes32 salt) internal {
        vm.prank(who);
        rail.reveal{value: amt * PRICE}(amt, salt);
    }

    /// alice bids a, bob bids b; both reveal; the rail is settled but not yet finalized
    function _toSettled(uint256 a, uint256 b) internal {
        _commit(alice, a, SA);
        _commit(bob, b, SB);
        vm.warp(rail.commitEnd());
        _reveal(alice, a, SA);
        _reveal(bob, b, SB);
        vm.warp(rail.revealEnd());
        rail.settle();
    }

    function test_ConstructorRejectsBadParams() public {
        uint64 ce = uint64(block.timestamp + 1 hours);
        vm.expectRevert(SealedRail.BadParams.selector);
        new SealedRail(_params(address(launcher), uint64(block.timestamp + 10 minutes), ce + 1 hours)); // commit window too short
        vm.expectRevert(SealedRail.BadParams.selector);
        new SealedRail(_params(address(launcher), ce, ce + 10 minutes)); // reveal window too short
        vm.expectRevert(SealedRail.BadParams.selector);
        new SealedRail(_params(address(0xBEEF), ce, ce + 1 hours)); // launcher is not a contract
    }

    function test_OversubscribedFlow() public {
        _toSettled(600, 500);
        assertEq(rail.sold(), 1000);
        rail.finalize("");
        assertEq(launcher.bnbReceived(), 1000 * PRICE);
        assertEq(rail.tokensReceived(), 1000e18);

        uint256 costA = rail.costOf(600);
        uint256 costB = rail.costOf(500);
        assertGe(costA + costB, 1000 * PRICE);          // rounding favours the contract
        assertLe(costA + costB - 1000 * PRICE, 2);

        uint256 balA = alice.balance;
        vm.prank(alice);
        rail.claim();
        assertEq(alice.balance - balA, 600 * PRICE - costA + DEPOSIT);
        assertEq(launcher.token().balanceOf(alice), rail.tokensOf(600));
        vm.prank(bob);
        rail.claim();
        assertEq(launcher.token().balanceOf(bob), rail.tokensOf(500));
        assertLe(address(rail).balance, 2);              // only a few wei of rounding remain
    }

    function test_UndersubscribedFlow() public {
        _commit(alice, 300, SA);
        vm.warp(rail.commitEnd());
        _reveal(alice, 300, SA);
        vm.warp(rail.revealEnd());
        rail.settle();
        assertEq(rail.sold(), 300); // the sale is sized to the real demand
        rail.finalize("");
        assertEq(launcher.bnbReceived(), 300 * PRICE);
        uint256 b = alice.balance;
        vm.prank(alice);
        rail.claim();
        assertEq(alice.balance - b, DEPOSIT);
        assertEq(launcher.token().balanceOf(alice), 300e18);
        assertEq(address(rail).balance, 0);
    }

    function test_EscapeHatchWhenLaunchFails() public {
        _toSettled(600, 500);
        launcher.setFail(true);
        vm.expectRevert();
        rail.finalize(""); // the launcher reverts

        vm.expectRevert(SealedRail.WrongPhase.selector);
        vm.prank(alice);
        rail.refund(); // too early

        vm.warp(rail.revealEnd() + rail.FINALIZE_WINDOW());
        vm.expectRevert(SealedRail.FinalizeExpired.selector);
        rail.finalize(""); // too late to launch now

        uint256 b = alice.balance;
        vm.prank(alice);
        rail.refund();
        assertEq(alice.balance - b, 600 * PRICE + DEPOSIT);
        vm.prank(bob);
        rail.refund();
        assertEq(address(rail).balance, 0);
    }

    function test_RefundWorksWithoutSettle() public {
        _commit(alice, 100, SA);
        vm.warp(rail.commitEnd());
        _reveal(alice, 100, SA);
        vm.warp(rail.revealEnd() + rail.FINALIZE_WINDOW());
        uint256 b = alice.balance;
        vm.prank(alice);
        rail.refund();
        assertEq(alice.balance - b, 100 * PRICE + DEPOSIT);
    }

    function test_RefundBlockedAfterFinalize() public {
        _toSettled(600, 500);
        rail.finalize("");
        vm.warp(rail.revealEnd() + rail.FINALIZE_WINDOW());
        vm.expectRevert(SealedRail.WrongPhase.selector);
        vm.prank(alice);
        rail.refund();
    }

    function test_LaunchMismatchReverts() public {
        _toSettled(600, 500);
        launcher.setShortBy(1);
        vm.expectRevert(SealedRail.LaunchMismatch.selector);
        rail.finalize("");
        assertFalse(rail.finalized());
    }

    function test_LaunchThatSendsNoTokensReverts() public {
        _toSettled(600, 500);
        launcher.setLie(true);
        vm.expectRevert(SealedRail.LaunchMismatch.selector);
        rail.finalize("");
        assertFalse(rail.finalized());
    }

    function test_ClaimBeforeFinalizeFails() public {
        _toSettled(600, 500);
        vm.expectRevert(SealedRail.NotFinalized.selector);
        vm.prank(alice);
        rail.claim();
    }

    function test_FinalizeTwiceFails() public {
        _toSettled(600, 500);
        rail.finalize("");
        vm.expectRevert(SealedRail.AlreadyFinalized.selector);
        rail.finalize("");
    }

    function test_NothingToLaunchWithoutReveals() public {
        _commit(alice, 100, SA);
        vm.warp(rail.revealEnd());
        rail.settle();
        vm.expectRevert(SealedRail.NothingToLaunch.selector);
        rail.finalize("");
    }

    function test_BidAboveMaxReverts() public {
        _commit(alice, 801, SA);
        vm.warp(rail.commitEnd());
        vm.expectRevert(SealedRail.BidTooLarge.selector);
        _reveal(alice, 801, SA);
    }

    function test_NonRevealerDepositGoesToCreator() public {
        _commit(alice, 300, SA);
        _commit(bob, 300, SB);
        vm.warp(rail.commitEnd());
        _reveal(alice, 300, SA);
        vm.warp(rail.revealEnd());
        rail.settle();
        assertEq(rail.creatorBalance(), DEPOSIT);
        rail.finalize("");
        vm.prank(creator);
        rail.withdrawCreator();
        assertEq(creator.balance, DEPOSIT);
    }

    function test_CreatorCannotWithdrawIfNotLaunched() public {
        _commit(alice, 300, SA);
        _commit(bob, 300, SB);
        vm.warp(rail.commitEnd());
        _reveal(alice, 300, SA);
        vm.warp(rail.revealEnd());
        rail.settle();
        vm.expectRevert(SealedRail.NotFinalized.selector);
        vm.prank(creator);
        rail.withdrawCreator();
    }

    function test_CreatorWithdrawsWhenNoReveals() public {
        _commit(alice, 100, SA);
        vm.warp(rail.revealEnd());
        rail.settle();
        vm.prank(creator);
        rail.withdrawCreator();
        assertEq(creator.balance, DEPOSIT);
    }

    function test_ClaimSurvivesBlockedToken() public {
        _toSettled(600, 500);
        rail.finalize("");
        launcher.token().setBlocked(true);
        uint256 b = alice.balance;
        vm.prank(alice);
        rail.claim(); // must not revert even though the token blocks transfers
        assertGt(alice.balance, b);
        assertEq(launcher.token().balanceOf(alice), 0);
        assertEq(rail.owed(alice), rail.tokensOf(600));

        launcher.token().setBlocked(false);
        vm.prank(alice);
        rail.claimTokens();
        assertEq(launcher.token().balanceOf(alice), rail.tokensOf(600));
        assertEq(rail.owed(alice), 0);
    }

    function test_SweepDustAfterAllClaims() public {
        _toSettled(600, 500);
        rail.finalize("");
        vm.prank(alice);
        rail.claim();
        vm.expectRevert(SealedRail.WrongPhase.selector);
        vm.prank(creator);
        rail.sweepDust(); // bob has not claimed yet
        vm.prank(bob);
        rail.claim();
        uint256 dust = 1000e18 - rail.tokensOf(600) - rail.tokensOf(500);
        assertGt(dust, 0);
        vm.prank(creator);
        rail.sweepDust();
        assertEq(launcher.token().balanceOf(creator), dust);
        assertEq(launcher.token().balanceOf(address(rail)), 0);
    }

    /// Every wei and every token base unit is accounted for, for any two valid bids.
    function testFuzz_Conservation(uint256 a, uint256 b) public {
        a = bound(a, 1, MAXBID);
        b = bound(b, 1, MAXBID);
        _toSettled(a, b);
        uint256 soldTokens = rail.sold();
        rail.finalize("");
        assertEq(launcher.bnbReceived(), soldTokens * PRICE);
        vm.prank(alice);
        rail.claim();
        vm.prank(bob);
        rail.claim();
        RailToken t = launcher.token();
        uint256 got = t.balanceOf(alice) + t.balanceOf(bob);
        assertLe(got, soldTokens * 1e18);
        assertGe(got + 2, soldTokens * 1e18);
        assertLe(address(rail).balance, 2);
        assertEq(got + t.balanceOf(address(rail)), rail.tokensReceived());
    }
}
