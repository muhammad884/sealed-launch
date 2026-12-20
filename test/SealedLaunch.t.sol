// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;
import "forge-std/Test.sol";
import "../src/SealedLaunch.sol";
import "./Mock.sol";

contract Attacker {
    SealedLaunch public L; bool public entered; bool public reentered;
    constructor(SealedLaunch l) { L = l; }
    function commit(bytes32 h) external payable { L.commit{value: msg.value}(h); }
    function reveal(uint256 a, bytes32 s) external payable { L.reveal{value: msg.value}(a, s); }
    function go() external { L.claim(); }
    receive() external payable { if (!entered) { entered = true; try L.claim() { reentered = true; } catch {} } }
}

contract SealedLaunchTest is Test {
    MockERC20 t; SealedLaunch L;
    address creator = address(0xC0); address a = address(0xA1); address b = address(0xB2); address c = address(0xC3);
    uint256 constant S = 1000; uint256 constant P = 0.001 ether; uint256 constant D = 0.01 ether;
    uint64 CE; uint64 RE; bytes32 constant SALT = keccak256("salt");

    /// v2 constructor takes one Params struct: (token, supply, price, deposit, maxBid, commitEnd, revealEnd)
    function _p(uint256 supply_, uint256 maxBid_, uint64 ce, uint64 re) internal view returns (SealedLaunch.Params memory) {
        return SealedLaunch.Params(IERC20(address(t)), supply_, P, D, maxBid_, ce, re);
    }

    function setUp() public {
        t = new MockERC20(); CE = uint64(block.timestamp + 1 hours); RE = CE + 1 hours;
        vm.startPrank(creator);
        t.mint(creator, S * 1e18);
        L = new SealedLaunch(_p(S, S, CE, RE));
        t.approve(address(L), S * 1e18); L.fund();
        vm.stopPrank();
        vm.deal(a, 100 ether); vm.deal(b, 100 ether); vm.deal(c, 100 ether);
    }
    function _commit(address w, uint256 amt, bytes32 s) internal { bytes32 h = L.commitmentOf(w, amt, s); vm.prank(w); L.commit{value: D}(h); }
    function _reveal(address w, uint256 amt, bytes32 s) internal { vm.prank(w); L.reveal{value: amt * P}(amt, s); }
    function _toReveal() internal { vm.warp(CE); }
    function _toSettle() internal { vm.warp(RE); L.settle(); }
    function _three() internal {
        _commit(a, 600, SALT); _commit(b, 500, SALT); _commit(c, 400, SALT);
        _toReveal(); _reveal(a, 600, SALT); _reveal(b, 500, SALT); _reveal(c, 400, SALT); _toSettle();
    }

    function test_deployState() public view { assertTrue(L.funded()); assertEq(L.supply(), S); assertEq(t.balanceOf(address(L)), S * 1e18); assertTrue(L.rulesHash() != 0); }
    function test_constructorRejectsBadParams() public {
        vm.expectRevert(SealedLaunch.BadParams.selector); new SealedLaunch(_p(0, S, CE, RE));                              // zero supply
        vm.expectRevert(SealedLaunch.BadParams.selector); new SealedLaunch(_p(S, 0, CE, RE));                              // zero maxBid
        vm.expectRevert(SealedLaunch.BadParams.selector); new SealedLaunch(_p(S, S + 1, CE, RE));                          // maxBid above supply
        vm.expectRevert(SealedLaunch.BadParams.selector); new SealedLaunch(_p(S, S, uint64(block.timestamp), RE));         // commit window already over
        vm.expectRevert(SealedLaunch.BadParams.selector); new SealedLaunch(_p(S, S, uint64(block.timestamp + 10 minutes), RE)); // commit window too short
        vm.expectRevert(SealedLaunch.BadParams.selector); new SealedLaunch(_p(S, S, CE, CE));                              // no reveal window
        vm.expectRevert(SealedLaunch.BadParams.selector); new SealedLaunch(_p(S, S, CE, CE + 10 minutes));                 // reveal window too short
    }
    function test_onlyCreatorFunds_andOnce() public {
        vm.prank(a); vm.expectRevert(SealedLaunch.NotCreator.selector); L.fund();
        vm.prank(creator); vm.expectRevert(SealedLaunch.AlreadyFunded.selector); L.fund();
    }
    function test_commitBeforeFundedFails() public {
        SealedLaunch.Params memory p = _p(S, S, CE, RE);
        vm.prank(creator); SealedLaunch L2 = new SealedLaunch(p);
        vm.prank(a); vm.expectRevert(SealedLaunch.NotFunded.selector); L2.commit{value: D}(bytes32(uint256(1)));
    }
    function test_commitWrongDepositFails() public { vm.prank(a); vm.expectRevert(SealedLaunch.WrongPayment.selector); L.commit{value: D - 1}(bytes32(uint256(1))); }
    function test_doubleCommitFails() public { _commit(a, 1, SALT); vm.prank(a); vm.expectRevert(SealedLaunch.AlreadyCommitted.selector); L.commit{value: D}(bytes32(uint256(2))); }
    function test_commitAfterDeadlineFails() public { vm.warp(CE); vm.prank(a); vm.expectRevert(SealedLaunch.WrongPhase.selector); L.commit{value: D}(bytes32(uint256(1))); }
    function test_revealBeforeWindowFails() public { _commit(a, 100, SALT); vm.prank(a); vm.expectRevert(SealedLaunch.WrongPhase.selector); L.reveal{value: 100 * P}(100, SALT); }
    function test_revealAfterDeadlineFails() public { _commit(a, 100, SALT); vm.warp(RE); vm.prank(a); vm.expectRevert(SealedLaunch.WrongPhase.selector); L.reveal{value: 100 * P}(100, SALT); }
    function test_wrongWalletRevealFails() public { _commit(a, 100, SALT); _toReveal(); vm.prank(b); vm.expectRevert(SealedLaunch.NoCommit.selector); L.reveal{value: 100 * P}(100, SALT); }
    function test_copiedCommitmentFails() public {
        _commit(a, 100, SALT); (bytes32 h,,,) = L.bids(a);
        vm.prank(b); L.commit{value: D}(h); _toReveal();
        vm.prank(b); vm.expectRevert(SealedLaunch.BadReveal.selector); L.reveal{value: 100 * P}(100, SALT);
    }
    function test_wrongSaltAndAmountFail() public {
        _commit(a, 100, SALT); _toReveal();
        vm.prank(a); vm.expectRevert(SealedLaunch.BadReveal.selector); L.reveal{value: 100 * P}(100, keccak256("x"));
        vm.prank(a); vm.expectRevert(SealedLaunch.BadReveal.selector); L.reveal{value: 101 * P}(101, SALT);
    }
    function test_revealWrongPaymentFails() public { _commit(a, 100, SALT); _toReveal(); vm.prank(a); vm.expectRevert(SealedLaunch.WrongPayment.selector); L.reveal{value: 99 * P}(100, SALT); }
    function test_zeroAmountRevealFails() public { _commit(a, 0, SALT); _toReveal(); vm.prank(a); vm.expectRevert(SealedLaunch.ZeroValue.selector); L.reveal(0, SALT); }
    function test_doubleRevealFails() public { _commit(a, 100, SALT); _toReveal(); _reveal(a, 100, SALT); vm.prank(a); vm.expectRevert(SealedLaunch.AlreadyRevealed.selector); L.reveal{value: 100 * P}(100, SALT); }
    function test_settleTooEarlyAndTwice() public {
        vm.expectRevert(SealedLaunch.WrongPhase.selector); L.settle();
        vm.warp(RE); L.settle(); vm.expectRevert(SealedLaunch.AlreadySettled.selector); L.settle();
    }
    function test_claimBeforeSettleFails() public { _commit(a, 100, SALT); _toReveal(); _reveal(a, 100, SALT); vm.prank(a); vm.expectRevert(SealedLaunch.NotSettled.selector); L.claim(); }

    function test_oversubscribed_proRata_andRefunds() public {
        _three();
        assertEq(L.totalDemand(), 1500);
        uint256 ba = a.balance; vm.prank(a); L.claim();
        assertEq(t.balanceOf(a), 400e18); assertEq(a.balance - ba, 200 * P + D);
        vm.prank(b); L.claim(); assertEq(t.balanceOf(b), 333e18);
        vm.prank(c); L.claim(); assertEq(t.balanceOf(c), 266e18);
        assertEq(t.balanceOf(address(L)), 1e18); // 1 token of rounding dust (creator recovers it with sweepDust)
        assertLe(t.balanceOf(a) + t.balanceOf(b) + t.balanceOf(c), S * 1e18);
    }
    function test_doubleClaimFails() public { _three(); vm.prank(a); L.claim(); vm.prank(a); vm.expectRevert(SealedLaunch.NothingToClaim.selector); L.claim(); }
    function test_unrevealedCannotClaim() public { _commit(a, 100, SALT); _toReveal(); _toSettle(); vm.prank(a); vm.expectRevert(SealedLaunch.NothingToClaim.selector); L.claim(); }
    function test_undersubscribed_fullFill_andUnsold() public {
        _commit(a, 300, SALT); _commit(b, 200, SALT); _toReveal(); _reveal(a, 300, SALT); _reveal(b, 200, SALT); _toSettle();
        vm.prank(a); L.claim(); vm.prank(b); L.claim();
        assertEq(t.balanceOf(a), 300e18); assertEq(t.balanceOf(b), 200e18);
        vm.prank(creator); L.withdrawUnsold(); assertEq(t.balanceOf(creator), 500e18);
        vm.prank(creator); vm.expectRevert(SealedLaunch.NothingToWithdraw.selector); L.withdrawUnsold();
    }
    function test_nonRevealerForfeitsDeposit() public {
        _commit(a, 100, SALT); _commit(b, 100, SALT); _toReveal(); _reveal(a, 100, SALT); _toSettle();
        uint256 before = creator.balance; vm.prank(creator); L.withdrawCreator(); assertEq(creator.balance - before, D);
    }
    function test_creatorOnlyWithdrawals() public {
        _three();
        vm.prank(a); vm.expectRevert(SealedLaunch.NotCreator.selector); L.withdrawCreator();
        vm.prank(a); vm.expectRevert(SealedLaunch.NotCreator.selector); L.withdrawUnsold();
    }
    function test_noRevealsAtAll_creatorRecoversSupply() public { _commit(a, 1, SALT); _toReveal(); _toSettle(); vm.prank(creator); L.withdrawUnsold(); assertEq(t.balanceOf(creator), S * 1e18); }
    function test_commitEventHasNoAmount() public {
        bytes32 h = L.commitmentOf(a, 777, SALT);
        vm.recordLogs(); vm.prank(a); L.commit{value: D}(h);
        Vm.Log[] memory lg = vm.getRecordedLogs(); assertEq(lg.length, 1);
        assertEq(lg[0].topics[0], keccak256("Committed(address,bytes32)")); assertEq(abi.decode(lg[0].data, (bytes32)), h);
    }
    function test_reentrancyOnClaimBlocked() public {
        Attacker x = new Attacker(L); vm.deal(address(x), 10 ether);
        bytes32 h = L.commitmentOf(address(x), 100, SALT); x.commit{value: D}(h); _toReveal(); x.reveal{value: 100 * P}(100, SALT); _toSettle();
        uint256 bal = address(x).balance; x.go();
        assertTrue(x.entered()); assertFalse(x.reentered());
        assertEq(address(x).balance - bal, D); // refund = escrow - cost + deposit = deposit (fully filled)
        assertEq(t.balanceOf(address(x)), 100e18);
    }
    function testFuzz_conservation(uint256 x, uint256 y, uint256 z) public {
        x = bound(x, 1, S); y = bound(y, 1, S); z = bound(z, 1, S); // maxBid == S in this setup
        _commit(a, x, SALT); _commit(b, y, SALT); _commit(c, z, SALT);
        _toReveal(); _reveal(a, x, SALT); _reveal(b, y, SALT); _reveal(c, z, SALT); _toSettle();
        vm.prank(a); L.claim(); vm.prank(b); L.claim(); vm.prank(c); L.claim();
        uint256 got = t.balanceOf(a) + t.balanceOf(b) + t.balanceOf(c);
        assertLe(got, S * 1e18);
        if (x + y + z < S) { vm.prank(creator); L.withdrawUnsold(); }
        vm.prank(creator); L.withdrawCreator();
        assertEq(t.balanceOf(a) + t.balanceOf(b) + t.balanceOf(c) + t.balanceOf(creator) + t.balanceOf(address(L)), S * 1e18);
        assertEq(address(L).balance, 0);
        if (x + y + z > S) assertLt(t.balanceOf(address(L)), 4e18); // dust < revealers
    }
}
