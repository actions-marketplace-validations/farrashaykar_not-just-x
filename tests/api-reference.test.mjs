import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const ref = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/code/api-reference.md"), "utf8");

test("api-reference is a routed Code sub-medium with its own aliases", () => {
  const entry = manifest.domains.code.subs["api-reference"];
  assert.ok(entry, "code/api-reference missing from manifest");
  assert.equal(entry.file, "mediums/code/api-reference.md");
  assert.match(entry.when, /API reference/i);
  for (const alias of ["api reference", "dokumentasi api", "cli help", "config reference"]) assert.ok(entry.aliases.includes(alias), `missing alias ${alias}`);
  assert.equal(Object.values(manifest.domains).reduce((n, d) => n + Object.keys(d.subs).length, 0), 46);
  assert.ok(!manifest.domains.code.subs["readme-docs"].aliases.includes("api reference"), "api reference alias belongs to code/api-reference");
  assert.ok(!manifest.domains.code.subs["readme-docs"].aliases.includes("cli help"), "cli help alias belongs to code/api-reference");
  for (const q of ["write API reference docs for the refunds endpoint", "tulis dokumentasi API untuk endpoint refund"]) {
    const r = routeQuery(q);
    assert.equal(r.chosen.sub, "code/api-reference", q);
    assert.equal(r.needsReview, false, q);
  }
  assert.equal(routeQuery("write CLI help for the export command").chosen.sub, "code/api-reference");
  assert.equal(routeQuery("clean up the comments in this bash script").chosen.sub, "code/comments");
});

test("api-reference reference covers exact facts, real examples and paired behaviour cases", () => {
  assert.match(ref, /^# API reference/m);
  assert.match(ref, /^Use when: .*API reference/im);
  for (const part of ["Match the code", "Every entry has the caller's facts", "[fill in:", "## Avoid", "## Example", "## Second pass for this medium"]) {
    assert.ok(ref.includes(part), `api-reference.md missing ${part}`);
  }
  assert.match(ref, /comments\.md/);
  assert.match(ref, /readme-docs\.md/);
  const cases = behaviour.filter((c) => c.about === "api-reference");
  assert.deepEqual(cases.map((c) => c.lang).sort(), ["en", "id"]);
  for (const c of cases) {
    assert.ok(c.judge.length >= 3, c.name);
    assert.ok(c.keep.every((p) => new RegExp(p).test(c.prompt)), `${c.name}: keep pattern not in prompt`);
  }
});
