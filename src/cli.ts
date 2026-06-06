import { readFileSync } from "node:fs";
import { buildProofSummary, type ProofInput } from "./index.js";

const inputPath = process.argv[2] ?? "fixtures/zk-governance-ledger.json";
const input = JSON.parse(readFileSync(inputPath, "utf8")) as ProofInput;
console.log(JSON.stringify(buildProofSummary(input), null, 2));
