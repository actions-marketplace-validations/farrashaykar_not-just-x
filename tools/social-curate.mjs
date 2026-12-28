#!/usr/bin/env node
// Curates raw social-media text JSONL into shareable human dataset rows for data/texts.
//   node tools/social-curate.mjs --in raw.jsonl --out data/texts/casual-id-social-human.jsonl --lang id --genre casual --licence CC-BY-4.0 --credit "..." --ref "..." --limit 200
// Filters links, handles, contact details, emoji (unless --allow-emoji), sensitive topics, AI templates and duplicates.
// A licence is required. This script cannot decide consent or verify a licence for you; read docs/DATASETS.md first.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { inspect } from "../skills/not-just-x/scripts/slop.mjs";

export const SENSITIVE = /\b(?:politik|partai|pemilu|presiden|gubernur|dpr|menteri|agama|islam|kristen|katolik|hindu|buddha|konghucu|gereja|masjid|kafir|murtad|porno|seks|bunuh|polisi|korupsi|kpk|demo|pacaran|selingkuh|nikah|cerai|hamil|aborsi|narkoba|judi|togel|anies|sandi|ahok|jokowi|prabowo|pks|pdi|golkar|gerindra|nasdem|demokrat|pkb|ppp|kriminal|curanmor|geng|tawuran|maling|rampok|penjara|bui|pengadilan|tersangka|saksi|mampus|bangsat|anjing|babi|tai|kontol|memek|ngentot)\b/iu;
export const AI_TEMPLATES = /\b(?:as an ai|as a large language model|in today's fast-paced|in the modern landscape|delve into|it's not just .{1,40} it's|game[- ]?changer|unlock the power|testament to|tapestry of|let's dive in|here's the thing|most people don't|take it to the next level|elevate your|seamless experience|unleash your potential)\b/iu;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
const normalize = (s) => String(s).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const words = (s) => s.split(" ").filter(Boolean).length;
const sha1 = (s) => createHash("sha1").update(s).digest("hex");

export function classifyText(raw, opts = {}) {
  const s = normalize(raw), minWords = opts.minWords ?? 8, maxWords = opts.maxWords ?? 40, reasons = [];
  if (!s) return ["empty"];
  if (s.includes("\uFFFD")) reasons.push("replacement-char");
  if (/https?:\/\/|www\./i.test(s)) reasons.push("link");
  if (/(?:^|\s)@[\w.]+/.test(s)) reasons.push("handle");
  if (/[\w.+-]+@[\w-]+\.\w+/.test(s)) reasons.push("email");
  if (/(?:\+?62|0)8\d{7,12}/.test(s)) reasons.push("phone");
  if (/\[(?:username|url|user|name)\]|\bu\/[\w-]+/i.test(s)) reasons.push("placeholder");
  if (EMOJI.test(s) && !opts.allowEmoji) reasons.push("emoji");
  if (SENSITIVE.test(s)) reasons.push("sensitive");
  if (AI_TEMPLATES.test(s)) reasons.push("ai-template");
  if (words(s) < minWords) reasons.push("too-short");
  if (words(s) > maxWords) reasons.push("too-long");
  if (opts.maxSlop != null) {
    const score = inspect(s, { mode: opts.mode ?? "general" }).score;
    if (score != null && score > opts.maxSlop) reasons.push("slop-score");
  }
  return reasons;
}

export function curateRows(rows, opts = {}) {
  const stats = { read: rows.length, kept: 0, duplicates: 0, rejected: {} };
  const seen = new Set((opts.existingTexts ?? []).map((t) => normalize(t).toLowerCase()));
  const reject = (why) => { stats.rejected[why] = (stats.rejected[why] ?? 0) + 1; };
  const candidates = [];
  for (const row of rows) {
    if (!row || typeof row.text !== "string") { reject("invalid-row"); continue; }
    if (row.model) { reject("model-not-human"); continue; }
    const text = normalize(row.text), reasons = classifyText(text, opts);
    if (reasons.length) { for (const r of reasons) reject(r); continue; }
    const key = text.toLowerCase();
    if (seen.has(key)) { stats.duplicates++; continue; }
    seen.add(key);
    candidates.push({ row, text });
  }
  candidates.sort((a, b) => sha1(a.text).localeCompare(sha1(b.text)));
  const lang = opts.lang ?? "id", genre = opts.genre ?? "casual", prefix = opts.prefix ?? `${lang}-${genre}-social`;
  const selected = candidates.slice(0, opts.limit ?? candidates.length).map(({ row, text }) => {
    const licence = opts.licence ?? row.licence;
    if (!licence) throw new Error("A licence is required for every curated row (use --licence or row.licence).");
    const out = { id: row.id ?? `${prefix}-${sha1(text).slice(0, 10)}`, lang, label: "human", genre, model: null, licence };
    if (row.credit ?? opts.credit) out.credit = row.credit ?? opts.credit;
    if (row.ref ?? opts.ref) out.ref = row.ref ?? opts.ref;
    if (row.date ?? opts.date ?? row.retrieved ?? opts.retrieved) out.date = row.date ?? opts.date ?? row.retrieved ?? opts.retrieved;
    out.text = text;
    return out;
  });
  stats.kept = selected.length;
  stats.skippedByLimit = candidates.length - selected.length;
  return { rows: selected, stats };
}

const arg = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? fallback : process.argv[i + 1]; };
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replaceAll("\\", "/").split("/").pop())) {
  const input = arg("in"), output = arg("out");
  if (!input) { console.error("Usage: node tools/social-curate.mjs --in raw.jsonl [--out curated.jsonl] --lang id --genre casual --licence CC-BY-4.0 --credit \"...\" --ref \"...\" [--min-words 8] [--max-words 40] [--limit 200] [--allow-emoji] [--max-slop 50] [--avoid-existing]"); process.exit(1); }
  const rawLines = readFileSync(input, "utf8").split(/\r?\n/).filter((l) => l.trim());
  const rows = rawLines.map((l, i) => { try { return JSON.parse(l); } catch { console.error(`Invalid JSON on line ${i + 1}`); process.exit(1); } });
  let existingTexts = [];
  if (process.argv.includes("--avoid-existing") && existsSync("data/texts")) {
    for (const f of readdirSync("data/texts").filter((f) => f.endsWith(".jsonl"))) for (const l of readFileSync(join("data/texts", f), "utf8").split("\n").filter(Boolean)) existingTexts.push(JSON.parse(l).text);
  }
  const { rows: curated, stats } = curateRows(rows, {
    lang: arg("lang", "id"), genre: arg("genre", "casual"), licence: arg("licence"), credit: arg("credit"), ref: arg("ref"),
    minWords: Number(arg("min-words", 8)), maxWords: Number(arg("max-words", 40)), limit: arg("limit") ? Number(arg("limit")) : undefined,
    allowEmoji: process.argv.includes("--allow-emoji"), maxSlop: arg("max-slop") !== undefined ? Number(arg("max-slop")) : undefined,
    mode: arg("mode"), existingTexts,
  });
  if (output) writeFileSync(output, curated.map((r) => JSON.stringify(r)).join("\n") + "\n");
  console.log(JSON.stringify({ ...stats, output: output ?? null, preview: output ? undefined : curated.slice(0, 3).map((r) => r.text) }, null, 2));
}
