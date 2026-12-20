// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "forge-std/Test.sol";
import "../src/SealedLaunch.sol";

contract V2Token {
    uint8 public decimals = 18;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    function mint(address to, uint256 a) external { balanceOf[to] += a; }
    function approve(address s, uint256 a) external returns (bool) { allowance[msg.sender][s] = a; return true; }
    function transfer(address to, uint256 a) public virtual returns (bool) {
        balanceOf[msg.sender] -= a; balanceOf[to] += a; return true;
    }
    function transferFrom(address f, address to, uint256 a) public virtual returns (bool) {
        allowance[f][msg.sender] -= a; balanceOf[f] -= a; balanceOf[to] += a; return true;
    }
}

/// transfer() can be switched off, like a pausable or blacklisting token
contract V2BlockableToken is V2Token {
    bool public blocked;
    function setBlocked(bool b) external { blocked = b; }
    function transfer(address to, uint256 a) public override returns (bool) {
        require(!blocked, "blocked");
        return super.transfer(to, a);
    }
}

/// takes a 1% fee on transferFrom
contract V2FeeToken is V2Token {
    function transferFrom(address f, address to, uint256 a) public override returns (bool) {
        allowance[f][msg.sender] -= a; balanceOf[f] -= a; balanceOf[to] += (a * 99) / 100; return true;
    }
}

