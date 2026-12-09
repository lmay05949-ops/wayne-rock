# My Web3 Dashboard

Read-only ABI parity dashboard and Reown AppKit wallet connection scaffold.

## Run locally

```sh
npm install
cp .env.example .env
npm run dev
```

The Reown Project ID is a public client identifier used by browser apps; it is not a wallet secret. Never put a seed phrase or private key in this repository. For deployment, configure `VITE_REOWN_PROJECT_ID` in the hosting provider's build environment.

## What the page represents

The ABI parity panels display the snapshot provided in the project conversation (block `26585274`, 2026-12-08 11:45 UTC). They are historical report data, not live RPC reads. The page labels them accordingly and does not infer unavailable lock data.

The supplied report says `abi/EWBMintingRightsVault.json` is actually an `EWBWhaleVault` interface. This starter repository did not contain the referenced ABI files or verified sources, so it intentionally does not invent a replacement ABI or claim that one has been verified. Import the verified minting-rights ABI/source before implementing live reads.

The wallet connection is configured for Ethereum Mainnet using Reown AppKit and the Ethers adapter. It does not submit transactions or request signing.

## Build

```sh
npm run build
```

Build output is written to `dist/`. Configure static hosting to serve that directory. GitHub Pages must be enabled for the repository before a hosted deployment can be published.
