# Sealed-Launch

**Fairer token launches with sealed bids.** Bidders commit a hash of their amount, reveal it later, and tokens are split by public rules that anyone can recompute. Built for the BNB Privacy Hackathon, Four.meme / OpenFour track.

- **Live demo (browser simulation):** https://sealed-launch-eta.vercel.app
- **Real run on BSC testnet (chain ID 97):** [SealedLaunch on BscScan](https://testnet.bscscan.com/address/0xac950ce10a280b11ac4a953c36f3ef1bf5c626c8)
- **License:** MIT
- **Status:** prototype. Testnet only. **Not audited.**

## The problem

On an open launch, bots and large wallets see what others buy and move first. Small buyers get worse prices and smaller allocations. Sealed-Launch hides each amount until everyone has committed, then settles all bids together.

**Target users:** token creators who want a launch that is harder to game, and buyers who want to know the rules cannot change mid-sale.

## How it works

1. **Commit.** Each bidder sends `hash(version, chainId, contract, wallet, amount, salt)` plus a fixed deposit. The amount stays hidden.
2. **Reveal.** After the commit window, bidders open their amount and pay `amount x price` in full.
3. **Settle.** After the reveal window anyone calls `settle()`. Deposits of bidders who never revealed are forfeited to the creator.
4. **Claim.** If total demand is above supply, each bidder gets `floor(amount x supply / totalDemand)`; otherwise they get what they asked for. The refund is `paid - cost + deposit`.

Anyone can recompute every number from public data.

## What is in this repo (and what is simulated)

| Part | What it is | Status |
|---|---|---|
| `index.html` | Browser **simulation** of the full flow with **demo data** (no chain, no real tokens). Includes 12 in-browser tests, a verify page and the threat model. | Working, deployed on Vercel |
| `src/SealedLaunch.sol` | Solidity contract with the same logic. | Tested locally (27 Foundry tests) and run on BSC testnet |
| `test/Mock.sol` | Open-mint ERC-20 used as the sale token. **Testnet only.** | Test helper |
| `scripts/` | Deploy and demo-run scripts (viem). | Used for the testnet run |
| `deployments/` | Addresses and transaction hashes of the testnet run. | Real data |

Everything the live site shows under "Demo" is synthetic. The **Testnet proof** page links to the real contract on BscScan.

## Testnet run (real)

A script deployed the contract and four **demo wallets controlled by one person** played the flow: 4 commits, 3 reveals, settle, 3 claims, creator withdraw (13 transactions). Supply 1000, total demand 1500:

| Bidder | Demand | Allocated |
|---|---|---|
| Bob | 600 | 400 |
| Cara | 500 | 333 |
| Dan | 400 | 266 |
| Eli | committed, never revealed | 0 (deposit forfeited) |

The contract held 0 BNB afterwards. This shows the mechanism works. It does **not** show that independent users used it.

## Tests

- **In-browser (12):** wrong wallet, copied commitment, wrong launch ID, reveal before/after window, double reveal, wrong salt, wrong amount, over- and under-subscription with refund maths, wallet splitting (within 1 token of rounding), forfeited deposit. Run them on the live site under More > Tests.
- **Foundry (27, including a fuzz test):** the same cases on the contract, plus payment checks, creator-only functions, a reentrancy attack on `claim`, an event check (commit emits no amount) and conservation of tokens and BNB. Results were produced in the builder's environment with solc 0.8.28 and EVM `paris`.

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
# send ~0.2 tBNB to that address
node scripts/deploy.mjs      # refuses any chain other than 97
node scripts/demo.mjs        # full flow with 4 demo wallets
```

`.env` is ignored by git. Never commit keys.

## Privacy model (short)

Hidden during commit: the amount and the salt. Public: wallet, commitment hash, timing, the fixed deposit. After reveal: every amount, total demand, allocations. **Never hidden:** wallet addresses and network metadata such as IP. Full detail in [docs/privacy-model.md](docs/privacy-model.md).

## Known limitations

- Commit-reveal hides amounts only until reveal. It does not stop all front-running, and a bidder who sees others' reveals can skip their own (the deposit discourages this but does not prevent it).
- No identity layer. Splitting money over wallets does not raise allocation, but this is not full Sybil protection.
- The creator can bid from their own wallets and can set a very low price, which makes inflating demand cheap. Creators and tokens are not vetted.
- Rounding dust (less than one whole token per revealer) stays in the contract.
- The contract is unaudited and untested beyond the tests above and one testnet run.
- The browser simulation and the contract use different hash functions (SHA-256 vs keccak256) with the same fields. They are not byte-identical.

## Misuse risks

A fair-looking launch mechanism can still front a bad token. Sealed bids do not judge the token, the team or the creator's own bids. Anyone building on this should add token checks, audits and disclosure.

## OpenFour / Four.meme path (not integrated)

OpenFour Hub lets builders create custom launch mechanisms. **We have not integrated with it.** We have not read the Hub's contract interface yet. Plan: read the interfaces in the four-meme-community repositories, then wrap Sealed-Launch as a pre-launch allocation stage whose result seeds a Four.meme launch, followed by a security review.

## Next milestones

1. Read OpenFour Hub interfaces and write an adapter design.
2. Independent security review.
3. Connect the front end to the contract with a wallet.
4. Fixes for the limitations above (price floor, minimum bid, creator-bid disclosure).

## Prior work and credits

Commit-reveal is a well-known technique. This code was written for this hackathon, with AI assistance (Claude). Tests and the testnet run are our own. Libraries: viem (scripts) and Foundry/forge-std (tests).
