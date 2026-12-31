#!/usr/bin/env node
// Turns the JSON of an evaluation run into a table per language and purpose, and lists every check that failed.
//   node evals/summary.mjs evals/results/latest.json [more.json] [--answers] [--against evals/baseline.json] [--save evals/baseline.json]
// --save keeps the pass rate of every check. --against compares with it, and the command fails if something that used to pass is now worse.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import behaviour from "./cases/behaviour.mjs";
import trigger from "./cases/trigger.mjs";

const INFO = new Map([...trigger.map((c) => [`trigger-${c.fires ? "yes" : "no"}-${c.name}`, { lang: c.lang, about: c.fires ? "trigger: should start" : "trigger: should stay quiet" }]), ...behaviour.map((c) => [c.name, { lang: c.lang, about: c.about, judge: c.judge, keep: c.keep, drop: c.drop }])]);
const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}% (${a}/${b})` : "-"), NAMES = { en: "English", id: "Indonesian", zh: "Chinese (beta)", ja: "Japanese (beta)", ko: "Korean (beta)", fr: "French (beta)" };
const say = (c, name) => { const [kind, n] = name.split("-"), i = INFO.get(c); return kind === "drop" ? `none of ${i?.drop?.join(", ")}` : { keep: i?.keep, judge: i?.judge }[kind]?.[n - 1] ?? name; };

// A run that broke off proves nothing. Without this rule it would pass, because none of its checks failed.
// The only exception is a trigger case that reaches its short turn limit: whether the skill started is known by then.
const unfinished = (r) => (r.error && !/maximum number of turns/.test(r.error)) || !r.graders.length || r.graders.some((g) => /grader threw/.test(g.explanation ?? ""));

export function summary(cases) {
  const rows = {}, failed = [], other = []; let broken = 0;
  for (const c of cases) {
    const i = INFO.get(c.name); if (!i) continue;
    for (const [arm, runs] of Object.entries(c.arms)) for (const r of runs) {
      if (!r) continue;
      if (unfinished(r)) { broken++; other.push(`${c.name} (${arm}) did not finish and is not counted: ${String(r.error ?? r.graders.find((g) => /grader threw/.test(g.explanation ?? ""))?.explanation ?? "nothing was graded").slice(0, 120)}`); continue; }
      const checks = r.graders.filter((g) => g.name !== "used"), row = ((rows[i.lang] ??= {})[i.about] ??= {}), t = (row[arm] ??= { runs: 0, clean: 0, checks: 0, passed: 0, cost: 0 });
      t.runs++; t.cost += r.costUsd ?? 0; t.checks += checks.length; t.passed += checks.filter((g) => g.passed).length; if (checks.every((g) => g.passed)) t.clean++;
      if (arm === "with") { for (const g of checks) if (!g.passed) failed.push({ c: c.name, check: say(c.name, g.name), why: String(g.explanation ?? "").replace(/\s+/g, " ").slice(0, 260) }); if (r.graders.some((g) => g.name === "used" && !g.passed)) other.push(`${c.name}: the skill was not started`); }
    }
  }
  const out = [];
  for (const [lang, list] of Object.entries(rows).sort()) {
    const both = Object.values(list).some((x) => x.without);
    out.push(`### ${NAMES[lang]}`, "", `| Purpose | Runs with every check passed${both ? " | Without the skill" : ""} | Checks passed${both ? " | Without the skill" : ""} |`, `|---|---|---|${both ? "---|---|" : ""}`);
    const total = {}; const cell = (x, a, b) => (x ? pct(x[a], x[b]) : "-");
    for (const [about, r] of Object.entries(list).sort()) { for (const [arm, t] of Object.entries(r)) { const s = (total[arm] ??= { runs: 0, clean: 0, checks: 0, passed: 0 }); for (const k of Object.keys(s)) s[k] += t[k]; } out.push(`| ${about} | ${cell(r.with, "clean", "runs")}${both ? ` | ${cell(r.without, "clean", "runs")}` : ""} | ${cell(r.with, "passed", "checks")}${both ? ` | ${cell(r.without, "passed", "checks")}` : ""} |`); }
    out.push(`| **All** | ${cell(total.with, "clean", "runs")}${both ? ` | ${cell(total.without, "clean", "runs")}` : ""} | ${cell(total.with, "passed", "checks")}${both ? ` | ${cell(total.without, "passed", "checks")}` : ""} |`, "");
  }
  if (broken) out.push(`**Incomplete: ${broken} runs did not finish and are not counted. Do not quote these numbers.**`, "");
  return { table: out.join("\n"), failed, other, broken };
}

