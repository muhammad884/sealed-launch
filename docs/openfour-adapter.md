# OpenFour adapter design (not implemented)

**Status: partly built.** `src/SealedRail.sol`, `src/SealedPresetValidator.sol`, `src/SealedTradeModule.sol` and `src/OpenFourLauncher.sol` are built and tested in CI. The full flow also ran on a local fork of BSC testnet with a developer-owned OpenFour deployment (workflow `openfour-fork`, script `openfour/sealed-flow.js`, output in `docs/openfour-fork-run.md`): the launcher created the token through the real Core, bought the whole sale with BNB, and the bidders claimed pro-rata. Nothing is deployed on a public chain or registered with OpenFour. It is based on the public OpenFour Developer Guide (four-meme-community/openfour-docs). Parts we have not confirmed are listed under "Open questions".

## 1. Goal

Use Sealed-Launch as the **allocation stage** of an OpenFour launch: bidders commit and reveal sealed bids, and the result decides how the OpenFour sale is created and who receives the tokens.

## 2. What OpenFour is (from the Developer Guide)

OpenFour splits a launch into modules that `OpenFourCore` coordinates:

| Slot | Role |
|---|---|
| Token | Initializes the token |
| Vault | Holds the quote asset and sale accounting |
| Curve | Pricing |
| Trade | Trading policy and fees (view-only) |
| Migrate | When and how the token graduates to a DEX |
| Custom data | Optional per-token state |

A Preset is a registered combination of these modules plus a validator that checks cross-module parameters. Registering modules and presets in the official Registry is done by OpenFour officials after review. Developers can test on a fork they own.

## 3. Why a "rail" contract

The Trade module is view-only, and per-user state belongs in the custom data module. Commit and reveal need to write state before any purchase happens, and Core only routes buy and sell calls. So sealed bidding cannot live inside the modules alone.

Instead, a separate contract (the **rail**) runs the sealed-bid stage, then creates the token through Core and buys the sale with the money it collected. The PredictLaunch project documents the same pattern for its own mechanic: a rail creates the token on a preset, buys the whole sale with the raise, and a trade module allows only the rail to buy. We follow that pattern. Our mechanic (sealed bids with pro-rata allocation) is different.

## 4. Proposed flow

1. **Commit.** As in v2: hash of (version, chain, contract, wallet, amount, salt) plus a fixed deposit. No tokens exist yet.
2. **Reveal.** The bidder opens the amount (up to `maxBid`) and pays `amount x price` in BNB.
3. **Settle.** Anyone calls `settle()` after the reveal window. The rail computes `sold = min(totalDemand, saleSupply)` and `raise = sold x price`.
4. **Finalize.** Anyone calls `finalize(data)` within three days of the reveal window, optionally sending extra BNB for the creation fee. The rail passes `data` (the signed creation request) and the raise to the **launcher**. The launcher calls `Core.createToken`, then reads Core's own record of the new token and stops unless it matches the pinned rules: creator, preset, total supply, sale size, quote asset, anti-sniper off, token name and symbol, and a trade module that lets only the launcher buy. It then calls `Core.buyByBudget` with the raise, forwards the tokens to the rail and sends any leftover BNB to the creator. Because the sale size equals what was actually demanded, the sale can sell out even when the launch was undersubscribed, which lets the normal OpenFour migration run.
5. **Claim.** When oversubscribed, a bidder receives `floor(amount x sold x 1e18 / totalDemand)` token base units and pays `ceil(amount x sold x price / totalDemand)`; otherwise the full amount at full price. The refund is `paid - cost + deposit`. Rounding favours the contract by a few wei, so it is never short (checked numerically over 200,000 random cases and by a fuzz test).

## 5. Module mapping

| Slot | Choice | New? |
|---|---|---|
| Token | Standard token module | Reuse |
| Vault | Standard vault | Reuse |
| Curve | Fixed-price curve (FairLaunch example) | Reuse |
| Trade | **SealedTradeModule**: only the rail may buy, no sells (returns `allowed = false` with a custom error) | New |
| Migrate | PancakeSwap V2 migration (FairLaunch example) | Reuse |
| Custom data | None | n/a |
| Validator | **SealedPresetValidator**: buyer = rail, `raiseAmount = saleAmount x price`, `saleAmount <= maxSupply`, sells disabled | New |

## 6. Changes from SealedLaunch v2

- `fund()` is removed. Tokens are created after the sealed stage.
- `claim()` pays tokens held by the rail after `finalize`.
- New `finalize(bytes data)`: the signed creation request depends on the sealed result, so it can only exist after settlement and is supplied by the caller. The launcher validates the outcome instead of trusting the input. Anyone can finalize, so the creator cannot stall.
- New **escape hatch**: if `finalize` has not succeeded within a fixed time after the reveal window, every revealer can reclaim `paid + deposit` in full. Bidder money can never be trapped by a failing Core call.
- `maxBid`, minimum windows and the pull-based token claim stay as in v2.

## 7. Open questions (to confirm before building)

1. (Resolved on the fork) The creation signature binds the caller address, so the request is signed for the launcher. Core accepted a contract as the creator. On OpenFour's official deployment the signing is done by OpenFour, which has still to be confirmed.
2. (Resolved on the fork) `buyByBudget` accepted native BNB with a WBNB quote asset; no wrapping was needed.
3. The size of the protocol fee. The published types show that a buy costs the curve quote plus fees paid by the trader, so the BNB the rail sends must cover both. The curve price must then be set below the sealed price by the fee margin, anti-sniper must be off, and any leftover BNB must go to the creator. This needs the fee rates and the exact `Core` interface.
4. Whether the FairLaunch curve and migrate modules can be reused without their own registration, or need a new key.
5. Token decimals and rounding when `sold` is not a whole multiple of the raise.

## 8. Test plan

1. **Unit tests with a mock Core** in Foundry, run in CI: allocation maths, finalize, escape hatch, reentrancy, conservation of BNB and tokens.
2. **Fork test** on a developer-owned OpenFour fork (using the Developer Guide's `developer/startup` scripts): register the preset, run commit, reveal, settle, finalize, claim.
3. **Submission** of the contracts and materials for OpenFour review. Official registration is theirs to grant.

## 9. Limits

- Unaudited. Testnet only.
- The launcher adapter receives the raise, so it must be the reviewed official one. The escape hatch covers a launcher that fails, not one that is malicious.
- Official registration and any production use depend on OpenFour review, not on us.
- The sealed stage hides amounts only until reveal; wallet addresses and timing are public.

## 10. Credits

The rail pattern (a contract that creates the token through a preset and buys the sale with the raise) is the approach documented by the PredictLaunch project for its prediction-market launches. We did not copy its code. Our contribution is the sealed-bid allocation.
