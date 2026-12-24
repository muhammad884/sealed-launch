# Privacy model

## Who can see what

| Stage | Hidden | Public |
|---|---|---|
| Commit | Amount, salt | Wallet, commitment hash, block time, fixed deposit |
| Reveal | Other bidders' unrevealed amounts | The revealed amount (calldata and `Revealed` event) and the salt (calldata) |
| After settle | Nothing | Total demand, every allocation and refund, forfeited deposits |
| Always | Nothing | Wallet addresses. The RPC provider and network can see IP addresses. |

On the contract, `bids(wallet)` shows only the hash until a bidder reveals. The `Committed` event carries no amount.

## Threats and what we do

| Threat | Mitigation | Remaining risk |
|---|---|---|
| Copying someone's commitment | Hash binds wallet, contract, chain and version | None known |
| Guessing amounts from the hash | 32-byte random salt | Losing the salt means losing the deposit |
| Front-running | Amounts hidden before reveal | Timing and addresses are public; bidders can watch others' reveals |
| Skipping reveal to avoid a bad outcome | Deposit is forfeited | Cannot be fully prevented |
| Inflating demand for free | Full payment at reveal | Cheap if the creator sets a tiny price |
| Splitting money over wallets | Pro-rata maths: no advantage below the cap | Several wallets get around `maxBid`; no identity layer |
| Creator changing rules | Rules are immutable constructor arguments and hashed | The browser simulation cannot prove immutability |
| Creator bidding in their own sale | Not prevented | Should be disclosed by the creator |
| Reentrancy | Guard plus checks-effects-interactions | Tested only with one attacker contract |

## Not protected

Identity, IP addresses, wallet linkability, and the amounts after reveal. This is not a private-payments system.
