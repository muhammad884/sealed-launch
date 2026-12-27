# Sealed-Launch

[![tests](https://github.com/muhammad884/sealed-launch/actions/workflows/test.yml/badge.svg)](https://github.com/muhammad884/sealed-launch/actions) [![openfour](https://github.com/muhammad884/sealed-launch/actions/workflows/openfour.yml/badge.svg)](https://github.com/muhammad884/sealed-launch/actions) [![openfour-fork](https://github.com/muhammad884/sealed-launch/actions/workflows/openfour-fork.yml/badge.svg)](https://github.com/muhammad884/sealed-launch/actions/workflows/openfour-fork.yml)

**Fairer token launches with sealed bids.** No one can size their bid after seeing yours while bidding is open. Bidders commit a hash of their amount, reveal it later, and tokens are split by public rules that anyone can recompute. Built for the BNB Privacy Hackathon, Four.meme / OpenFour track.

```mermaid
flowchart LR
  A[Commit: hash + deposit] --> B[Reveal: amount + payment] --> C[Settle: totals fixed] --> D[Claim: tokens + refund]
```

- **Live demo (browser simulation):** https://sealed-launch-eta.vercel.app
- **Wallet app (BSC testnet):** https://sealed-launch-eta.vercel.app/app.html
- **Real run on BSC testnet (chain ID 97), contract v2:** [SealedLaunch on BscScan](https://testnet.bscscan.com/address/0xd6e0e1a70f21fe736dab048707c8770d6d7b6a00)
- **Run driven from a phone wallet:** [SealedLaunch on BscScan](https://testnet.bscscan.com/address/0xdd42c3efb8586bd8275041e81d6ab6743a5eefcd)
- **Earlier v1 run (kept for history):** [v1 on BscScan](https://testnet.bscscan.com/address/0xac950ce10a280b11ac4a953c36f3ef1bf5c626c8)
- **Create your own test launch:** https://sealed-launch-eta.vercel.app/create.html
- **Private tickets (experimental, BSC testnet):** https://sealed-launch-eta.vercel.app/tickets/
- **License:** MIT
- **Status:** prototype. Testnet only. **Not audited.**

## The problem

On an open launch, bots and large wallets see what others buy and move first. Small buyers can get worse prices and smaller allocations.

Sealed-Launch hides each amount until the commit window closes. When a sale is oversubscribed, everyone's share depends on total demand. On an open sale, a large wallet can watch other bids and size its own to take a bigger share. Here it has to choose its amount without knowing the others.

**Target users:** token creators who want a launch that is harder to game, and buyers who want to know the rules cannot change mid-sale.

## How it works

1. **Commit.** Each bidder sends `hash(version, chainId, contract, wallet, amount, salt)` plus a fixed deposit. The amount stays hidden.
2. **Reveal.** After the commit window, bidders open their amount (up to the per-wallet `maxBid`) and pay `amount x price` in full.
3. **Settle.** After the reveal window anyone calls `settle()`. Deposits of bidders who never revealed are forfeited to the creator.
4. **Claim.** If total demand is above supply, each bidder gets a pro-rata share; otherwise they get what they asked for. Unspent BNB and the deposit are refunded.
5. **Sweep.** Once every revealer has claimed, the creator can recover the rounding dust with `sweepDust()`.

Anyone can recompute the allocation from the public reveals.

## What is in this repo

| Part | What it is | Status |
|---|---|---|
| `index.html` | Browser **simulation** with **demo data** (no chain, no real tokens). Includes 16 in-browser tests, a verify page and the threat model. | Deployed on Vercel |
| `app.html` | Wallet app for BSC testnet (commit, reveal, settle, claim). The salt is kept in the browser. | Used for one full run from a phone |
| `src/SealedLaunch.sol` | Standalone sale contract (v2). The token is escrowed before bidding. | Tested in CI and run on BSC testnet |
| `src/SealedRail.sol` | Sealed-bid stage that launches the token after bidding, through a launcher. | Tested in CI and on a local fork |
| `src/OpenFourLauncher.sol` | Adapter from the rail to OpenFour Core. | Unit tests in CI (mock Core) and a run on a local fork. |
| `src/SealedTradeModule.sol`, `src/SealedPresetValidator.sol` | Sealed preset for OpenFour. | Tested in CI. The local fork uses the OpenFour-tree copies in `openfour/`. |
| `scripts/`, `build/`, `deployments/` | Deploy and demo scripts, generated ABI and bytecode, testnet addresses and transaction hashes. | Used for the testnet runs |

`test/Mock.sol` is an open-mint ERC-20 for tests and testnet only. Everything the live site shows under "Demo" is synthetic.

## Testnet run (real, v2)

A script deployed the contract and four **demo wallets controlled by one person** played the flow: 4 commits, 3 reveals, settle, 3 claims, creator withdraw and dust sweep. Supply 1000, total demand 1500:

| Bidder | Demand | Allocated |
|---|---|---|
| Bob | 600 | 400 |
| Cara | 500 | 333 |
| Dan | 400 | 266 |
| Eli | committed, never revealed | 0 (deposit forfeited) |

This shows the mechanism works. It does **not** show that independent users used it. Transaction hashes are in `deployments/demo-run-97.json`.

The builder also ran one full launch from a phone with one MetaMask wallet: commit 100 tokens, reveal, settle, claim. Addresses are in `deployments/wallet-launch-97.json`. The app's salt handling was then changed so that a second Commit cannot overwrite a saved salt. The builder ran the new version on a fresh launch made with `create.html`: commit 100 tokens, reveal, settle, claim ([BscScan](https://testnet.bscscan.com/address/0x4662f6fD4b643006a669cBEdE49b0D40a4dDf138)). This was again one wallet, not independent users.

`create.html` creates a test launch from a phone wallet. It deploys a test token and a launch, then approves and funds it with that test token.

**Wallet requests.** Every transaction needs your approval and signature in the wallet.

- `app.html` (use an existing launch) connects the wallet, switches to BSC testnet and sends commit, reveal, settle and claim transactions. It does not request token approvals or message or typed-data signatures.
- `create.html` (make a test launch) sends five transactions: deploy a test token, mint it, deploy the launch, **approve** the launch to take that test token, and fund the launch.

MetaMask earlier showed a "Malicious site" alert for this domain; the builder reported it to Blockaid and the alert was removed. Always check what you are approving, and use a testnet-only account.

## OpenFour / Four.meme integration

The **rail** runs the sealed-bid stage, then the **launcher** creates the token through OpenFour Core on a Sealed preset and buys the whole sale with the money collected. A trade module lets only the launcher buy. Bidders claim pro-rata.

**Done:** a full launch through OpenFour's real Core, Registry and FeeRouter implementations on a **local fork** of BSC testnet, using a developer-owned deployment. Supply 1000, demand 1100: the bidders claimed 545.45 and 454.54 tokens and the rounding dust was swept. See the `openfour-fork` workflow and [docs/openfour-fork-run.md](docs/openfour-fork-run.md).

**Not done:** registration on OpenFour's official Registry, a run on a public chain, an audit. Design and open questions: [docs/openfour-adapter.md](docs/openfour-adapter.md).

Safety rules in the rail and launcher:

- The creator can withdraw forfeited deposits only after the launch happens, or if nobody revealed. If the launch fails, those deposits stay in the contract.
- If no launch happens within 3 days of the reveal window closing, revealers can take back their payment and deposit.
- The rail checks that the tokens really arrived before it accepts a launch.
- A token creation fee must be paid with extra BNB by whoever calls `finalize`. It cannot come out of the bidders' raise.
- The buy must spend at least `minSpendBps` of the raise (50% in the fork run). **The rest goes to the creator**, so bidders should read this value and the curve settings.

## Tests

- **In-browser (16):** run them on the live site under More > Tests.
- **Foundry:** 27 tests for `SealedLaunch`, 9 for its v2 rules, 18 for `SealedRail` and 14 for `OpenFourLauncher` with a mock Core (including fuzz tests), plus tests for the trade module and preset validator, and fuzz tests with 20 bidders for both sale contracts. They run on every push in GitHub Actions (solc 0.8.28, EVM `paris`). The last checked full run before the ticket contract had 89 tests passed and 0 failed; `SealedTickets` adds 10.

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

| Data | During commit | After the bidder reveals |
|---|---|---|
| Bid amount and salt | Hidden | Public |
| Wallet address, commitment hash, timing, fixed deposit | Public | Public |

The contracts do not hide network metadata such as your IP address. Payments, refunds and token claims are public. Sealed-Launch is **not** anonymous or fully private. Full detail in [docs/privacy-model.md](docs/privacy-model.md).

## Privacy V2 (experimental)

`zk/bid_proof` is a small Noir circuit. It proves that the amount inside a commitment is between 1 and `maxBid` without revealing it. The circuit uses its own Pedersen commitment, not the keccak256 commitment of the contracts. Its tests run in the `zk` GitHub Actions workflow.

It has no on-chain verifier and is **not** connected to the contracts or the frontend, so it gives users no privacy today. It does not hide BNB payments, refunds, token claims or transaction metadata.

### Private tickets (experimental prototype)

Everyone buys a ticket of the same price. Later an owner joins from another address with a ZK proof that does not say which ticket is theirs. A nullifier stops a ticket from being used twice, and the proof is bound to the receiving address.

**Built:** the circuit (`zk/ticket.nr`), the pool contract (`src/SealedTickets.sol`, 10 tests with a mock verifier) and, in the `zk` workflow, a Barretenberg verifier with a full deposit, join and claim test using a **real proof** on a local EVM. The verifier is 17,406 bytes. Verifying a proof costs about 2.5 million gas.

**Proof on a phone:** the [test page](https://sealed-launch-eta.vercel.app/prove/) made a proof in an Android browser in 13.6 seconds (92 seconds in total on a mobile connection, mostly loading) and checked it in the browser. It uses fixed test inputs, with no wallet and no transaction. This was one run on one phone.

**Public testnet run:** the builder used the [ticket app](https://sealed-launch-eta.vercel.app/tickets/) on a phone to create a pool, buy a ticket, post the root, join with a proof made on the phone, and claim ([pool on BscScan](https://testnet.bscscan.com/address/0x53bE53a764664897b29De14E14A90f638815a25E)). There was **one ticket and one wallet** for both buying and joining, so this shows that the flow works, not that it hid anyone.

**Not built:** a relayer. A safe one needs a funded signing key on a server, which this project does not run. It is separate from the V1 sale and adds no privacy to it.

**Limits:**

- The creator posts the Merkle root. A false root could add fake tickets or leave real ones out. The contract cannot detect this; the app has a button that rebuilds the root from the stored leaves, and it refuses to join on a mismatch.
- The contract now rejects nullifier values outside the proof field. The testnet pool above was deployed before this check.
- A ticket that never joins is not refunded once the root is posted.
- It only helps if many people use it. Funding trails, ticket counts and timing may still link wallets, and a relayer may see metadata.
- It has had no security review.

See [docs/privacy-v2.md](docs/privacy-v2.md).

## Known limitations

- Amounts are hidden only until reveal. A bidder who sees others' reveals can skip their own; the deposit discourages this but does not prevent it.
- No identity layer. `maxBid` is per wallet, so a large buyer can get around it with several wallets.
- Overbidding is cheap: unfilled payment is refunded, so the cost of inflating demand is mainly locked capital and the deposit. A price floor would help.
- The creator can bid from their own wallets and can set a very low price. Creators and tokens are not vetted.
- If the sale token blocks transfers, the BNB refund is still paid, but the tokens stay in `owed` until transfers work again.
- A revealer who never claims blocks `sweepDust()`. In `SealedLaunch` the creator also does not receive that bidder's payment.
- The wallet app calls any contract address it is given. Only open `?launch=` links that you made yourself.
- Windows have a 30 minute minimum but **no maximum**. A creator can set very distant end times and keep deposits locked for that long, so check the commit and reveal end times before you commit.
- The contracts are unaudited.
- The browser simulation uses SHA-256 and the contracts use keccak256, so they are not byte-identical.

## Misuse risks

A fair-looking launch mechanism can still front a bad token. Sealed bids do not judge the token, the team or the creator's own bids. Anyone building on this should add token checks, audits and disclosure.

## Next milestones

1. Let independent testers run the wallet app, and add WalletConnect.
2. Independent security review.
3. Submit the OpenFour adapter for review, then run it on a public testnet.
4. Price floor, minimum bid and creator-bid disclosure.

## Prior work and credits

Commit-reveal is a well-known technique. This code was written for this hackathon, with AI assistance (Claude). Tests and the testnet runs are our own. Libraries: viem (scripts) and Foundry/forge-std (tests). The rail pattern (a contract that creates the token through a preset and buys the sale with the raise) follows the approach documented by the PredictLaunch project; no code was copied from it. `src/OpenFourTypes.sol` and `src/IOpenFourPresetValidator.sol` are copied from OpenFour's public docs repository (MIT), and `src/SealedTradeModule.sol` follows the structure of its FairLaunchTradeModule reference.
