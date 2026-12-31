import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const ref = readFileSync(join(ROOT, "skills/not-just-x/references/localisation.md"), "utf8");
const readmes = ["README.md", "README.id.md", "README.ms.md", "README.es.md", "README.ja.md", "README.zh.md"];

test("localisation is a shared reference linked from the manifest and all six READMEs", () => {
  assert.ok(manifest.shared.includes("localisation.md"), "localisation.md missing from manifest.shared");
  assert.equal(Object.values(manifest.domains).reduce((n, d) => n + Object.keys(d.subs).length, 0), 46);
  for (const file of readmes) {
    const text = readFileSync(join(ROOT, file), "utf8");
    assert.ok(text.includes("skills/not-just-x/references/localisation.md"), `${file}: localisation link missing`);
  }
});

test("localisation reference covers locale facts, conversions, dates, legal review and paired cases", () => {
  assert.match(ref, /^# Localisation and locale adaptation/m);
  for (const part of ["conversion rate", "3/4/2026", "IDR 245,000", "halal", "right-to-left", "[fill in: local phone number]", "alt-text.md", "charts.md", "seo.md", "## Second pass for this locale"]) {
    assert.ok(ref.includes(part), `localisation.md missing ${part}`);
  }
  assert.match(ref, /\[register\.md\]\(language\/register\.md\)/);
  assert.match(ref, /\[alt-text\.md\]\(mediums\/ux\/alt-text\.md\)/);
  assert.match(ref, /\[charts\.md\]\(mediums\/data\/charts\.md\)/);
  assert.match(ref, /\[seo\.md\]\(mediums\/product\/seo\.md\)/);
  const cases = behaviour.filter((c) => c.about === "localisation");
  assert.deepEqual(cases.map((c) => c.lang).sort(), ["en", "id"]);
  for (const c of cases) {
    assert.ok(c.judge.length >= 3, c.name);
    assert.ok(c.keep.every((p) => new RegExp(p, "i").test(c.prompt)), `${c.name}: keep pattern not in prompt`);
  }
});
