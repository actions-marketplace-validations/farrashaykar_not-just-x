#!/usr/bin/env node
// Runs the skill evaluation with `claude plugin eval` and prints a summary per language and purpose.
//   node evals/run.mjs                        everything, 3 runs each, with a run without the skill next to it
//   node evals/run.mjs --set trigger          one set: trigger or behaviour. --lang en or id takes one language
//   node evals/run.mjs --case "hedges-*" --runs 1 --jobs 2 --model claude-sonnet-5-6 --no-baseline
// The cases are in evals/cases/. This script writes them to evals/generated/ in the layout the command reads. Nothing is published.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import behaviour from "./cases/behaviour.mjs";
import trigger from "./cases/trigger.mjs";
import { summary } from "./summary.mjs";

const HERE = import.meta.dirname, ROOT = join(HERE, ".."), OUT = join(HERE, "generated");
const yaml = (v) => JSON.stringify(v), SKILL = '"skill"\\s*:\\s*"(?:[\\w-]+:)?not-just-x"';
const prompt = (tags, text, more = "") => `---\ntags: [${tags.join(", ")}]\n${more}allowed_tools: [Read, Glob, Grep, Skill]\n---\n\n${text}\n`;

// One folder per case: prompt.md and one file per check
export function folders(set, lang) {
  const out = {};
  if (set !== "behaviour") for (const c of trigger.filter((x) => !lang || x.lang === lang)) out[`trigger-${c.fires ? "yes" : "no"}-${c.name}`] = { "prompt.md": prompt(["trigger", c.lang], c.prompt, "max_turns: 3\ntimeout_seconds: 120\n"), "graders/skill.md": `---\ntype: tool_used\ntool: Skill\ninput_match: ${yaml(SKILL)}\n${c.fires ? "min: 1" : "min: 0\nmax: 0"}\narm: both\n---\n` };
  if (set !== "trigger") for (const c of behaviour.filter((x) => !lang || x.lang === lang)) {
    const f = (out[c.name] = { "prompt.md": prompt(["behaviour", c.lang, c.about], c.prompt, "max_turns: 14\n"), "graders/used.md": `---\ntype: tool_used\ntool: Skill\ninput_match: ${yaml(SKILL)}\nmin: 1\n---\n` });
    (c.keep ?? []).forEach((p, i) => (f[`graders/keep-${i + 1}.md`] = `---\ntype: regex\npattern: ${yaml(p)}\n---\n`));
    // A judge reads this one: notes such as 'I cut "pivotal"' are fine, and a plain search cannot tell them from the text
    if (c.drop) f["graders/drop.md"] = `---\ntype: llm\n---\nThe finished text itself contains none of these patterns (regular expressions, ignore case): ${c.drop.map((p) => `/${p}/`).join(", ")}. Notes, questions and explanations around the text do not count, and the original text quoted for comparison does not count either.\n`;
    (c.judge ?? []).forEach((p, i) => (f[`graders/judge-${i + 1}.md`] = `---\ntype: llm\n---\n${p}\n`));
  }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? fallback : process.argv[i + 1]; };
  rmSync(OUT, { recursive: true, force: true });
  for (const [name, files] of Object.entries(folders(arg("set"), arg("lang")))) for (const [file, text] of Object.entries(files)) { mkdirSync(join(OUT, name, "graders"), { recursive: true }); writeFileSync(join(OUT, name, file), text); }
  const json = join(HERE, "results", `${arg("name", "latest")}.json`); mkdirSync(join(HERE, "results"), { recursive: true }); rmSync(json, { force: true });
  const model = arg("model", "claude-sonnet-5-6"), one = arg("case");
  const args = ["plugin", "eval", ".", "--eval-dir", "evals/generated", "--runs", arg("runs", "3"), "-j", arg("jobs", "2"), "--model", model, "--judge-model", arg("judge", "claude-sonnet-5-6"), "--trust-plugin", "--no-publish", "--keep-temp", "--json", json, ...(one ? ["--case", one] : []), ...(process.argv.includes("--no-baseline") ? ["--ablation", "none"] : [])];
  const r = spawnSync("claude", args, { cwd: ROOT, stdio: ["ignore", "ignore", "inherit"] });
  if (r.status === null) { console.error(r.error?.message ?? "claude was stopped"); process.exit(1); }
  if (!existsSync(json)) { console.error("No results were written. The message above says why."); process.exit(1); }
  // Keep the answers with the results, then remove the folders the runs left behind
  const result = JSON.parse(readFileSync(json, "utf8"));
  for (const c of result.cases) for (const list of Object.values(c.arms)) for (const r of list) if (r.tracePath) {
    const lines = existsSync(r.tracePath) ? readFileSync(r.tracePath, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []; r.answer = lines.findLast((e) => e.type === "result")?.result ?? "";
    const temp = join(dirname(r.tracePath), ".."); if (/^claude-eval-\w+$/.test(basename(temp))) rmSync(temp, { recursive: true, force: true });
  }
  writeFileSync(json, JSON.stringify(result));
  if (!result.cases.length) { console.error(`No case is called ${one}. Names are the folders in evals/generated, trigger cases start with "trigger-yes-" or "trigger-no-".`); process.exit(1); }
  const s = summary(result.cases);
  console.log(`${s.table}\n${s.failed.length} failed checks with the skill. Details: node evals/summary.mjs ${json}`);
}
