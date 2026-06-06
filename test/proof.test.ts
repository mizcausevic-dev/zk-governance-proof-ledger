import { describe, expect, it } from "vitest";
import fixture from "../fixtures/zk-governance-ledger.json" with { type: "json" };
import { buildProofSummary, scoreProof, type ProofInput } from "../src/index.js";

describe("zk governance proof ledger", () => {
  it("prioritizes proofs that need refresh", () => {
    const summary = buildProofSummary(fixture as ProofInput);
    expect(summary.findings[0].proofId).toBe("model-eval-attestation-proof");
    expect(summary.refreshProofs).toBe(1);
  });

  it("increases risk with signer drift and disclosure gaps", () => {
    const base = (fixture as ProofInput).proofs[0];
    const clean = scoreProof(base);
    const degraded = scoreProof({ ...base, publicDisclosureGapCount: 3, criticalSignerDrift: 1 });
    expect(degraded.proofRiskScore).toBeGreaterThan(clean.proofRiskScore);
    expect(degraded.posture).toBe("refresh");
  });
});
