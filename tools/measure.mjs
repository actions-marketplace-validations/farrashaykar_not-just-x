#!/usr/bin/env node
// Measures every rule on human and machine texts, fits the slop score, and reports how well both hold on texts they have not seen.
//   node tools/measure.mjs            table per language
//   node tools/measure.mjs --write    also writes rules/weights.json and docs/evidence.md
// Texts are split by document: 60% to choose weights, 40% to report. Nothing in the report comes from the first part.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { RULES, inspect, score, signal } from "../skills/not-just-x/scripts/slop.mjs";

const ROOT = join(import.meta.dirname, ".."), MODE = { linkedin: "content", casual: "content", marketing_copy: "product", application_essay: "career", academic_essay: "academic", biomedical: "academic", "academic-arxiv": "academic", essay: "academic" };
export function load() {
  const out = [];
  for (const dir of ["data/texts", "data/cache"]) if (existsSync(join(ROOT, dir))) for (const f of readdirSync(join(ROOT, dir)).filter((x) => x.endsWith(".jsonl"))) for (const line of readFileSync(join(ROOT, dir, f), "utf8").split("\n")) if (line) out.push({ file: f, ...JSON.parse(line) });
  return out;
}
const half = (t) => parseInt(createHash("sha256").update(String(t.pair ?? t.title ?? t.id)).digest("hex").slice(0, 8), 16) % 10 < 6 ? "train" : "test";
const INTRO = `# Evidence for the rules and the score

Written by \`node tools/measure.mjs --write\`. Do not edit by hand. The texts are described in [data/README.md](../data/README.md).

How to read this:

- The score counts habits of machine text. It does not say who wrote a text. People write some of these habits too, and good machine text has few of them.
- The weights were chosen on 60% of the texts. The tables with thresholds use only the other 40%.
- The ratio says how much more often a rule fires in machine texts than in human texts. Below 1 the habit is more common in human text, and the rule then
  weighs nothing. It is still shown as a cliché if it makes a text worse for the reader.
- Rows by genre use all texts, so they are slightly flattering. Small groups are noisy.
- Machine texts here come from many models and simple prompts. A text that was prompted or edited with care will score lower.
`;
const sum = (a) => a.reduce((x, y) => x + y, 0), pct = (x) => `${(100 * x).toFixed(1)}%`;

// 95% interval of the ratio of two shares (log method), with half a hit added so that zero stays defined
function ratio(a, n, b, m) {
  const p = (a + 0.5) / (n + 1), q = (b + 0.5) / (m + 1), se = Math.sqrt(1 / (a + 0.5) - 1 / (n + 1) + 1 / (b + 0.5) - 1 / (m + 1)), r = p / q;
  return { ratio: r, low: r * Math.exp(-1.96 * se), high: r * Math.exp(1.96 * se) };
}
export function auc(human, ai) {
  const all = [...human.map((x) => [x, 0]), ...ai.map((x) => [x, 1])].sort((a, b) => a[0] - b[0]); let rank = 0, s = 0;
  for (let i = 0; i < all.length; ) { let j = i; while (j < all.length && all[j][0] === all[i][0]) j++; rank = (i + j + 1) / 2; for (let k = i; k < j; k++) if (all[k][1]) s += rank; i = j; }
  return (s - (ai.length * (ai.length + 1)) / 2) / (ai.length * human.length);
}
// Logistic regression with weights that cannot go below zero: a rule may add to the score, never lower it
function fit(rows, ids) {
  const w = Object.fromEntries(ids.map((i) => [i, 0.5])), n1 = rows.filter((r) => r.y).length, n0 = rows.length - n1; let bias = -2;
  for (let step = 0; step < 1500; step++) {
    const g = Object.fromEntries(ids.map((i) => [i, 0])); let gb = 0;
    for (const r of rows) { let z = bias; for (const [i, x] of r.x) z += w[i] * x; const e = (1 / (1 + Math.exp(-z)) - r.y) * (r.y ? 0.5 / n1 : 0.5 / n0); gb += e; for (const [i, x] of r.x) g[i] += e * x; }
    bias -= 2 * gb; for (const i of ids) w[i] = Math.max(0, w[i] - 2 * (g[i] + 0.002 * w[i]));
  }
  return { w, bias };
}

