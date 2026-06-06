# zk-governance-proof-ledger

[![ci](https://github.com/mizcausevic-dev/zk-governance-proof-ledger/actions/workflows/ci.yml/badge.svg)](https://github.com/mizcausevic-dev/zk-governance-proof-ledger/actions/workflows/ci.yml)
[![pages](https://github.com/mizcausevic-dev/zk-governance-proof-ledger/actions/workflows/pages.yml/badge.svg)](https://github.com/mizcausevic-dev/zk-governance-proof-ledger/actions/workflows/pages.yml)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL%20v3-blue.svg)](LICENSE)

ZK Governance Proof Ledger is a practical governance proof surface for turning policy claims, signer coverage, attestation freshness, disclosure gaps, and constraint failures into board-readable proof posture.

The point is not to pretend every control belongs on-chain. The point is to show how privacy-preserving evidence, protocol governance, and executive decision surfaces can meet without leaking raw prompts, legal exhibits, or vendor questionnaires.

## Why this exists

- AI governance and trust-center evidence often need to prove coverage without exposing the underlying sensitive packet.
- Leadership needs proof posture that distinguishes attested, watch, and refresh lanes before the claim appears in a buyer or board narrative.
- Protocol-aligned work needs practical controls: signer coverage, freshness, disclosure map gaps, and constraint failures.

## What it ships

- TypeScript scoring library, tests, CLI, and static web ledger.
- Rust proof scoring primitive for attestation posture.
- Go proof scoring primitive for service-side governance checks.
- Synthetic fixtures, docs, screenshots, and GitHub Pages release rail.

## Routes

- `/` - static public ledger
- `/api/proofs` - JSON summary when run locally with Express

## Local run

```powershell
npm install
npm run verify
npm run prerender
npm run smoke
```

## CLI

```powershell
npm run demo
cargo test --manifest-path crates/zk-proof-ledger/Cargo.toml
go test ./go/...
```

## Screenshots

![ZK governance overview](screenshots/01-overview-proof.png)

![Proof lane evidence](screenshots/02-ledger-proof.png)

## Security

This repo uses synthetic proof data only. Do not commit real private prompts, questionnaires, legal exhibits, cryptographic private keys, signer secrets, wallet secrets, credentials, customer data, or production proof material.
