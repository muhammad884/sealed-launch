# Architecture

## Components

- **Browser simulation (`index.html`).** One static file, no dependencies. A small engine (`newLaunch`, `commit`, `reveal`, `settle`, `calc`) holds state in memory. Hashes use the browser's Web Crypto SHA-256 over fixed-width fields. Demo bidders are synthetic.
- **Contract (`src/SealedLaunch.sol`).** One contract per launch. No loops, so gas does not grow with the number of bidders. Pull payments only.
- **Scripts (`scripts/`).** viem scripts that deploy to BSC testnet and replay the flow with demo wallets. They refuse any chain ID other than 97.

This page describes `SealedLaunch`. The sealed rail and OpenFour launcher are described in [openfour-adapter.md](openfour-adapter.md).

## Contract lifecycle

```
deploy -> fund() -> commit window -> reveal window -> settle() -> claim() / withdraw
```

Phases come from `block.timestamp` against two immutable deadlines (`commitEnd`, `revealEnd`). There is no admin function that can change rules after deployment. `rulesHash` fixes version, chain, contract, token, supply, price, deposit and deadlines.

## Key functions

| Function | Who | Rule |
|---|---|---|
| `fund()` | creator, once | Escrows the full supply. Checks the balance arrived. |
| `commit(hash)` | anyone, before `commitEnd` | Exact fixed deposit, one commit per wallet. |
| `reveal(amount, salt)` | the committer, in the reveal window | Hash must match. Pays `amount x price` in full. |
| `settle()` | anyone, after `revealEnd` | Once. Forfeited deposits go to the creator balance. |
| `claim()` | revealed bidders | Tokens plus refund. Reentrancy-guarded, state set before transfers. |
| `withdrawUnsold()` | creator | Only tokens nobody demanded. |
| `withdrawCreator()` | creator | Proceeds from claims and forfeited deposits. |

## Allocation

```
if totalDemand <= supply:  allocation = amount
else:                      allocation = floor(amount * supply / totalDemand)
cost   = allocation * price
refund = amount * price - cost + deposit
```

All amounts are whole tokens; the contract moves `amount * 10**decimals`.

## Commitment

Contract: `keccak256(abi.encode("sealed-v2", chainid, address(this), wallet, amount, salt))`. Binding chain, contract and wallet stops a commitment being copied to another wallet, launch or chain. The salt is 32 random bytes.

## Testing layers

1. In-browser tests on the simulation engine.
2. Foundry tests on the contract, including fuzzing and a reentrancy attacker.
3. One real run on BSC testnet.