const isMain = process.argv[1]?.endsWith("measure.mjs");
if (isMain) {
  const texts = load().map((t) => ({ ...t, part: half(t), mode: MODE[t.genre] ?? "general" }));
  for (const t of texts) { const r = inspect(t.text, { mode: t.mode }); t.features = r.features; t.words = r.words; }
  const weights = { rules: {}, bias: {}, unmeasured: { 1: 0.2, 2: 0.6, 3: 1.5 } }, doc = [];
  for (const lang of ["en", "id", "zh", "ja", "ko", "fr"]) {
    const mine = texts.filter((t) => t.lang === lang), group = (label, part) => mine.filter((t) => t.label === label && (!part || t.part === part));
    const H = group("human"), A = group("ai"); if (!H.length || !A.length) continue;
    const table = RULES.filter((r) => !r.lang || r.lang === lang).map((r) => { const applies = (t) => !r.notIn?.includes(t.mode) && (!r.onlyIn || r.onlyIn.includes(t.mode)), h = H.filter(applies), a = A.filter(applies), hits = (l) => l.filter((t) => t.features[r.id]).length; return { id: r.id, h: h.length, a: a.length, hh: hits(h), ah: hits(a), ...ratio(hits(a), a.length, hits(h), h.length) }; }).filter((r) => r.h && r.a).sort((x, y) => y.ratio - x.ratio);
    const usable = table.filter((r) => r.hh + r.ah >= 8).map((r) => r.id);
    const rows = [...group("human", "train"), ...group("ai", "train")].map((t) => ({ y: t.label === "ai" ? 1 : 0, x: Object.entries(t.features).filter(([i]) => usable.includes(i)).map(([i, n]) => [i, signal(n, t.words)]) }));
    const { w, bias } = fit(rows, usable);
    weights.bias[lang] = Number(bias.toFixed(3)); for (const [i, x] of Object.entries(w)) weights.rules[i] = { ...weights.rules[i], [lang]: Number(x.toFixed(3)) };
    const z = (t) => score(t.features, { languages: [lang], words: t.words }, weights);
    const ht = group("human", "test"), at = group("ai", "test"), hs = ht.map(z), as = at.map(z);
    const cutAt = (fpr) => [...group("human", "train").map(z)].sort((x, y) => x - y)[Math.ceil((1 - fpr) * group("human", "train").length) - 1];
    const say = (s) => { console.log(s); doc.push(s); };
    say(`\n## ${{ en: "English", id: "Indonesian", zh: "Chinese", ja: "Japanese", ko: "Korean", fr: "French" }[lang] ?? lang}: ${H.length} human and ${A.length} machine texts\n`);
    say(`On the ${ht.length + at.length} texts kept apart: AUC ${auc(hs, as).toFixed(3)}.\n\n| Threshold set at | Score | Human texts above it | Machine texts above it |\n|---|---|---|---|`);
    for (const f of [0.05, 0.1]) { const c = cutAt(f); say(`| ${pct(f)} of the human training texts | ${c.toFixed(0)} | ${pct(sum(hs.map((x) => (x > c ? 1 : 0))) / hs.length)} | ${pct(sum(as.map((x) => (x > c ? 1 : 0))) / as.length)} |`); }
    say(`\n| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |\n|---|---|---|---|---|`);
    for (const r of table) say(`| ${r.id} | ${pct(r.hh / r.h)} | ${pct(r.ah / r.a)} | ${r.hh + r.ah < 8 ? "too rare" : `${r.ratio.toFixed(1)} (${r.low.toFixed(1)}-${r.high.toFixed(1)})`} | ${w[r.id] == null ? "default" : w[r.id].toFixed(2)} |`);
    say(`\n| Genre | Label | Texts | Median score | Above 60 |\n|---|---|---|---|---|`);
    const genres = {}; for (const t of mine) (genres[`${t.genre} | ${t.label}`] ??= []).push(z(t));
    for (const [g, s] of Object.entries(genres).sort()) if (s.length >= 10) say(`| ${g} | ${s.length} | ${[...s].sort((x, y) => x - y)[s.length >> 1].toFixed(0)} | ${pct(s.filter((x) => x > 60).length / s.length)} |`);
  }
  if (process.argv.includes("--write")) {
    writeFileSync(join(ROOT, "skills/not-just-x/rules/weights.json"), JSON.stringify(weights, null, 1) + "\n");
    writeFileSync(join(ROOT, "docs/evidence.md"), `${INTRO}\n${doc.join("\n").trim()}\n`);
  }
}
