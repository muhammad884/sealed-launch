// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "forge-std/Test.sol";
import "../src/SealedTickets.sol";
import "./Mock.sol";

/// Stand-in for the ZK verifier. These tests check the pool rules, NOT the proof system.
contract MockTicketVerifier is ITicketVerifier {
    bool public ok = true;
    bytes32 public lastRecipient;
    function setOk(bool v) external { ok = v; }
    function verify(bytes calldata, bytes32[] calldata inputs) external returns (bool) {
        lastRecipient = inputs[3];
        return ok;
    }
}

contract SealedTicketsTest is Test {
    uint256 constant SUPPLY = 1000e18;
    uint256 constant PRICE = 0.01 ether;
    address creator = address(0xC0FFEE);
    address buyer = address(0xB0B);
    address fresh = address(0xF1E54);

    MockTicketVerifier v;
    MockERC20 t;
    SealedTickets pool;

    function setUp() public {
        v = new MockTicketVerifier();
        t = new MockERC20();
        vm.startPrank(creator);
        pool = new SealedTickets(v, ITicketToken(address(t)), SUPPLY, PRICE, block.timestamp + 1 hours, 1 hours);
        t.mint(creator, SUPPLY);
        t.approve(address(pool), SUPPLY);
        pool.fund();
        vm.stopPrank();
        vm.deal(buyer, 1 ether);
    }

    function _deposit(uint256 n) internal {
        for (uint256 i = 0; i < n; i++) {
            vm.prank(buyer);
            pool.deposit{value: PRICE}(bytes32(i + 1));
        }
    }

    function _open(uint256 n) internal {
        _deposit(n);
        vm.warp(pool.depositEnd());
        vm.prank(creator);
        pool.postRoot(bytes32(uint256(123)));
    }

    function test_JoinThenClaimSplitsEqually() public {
        _open(2);
        pool.join("", bytes32(uint256(1)), fresh);
        pool.join("", bytes32(uint256(2)), buyer);
        assertEq(v.lastRecipient(), bytes32(uint256(uint160(buyer))));
        vm.warp(pool.joinEnd());
        pool.claim(fresh);
        pool.claim(buyer);
        assertEq(t.balanceOf(fresh), SUPPLY / 2);
        assertEq(t.balanceOf(buyer), SUPPLY / 2);
        vm.prank(creator);
        pool.withdraw();
        assertEq(creator.balance, 2 * PRICE);
    }

    function test_SameNullifierTwiceReverts() public {
        _open(2);
        pool.join("", bytes32(uint256(1)), fresh);
        vm.expectRevert(SealedTickets.NullifierUsed.selector);
        pool.join("", bytes32(uint256(1)), fresh);
    }

    function test_BadProofReverts() public {
        _open(1);
        v.setOk(false);
        vm.expectRevert(SealedTickets.BadProof.selector);
        pool.join("", bytes32(uint256(1)), fresh);
        assertEq(pool.joinCount(), 0);
    }

    function test_DepositRules() public {
        vm.startPrank(buyer);
        vm.expectRevert(SealedTickets.WrongPayment.selector);
        pool.deposit{value: PRICE - 1}(bytes32(uint256(1)));
        pool.deposit{value: PRICE}(bytes32(uint256(1)));
        vm.expectRevert(SealedTickets.LeafUsed.selector);
        pool.deposit{value: PRICE}(bytes32(uint256(1)));
        vm.stopPrank();
    }

    function test_OnlyCreatorPostsRoot() public {
        _deposit(1);
        vm.warp(pool.depositEnd());
        vm.expectRevert(SealedTickets.NotCreator.selector);
        pool.postRoot(bytes32(uint256(1)));
    }

    function test_RefundWhenNoRoot() public {
        _deposit(1);
        vm.warp(pool.depositEnd() + pool.ROOT_WINDOW());
        uint256 before = buyer.balance;
        pool.refund(0);
        assertEq(buyer.balance - before, PRICE);
        vm.expectRevert(SealedTickets.Nothing.selector);
        pool.refund(0);
        vm.prank(creator);
        pool.recoverTokens();
        assertEq(t.balanceOf(creator), SUPPLY);
    }

    function test_NoEarlyClaimOrWithdraw() public {
        _open(1);
        pool.join("", bytes32(uint256(1)), fresh);
        vm.expectRevert(SealedTickets.WrongPhase.selector);
        pool.claim(fresh);
        vm.expectRevert(SealedTickets.WrongPhase.selector);
        vm.prank(creator);
        pool.withdraw();
    }

    function test_RejectsValuesOutsideTheField() public {
        _open(1);
        uint256 field = pool.FIELD();
        vm.expectRevert(SealedTickets.BadParams.selector);
        pool.join("", bytes32(field + 1), fresh);
    }

    function test_ZeroRecipientReverts() public {
        _open(1);
        vm.expectRevert(SealedTickets.BadParams.selector);
        pool.join("", bytes32(uint256(1)), address(0));
    }

    function test_CannotClaimWithoutJoiningAndRootIsFinal() public {
        _open(2);
        vm.expectRevert(SealedTickets.WrongPhase.selector);
        vm.prank(creator);
        pool.postRoot(bytes32(uint256(5)));
        pool.join("", bytes32(uint256(1)), fresh);
        vm.warp(pool.joinEnd());
        vm.expectRevert(SealedTickets.Nothing.selector);
        pool.claim(address(0xBAD));
        pool.claim(fresh);
        vm.expectRevert(SealedTickets.Nothing.selector);
        pool.claim(fresh);
    }
}
