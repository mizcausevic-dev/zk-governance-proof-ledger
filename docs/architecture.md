# Architecture

ZK Governance Proof Ledger is intentionally small but multi-language:

- `fixtures/zk-governance-ledger.json` stores synthetic governance proof lanes.
- `src/index.ts` scores proof posture and produces the public summary.
- `src/app.ts` renders the static HTML surface and local Express route.
- `crates/zk-proof-ledger` provides a Rust proof-risk scoring primitive.
- `go/proofledger` provides a Go proof-risk scoring primitive.

The repo avoids production cryptography and production integrations. Real deployments would use audited proof systems, secret isolation, key rotation, signer review, disclosure governance, and formal legal/security review before any live attestation workflow.
