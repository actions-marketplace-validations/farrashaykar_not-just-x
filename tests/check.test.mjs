import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const SCRIPT = join(import.meta.dirname, "../skills/not-just-x/scripts/check.mjs"), run = (...a) => spawnSync(process.execPath, [SCRIPT, ...a], { encoding: "utf8" });
const SLOP = join(import.meta.dirname, "../skills/not-just-x/scripts/slop.mjs"), runSlop = (...a) => spawnSync(process.execPath, [SLOP, ...a], { encoding: "utf8" });
const dir = mkdtempSync(join(tmpdir(), "njx-test-")), file = (n, t) => { writeFileSync(join(dir, n), t); return join(dir, n); };
test.after(() => rmSync(dir, { recursive: true, force: true }));

test("an edit in place is compared with the kept original", () => {
  const f = file("a.md", "It's not just a shop, it's a movement. We sold 40 loaves on Monday.");
  assert.match(run("--start", f).stdout, /en-contrast-frame[\s\S]*original is kept/);
  file("a.md", "We sold 50 loaves on Monday."); assert.match(run(f).stdout, /No known pattern left[\s\S]*number is gone[^\n]*40[\s\S]*not in the original[^\n]*50/);
  file("a.md", "We sold 40 loaves on Monday."); assert.doesNotMatch(run(f).stdout, /number is gone/);
});
test("one file without a kept original gives a report", () => assert.match(run(file("b.md", "Kami bukan sekadar toko, tapi rumah kedua.")).stdout, /^slop score \d+ of 100/));
test("two files, and open gaps are listed", () => assert.match(run(file("c.md", "It opens soon."), file("d.md", "It opens on [fill in: date].")).stdout, /Gaps the user has to fill: \[fill in: date\]/));
test("code gets findings and no score", () => { const r = run(file("e.js", "// Import the fs module\nimport fs from 'node:fs';\n")).stdout; assert.match(r, /1 finding [\s\S]*en-comment-narration/); assert.doesNotMatch(r, /slop score/); });
test("wrong use explains itself", () => { const r = run("--mode", "poem"); assert.equal(r.status, 1); assert.match(r.stderr, /Usage/); });
test("unchanged sentences are counted", () => {
  const a = "We bake bread every day. The shop opens at seven. My sister runs the till. The oven came from Bandung.", b = "We bake bread every day. We open at seven. My sister runs the till! The oven is from Bandung.";
  assert.match(run(file("f.md", a), file("g.md", b)).stdout, /2 of 4 sentences are unchanged/);
});
test("--json gives the same comparison as structured data", () => {
  const a = file("h.md", "It's not just a shop, it's a movement. We sold 40 loaves on Monday."), b = file("i.md", "We sold 40 loaves on Monday.");
  const j = JSON.parse(run(a, b, "--json").stdout);
  assert.equal(j.before.score > j.after.score, true);
  assert.equal(j.facts.changed, 0);
  assert.equal(j.after.findings.length, 0);
});
test("--fail-on exits with code 2 when the score reaches the threshold", () => {
  const bad = file("j.md", "It's not just a shop, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer. It isn't just service, it's a passion. Let's dive in.");
  assert.equal(run("--fail-on", "70", bad).status, 2);
  assert.equal(run("--fail-on", "101", bad).status, 1);
  assert.equal(runSlop("--fail-on", "70", bad).status, 2);
  assert.equal(runSlop("--fail-on", "abc", bad).status, 1);
  assert.equal(run("--fail-on", "100", file("k.md", "We sold 40 loaves on Monday.")).status, 0);
});
