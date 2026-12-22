# OpenFour fork run

This is the output of the last step of the `openfour-fork` workflow (run #7, GitHub Actions), copied from the CI log.
The step runs `openfour/sealed-flow.js` against a **developer-owned OpenFour deployment on a local fork of BSC testnet**.
OpenFour's real Core, Registry and FeeRouter implementations are reused from BSC testnet behind proxies we own, and the
deployer acts as the creation signer. Nothing here ran on a public chain.

## Output

```
=== Deploy the launcher and the rail
{
  launcher: '0x0CA523c045b5E761C804072eb3710316C1B907ff',
  rail: '0x940F98211Be6580270E3878e4BA79efBe8fdA29B',
  presetId: '1797973375050',
  quote: '0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd'
}

=== Fund two bidders and commit (600 and 500 tokens, supply 1000)

=== Skip to the reveal window, reveal, skip to the end, settle
{ totalDemand: '1100', sold: '1000' }

=== Build and sign the creation request (the caller is the launcher)

=== Precheck: can the launcher create the token through Core?
createToken precheck FAILED: {
  "message": "transaction from mismatch"
}

=== Finalize: launcher creates the token through Core and buys the whole sale
finalize precheck: OK
{
  token: '0xa8BF3A58eC30DB9720eAA8B2d12d085D198E6839',
  creator: '0x0CA523c045b5E761C804072eb3710316C1B907ff',
  exists: true,
  saleAmount: '1000000000000000000000',
  tokensReceivedByRail: '1000000000000000000000',
  vaultRemainingForSale: '0',
  vaultPhase: 3
}

=== Bidders claim
┌─────────┬───────┬─────────────────────────┬─────────────┐
│ (index) │ bid   │ tokens                  │ tokensWhole │
├─────────┼───────┼─────────────────────────┼─────────────┤
│ 0       │ '600' │ '545454545454545454545' │ '545'       │
│ 1       │ '500' │ '454545454545454545454' │ '454'       │
└─────────┴───────┴─────────────────────────┴─────────────┘

=== Creator sweeps rounding dust
dust swept

SEALED FLOW OK
```

## What it shows

- Total demand was 1100 against a supply of 1000, so the sale was oversubscribed and sized to 1000.
- Core accepted a **contract** (the launcher) as the token creator, with a creation request signed for the launcher.
- The launcher checked Core's own record of the new token (creator, preset, supply, sale size, quote asset, anti-sniper off, name and symbol, and a trade module that lets only the launcher buy) and then bought the whole sale with the raised BNB. `buyByBudget` accepted native BNB with a WBNB quote asset.
- The vault has nothing left for sale and is in phase 3, which is `Migrated` in OpenFour's phase enum.
- Both bidders claimed pro-rata tokens (545.45 and 454.54) that equal the rail's own calculation, and the total does not exceed the sale. One base unit of rounding dust was swept to the creator.

## About the line "createToken precheck FAILED"

That line comes from the script's own pre-check, which called Core with a `from` address that differs from the script's signer. The library rejects that before it reaches the chain (`transaction from mismatch`). It is a limit of the diagnostic, not of the flow: the next step, `finalize`, ran the same `createToken` call through the launcher and succeeded.

## What it does not show

- It is a local fork, not a public chain, and the deployer is the creation signer. On OpenFour's official deployment the signing is done by OpenFour.
- Nothing is registered with OpenFour's official Registry, and the contracts are unaudited.
- Only two bidders, both controlled by the script.
