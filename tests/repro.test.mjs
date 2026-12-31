import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { linkSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const ROOT = join(import.meta.dirname, "..");
const SCRIPT = join(ROOT, "skills/not-just-x/scripts/repro.mjs");
const VERSION = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version;
const run = (args, opts = {}) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8", ...opts });
const dir = mkdtempSync(join(tmpdir(), "njx-repro-"));
const file = (name, text) => { writeFileSync(join(dir, name), text); return join(dir, name); };
test.after(() => rmSync(dir, { recursive: true, force: true }));
const BAD = "It's not just a shop, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer. We sold 40 loaves on Monday.";
const GOOD = "We sold 40 loaves on Monday.";

test("repro scores two files, lists rule frequencies, facts and timing as JSON", () => {
  const a = file("before.md", BAD), b = file("after.md", GOOD);
  const r = run([a, b, "--json"]);
  assert.equal(r.status, 0, r.stderr);
  const j = JSON.parse(r.stdout);
  assert.equal(j.schemaVersion, 1);
  assert.equal(j.tool, "not-just-x");
  assert.equal(j.version, VERSION);
  assert.deepEqual(j.inputs, { before: a, after: b });
  assert.ok(j.before.score > j.after.score);
  assert.equal(j.delta.score, j.after.score - j.before.score);
  assert.ok(j.delta.rulesRemoved.includes("en-contrast-frame"));
  assert.ok(j.before.ruleHits.some((h) => h.id === "en-contrast-frame" && h.count > 0));
  assert.equal(j.after.findings.length, 0);
  assert.equal(j.facts.changed, 0);
  assert.equal(typeof j.facts.check, "number");
  assert.ok(j.unchangedSentences.of >= 2 && j.unchangedSentences.same >= 1);
  for (const k of ["before", "after", "facts", "total"]) assert.ok(j.timingMs[k] >= 0, `timing ${k}`);
  assert.equal(j.config.language, "en");
});

test("repro takes a preset and a rule subset, and a single file or stdin", () => {
  const a = file("one.md", BAD);
  const single = JSON.parse(run([a, "--json"]).stdout);
  assert.equal(single.input.file, a);
  assert.ok(single.score > 0);
  assert.ok(Array.isArray(single.ruleHits) && single.ruleHits.length > 0);
  assert.ok(single.timingMs.inspect >= 0 && single.timingMs.total >= 0);

  const preset = JSON.parse(run([a, "--json", "--preset", "listing", "--only", "en-contrast-frame"]).stdout);
  assert.equal(preset.mode, "product");
  assert.equal(preset.config.preset, "listing");
  assert.deepEqual(preset.config.only, ["en-contrast-frame"]);
  assert.deepEqual(Object.keys(preset.features), ["en-contrast-frame"]);

  const stdin = JSON.parse(run(["--stdin", "--json"], { input: BAD }).stdout);
  assert.equal(stdin.input.file, "-");
  assert.equal(stdin.language, "en");
});

test("repro --out writes the JSON and prints the human summary, and bad input fails clearly", () => {
  const a = file("out-a.md", BAD), b = file("out-b.md", GOOD), out = join(dir, "case.json");
  const human = run([a, b, "--out", out, "--preset", "caption"]);
  assert.equal(human.status, 0, human.stderr);
  assert.match(human.stdout, /not-just-x \d+\.\d+\.\d+ repro:/);
  assert.match(human.stdout, /slop score \d+ -> \d+/);
  assert.match(human.stdout, /facts:/);
  assert.match(human.stdout, /timing:/);
  const saved = JSON.parse(readFileSync(out, "utf8"));
  assert.equal(saved.schemaVersion, 1);
  assert.equal(saved.config.mode, "content");
  assert.equal(saved.inputs.after, b);

  assert.equal(run([]).status, 1);
  assert.equal(run([a, b, out]).status, 1);
  const unknown = run([a, "--only", "en-nope"]);
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown rule selector/);
  const missing = run([join(dir, "nope.md")]);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /cannot read/);
});

test("repro --out refuses to overwrite an input file, including aliases and hard links", () => {
  const a = file("guard-a.md", BAD), b = file("guard-b.md", GOOD), alias = join(dir, "guard-alias.md");
  linkSync(a, alias);
  for (const target of [a, b, alias]) {
    const r = run([a, b, "--out", target]);
    assert.equal(r.status, 1, target);
    assert.match(r.stderr, /--out cannot overwrite an input file/);
    assert.equal(readFileSync(a, "utf8"), BAD);
    assert.equal(readFileSync(b, "utf8"), GOOD);
  }
  const relative = run(["guard-a.md", "guard-b.md", "--out", "guard-a.md"], { cwd: dir });
  assert.equal(relative.status, 1);
  assert.match(relative.stderr, /--out cannot overwrite an input file/);
  assert.equal(readFileSync(a, "utf8"), BAD);
});
