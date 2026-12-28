#!/usr/bin/env node
// Writes data/texts/generated-id.jsonl: Indonesian texts by current Claude models, from the prompts in data/prompts-id.json.
//   node tools/generate.mjs claude-haiku-5-5 claude-sonnet-5-6
// Uses the Claude Code login of whoever runs it. Texts that exist already are kept, so a stopped run can be continued.
import { spawn } from "node:child_process";
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DATA = join(import.meta.dirname, "../data"), OUT = join(DATA, "texts/generated-id.jsonl"), prompts = JSON.parse(readFileSync(join(DATA, "prompts-id.json"), "utf8"));
const read = (f) => (existsSync(f) ? readFileSync(f, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);
const pick = (f, n) => read(join(DATA, "texts", f)).sort((a, b) => (a.id < b.id ? -1 : 1)).filter((r) => r.title && r.title.length < 110).filter((_, i, a) => i % Math.ceil(a.length / n) === 0);
const jobs = [
  ...pick("globalvoices-id.jsonl", 40).map((r) => ({ genre: "journalism", title: r.title, prompt: prompts.article.replace("{title}", r.title) })),
  ...pick("wiki-id.jsonl", 40).map((r) => ({ genre: "encyclopedia", title: r.title, prompt: prompts.encyclopedia.replace("{title}", r.title) })),
  ...Object.entries(prompts).filter(([, v]) => Array.isArray(v)).flatMap(([genre, list]) => list.map((prompt) => ({ genre, prompt }))),
];
export const ask = (prompt, model, system = "You are a helpful assistant.") => new Promise((done, fail) => {
  const p = spawn("claude", ["-p", "--model", model, "--system-prompt", system, "--tools", "", "--strict-mcp-config", "--setting-sources", "", "--no-session-persistence", "--output-format", "json"], { cwd: tmpdir(), stdio: ["pipe", "pipe", "pipe"] });
  let out = "", err = ""; p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d)); p.on("error", fail);
  p.on("close", () => { try { let j = JSON.parse(out); if (Array.isArray(j)) j = j.at(-1); if (j.is_error) throw new Error(j.result); done(j); } catch (e) { fail(new Error(`${e.message} ${err}`.slice(0, 300))); } });
  p.stdin.end(prompt);
});
if (process.argv[1]?.endsWith("generate.mjs")) {
  const have = new Set(read(OUT).map((r) => `${r.model} ${r.prompt}`)), todo = process.argv.slice(2).flatMap((model) => jobs.map((j) => ({ ...j, model }))).filter((j) => !have.has(`${j.model} ${j.prompt}`));
  let cost = 0, n = 0, failed = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let j; (j = todo.shift()) && failed < 8; ) try { const r = await ask(j.prompt, j.model); cost += r.total_cost_usd ?? 0; n++; appendFileSync(OUT, JSON.stringify({ id: `gen-${j.model}-${n}-${Date.now().toString(36)}`, lang: "id", label: "ai", genre: j.genre, model: j.model, licence: "CC0-1.0", date: new Date().toISOString().slice(0, 10), ...(j.title && { title: j.title }), prompt: j.prompt, text: r.result }) + "\n"); } catch (e) { failed++; console.error(e.message); }
  }));
  console.log(`${n} texts written, ${failed} failed, worth $${cost.toFixed(2)}`);
}
