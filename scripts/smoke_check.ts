import { readFileSync } from "node:fs";

const html = readFileSync("site/index.html", "utf8");
for (const marker of ["ZK Governance Proof Ledger", "Governance proofs become useful", "model-eval-attestation-proof", "subprocessor-boundary-proof"]) {
  if (!html.includes(marker)) {
    throw new Error(`Missing smoke marker: ${marker}`);
  }
}
console.log("smoke ok");
