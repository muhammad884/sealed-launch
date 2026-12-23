# Sealed-Launch

[![tests](https://github.com/muhammad884/sealed-launch/actions/workflows/test.yml/badge.svg)](https://github.com/muhammad884/sealed-launch/actions) [![openfour](https://github.com/muhammad884/sealed-launch/actions/workflows/openfour.yml/badge.svg)](https://github.com/muhammad884/sealed-launch/actions) [![openfour-fork](https://github.com/muhammad884/sealed-launch/actions/workflows/openfour-fork.yml/badge.svg)](https://github.com/muhammad884/sealed-launch/actions/workflows/openfour-fork.yml)

**Fairer token launches with sealed bids.** Bidders commit a hash of their amount, reveal it later, and tokens are split by public rules that anyone can recompute. Built for the BNB Privacy Hackathon, Four.meme / OpenFour track.

- **Live demo (browser simulation):** https://sealed-launch-eta.vercel.app
- **Real run on BSC testnet (chain ID 97), contract v2:** [SealedLaunch on BscScan](https://testnet.bscscan.com/address/0xd6e0e1a70f21fe736dab048707c8770d6d7b6a00)
- **Earlier v1 run (kept for history):** [v1 on BscScan](https://testnet.bscscan.com/address/0xac950ce10a280b11ac4a953c36f3ef1bf5c626c8)
- **Wallet app (BSC testnet):** https://sealed-launch-eta.vercel.app/app.html
- **Run driven from a phone wallet:** [SealedLaunch on BscScan](https://testnet.bscscan.com/address/0xdd42c3efb8586bd8275041e81d6ab6743a5eefcd)
- **License:** MIT
- **Status:** prototype. Testnet only. **Not audited.**

## The problem

On an open launch, bots and large wallets see what others buy and move first. Small buyers get worse prices and smaller allocations. Sealed-Launch hides each amount until everyone has committed, then settles all bids together.

**Target users:** token creators who want a launch that is harder to game, and buyers who want to know the rules cannot change mid-sale.

## How it works

1. **Commit.** Each bidder sends `hash(version, chainId, contract, wallet, amount, salt)` plus a fixed deposit. The amount stays hidden.
2. **Reveal.** After the commit window, bidders open their amount (up to the per-wallet `maxBid`) and pay `amount x price` in full.
3. **Settle.** After the reveal window anyone calls `settle()`. Deposits of bidders who never revealed are forfeited to the creator.
4. **Claim.** If total demand is above supply, each bidder gets `floor(amount x supply / totalDemand)`; otherwise they get what they asked for. The refund is `paid - cost + deposit`.
5. **Sweep.** Once every revealer has claimed, the creator can recover the rounding dust with `sweepDust()`.

Anyone can recompute the allocation from the public reveals. On chain, the contract checks each reveal against its commitment. The amount and salt remain hidden during the commit phase, but both become public when the bidder submits the reveal transaction.

## What changed in v2

| Change | Why |
|---|---|
| Each window must last at least 30 minutes (`MIN_WINDOW`) | Stops a creator from making the reveal window too short and keeping the deposits. |
| Per-wallet cap `maxBid` | Limits cheap demand inflation by a single wallet. |
| `claim()` never blocks the BNB refund | If the sale token refuses transfers, the tokens are recorded in `owed` and pulled later with `claimTokens()`. The bidder's BNB is not trapped. |
| `sweepDust()` | The creator can recover rounding dust after all revealers have claimed. |
| `fund()` checks the amount actually received | Rejects fee-on-transfer tokens. |
| `rulesHash` also covers the creator and `maxBid`; withdrawals emit events | Better public verification and tracking. |

The browser simulation was updated to match: exact integer maths (BigInt), the `maxBid` rule, a more honest verify page, and four extra tests.

## What is in this repo (and what is simulated)

| Part | What it is | Status |
|---|---|---|
| `index.html` | Browser **simulation** of the full flow with **demo data** (no chain, no real tokens). Includes 16 in-browser tests, a verify page and the threat model. | Working, deployed on Vercel |
| `app.html` | Wallet app: connects an EVM wallet on BSC testnet and calls the contract (commit, reveal, settle, claim). The salt is kept in the browser. | Used for one full run from a phone |
| `src/SealedLaunch.sol` | Solidity contract (v2) with the same logic. | Tested in CI (Foundry) and run on BSC testnet |
| `test/Mock.sol` | Open-mint ERC-20 used as the sale token. **Testnet only.** | Test helper |
| `scripts/` | Deploy and demo-run scripts (viem). | Used for the testnet run |
| `build/` | ABI and bytecode for the scripts, rebuilt by CI from the contract. | Generated |
| `deployments/` | Addresses and transaction hashes of the testnet runs. | Real data |

Everything the live site shows under "Demo" is synthetic. The **Testnet proof** page links to the real contract on BscScan.

## Testnet run (real, v2)

A script deployed the contract (5 transactions) and four **demo wallets controlled by one person** played the flow: 4 commits, 3 reveals, settle, 3 claims, creator withdraw and dust sweep (17 transactions). Windows: 40 minutes commit, 35 minutes reveal. Supply 1000, total demand 1500:

| Bidder | Demand | Allocated |
|---|---|---|
| Bob | 600 | 400 |
| Cara | 500 | 333 |
| Dan | 400 | 266 |
| Eli | committed, never revealed | 0 (deposit forfeited) |

After `sweepDust()`, the script read 0 tokens left in the contract. This shows the mechanism works. It does **not** show that independent users used it. Transaction hashes are in `deployments/demo-run-97.json`.

## Wallet app (real wallet, real contract)

`app.html` (live at https://sealed-launch-eta.vercel.app/app.html) talks to the contract directly from a wallet. There is no server. The builder ran a full launch from a phone with one MetaMask wallet on a separate v2 contract: commit 100 tokens, reveal, settle, claim ([BscScan](https://testnet.bscscan.com/address/0xdd42c3efb8586bd8275041e81d6ab6743a5eefcd)). Total demand was 100 tokens, below the supply of 1000. Addresses are in `deployments/wallet-launch-97.json`.

- This was **one wallet controlled by the builder**, not independent users.
- MetaMask may show a "continue at your own risk" warning for this new domain. The page asks the wallet to connect, switch to BSC testnet and send transactions to the launch contract. It does not request token approvals or arbitrary message/typed-data signatures. Transactions still require wallet approval and signing. The source is available in this repository. Use a testnet-only account.
- The page calls whatever contract address it is given. Only open `?launch=` links that you made yourself.

## Tests

- **In-browser (16):** wrong wallet, copied commitment, wrong launch ID, reveal before/after window, double reveal, wrong salt, wrong amount, over- and under-subscription with refund maths, wallet splitting (within 1 token of rounding), bid above the cap, zero or fractional amount, double commit, commit after the window, forfeited deposit. Run them on the live site under More > Tests.
- **Foundry (including fuzz tests; the CI log shows the exact count):** the same cases on the contract, plus payment checks, creator-only functions, a reentrancy attack on `claim`, an event check (commit emits no amount), conservation of tokens and BNB, the minimum windows, the bid cap, a token that blocks transfers, a fee-on-transfer token, window boundaries and the dust sweep. They run on every push in GitHub Actions (solc 0.8.28, EVM `paris`).

Reproduce:

```
curl -L https://foundry.paradigm.xyz | bash && foundryup
forge install foundry-rs/forge-std --no-git
forge test
```

## Deploy your own (BSC testnet only)

```
npm install
node scripts/keygen.mjs      # makes a testnet-only key in .env, prints the address
# send ~0.25 tBNB to that address
node scripts/deploy.mjs      # refuses any chain other than 97
node scripts/demo.mjs        # full flow with 4 demo wallets (about 75 minutes of waiting)
```

`COMMIT_SECONDS` must be at least 2000 and `REVEAL_SECONDS` at least 1900, because each window must last 30 minutes. `.env` is ignored by git. Never commit keys.

## Privacy model (short)

Hidden during commit: the amount and the salt. Public: wallet, commitment hash, timing, the fixed deposit. After reveal: every amount, total demand, allocations. **Never hidden:** wallet addresses and network metadata such as IP. Full detail in [docs/privacy-model.md](docs/privacy-model.md).

## Known limitations

- Commit-reveal hides amounts only until reveal. It does not stop all front-running, and a bidder who sees others' reveals can skip their own (the deposit discourages this but does not prevent it).
- No identity layer. Splitting money over wallets does not raise allocation, and `maxBid` is per wallet, so neither is full Sybil protection.
- Overbidding is still cheap: unfilled escrow is refunded, so the cost of inflating demand is mainly locked capital and the deposit. `maxBid` limits it per wallet but does not remove it. A price floor would help.
- The creator can bid from their own wallets and can set a very low price. Creators and tokens are not vetted.
- If the sale token blocks transfers, the bidder's BNB refund is safe, but the tokens stay in `owed` until the token allows transfers again. Tokens still need to be vetted.
- `sweepDust()` works only after every revealer has claimed. A revealer who never claims blocks it.
- The wallet app calls any contract address it is given, so a `?launch=` link from someone else could point to a hostile contract.
- The contract is unaudited and untested beyond the tests above and two testnet runs (the scripted demo and the wallet app run).
- The browser simulation and the contract use different hash functions (SHA-256 vs keccak256) with the same fields. They are not byte-identical.

## Misuse risks

A fair-looking launch mechanism can still front a bad token. Sealed bids do not judge the token, the team or the creator's own bids. Anyone building on this should add token checks, audits and disclosure.

## OpenFour / Four.meme integration

OpenFour is Four.Meme's modular launch engine: a launch is split into token, vault, curve, trade and migrate modules coordinated by a Core contract. **We have read the Developer Guide and written a design. Built so far: `src/SealedRail.sol` (the sealed-bid stage with a pluggable launcher, tested against a mock launcher), `src/SealedTradeModule.sol`, `src/SealedPresetValidator.sol` and `src/OpenFourLauncher.sol` (the adapter that calls OpenFour Core, tested only against a mock Core that follows the published interface), with OpenFour's public types vendored. Done on a local fork: a full launch through OpenFour's real Core (see below). Not done: registration on OpenFour's official Registry, a run on a public chain, an audit.** Nothing is deployed on a public chain and nothing is registered with OpenFour. The trade module and the validator also have OpenFour-tree versions in `openfour/`. They compile in OpenFour's official Hardhat starter (solc 0.8.24, viaIR) and pass 8 tests there, which use OpenFour's own mocks (`MockFourCore`, `CloneFactory`), not the real Core.

A manually run workflow, `openfour-fork`, goes one step further. It starts a local fork of BSC testnet, deploys a developer-owned OpenFour (Core, Registry, FeeRouter and the rest) on it with OpenFour's own `fork-deploy` toolkit, compiles `SealedRail`, `OpenFourLauncher`, `SealedTradeModule` and `SealedPresetValidator` in OpenFour's Hardhat starter, runs the unit tests, and runs OpenFour's register script for the Sealed preset on the fork's Registry. All of these steps pass. The workflow then runs a full launch (`openfour/sealed-flow.js`): two bidders commit 600 and 500 tokens against a supply of 1000, the rail settles, the launcher creates the token through Core with a request signed for the launcher, checks Core's own record of the new token, buys the whole sale with the raised BNB, the vault reaches OpenFour's Migrated phase, and both bidders claim their pro-rata tokens (545.45 and 454.54), which match the rail's own calculation. The output is recorded in [docs/openfour-fork-run.md](docs/openfour-fork-run.md).

This ran on a local fork of BSC testnet with a developer-owned OpenFour deployment: OpenFour's real Core, Registry and FeeRouter implementations behind proxies we own, and the deployer acting as the creation signer. It is **not** a run on a public chain, nothing is registered with OpenFour, and the contracts are unaudited.

Plan: a **rail** contract runs the sealed-bid stage, then creates the token through OpenFour Core on a Sealed preset and buys the sale with the money collected. Bidders then claim tokens pro-rata. New pieces: the rail, a trade module that lets only the rail buy, and a preset validator. The sale size is set from the real sealed demand. Full design, open questions and test plan: [docs/openfour-adapter.md](docs/openfour-adapter.md).

The local fork integration test is complete. Official registration of modules and presets is controlled by OpenFour and requires its review. The next steps are to submit the adapter for review and seek official registration, followed by a public testnet run.

## Next milestones

1. Independent security review.
2. Submit the OpenFour adapter ([docs/openfour-adapter.md](docs/openfour-adapter.md): rail, launcher, trade module, validator) to OpenFour for review, and run it on a public testnet against a developer-owned OpenFour set.
3. Price floor, minimum bid and creator-bid disclosure.
4. Let independent testers run the wallet app (so far only the builder has) and add WalletConnect.

## Prior work and credits

Commit-reveal is a well-known technique. This code was written for this hackathon, with AI assistance (Claude). Tests and the testnet runs are our own. Libraries: viem (scripts) and Foundry/forge-std (tests). The planned OpenFour integration pattern (a rail contract that creates the token through a preset and buys the sale with the raise) follows the approach documented by the PredictLaunch project; no code was copied from it. `src/OpenFourTypes.sol` and `src/IOpenFourPresetValidator.sol` are copied from OpenFour's public docs repository (MIT), and `src/SealedTradeModule.sol` follows the structure of its FairLaunchTradeModule reference.
