import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { inspectSlides } from "../skills/not-just-x/scripts/slides.mjs";

const ROOT = join(import.meta.dirname, "..");
const SCRIPT = join(ROOT, "skills/not-just-x/scripts/slides.mjs");
const BIN = join(ROOT, "bin/not-just-x.mjs");

test("clean Markdown slide decks produce no findings", () => {
  const clean = [
    "---", "title: Q4 stock review", "---", "",
    "# Revenue rose from Rp3.4bn to Rp4.0bn in Q3", "",
    "- [chart: quarterly revenue, Q2 and Q3]",
    "- Decision: approve the Q4 stock budget on 14 October", "",
    "Notes: Q2 was Rp3.4bn and Q3 was Rp4.0bn. Ask the room to approve the Q4 stock budget today, 14 October, with no cause claimed because the notes give none.", "",
    "---", "",
    "# Next step: send the signed order by 18 October", "",
    "- Owner: Rani",
    "- [fill in: delivery date]",
  ].join("\n");
  assert.deepEqual(inspectSlides(clean, { file: "deck.md" }).findings, []);
});

test("slide check finds dense decks, long or missing titles, long lines, buzzwords, all caps, emoji bullets and generic closers", () => {
  const deck = [
    "# Q3 Performance Update: Best-in-Class Synergy Across Every Regional Team and Partner This Quarter",
    "- Kami telah leveraging sinergi untuk mendorong pertumbuhan yang signifikan di semua wilayah pasar utama tahun ini dan tim penjualan regional kami",
    "- REVENUE ROSE STRONGLY IN THE THIRD QUARTER",
    "- line three", "- line four", "- line five", "- line six", "",
    "---", "",
    "# Our journey", "- Milestone one", "",
    "---", "",
    "# Roadmap",
    "- 🚀 Ship the beta",
    "- 🎯 Close the feedback loop",
    "- ✅ Publish the report", "",
    "---", "",
    "# Closing",
    "Thank you!",
  ].join("\n");
  const findings = inspectSlides(deck, { file: "deck.md" }).findings;
  const rules = findings.map((f) => f.rule);
  for (const rule of ["slides-title-long", "slides-too-many-lines", "slides-long-line", "slides-buzzword", "slides-all-caps", "slides-emoji-bullets", "slides-generic-closer"]) {
    assert.ok(rules.includes(rule), `${rule} in ${rules.join(", ")}`);
  }
  assert.equal(rules.filter((r) => r === "slides-generic-closer").length, 2);
  assert.ok(findings.filter((f) => f.rule === "slides-buzzword").length >= 2);
  assert.ok(findings.every((f) => f.why && f.fix && Number.isInteger(f.line) && f.quote));
});

test("slide check catches placeholders, unsourced claims and missing headings, and ignores speaker notes", () => {
  const deck = [
    "---", "title: Growth review", "---",
    "# Growth",
    "- Owner: John Doe",
    "- Upside: $X million",
    "- Studies show the market wants this",
    "- Penelitian menunjukkan hal yang sama", "",
    "Notes: synergy SHOUTING IN ALL CAPS and a paragraph this long should never be counted as slide text at all.", "",
    "---", "",
    "No heading on this slide",
    "- but it has a second line",
  ].join("\n");
  const findings = inspectSlides(deck, { file: "deck.md" }).findings;
  const count = (rule) => findings.filter((f) => f.rule === rule).length;
  assert.equal(count("slides-placeholder"), 2);
  assert.equal(count("slides-unsourced-claim"), 2);
  assert.equal(count("slides-missing-title"), 1);
  assert.equal(count("slides-buzzword"), 0);
  assert.equal(count("slides-all-caps"), 0);
  assert.equal(count("slides-long-line"), 0);
  const missing = findings.find((f) => f.rule === "slides-missing-title");
  assert.equal(missing.line, 14);
});

test("slide check keeps fenced code intact, reports line numbers and handles empty decks", () => {
  const fenced = ["# Demo", "```js", "const a = 1;", "---", "const b = 2;", "```", "- Ship it"].join("\n");
  assert.deepEqual(inspectSlides(fenced, { file: "demo.md" }).findings, []);
  const deck = ["---", "title: X", "---", "# Intro", "- one", "", "---", "", "- line without heading", "- second line"].join("\n");
  const lines = inspectSlides(deck, { file: "lines.md" }).findings;
  assert.equal(lines.length, 1);
  assert.equal(lines[0].rule, "slides-missing-title");
  assert.equal(lines[0].line, 9);
  const closer = inspectSlides("# Wrap\n\nThank you!", { file: "close.md" }).findings;
  assert.deepEqual(closer.map((f) => [f.rule, f.line]), [["slides-generic-closer", 3]]);
  const empty = inspectSlides(" \n", { file: "empty.md" }).findings;
  assert.deepEqual(empty.map((f) => [f.rule, f.line]), [["slides-empty", 1]]);
});

test("slides CLI, npm bin wrapper, --redact, --fail and multiple files work", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-slides-"));
  try {
    const file = join(dir, "deck.md"), second = join(dir, "second.md");
    writeFileSync(file, "# Roadmap\n- Contact sales@example.com about synergy\n- second line\n");
    writeFileSync(second, "# Next step\n- Ship on 18 October\n");
    const json = spawnSync(process.execPath, [SCRIPT, file, "--json"], { encoding: "utf8" });
    assert.equal(json.status, 0, json.stderr);
    const out = JSON.parse(json.stdout);
    assert.ok(out.findings.some((f) => f.rule === "slides-buzzword"));
    const pair = spawnSync(process.execPath, [SCRIPT, file, second, "--json"], { encoding: "utf8" });
    assert.equal(pair.status, 0, pair.stderr);
    assert.equal(JSON.parse(pair.stdout).length, 2);
    const failed = spawnSync(process.execPath, [SCRIPT, file, "--fail"], { encoding: "utf8" });
    assert.equal(failed.status, 2);
    const redacted = spawnSync(process.execPath, [SCRIPT, file, "--json", "--redact"], { encoding: "utf8" });
    assert.match(redacted.stdout, /\[email\]/);
    assert.doesNotMatch(redacted.stdout, /sales@example\.com/);
    const wrapped = spawnSync(process.execPath, [BIN, "slides", file], { encoding: "utf8" });
    assert.equal(wrapped.status, 0, wrapped.stderr);
    assert.match(wrapped.stdout, /slide finding/);
    const help = spawnSync(process.execPath, [BIN, "--help"], { encoding: "utf8" });
    assert.match(help.stdout, /slides\s+check Markdown slide decks/);
    const badExt = join(dir, "notes.txt");
    writeFileSync(badExt, "x");
    assert.equal(spawnSync(process.execPath, [SCRIPT, badExt]).status, 1);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