contract SealedLaunchV2Test is Test {
    uint256 constant SUPPLY = 1000;
    uint256 constant PRICE = 0.01 ether;
    uint256 constant DEPOSIT = 0.1 ether;
    uint256 constant MAXBID = 800;
    bytes32 constant SA = keccak256("alice-salt");
    bytes32 constant SB = keccak256("bob-salt");

    address creator = address(0xC0FFEE);
    address alice = address(0xA11CE);
    address bob = address(0xB0B);

    function setUp() public {
        vm.deal(alice, 1000 ether);
        vm.deal(bob, 1000 ether);
    }

    function _params(address t, uint64 ce, uint64 re) internal pure returns (SealedLaunch.Params memory) {
        return SealedLaunch.Params(IERC20(t), SUPPLY, PRICE, DEPOSIT, MAXBID, ce, re);
    }

    function _launch(address t) internal returns (SealedLaunch s) {
        uint64 ce = uint64(block.timestamp + 1 hours);
        SealedLaunch.Params memory p = _params(t, ce, ce + 1 hours);
        vm.prank(creator);
        s = new SealedLaunch(p);
        V2Token(t).mint(creator, SUPPLY * 1e18);
        vm.startPrank(creator);
        V2Token(t).approve(address(s), type(uint256).max);
        s.fund();
        vm.stopPrank();
    }

    function _commit(SealedLaunch s, address who, uint256 amt, bytes32 salt) internal {
        bytes32 h = s.commitmentOf(who, amt, salt);
        vm.prank(who);
        s.commit{value: DEPOSIT}(h);
    }

    function _reveal(SealedLaunch s, address who, uint256 amt, bytes32 salt) internal {
        vm.prank(who);
        s.reveal{value: amt * PRICE}(amt, salt);
    }

    /// alice 600 + bob 500 = 1100 > 1000: alice gets 545, bob gets 454, dust 1
    function _runToSettled(SealedLaunch s) internal {
        _commit(s, alice, 600, SA);
        _commit(s, bob, 500, SB);
        vm.warp(s.commitEnd());
        _reveal(s, alice, 600, SA);
        _reveal(s, bob, 500, SB);
        vm.warp(s.revealEnd());
        s.settle();
    }

    function test_RevertShortCommitWindow() public {
        V2Token t = new V2Token();
        uint64 ce = uint64(block.timestamp + 10 minutes);
        SealedLaunch.Params memory p = _params(address(t), ce, ce + 1 hours);
        vm.expectRevert(SealedLaunch.BadParams.selector);
        new SealedLaunch(p);
    }

    function test_RevertShortRevealWindow() public {
        V2Token t = new V2Token();
        uint64 ce = uint64(block.timestamp + 1 hours);
        SealedLaunch.Params memory p = _params(address(t), ce, ce + 10 minutes);
        vm.expectRevert(SealedLaunch.BadParams.selector);
        new SealedLaunch(p);
    }

    function test_RevertBidAboveMax() public {
        V2Token t = new V2Token();
        SealedLaunch s = _launch(address(t));
        _commit(s, alice, 801, SA);
        vm.warp(s.commitEnd());
        vm.expectRevert(SealedLaunch.BidTooLarge.selector);
        _reveal(s, alice, 801, SA);
    }

    function test_WindowBoundaries() public {
        V2Token t = new V2Token();
        SealedLaunch s = _launch(address(t));
        _commit(s, alice, 100, SA);
        vm.warp(s.commitEnd());
        bytes32 h = s.commitmentOf(bob, 100, SB);
        vm.expectRevert(SealedLaunch.WrongPhase.selector);
        vm.prank(bob);
        s.commit{value: DEPOSIT}(h);
        _reveal(s, alice, 100, SA);
        vm.warp(s.revealEnd() - 1);
        vm.expectRevert(SealedLaunch.WrongPhase.selector);
        s.settle();
        vm.warp(s.revealEnd());
        s.settle();
    }

    function test_ClaimSurvivesBlockedToken() public {
        V2BlockableToken t = new V2BlockableToken();
        SealedLaunch s = _launch(address(t));
        _runToSettled(s);
        t.setBlocked(true);

        uint256 before = alice.balance;
        vm.prank(alice);
        s.claim(); // must not revert even though the token blocks transfers
        assertEq(alice.balance - before, 55 * PRICE + DEPOSIT);
        assertEq(t.balanceOf(alice), 0);
        assertEq(s.owed(alice), 545e18);

        vm.expectRevert();
        vm.prank(alice);
        s.claimTokens(); // still blocked

        t.setBlocked(false);
        vm.prank(alice);
        s.claimTokens();
        assertEq(t.balanceOf(alice), 545e18);
        assertEq(s.owed(alice), 0);
        assertEq(s.tokensOwed(), 0);
    }

    function test_SweepDustAfterAllClaims() public {
        V2Token t = new V2Token();
        SealedLaunch s = _launch(address(t));
        _runToSettled(s);

        vm.prank(alice);
        s.claim();
        vm.expectRevert(SealedLaunch.WrongPhase.selector);
        vm.prank(creator);
        s.sweepDust(); // bob has not claimed yet

        vm.prank(bob);
        s.claim();
        vm.prank(creator);
        s.sweepDust();
        assertEq(t.balanceOf(creator), 1e18); // 1000 - 545 - 454 = 1 token of dust
        assertEq(t.balanceOf(address(s)), 0);

        vm.prank(creator);
        s.withdrawCreator();
        assertEq(address(s).balance, 0);
    }

    function test_FundRejectsFeeToken() public {
        V2FeeToken t = new V2FeeToken();
        uint64 ce = uint64(block.timestamp + 1 hours);
        SealedLaunch.Params memory p = _params(address(t), ce, ce + 1 hours);
        vm.prank(creator);
        SealedLaunch s = new SealedLaunch(p);
        t.mint(creator, SUPPLY * 1e18);
        vm.startPrank(creator);
        t.approve(address(s), type(uint256).max);
        vm.expectRevert(SealedLaunch.TokenTransferFailed.selector);
        s.fund();
        vm.stopPrank();
    }

    function test_NonRevealerDepositGoesToCreator() public {
        V2Token t = new V2Token();
        SealedLaunch s = _launch(address(t));
        _commit(s, alice, 100, SA);
        _commit(s, bob, 100, SB);
        vm.warp(s.commitEnd());
        _reveal(s, alice, 100, SA);
        vm.warp(s.revealEnd());
        s.settle();
        assertEq(s.creatorBalance(), DEPOSIT);
    }

    /// Every wei and every token is accounted for, for any two valid bids.
    function testFuzz_Conservation(uint256 a, uint256 b) public {
        a = bound(a, 1, MAXBID);
        b = bound(b, 1, MAXBID);
        V2Token t = new V2Token();
        SealedLaunch s = _launch(address(t));
        _commit(s, alice, a, SA);
        _commit(s, bob, b, SB);
        vm.warp(s.commitEnd());
        _reveal(s, alice, a, SA);
        _reveal(s, bob, b, SB);
        vm.warp(s.revealEnd());
        s.settle();
        vm.prank(alice);
        s.claim();
        vm.prank(bob);
        s.claim();
        vm.startPrank(creator);
        s.withdrawCreator();
        if (t.balanceOf(address(s)) > 0) s.sweepDust();
        vm.stopPrank();
        assertEq(address(s).balance, 0);
        assertEq(t.balanceOf(address(s)), 0);
        assertEq(t.balanceOf(alice) + t.balanceOf(bob) + t.balanceOf(creator), SUPPLY * 1e18);
    }
}
