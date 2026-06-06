import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderPage } from "../src/app.js";
import type { ProofInput } from "../src/index.js";

const input = JSON.parse(readFileSync("fixtures/zk-governance-ledger.json", "utf8")) as ProofInput;
mkdirSync("site", { recursive: true });
writeFileSync("site/index.html", renderPage(input));
writeFileSync("site/robots.txt", "User-agent: *\nAllow: /\n");
