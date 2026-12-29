#!/usr/bin/env node
// Zero-dependency performance and adversarial-input smoke benchmark for slop.mjs.
//   node tools/bench.mjs [--json] [--limit 15000]
import { inspect } from "../skills/not-just-x/scripts/slop.mjs";

const args = process.argv.slice(2), json = args.includes("--json");
const limitAt = args.indexOf("--limit"), limit = limitAt >= 0 ? Number(args[limitAt + 1]) : 15000;
const words = (s) => s.split(/\s+/).filter(Boolean).length;
function repeatTo(sentence, target, countWords = words) {
  let out = "", n = 0;
  while (n < target) { out += sentence; n += countWords(sentence); }
  return out;
}
const cases = [
  { name: "en-100k", text: repeatTo("The team met on Monday to review the report. It was not just a plan, it was a promise. In today's world, we unlock seamless solutions. ", 100000), mode: "general" },
  { name: "id-100k", text: repeatTo("Kami bukan sekadar toko, tapi rumah kedua. Tim sudah rapat kemarin dan besok akan presentasi. ", 100000), mode: "general" },
  { name: "zh-100k", text: repeatTo("这不是简单的工具，而是一种全新的工作方式。团队今天讨论了报告，明天继续。", 100000, (s) => (s.match(/\p{Script=Han}/gu) ?? []).length), mode: "general" },
  { name: "en-code-100k", text: repeatTo("// Import the fs module and handle the error path for the config loader.\n// The worker retries once when the queue is empty.\n", 100000), mode: "code" },
  { name: "adversarial-punctuation", text: "It's not just " + "!?.,;:\"'()[]{}".repeat(12000) + " — dash dash dash".repeat(3000), mode: "general" },
  { name: "adversarial-markdown", text: repeatTo("> **bold** [link](https://example.com/a?b=1&c=2) — " + "`code` ".repeat(20) + "\n", 5000), mode: "general" },
  { name: "adversarial-one-line", text: "not just a shop, it's a movement. ".repeat(40000).replace(/\n/g, " "), mode: "content" },
];
const rows = [];
let failed = false;
for (const c of cases) {
  const t = performance.now();
  const r = inspect(c.text, { file: `${c.name}.md`, mode: c.mode });
  const ms = Math.round(performance.now() - t);
  if (ms > limit) failed = true;
  rows.push({ case: c.name, words: r.words, ms, score: r.score, findings: r.findings.length });
}
if (json) console.log(JSON.stringify({ limitMs: limit, rows }, null, 2));
else {
  console.log(`| Case | Words | Time (ms) | Score | Findings |\n|---|---|---|---|---|`);
  for (const r of rows) console.log(`| ${r.case} | ${r.words} | ${r.ms} | ${r.score ?? "-"} | ${r.findings} |`);
  console.log(`\nLimit: ${limit} ms per case.`);
}
if (failed) { console.error("benchmark exceeded the limit"); process.exit(1); }
