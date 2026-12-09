# Verified ABIs and addresses

Ethereum Mainnet (chain 1). Every JSON file in this directory is the contract's own
published ABI as Sourcify returns it, unedited:

```
GET https://sourcify.dev/server/v2/contract/1/<address>?fields=abi
```

Creation and runtime are both `exact_match` for all four, so the bytecode on chain was
compiled from the published source.

| Contract | Address | Match id | Verified | ABI file |
| --- | --- | --- | --- | --- |
| `EWBGorillaOracle` | `0x5a82a37899219f58cBd21D7F1873554eb5A21bEe` | 43136215 | 2026-07-31 | `abi/EWBGorillaOracle.json` |
| `EWBWhaleVault` | `0x7048fDfA11f70B7f4cD08ba5e8F7F299DCb07529` | 51382923 | 2026-09-20 | `abi/EWBWhaleVault.json` |
| `EWBMintingRightsVault` | `0x2E4C26B33Ae96823e1C37cDbCB28dF0169A2738D` | 47187606 | 2026-09-06 | `abi/EWBMintingRightsVault.json` |
| `EWBCreditBridge` | `0xb4145e014A8338531f136FE73ECFed0dd452BA57` | 51561995 | 2026-09-23 | `abi/EWBCreditBridge.json` |

Every page is also on Etherscan under the same address (`#code`, "Source Code Verified —
Exact Match"). Etherscan states **no contract security audit submitted** for any of them.

## Why the supplied minting-rights ABI failed

`abi/EWBMintingRightsVault.json` — the file name in the supplied report — holds the
`EWBWhaleVault` interface, which is the contract at `0x7048…07529`, not the one at
`0x2E4C…2738D`. That is the whole of the "5 of 22" result:

- Five selectors answered at `0x2E4C…2738D` because both interfaces declare them:
  `LTV_STANDARD()`, `LTV_RARE()`, `LTV_EPIC()`, `LTV_SUPER_RARE()` and `paused()`.
- The reverts are whale-vault-only getters, absent from the minting-rights interface:
  `lockCount()`, `totalLockedFaceETH()`, `TIER_FLOOR_*()`, `oracle()`, `tokenTiers(uint256)`,
  `calculateFaceValue(uint256[])`, `getLock(uint256)`, `getVaultStats()`,
  `lockMintingRights(uint256[],string,uint256)`, `isMintingRightLocked(uint256)`.

`owner()` and `PRECISION()` also exist in both, so a report querying them would find more
than five answers; the supplied run evidently did not include them.

## Wiring, as the sources and getters report it

```
EWBWhaleVault(0x7048…)          constructor(_oracle)        → oracle   0x5a82…
EWBMintingRightsVault(0x2E4C…)   constructor(_whaleVault)    → whaleVault 0x7048…
EWBCreditBridge(0xb414…)         constructor(_whaleVault,
                                             _deltaVault)   → whaleVault 0x2E4C…, deltaVault 0x173e…
```

So the bridge's `whaleVault()` is the **minting-rights vault**, one address away from the
whale vault itself. The report's labels follow the bridge's naming, which is why the two
roles read as one.

Hardcoded in the sources:

- `BALLET_WALLET` `0xc82A59594560A3010F336ebe2e9CC4794DCD46cf` — the value the report
  read as the oracle's `owner()`.
- `USDC` `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48` (6 decimals).
- Aave v3 Pool `0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2`.

## The ERC20 debt surface (minting-rights vault)

Read-only getters, all present in `abi/EWBMintingRightsVault.json`:

| Getter | Returns |
| --- | --- |
| `vaultStats()` | `borrowed`, `repaid`, `net`, `creditCount` — USDC, 6 decimals |
| `getCredit(uint256 creditId)` | `lockId`, `borrowed`, `creditLimit`, `borrowedAt`, `active` |
| `credits(uint256)` | the same five fields, keyed by credit id |
| `totalBorrowed()` / `totalRepaid()` | USDC totals |
| `getAavePosition()` | `totalCollateral`, `totalDebt`, `availableBorrows`, `healthFactor` |
| `lockToCredit(uint256 lockId)` | the credit id opened against a lock |
| `MIN_HEALTH_FACTOR()`, `LTV_*`, `PRECISION()`, `VARIABLE_RATE` | the position's limits |

Interest is whatever Aave accrues on `totalDebt`, so a debt figure is only accurate at the
block it was read in; `borrowedAt` in `getCredit` is the epoch second the credit opened.

## Addresses without a verified source

Reported by the snapshot, no ABI here:

- `0x173ee583c3263fBe41ac08B25484E9798102C12D` — the delta vault the bridge wires to.
- `0x7B9fe9a6965F6b4878821eE2bBeE84C641639A08` — a vault behind the second bridge.
- `0x6EF4276FC86d0Bf3DCC0321eeA18fbe6400e9D41` — its delta vault.
- `0x4e66693a…e64d58` — the second bridge; abbreviated in the report, so not resolvable
  from this repository.

## Compiler settings

`solc 0.8.19+commit.7dd6d404`, optimizer enabled with 200 runs, `viaIR` on, evmVersion
paris, bytecode hash ipfs, GPL-3.0 for all four contracts.

## Scope

An ABI and a verified source establish the interface and its logic. They do not establish
that the deployment is configured correctly, wired as intended, funded, or safe, and nothing
here is a live read: every call listed above is `view`/`constant`, so reading them needs no
signature and no transaction.
