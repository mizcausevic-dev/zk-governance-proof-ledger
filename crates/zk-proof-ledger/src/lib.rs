use serde::{Deserialize, Serialize};

#[derive(Debug, Deserialize, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct RawProof {
    pub proof_id: String,
    pub domain: String,
    pub zk_proof_freshness_days: u32,
    pub signer_coverage_percent: f64,
    pub constraint_failure_count: u32,
    pub public_disclosure_gap_count: u32,
    pub critical_signer_drift: u32,
}

#[derive(Debug, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct ScoredProof {
    pub proof_id: String,
    pub domain: String,
    pub proof_risk_score: f64,
    pub posture: String,
}

pub fn score(proof: RawProof) -> ScoredProof {
    let risk = proof.zk_proof_freshness_days as f64 * 2.4
        + (95.0 - proof.signer_coverage_percent).max(0.0) * 1.5
        + proof.constraint_failure_count as f64 * 11.0
        + proof.public_disclosure_gap_count as f64 * 9.0
        + proof.critical_signer_drift as f64 * 16.0;
    let risk = risk.clamp(0.0, 100.0);
    let posture = if risk >= 62.0 {
        "refresh"
    } else if risk >= 32.0 {
        "watch"
    } else {
        "attested"
    };

    ScoredProof {
        proof_id: proof.proof_id,
        domain: proof.domain,
        proof_risk_score: (risk * 100.0).round() / 100.0,
        posture: posture.to_string(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn scores_refresh_proof() {
        let proof = RawProof {
            proof_id: "model-eval-attestation-proof".into(),
            domain: "Agent operations".into(),
            zk_proof_freshness_days: 12,
            signer_coverage_percent: 78.0,
            constraint_failure_count: 3,
            public_disclosure_gap_count: 2,
            critical_signer_drift: 1,
        };
        let scored = score(proof);
        assert_eq!(scored.posture, "refresh");
        assert!(scored.proof_risk_score > 70.0);
    }
}
