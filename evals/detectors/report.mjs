#!/usr/bin/env node
// Turns the scores of score.py into thresholds and tables. A detector score is only read against human texts scored by the same detector.
//   node evals/detectors/report.mjs set <out.jsonl> [lang]   picks the calibration texts: balanced by genre and length, test half only; zh uses all zh rows
//   node evals/detectors/report.mjs calibrate [scores.jsonl] [--final]  threshold at 5% false alarms, machine texts found there, by genre and length
//   node evals/detectors/report.mjs texts <compare.jsonl> <out.jsonl>   turns a comparison file into the input of score.py
//   node evals/detectors/report.mjs pairs <scores.jsonl> [--final]      change per detector, "before" against every other version
// All versions of a text share one id, and the label says which version it is. One detector is held out: it is not used while rules are
// being changed, and its result appears only with --final. The human baseline is evals/results/detectors/calibration.jsonl. Formats: README.md.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { auc, load } from "../../tools/measure.mjs";

export const NOTE = "Detector scores show how the text looks to these tools at this date. They do not prove who wrote it.";
export const HELD_OUT = "vanguard", FPR = 0.05, BASELINE = join(import.meta.dirname, "../results/detectors/calibration.jsonl"), NAMES = { en: "English", id: "Indonesian", zh: "Chinese" };
// Where the makers draw the line themselves, on the scale of score.py. Log odds, so 0 is a probability of 0.5. tropa-mini: 0.9756 in
// serving_head.json. greyscope: binary_threshold in calibration.json. sloptotal: score 55 maps to logit 1.2109 in calibration.json.
const VENDOR = { desklib: 0, "tropa-mini": Math.log(0.975591219 / 0.024408781), vanguard: 0, greyscope: 0.8368942339, "indobert-platina": 0, saksara: 0.5, sloptotal: 1.2109, "mokawa-zh": 0 };
const PER_LABEL = 200, MIN_WORDS = 50, GATE = 0.5, BANDS = ["50-99", "100-299", "300+"];
const read = (f) => readFileSync(f, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
const pct = (x) => `${(100 * x).toFixed(1)}%`, count = (t) => t.split(/\s+/).filter(Boolean).length, band = (w) => BANDS[w < 100 ? 0 : w < 300 ? 1 : 2];
const by = (list, key) => { const m = new Map(); for (const x of list) { const k = key(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; };
const median = (l) => { const s = [...l].sort((x, y) => x - y), n = s.length; return n % 2 ? s[n >> 1] : (s[n / 2 - 1] + s[n / 2]) / 2; };

// ---- Calibration texts ----
const hash = (s) => createHash("sha256").update(String(s)).digest("hex");
const source = (t) => t.pair ?? t.title ?? t.id;
const testHalf = (t) => parseInt(hash(source(t)).slice(0, 8), 16) % 10 >= 6; // the same split as half() in tools/measure.mjs
const GROUPS = { en: [["second language", /^(essay-toefl|learner)$/], ["posts", /^(linkedin|social-reddit|discussion_board)$/], ["essays", /essay/], ["articles", /^news|^blog/]], id: [["news", /^news$/], ["articles", /^journalism$/], ["chat answers", /^chat answer$/]], zh: [["qa", /^qa$/], ["finance", /^finance$/], ["encyclopedia", /^encyclopedia$/], ["other", /./]] };
const groupOf = (t) => GROUPS[t.lang].find(([, re]) => re.test(t.genre))?.[0] ?? "other";

// Takes one text at a time from each bucket in turn, so that small buckets are used up and large ones fill the rest
function takeTurns(list, key, n) {
  const buckets = [...by(list, key).values()], out = [];
  while (out.length < n && buckets.some((b) => b.length)) for (const b of buckets) if (b.length && out.length < n) out.push(b.shift());
  return out;
}
export function pickTexts(all, onlyLang) {
  const out = [];
  for (const lang of onlyLang ? [onlyLang] : ["en", "id"]) {
    if (!GROUPS[lang]) throw new Error(`no calibration grouping for ${lang}`);
    const seen = new Set();
    if (lang === "zh") {
      for (const label of ["human", "ai"]) {
        const seenText = new Set();
        const rows = all.filter((t) => t.lang === "zh" && t.label === label && !seenText.has(t.text) && seenText.add(t.text))
          .map((t) => ({ t, group: groupOf(t), order: hash(`${source(t)} calibration`) }));
        const buckets = [...by(rows, (x) => x.group)].sort((a, b) => String(a[0]).localeCompare(String(b[0]))).map(([, list]) => list.sort((x, y) => (x.order < y.order ? -1 : 1)));
        const chosen = [];
        for (let turn = 0; chosen.length < PER_LABEL && buckets.some((b) => b.length); turn++) {
          const bucket = buckets[turn % buckets.length];
          if (bucket.length) chosen.push(bucket.shift());
        }
        for (const { t, group } of chosen.sort((x, y) => (x.order < y.order ? -1 : 1))) out.push({ id: t.id, lang, label: t.label, group, genre: t.genre, ...(source(t) !== t.id && { source: hash(source(t)).slice(0, 8) }), text: t.text });
      }
      continue;
    }
    const mine = all.filter((t) => t.lang === lang && ["human", "ai"].includes(t.label) && testHalf(t) && count(t.text) >= MIN_WORDS && !seen.has(t.text) && seen.add(t.text))
      .map((t) => ({ t, group: groupOf(t), band: band(count(t.text)), order: hash(`${source(t)} calibration`) })).sort((x, y) => (x.order < y.order ? -1 : 1));
    const cell = (x) => `${x.group}|${x.band}`, core = mine.filter((x) => x.group !== "second language"), ai = takeTurns(core.filter((x) => x.t.label === "ai"), cell, PER_LABEL);
    // Every machine text gets a human text of the same group and length. If there is none, the length counts first, then a neighbouring length
    const humans = by(takeTurns(core.filter((x) => x.t.label === "human"), (x) => x.t.genre, Infinity), (x) => x.band), used = new Set(), human = [];
    const need = by(ai, cell), later = [];
    const take = (list) => { const x = list?.find((y) => !used.has(y)); if (x) { used.add(x); human.push(x); } return x; };
    for (const list of need.values()) for (const a of list) if (!take(humans.get(a.band)?.filter((x) => x.group === a.group))) later.push(a);
    for (const a of later) take(humans.get(a.band)) ?? take([1, 0, 2].sort((i, j) => Math.abs(i - BANDS.indexOf(a.band)) - Math.abs(j - BANDS.indexOf(a.band))).flatMap((i) => humans.get(BANDS[i]) ?? []));
    // English by second-language writers is scored too, but kept out of the threshold, to show how it fares there
    const extra = mine.filter((x) => x.group === "second language" && x.t.label === "human").slice(0, 60);
    for (const { t, group } of [...ai, ...human, ...extra].sort((x, y) => (x.order < y.order ? -1 : 1))) out.push({ id: t.id, lang, label: t.label, group, genre: t.genre, ...(source(t) !== t.id && { source: hash(source(t)).slice(0, 8) }), text: t.text });
  }
  return out;
}

// ---- Thresholds ----
// The smallest score that keeps the expected share of new human texts above it at or below the target
export const cutoff = (human, fpr = FPR) => [...human].sort((x, y) => x - y)[Math.min(human.length, Math.ceil((human.length + 1) * (1 - fpr))) - 1];
const above = (l, c) => l.filter((x) => x > c).length / l.length;
function random(seed) { let a = seed; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; }; }
// 95% interval. Texts from one source are drawn together, and the threshold is set again in every round
function interval(lists, stat, rounds = 2000) {
  const next = random(20261227), groups = lists.map((l) => [...by(l, (r) => r.source ?? r.id).values()]), out = [];
  for (let i = 0; i < rounds; i++) out.push(stat(...groups.map((g) => Array.from(g, () => g[Math.floor(next() * g.length)]).flat())));
  out.sort((x, y) => x - y); return [out[Math.floor(0.025 * rounds)], out[Math.ceil(0.975 * rounds) - 1]];
}
const scores = (l) => l.map((r) => r.score);
export function calibrate(rows) {
  return [...by(rows.filter((r) => r.words >= MIN_WORDS), (r) => `${r.lang} ${r.detector}`).values()].map((all) => {
    const core = all.filter((r) => r.group !== "second language"), human = core.filter((r) => r.label === "human"), ai = core.filter((r) => r.label === "ai"), cut = cutoff(scores(human));
    const share = (key, of = all) => [...by(of, key)].map(([name, l]) => ({ name, ...Object.fromEntries(["human", "ai"].map((label) => { const x = l.filter((r) => r.label === label); return [label, { n: x.length, above: x.filter((r) => r.score > cut).length }]; })) }));
    const found = above(scores(ai), cut);
    return {
      lang: all[0].lang, detector: all[0].detector, human: scores(human), nHuman: human.length, nAi: ai.length, cut, falseAlarms: above(scores(human), cut), found, passes: found >= GATE, vendor: all[0].detector in VENDOR ? [above(scores(human), VENDOR[all[0].detector]), above(scores(ai), VENDOR[all[0].detector])] : null, auc: auc(scores(human), scores(ai)),
      range: interval([human, ai], (h, a) => above(scores(a), cutoff(scores(h)))), groups: share((r) => r.group), bands: share((r) => band(r.words), core).sort((x, y) => BANDS.indexOf(x.name) - BANDS.indexOf(y.name)),
    };
  });
}

// ---- Before and after ----
// rows: output of score.py in which both versions of a text have the same id. baseline: result of calibrate()
export function paired(rows, baseline, { arms = ["before", "after"], heldOut = HELD_OUT } = {}) {
  return baseline.flatMap((b) => {
    const mine = rows.filter((r) => r.lang === b.lang && r.detector === b.detector), arm = (a) => new Map(mine.filter((r) => r.label === a).map((r) => [r.id, r])), [x, y] = arms.map(arm);
    const both = [...x.keys()].filter((id) => y.has(id)).map((id) => ({ id, source: x.get(id).source, x: x.get(id), y: y.get(id) })), pairs = both.filter((p) => Math.min(p.x.words, p.y.words) >= MIN_WORDS);
    if (!pairs.length) return [];
    const place = (s) => b.human.filter((h) => h < s).length / b.human.length, shift = (l) => median(l.map((p) => p.y.score - p.x.score)), x1 = pairs.filter((p) => p.x.score > b.cut), y1 = pairs.filter((p) => p.y.score > b.cut);
    const down = x1.filter((p) => p.y.score <= b.cut).length, up = y1.filter((p) => p.x.score <= b.cut).length;
    return [{ lang: b.lang, detector: b.detector, heldOut: b.detector === heldOut, usable: b.passes, n: pairs.length, short: both.length - pairs.length, above: [x1.length / pairs.length, y1.length / pairs.length], place: [median(pairs.map((p) => place(p.x.score))), median(pairs.map((p) => place(p.y.score)))], shift: shift(pairs), range: interval([pairs], shift), down, up, p: mcnemar(down, up) }];
  });
}
// Exact two-sided McNemar test on the texts that crossed the threshold
export function mcnemar(a, b) {
  const n = a + b; if (!n) return 1; let term = 0.5 ** n, sum = 0;
  for (let k = 0; k <= Math.min(a, b); k++) { sum += term; term *= (n - k) / (k + 1); }
  return Math.min(1, 2 * sum);
}

// ---- Tables ----
const part = (x) => (x.n ? `${x.above} of ${x.n}` : "-");
export function showCalibration(result, { final = false } = {}) {
  const out = [];
  for (const [lang, list] of by(result, (r) => r.lang)) {
    out.push(`\n### ${NAMES[lang]}: ${list[0].nHuman} human and ${list[0].nAi} machine texts\n`);
    // Indonesian detectors have to earn their table. One that fails gets a sentence and no other number
    const hidden = list.find((r) => r.detector === HELD_OUT && !final), failed = lang === "id" ? list.filter((r) => !r.passes) : [], shown = list.filter((r) => !failed.includes(r) && r !== hidden);
    for (const r of failed) out.push(`- ${r.detector}: not usable for Indonesian. At a threshold of 0.5 it flags ${pct(r.vendor[0])} of the human texts and finds ${pct(r.vendor[1])} of the machine texts. At 5% false alarms it finds ${pct(r.found)} (95% interval ${pct(r.range[0])} to ${pct(r.range[1])}). At least 50% is required.`);
    if (hidden) out.push(`${hidden.detector} is held out. It was scored on the same texts and ${hidden.passes ? "finds at least" : "finds less than"} half of the machine texts. Its numbers appear with --final.`);
    if (!shown.length) { if (lang === "id") out.push("\nNo validated open detector for Indonesian."); continue; }
    out.push("\n| Detector | Human texts flagged at the maker's threshold | Machine texts found there | Our threshold | False alarms | Machine texts found (95% interval) | AUC |", "|---|---|---|---|---|---|---|");
    for (const r of shown) out.push(`| ${r.detector} | ${r.vendor ? pct(r.vendor[0]) : "none given"} | ${r.vendor ? pct(r.vendor[1]) : "-"} | ${r.cut.toFixed(2)} | ${pct(r.falseAlarms)} | ${pct(r.found)} (${pct(r.range[0])} to ${pct(r.range[1])}) | ${r.auc.toFixed(3)} |`);
    for (const [title, key] of [["Genre", "groups"], [lang === "zh" ? "Characters" : "Words", "bands"]]) for (const [label, what] of [["human", "Human texts wrongly flagged"], ["ai", "Machine texts found"]]) {
      const names = shown[0][key].filter((g) => g[label].n).map((g) => g.name); out.push(`\n${what}, by ${title.toLowerCase()}:\n`, `| Detector | ${names.join(" | ")} |`, `|---|${names.map(() => "---|").join("")}`);
      for (const r of shown) out.push(`| ${r.detector} | ${names.map((n) => part(r[key].find((g) => g.name === n)[label])).join(" | ")} |`);
    }
  }
  return out.join("\n");
}
// A comparison file has one line per text: { id, lang, before, after: { "<skill>": "<edited text>", ... } } and any other fields
export const spread = (lines) => lines.flatMap(({ before, after, ...rest }) => [["before", before], ...Object.entries(after)].filter(([, text]) => text).map(([label, text]) => ({ ...rest, label, text })));
export function showPairs(result, { arms = ["before", "after"], final = false } = {}) {
  const out = [];
  for (const [lang, list] of by(result, (r) => r.lang)) {
    out.push(`\n### ${NAMES[lang]}: ${arms.join(" to ")}\n`); const usable = list.filter((r) => r.usable), shown = usable.filter((r) => final || !r.heldOut);
    if (lang === "id" && !usable.length) { out.push("No validated open detector for Indonesian, so no scores are reported."); continue; }
    if (shown.length) out.push(`| Detector | Pairs | Above threshold, ${arms[0]} | ${arms[1]} | Crossed down / up (p) | Median change (95% interval) | Median place among human texts |`, "|---|---|---|---|---|---|---|");
    for (const r of shown) out.push(`| ${r.detector}${r.heldOut ? " (held out)" : ""} | ${r.n} | ${pct(r.above[0])} | ${pct(r.above[1])} | ${r.down} / ${r.up} (${r.p < 0.001 ? "<0.001" : r.p.toFixed(3)}) | ${r.shift.toFixed(2)} (${r.range[0].toFixed(2)} to ${r.range[1].toFixed(2)}) | ${pct(r.place[0])} to ${pct(r.place[1])} |`);
    const failed = list.filter((r) => !r.usable), hidden = usable.find((r) => r.heldOut && !final), short = Math.max(...list.map((r) => r.short));
    if (failed.length) out.push(`\nNot shown, because they find less than half of the machine texts at 5% false alarms: ${failed.map((r) => r.detector).join(", ")}.`);
    if (hidden) out.push(`\n${hidden.detector} is held out. Add --final once the rules are fixed.`);
    if (short) out.push(`\n${short} pairs left out because one version is under ${MIN_WORDS} words.`);
  }
  return out.join("\n");
}

if (process.argv[1]?.endsWith("report.mjs")) {
  const [command, file, ...rest] = process.argv.slice(2);
  if (command === "set" && file) {
    const texts = pickTexts(load(), rest[0]); writeFileSync(file, texts.map((t) => JSON.stringify(t)).join("\n") + "\n");
    const unit = rest[0] === "zh" ? "chars" : "words";
    const len = (t) => (t.lang === "zh" ? [...String(t.text)].length : count(t.text));
    for (const [k, l] of [...by(texts, (t) => `${t.lang} ${t.label} | ${t.group}`)].sort()) console.log(`${k}: ${l.length} (${BANDS.map((b) => `${b} ${unit} ${l.filter((t) => band(len(t)) === b).length}`).join(", ")})`);
  } else if (command === "calibrate") console.log(`${showCalibration(calibrate(read(file && file !== "--final" ? file : BASELINE)), { final: process.argv.includes("--final") })}\n\n${NOTE}`);
  else if (command === "texts" && file && rest[0]) writeFileSync(rest[0], spread(read(file)).map((t) => JSON.stringify(t)).join("\n") + "\n");
  else if (command === "pairs" && file) {
    if (!existsSync(BASELINE)) throw new Error(`${BASELINE} is missing: score the calibration texts first`);
    const rows = read(file), baseline = calibrate(read(BASELINE)), final = rest.includes("--final");
    for (const label of new Set(rows.map((r) => r.label))) if (label !== "before") console.log(showPairs(paired(rows, baseline, { arms: ["before", label] }), { arms: ["before", label], final }));
    console.log(`\n${NOTE}`);
  } else { console.error("Usage: report.mjs set <out.jsonl> | calibrate [scores.jsonl] [--final] | texts <compare.jsonl> <out.jsonl> | pairs <scores.jsonl> [--final]"); process.exitCode = 1; }
}
