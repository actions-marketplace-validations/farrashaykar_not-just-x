#!/usr/bin/env node
// Writes data/texts/generated-{ja,ko,fr}.jsonl from the prompts in data/prompts-beta.json.
//   node tools/generate-beta.mjs claude-haiku-5-5
// Uses the Claude Code login of whoever runs it. Existing rows are kept, so a stopped run continues.
import { spawn } from "node:child_process";
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DATA = join(import.meta.dirname, "../data"), LANGS = ["ja", "ko", "fr", "zh"];
const rawArgs = process.argv.slice(2), promptsAt = rawArgs.indexOf("--prompts"), promptsFile = promptsAt < 0 ? "prompts-beta.json" : rawArgs[promptsAt + 1];
if (!promptsFile) { console.error("Missing value for --prompts"); process.exit(1); }
const args = rawArgs.filter((x, i) => !x.startsWith("--") && (promptsAt < 0 || i !== promptsAt + 1));
const prompts = JSON.parse(readFileSync(join(DATA, promptsFile), "utf8"));
const read = (f) => (existsSync(f) ? readFileSync(f, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);
const pick = (f, n, offset = 0) => {
  const rows = read(join(DATA, "texts", f)).sort((a, b) => (a.id < b.id ? -1 : 1)).filter((r) => r.title && r.title.length < 90), step = Math.ceil(rows.length / n);
  return rows.filter((_, i) => i >= offset && (i - offset) % step === 0).slice(0, n);
};
// Same contact pattern as tools/fetch-data.mjs, with the two placeholders that masking writes.
const CONTACT = /[\w.+-]+@[\w-]+\.\w[\w.]*\w|(?<![\d.\-/])(?:\+\d{1,3}[ -]?)?(?:\(\d{2,4}\)[ -]?)?\d{3,4}[ -]\d{3,4}[ -]?\d{3,4}(?![\d-])|(?<!\d)08\d{8,11}(?!\d)/g;
const clean = (value) => String(value ?? "").replace(/\r/g, "").trim()
  .replace(/^#{1,6}\s+/gm, "").replace(/\*\*([^*\n]+)\*\*/g, "$1").replace(/\*([^*\n]+)\*/g, "$1")
  .replace(/\n{3,}/g, "\n\n").trim()
  .replace(CONTACT, (m) => (m.includes("@") ? "name@example.com" : "000-0000"));

export const ask = (prompt, model, system = "You are a helpful assistant.") => new Promise((done, fail) => {
  if (/^(?:opencode|openrouter)\//.test(model)) {
    const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^OPENCODE_(SESSION_ID|TERMINAL|ROOT)/.test(k)));
    const p = spawn("opencode", ["run", "-m", model, "--format", "json", "--auto", "--archived"], { cwd: tmpdir(), env, shell: true, stdio: ["pipe", "pipe", "pipe"] });
    let out = "", err = "", late = false; const stop = setTimeout(() => { late = true; p.kill(); }, 180000);
    p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d)); p.on("error", fail);
    p.on("close", () => {
      clearTimeout(stop);
      let cost = 0, text = "", sawError = null;
      for (const line of out.split(/\r?\n/).filter(Boolean)) {
        let o; try { o = JSON.parse(line); } catch { continue; }
        if (o.type === "step_finish") cost += o.part?.cost ?? 0;
        else if (o.type === "text" && o.part?.text) text = o.part.text;
        else if (o.type === "error") sawError = String(o.error?.message ?? JSON.stringify(o)).slice(0, 200);
      }
      if (late) return fail(new Error("opencode call timed out"));
      if (sawError && !text) return fail(new Error(sawError));
      if (!text) return fail(new Error((err || "no text in opencode response").slice(0, 300)));
      done({ result: text, total_cost_usd: cost });
    });
    p.stdin.end(`${system}${system ? "\n\n" : ""}${prompt}`);
    return;
  }
  const p = spawn("claude", ["-p", "--model", model, "--system-prompt", system, "--tools", "", "--strict-mcp-config", "--setting-sources", "", "--no-session-persistence", "--output-format", "json"], { cwd: tmpdir(), stdio: ["pipe", "pipe", "pipe"] });
  let out = "", err = ""; p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d)); p.on("error", fail);
  p.on("close", () => { try { let j = JSON.parse(out); if (Array.isArray(j)) j = j.at(-1); if (j.is_error) throw new Error(j.result); done(j); } catch (e) { fail(new Error(`${e.message} ${err}`.slice(0, 300))); } });
  p.stdin.end(prompt);
});

if (process.argv[1]?.endsWith("generate-beta.mjs")) {
  const model = args[0] || "claude-haiku-5-5";
  const langs = args.slice(1).filter((x) => LANGS.includes(x));
  const queues = [];
  for (const lang of langs.length ? langs : LANGS) {
    const cfg = prompts[lang], outFile = join(DATA, "texts", `generated-${lang}.jsonl`);
    if (!cfg) throw new Error(`No prompts for ${lang} in ${promptsFile}`);
    const titles = pick(`wiki-${lang}.jsonl`, cfg.titles ?? 20, cfg.titleOffset ?? 0);
    const jobs = [
      ...titles.map((r) => ({ genre: "journalism", title: r.title, prompt: cfg.article.replace("{title}", r.title) })),
      ...titles.map((r) => ({ genre: "encyclopedia", title: r.title, prompt: cfg.encyclopedia.replace("{title}", r.title) })),
      ...Object.entries(cfg.genres).flatMap(([genre, list]) => list.map((prompt) => ({ genre, prompt }))),
    ];
    const have = new Set(read(outFile).map((r) => `${r.model} ${r.prompt}`));
    queues.push(jobs.filter((j) => !have.has(`${model} ${j.prompt}`)).map((j) => ({ ...j, lang, outFile })));
  }
  const todo = [];
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) todo.push(q.shift());
  let cost = 0, n = 0, failed = 0;
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let j; (j = todo.shift()) && failed < 8; ) try {
      const r = await ask(j.prompt, model);
      cost += r.total_cost_usd ?? 0; n++;
      const text = clean(r.result);
      if ([...text].length < 40) throw new Error("empty or too short result");
      appendFileSync(j.outFile, JSON.stringify({ id: `gen-${j.lang}-${model}-${n}-${Date.now().toString(36)}`, lang: j.lang, label: "ai", genre: j.genre, model, licence: "CC0-1.0", date: new Date().toISOString().slice(0, 10), ...(j.title && { title: j.title }), prompt: j.prompt, text }) + "\n");
    } catch (e) { failed++; console.error(e.message); }
  }));
  console.log(`${n} texts written, ${failed} failed, worth $${cost.toFixed(3)}`);
}
