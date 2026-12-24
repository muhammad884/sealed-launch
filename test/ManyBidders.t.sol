// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import "forge-std/Test.sol";
import "../src/SealedLaunch.sol";
import "../src/SealedRail.sol";
import "./Mock.sol";

/// Mints the whole sale to the rail. Stands in for the real launcher.
contract ManyLauncher is ILauncher {
    MockERC20 public token = new MockERC20();
    function launch(uint256 saleAmount, bytes calldata) external payable returns (address, uint256) {
        token.mint(msg.sender, saleAmount * 1e18);
        return (address(token), saleAmount * 1e18);
    }
}

/// 20 bidders with random amounts, every fifth one never reveals.
contract ManyBiddersTest is Test {
    uint256 constant N = 20;
    uint256 constant SUPPLY = 1000;
    uint256 constant PRICE = 0.001 ether;
    uint256 constant DEPOSIT = 0.01 ether;
    bytes32 constant SALT = keccak256("salt");
    address creator = address(0xC0FFEE);

    function _who(uint256 i) internal pure returns (address) { return address(uint160(0x10000 + i)); }

    /// `cap` 40 gives an undersubscribed sale, 1000 an oversubscribed one (almost always).
    function _amount(uint256 seed, uint256 i, uint256 cap) internal pure returns (uint256) {
        return (uint256(keccak256(abi.encode(seed, i))) % cap) + 1;
    }

    function testFuzz_ManyBidders_Launch(uint256 seed, bool small) public {
        uint256 cap = small ? 40 : SUPPLY;
        MockERC20 t = new MockERC20();
        uint64 ce = uint64(block.timestamp + 1 hours);
        vm.startPrank(creator);
        SealedLaunch s = new SealedLaunch(SealedLaunch.Params(IERC20(address(t)), SUPPLY, PRICE, DEPOSIT, SUPPLY, ce, ce + 1 hours));
        t.mint(creator, SUPPLY * 1e18);
        t.approve(address(s), SUPPLY * 1e18);
        s.fund();
        vm.stopPrank();

        for (uint256 i = 0; i < N; i++) {
            vm.deal(_who(i), 10 ether);
            bytes32 h = s.commitmentOf(_who(i), _amount(seed, i, cap), SALT);
            vm.prank(_who(i));
            s.commit{value: DEPOSIT}(h);
        }
        vm.warp(ce);
        for (uint256 i = 0; i < N; i++) {
            if (i % 5 == 0) continue;
            uint256 a = _amount(seed, i, cap);
            vm.prank(_who(i));
            s.reveal{value: a * PRICE}(a, SALT);
        }
        vm.warp(ce + 1 hours);
        s.settle();

        uint256 total;
        for (uint256 i = 0; i < N; i++) {
            if (i % 5 == 0) continue;
            vm.prank(_who(i));
            s.claim();
            total += t.balanceOf(_who(i));
        }
        assertLe(total, SUPPLY * 1e18);

        vm.startPrank(creator);
        s.withdrawCreator();
        if (t.balanceOf(address(s)) > 0) s.sweepDust();
        vm.stopPrank();
        assertEq(address(s).balance, 0);
        assertEq(total + t.balanceOf(creator), SUPPLY * 1e18);
    }

    function testFuzz_ManyBidders_Rail(uint256 seed, bool small) public {
        uint256 cap = small ? 40 : SUPPLY;
        ManyLauncher l = new ManyLauncher();
        uint64 ce = uint64(block.timestamp + 1 hours);
        vm.prank(creator);
        SealedRail r = new SealedRail(SealedRail.Params(ILauncher(address(l)), SUPPLY, PRICE, DEPOSIT, SUPPLY, ce, ce + 1 hours));

        for (uint256 i = 0; i < N; i++) {
            vm.deal(_who(i), 10 ether);
            bytes32 h = r.commitmentOf(_who(i), _amount(seed, i, cap), SALT);
            vm.prank(_who(i));
            r.commit{value: DEPOSIT}(h);
        }
        vm.warp(ce);
        for (uint256 i = 0; i < N; i++) {
            if (i % 5 == 0) continue;
            uint256 a = _amount(seed, i, cap);
            vm.prank(_who(i));
            r.reveal{value: a * PRICE}(a, SALT);
        }
        vm.warp(ce + 1 hours);
        r.settle();
        r.finalize("");

        MockERC20 t = l.token();
        uint256 total;
        for (uint256 i = 0; i < N; i++) {
            if (i % 5 == 0) continue;
            vm.prank(_who(i));
            r.claim();
            total += t.balanceOf(_who(i));
        }
        assertLe(total, r.sold() * 1e18);

        vm.startPrank(creator);
        r.withdrawCreator();
        if (t.balanceOf(address(r)) > 0) r.sweepDust();
        vm.stopPrank();
        assertLe(address(r).balance, N); // only rounding wei remain
        assertEq(total + t.balanceOf(creator), r.sold() * 1e18);
    }
}
