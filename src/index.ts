export interface GovernanceProof {
  proofId: string;
  domain: string;
  claim: string;
  zkProofFreshnessDays: number;
  signerCoveragePercent: number;
  constraintFailureCount: number;
  publicDisclosureGapCount: number;
  criticalSignerDrift: number;
  owner: string;
  nextAction: string;
}

export interface ProofInput {
  asOf: string;
  estate: string;
  proofs: GovernanceProof[];
}

export interface ProofFinding extends GovernanceProof {
  proofRiskScore: number;
  posture: "attested" | "watch" | "refresh";
  boardNarrative: string;
}

export interface ProofSummary {
  asOf: string;
  estate: string;
  aggregateProofRisk: number;
  refreshProofs: number;
  findings: ProofFinding[];
  primaryRecommendation: string;
}

const clamp = (value: number): number => Math.max(0, Math.min(100, value));
const round = (value: number): number => Math.round(value * 100) / 100;

export function scoreProof(proof: GovernanceProof): ProofFinding {
  const proofRiskScore = round(
    clamp(
      proof.zkProofFreshnessDays * 2.4 +
        Math.max(0, 95 - proof.signerCoveragePercent) * 1.5 +
        proof.constraintFailureCount * 11 +
        proof.publicDisclosureGapCount * 9 +
        proof.criticalSignerDrift * 16
    )
  );
  const posture = proofRiskScore >= 62 ? "refresh" : proofRiskScore >= 32 ? "watch" : "attested";
  const boardNarrative =
    posture === "refresh"
      ? `${proof.proofId} needs a refreshed attestation before leadership relies on the claim.`
      : posture === "watch"
        ? `${proof.proofId} remains usable with visible owner and disclosure-gap follow-up.`
        : `${proof.proofId} is attested and ready for board-readable reuse.`;

  return { ...proof, proofRiskScore, posture, boardNarrative };
}

export function buildProofSummary(input: ProofInput): ProofSummary {
  if (!input.proofs.length) {
    throw new Error("At least one governance proof is required.");
  }
  const findings = input.proofs.map(scoreProof).sort((a, b) => b.proofRiskScore - a.proofRiskScore);
  const aggregateProofRisk = round(findings.reduce((sum, proof) => sum + proof.proofRiskScore, 0) / findings.length);
  const refreshProofs = findings.filter((proof) => proof.posture === "refresh").length;
  const top = findings[0];
  return {
    asOf: input.asOf,
    estate: input.estate,
    aggregateProofRisk,
    refreshProofs,
    findings,
    primaryRecommendation: `${top.proofId}: ${top.nextAction}`
  };
}
