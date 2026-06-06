package proofledger

type Proof struct {
	ProofID                  string
	ZKProofFreshnessDays     int
	SignerCoveragePercent    float64
	ConstraintFailureCount   int
	PublicDisclosureGapCount int
	CriticalSignerDrift      int
}

type Finding struct {
	ProofID        string
	ProofRiskScore float64
	Posture        string
}

func Score(proof Proof) Finding {
	risk := float64(proof.ZKProofFreshnessDays)*2.4 +
		maxFloat(0, 95-proof.SignerCoveragePercent)*1.5 +
		float64(proof.ConstraintFailureCount)*11 +
		float64(proof.PublicDisclosureGapCount)*9 +
		float64(proof.CriticalSignerDrift)*16
	if risk > 100 {
		risk = 100
	}
	posture := "attested"
	if risk >= 62 {
		posture = "refresh"
	} else if risk >= 32 {
		posture = "watch"
	}
	return Finding{ProofID: proof.ProofID, ProofRiskScore: risk, Posture: posture}
}

func maxFloat(a float64, b float64) float64 {
	if a > b {
		return a
	}
	return b
}