// Pass rate of every check with the skill: { "case / check": [passed, runs] }
export function rates(cases) {
  const out = {};
  for (const c of cases) for (const r of (INFO.has(c.name) && c.arms.with) || []) if (r && !unfinished(r)) for (const g of r.graders) { const k = `${c.name} / ${g.name === "used" ? "the skill started" : say(c.name, g.name)}`; out[k] ??= [0, 0]; out[k][1]++; if (g.passed) out[k][0]++; }
  return out;
}
// Worse means a drop of more than half of the runs. One unlucky run out of three is noise, two are not
export const worse = (old, now) => Object.entries(old).filter(([k, [p, n]]) => now[k] && p / n - now[k][0] / now[k][1] > 0.5).map(([k, v]) => ({ check: k, before: v, now: now[k] }));
export function steady(cases) {
  const all = Object.values(rates(cases)).filter(([, n]) => n > 1); return { same: all.filter(([p, n]) => p === 0 || p === n).length, of: all.length };
}
export function cost(cases) {
  const out = {}; for (const c of cases) if (INFO.has(c.name)) for (const [arm, runs] of Object.entries(c.arms)) for (const r of runs) if (r && !unfinished(r)) { const t = (out[arm] ??= { usd: 0, seconds: 0, n: 0 }); t.usd += r.costUsd ?? 0; t.seconds += r.durationSeconds ?? 0; t.n++; }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const opt = (n) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? null : process.argv[i + 1]; };
  const files = process.argv.slice(2).filter((x, i, a) => !x.startsWith("--") && !["--against", "--save"].includes(a[i - 1])), runs = files.map((f) => JSON.parse(readFileSync(f, "utf8"))), cases = runs.flatMap((r) => r.cases), s = summary(cases), c = steady(cases);
  console.log(s.table);
  if (s.failed.length) { console.log(`${s.failed.length} failed checks with the skill:`); for (const f of s.failed) console.log(`- ${f.c}: ${f.check}\n    ${f.why}`); }
  if (process.argv.includes("--answers")) for (const name of new Set(s.failed.map((f) => f.c))) for (const c of runs.flatMap((r) => r.cases).filter((c) => c.name === name)) for (const r of c.arms.with) console.log(`\n--- ${name}\n${r.answer ?? "(answer not kept)"}`);
  for (const o of s.other) console.log(`! ${o}`);
  if (c.of) console.log(`\nConsistency: ${pct(c.same, c.of)} of the checks gave the same result in every run.`);
  for (const [arm, t] of Object.entries(cost(cases))) console.log(`${arm === "with" ? "With" : "Without"} the skill: $${(t.usd / t.n).toFixed(3)} and ${Math.round(t.seconds / t.n)} seconds per task`);
  if (opt("save")) writeFileSync(opt("save"), JSON.stringify(rates(cases), null, 1) + "\n");
  if (opt("against")) { const bad = worse(JSON.parse(readFileSync(opt("against"), "utf8")), rates(cases)); console.log(bad.length ? "\nWorse than the baseline:" : "\nNothing is worse than the baseline."); for (const b of bad) console.log(`- ${b.check}: ${b.before.join("/")} before, ${b.now.join("/")} now`); if (bad.length) process.exitCode = 1; }
  const harness = runs[0].runner === "opencode" ? `OpenCode ${runs[0].model} (judge ${runs[0].judgeModel})` : `Claude Code ${runs[0].claudeVersion}`;
  console.log(`\n${harness}, $${runs.reduce((a, r) => a + (r.costUsd ?? 0), 0).toFixed(2)}, ${Math.round(runs.reduce((a, r) => a + (r.durationSeconds ?? 0), 0) / 60)} minutes`);
}
