# My Web3 Dashboard

Read-only ABI parity dashboard and Reown AppKit wallet connection scaffold.

## Run locally

```sh
npm install
cp .env.example .env
npm run dev
```

The Reown Project ID is a public client identifier used by browser apps; it is not a wallet secret. `src/main.js` ships one as the page's default configuration, and `VITE_REOWN_PROJECT_ID` (from `.env` or from the GitHub Actions repository variable of the same name) overrides it at build time. Never put a seed phrase or private key in this repository.

The Reown project at https://dashboard.reown.com must list every origin the page is served from, or the connect modal refuses to open. Only the account that owns that project can change the list. This site is served from:

- `https://lmay05949-ops.github.io` (GitHub Pages, at the `/wayne-rock/` path)
- `http://localhost:5173` (Vite dev server)

## What the page represents

The ABI parity panels display the snapshot provided in the project conversation (block `26585274`, 2026-12-08 11:45 UTC). They are historical report data, not live RPC reads. The page labels them accordingly and does not infer unavailable lock data.

The supplied report says `abi/EWBMintingRightsVault.json` is actually an `EWBWhaleVault` interface, and that is now confirmed against the verified sources: the file holds the interface of `EWBWhaleVault` at `0x7048fDfA11f70B7f4cD08ba5e8F7F299DCb07529` (Sourcify matchId 51382923), while the target `0x2E4C26B33Ae96823e1C37cDbCB28dF0169A2738D` is `EWBMintingRightsVault` (matchId 47187606). That accounts for the result exactly: `LTV_STANDARD`, `LTV_RARE`, `LTV_EPIC`, `LTV_SUPER_RARE` and `paused()` are declared by both interfaces and answered at the target, while every revert is a whale-vault-only getter. The four ABIs are in `abi/`, each as Sourcify returns it for that address, with `abi/README.md` holding the addresses, match ids, wiring and compiler settings.

The minting-rights panel keeps three cases apart: the five constants that answered at the target address, the selectors that reverted because the supplied ABI describes a different interface, and the vault's own getters (`borrowUSDC`, `repayUSDC`, `autoRepay`, `getCredit`, `getAavePosition`, `vaultStats`, `whaleVault`) that were never queried — so its USDC debt, Aave position and lock state are unstated, not zero. A revert is reported as an interface mismatch, not as absent data, and no value is inferred for the unread getters. The panel also flags the reported LTV ladder: `LTV_SUPER_RARE` (2500 bps) sits below `LTV_EPIC` (3000 bps), while both credit bridges report `ltvBps()` 3000.

The fourth panel is the address, ABI and verification record, reachable from the footer link: the four contracts with exact-match verified sources and full addresses, the three addresses the report names without a verified source, the constructor wiring, the constants the sources hardcode (`BALLET_WALLET`, `USDC`, the Aave v3 Pool), and the files in `abi/`. It reads nothing live; it records what the verified sources say.

The wallet connection is configured for Ethereum Mainnet using Reown AppKit and the Ethers adapter. It does not submit transactions or request signing.

## Build

```sh
npm run build
```

Build output is written to `dist/`, which is what Pages serves. `vite.config.js` sets a relative base, so the same build works at the repository's Pages subpath (`/wayne-rock/`) and from any other directory.

## Deploy to GitHub Pages

`.github/workflows/deploy-pages.yml` runs on every push to `main` and on demand: it installs the dependencies, runs `npm run build`, uploads `dist/` as the Pages artifact and deploys it. It holds `contents: read`, `pages: write` and `id-token: write`, and its deploy job uses the `github-pages` environment.

One step is for the repository owner, once: Settings → Pages → Build and deployment → Source must be **GitHub Actions**. A workflow token cannot create the Pages site (the API answers `Resource not accessible by integration`), so the workflow does not try: it asks the API whether the site exists, and uploads and deploys only when it does; otherwise the run still passes with a notice naming that settings page. Once the source is set, the next push publishes the site at https://lmay05949-ops.github.io/wayne-rock/.

The repository has no `package-lock.json` yet, so the workflow runs `npm ci` when a lock file is present and `npm install` otherwise. Commit one (run `npm install` locally) to switch it to `npm ci`.

## Read-only wallet connection

AppKit is configured with `networks: [mainnet]` only, and the page reads the connected address and chain ID through `modal.getAccount('eip155')` and `modal.getChainId()` and nothing else: no signature is requested, no transaction is built and no key is held. A wallet on any chain other than Ethereum Mainnet (chain 1) is reported as a wrong network and no address is shown for it.
