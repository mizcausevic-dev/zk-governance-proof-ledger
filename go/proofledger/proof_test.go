package proofledger

import "testing"

func TestScoreRefreshProof(t *testing.T) {
	finding := Score(Proof{
		ProofID:                  "model-eval-attestation-proof",
		ZKProofFreshnessDays:     12,
		SignerCoveragePercent:    78,
		ConstraintFailureCount:   3,
		PublicDisclosureGapCount: 2,
		CriticalSignerDrift:      1,
	})
	if finding.Posture != "refresh" {
		t.Fatalf("expected refresh, got %s", finding.Posture)
	}
	if finding.ProofRiskScore <= 70 {
		t.Fatalf("expected high risk score, got %f", finding.ProofRiskScore)
	}
}
