import express from "express";
import { readFileSync } from "node:fs";
import { buildProofSummary, type ProofInput } from "./index.js";

export function renderPage(input: ProofInput): string {
  const summary = buildProofSummary(input);
  const cards = summary.findings
    .map(
      (proof) =>
        `<article class="proof ${proof.posture}"><span>${proof.posture}</span><h3>${proof.proofId}</h3><p>${proof.boardNarrative}</p><dl><div><dt>Risk</dt><dd>${proof.proofRiskScore}</dd></div><div><dt>Signer</dt><dd>${proof.signerCoveragePercent}%</dd></div><div><dt>Gaps</dt><dd>${proof.publicDisclosureGapCount}</dd></div></dl><strong>${proof.nextAction}</strong></article>`
    )
    .join("");

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>ZK Governance Proof Ledger</title><meta name="description" content="Practical zero-knowledge governance proof ledger for policy attestations, disclosure proofs, signer posture, and board-readable control evidence."/><style>:root{--bg:#050812;--panel:#0d1727;--text:#f4f1ea;--muted:#a8b3c7;--cyan:#25d7ef;--mint:#5ff0b6;--violet:#9d8cff;--line:rgba(98,238,219,.22)}*{box-sizing:border-box}body{margin:0;font-family:"Segoe UI",sans-serif;color:var(--text);background:radial-gradient(circle at 84% 8%,rgba(157,140,255,.2),transparent 31rem),radial-gradient(circle at 12% 12%,rgba(37,215,239,.13),transparent 30rem),var(--bg)}main{width:min(1180px,calc(100% - 40px));margin:0 auto;padding:56px 0}.hero{border:1px solid var(--line);border-radius:28px;padding:clamp(28px,5vw,64px);background:linear-gradient(135deg,rgba(13,23,39,.96),rgba(8,11,24,.92))}.eyebrow{color:var(--mint);font-family:Consolas,monospace;font-size:.78rem;letter-spacing:.18em;text-transform:uppercase}h1{max-width:1040px;margin:18px 0;font-size:clamp(3rem,8vw,7rem);line-height:.9;letter-spacing:-.075em}.lede{max-width:790px;color:var(--muted);font-size:1.25rem;line-height:1.7}.metrics,.grid{display:grid;gap:16px}.metrics{grid-template-columns:repeat(4,1fr);margin-top:34px}.metric,.proof{background:rgba(13,23,39,.9);border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:22px}.metric small,dt{color:var(--muted);text-transform:uppercase;letter-spacing:.12em;font-size:.75rem}.metric b{display:block;margin-top:10px;font-size:2rem}.grid{grid-template-columns:repeat(3,1fr);margin-top:22px}.proof{min-height:330px}.proof span{color:var(--cyan);font-family:Consolas,monospace;text-transform:uppercase;letter-spacing:.14em;font-size:.76rem}.proof.refresh{border-color:rgba(255,107,135,.42)}.proof.watch{border-color:rgba(255,209,102,.38)}h3{font-size:1.45rem;margin:14px 0 10px}p{color:var(--muted);line-height:1.6}dl{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0}dd{margin:5px 0 0;font-size:1.25rem;font-weight:800}.proof-pack{display:grid;grid-template-columns:1.05fr 1fr 1fr;gap:16px;margin-top:22px}.proof-card{background:linear-gradient(180deg,rgba(18,28,46,.94),rgba(10,16,28,.92));border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:22px;box-shadow:0 16px 42px rgba(0,0,0,.18)}.proof-card small{display:block;color:var(--cyan);font-family:Consolas,monospace;text-transform:uppercase;letter-spacing:.14em;font-size:.72rem;margin-bottom:10px}.proof-card h2{font-size:1.35rem;margin:0 0 10px;letter-spacing:-.03em}.proof-card p{margin:0;color:var(--muted);line-height:1.62}.proof-card ul{margin:0;padding-left:18px;color:var(--muted);line-height:1.75}.proof-card li::marker{color:var(--cyan)}@media(max-width:900px){.proof-pack{grid-template-columns:1fr}}footer{margin-top:34px;color:var(--muted);font-family:Consolas,monospace}@media(max-width:900px){.metrics,.grid,dl{grid-template-columns:1fr}}</style></head><body><main><section class="hero"><div class="eyebrow">Web3 and Governance / Rust + Go + TypeScript</div><h1>Governance proofs become useful before secrets become public.</h1><p class="lede">ZK Governance Proof Ledger turns policy claims, signer coverage, freshness, disclosure gaps, and constraint failures into practical board-readable proof posture without pretending every control belongs on-chain.</p><div class="metrics"><div class="metric"><small>Aggregate risk</small><b>${summary.aggregateProofRisk}</b></div><div class="metric"><small>Refresh proofs</small><b>${summary.refreshProofs}</b></div><div class="metric"><small>Proofs tracked</small><b>${summary.findings.length}</b></div><div class="metric"><small>Top proof</small><b>${summary.findings[0].proofId}</b></div></div></section><section class="grid">${cards}</section><section class="proof-pack" aria-label="Evidence and board pack">
      <article class="proof-card">
        <small>Evidence matrix</small>
        <h2>What leaders can inspect</h2>
        <p>Each lane keeps the source signal, owner, risk posture, and next decision in the same public proof surface instead of hiding the work in screenshots.</p>
      </article>
      <article class="proof-card">
        <small>Board pack builder</small>
        <h2>How the packet gets used</h2>
        <ul><li>Translate technical telemetry into decision language.</li><li>Separate watch, contain, and escalation posture.</li><li>Keep remediation evidence attached to accountable owners.</li></ul>
      </article>
      <article class="proof-card">
        <small>Public-demo boundary</small>
        <h2>What is intentionally synthetic</h2>
        <p>Demo fixtures are synthetic and credential-free; the pattern is reusable for real diligence packets without exposing customer or regulated data.</p>
      </article>
    </section>
    <section class="proof-pack" aria-label="Product depth and shared pattern">
      <article class="proof-card">
        <small>Product purpose</small>
        <h2>What this product does</h2>
        <p>A practical Web3 governance ledger for zero-knowledge and protocol programs where proof readiness, governance risk, disclosure posture, and implementation ownership need grounded evidence.</p>
      </article>
      <article class="proof-card">
        <small>Go-to-market lens</small>
        <h2>Why buyers would care</h2>
        <p>For protocol and platform buyers, the page avoids hype by tying ZK governance to operating controls, release readiness, and stakeholder confidence.</p>
      </article>
      <article class="proof-card">
        <small>Value architecture</small>
        <h2>How it turns into action</h2>
        <p>It turns protocol risk into a remediation sequence that can be understood by technical contributors, governance councils, and investors.</p>
      </article>
      <article class="proof-card">
        <small>Technical proof</small>
        <h2>How reviewers can trust it</h2>
        <p>The proof uses synthetic protocol lanes, typed scoring, route output, static Pages generation, and safe public artifacts.</p>
      </article>
      <article class="proof-card">
        <small>What these repos have in common</small>
        <h2>Platform complexity becomes board-ready operating proof.</h2>
        <p>Each repo names a buyer pain, exposes an evidence model, produces a reusable artifact, and keeps the public page safe with synthetic data instead of credentials or customer exports.</p>
      </article>
      <article class="proof-card">
        <small>Interlinks</small>
        <h2>Where this fits</h2>
        <p><a href="https://portfolio.kineticgain.com/">Portfolio</a> · <a href="https://kineticgain.com/">Kinetic Gain</a> · <a href="https://github.com/mizcausevic-dev/zk-governance-proof-ledger">GitHub</a></p>
      </article>
    </section><footer>Primary recommendation: ${summary.primaryRecommendation}</footer></main></body></html>`;
}

export function createApp() {
  const app = express();
  const input = JSON.parse(readFileSync("fixtures/zk-governance-ledger.json", "utf8")) as ProofInput;
  app.get("/", (_req, res) => res.type("html").send(renderPage(input)));
  app.get("/api/proofs", (_req, res) => res.json(buildProofSummary(input)));
  return app;
}

if (process.argv[1]?.endsWith("app.js")) {
  createApp().listen(4173, () => console.log("zk-governance-proof-ledger listening on http://localhost:4173"));
}
