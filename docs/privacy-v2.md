# Privacy V2: assessment and plan

**Status.** V1 is unchanged. A separate, unaudited prototype of Architecture B now exists: `zk/ticket.nr`, `src/SealedTickets.sol` and an app at `/tickets/`. It has one public BSC testnet run with one ticket and one wallet ([pool](https://testnet.bscscan.com/address/0x53bE53a764664897b29De14E14A90f638815a25E)), so it has not demonstrated privacy between users. There is no relayer, and the creator posts the Merkle root. The circuit in `zk/bid_proof` is not connected to anything.

## What V1 protects

| Data | Commit phase | After reveal |
|---|---|---|
| Bid amount | Hidden | Public |
| Salt | Hidden | Public (calldata) |
| Wallet, timing, deposit | Public | Public |
| Payment, refund, token claim | Not yet sent | Public, and each shows the amount |

V1 gives one property: nobody can size a bid after seeing other bids during the commit window. It gives no anonymity. An observer can link a wallet to its funding source, and the RPC provider can see the user's IP address. In the OpenFour path, `SealedRail` has the same public data. The token creation and the buy are public too, but they show only totals.

A bidder can also skip the reveal after seeing other reveals. The only cost is the deposit.

## Why a ZK proof alone is not enough

A proof can show that a hidden bid is valid. It does not hide the BNB sent, the refund or the tokens received. All of these must be hidden or made identical, otherwise the amount can be worked out. A proof also does not hide the sending address.

## Architecture A: hidden amounts with a coordinator

- Every bidder escrows the same maximum (`maxBid x price`), so the payment shows nothing.
- The bid amount is committed on chain and sent, encrypted, to a coordinator.
- The coordinator publishes total demand, a root of each bidder's allocation and refund, and a proof that they follow the rules.
- Claims use a nullifier so each result is used once.

**Limits:** the coordinator sees every bid and can stall, so a timeout refund is needed. Token claims and refunds stay public unless both go into a shielded system. Capital is locked at the maximum. This needs new contracts and custom circuits.

## Architecture B: equal tickets with unlinked participation

- A bid is a number of identical tickets with a fixed price.
- Ticket owners join a group in advance. They later take part from a fresh address with a membership proof (the Semaphore idea) and a nullifier.
- Allocation is public and simple: supply divided by the number of tickets, capped at one full ticket.

**Limits:** the deposit still shows how many tickets a wallet bought. Privacy depends on many people using equal tickets and on waiting between steps. A relayer is needed so the fresh address does not have to be funded by the old one, and someone must pay its gas. A per-person cap is not possible without identity. Pooled funds can be treated like a mixer, which carries legal risk.

## Recommendation

Architecture B is the more practical direction: no coordinator sees bids and the circuits are small. It hides **who** took part with which ticket, not the number of tickets in a sale. Architecture A matches "hidden amounts" better, but it needs trust in a coordinator and much more work.

## Tools

| Tool | Fit | Note |
|---|---|---|
| Noir + Barretenberg | Custom circuits with a readable language | Check verifier gas and phone proving time first |
| Circom + snarkjs | Mature, small proofs with Groth16 | Groth16 needs a trusted setup per circuit |
| Semaphore | Membership and nullifiers for B | Does not hide amounts or payments |
| Account abstraction / relayer | Sends without funding the fresh address | The operator sees metadata and pays or charges gas |

## Difficulty, cost and feasibility

Difficulty is high. The tools are free and testnet gas is free to obtain, but a relayer and an audit are real costs for any public use. One developer on Android can write code and run builds in GitHub Actions. Proving on a phone is unmeasured. A production system is not realistic without a cryptography review.

## Roadmap

1. **No contract changes:** explain in the app what becomes public, and remind users that the RPC provider sees their IP.
2. **First experiment:** one circuit proving knowledge of a commitment opening with `1 <= amount <= maxBid`, with its verifier tested in Foundry. Record gas and phone proving time. This alone adds no privacy to V1; it tests whether the tools are workable.
3. **If that works:** prototype B as separate new contracts on testnet.
4. **Postpone:** hidden allocation, shielded tokens, a production relayer and account abstraction.

**Avoid:** writing your own cryptography, and claiming anonymity from hashing or from ZK proofs alone.
