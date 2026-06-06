import { readFileSync } from "node:fs";
import { buildProofSummary, type ProofInput } from "../src/index.js";

const input = JSON.parse(readFileSync("fixtures/zk-governance-ledger.json", "utf8")) as ProofInput;
const summary = buildProofSummary(input);
console.log(`estate=${summary.estate}`);
console.log(`risk=${summary.aggregateProofRisk}`);
console.log(`refresh=${summary.refreshProofs}`);
console.log(`recommendation=${summary.primaryRecommendation}`);
