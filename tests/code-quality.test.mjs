import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const ref = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/code/quality.md"), "utf8");
const doc = readFileSync(join(ROOT, "docs/CODE-QUALITY.md"), "utf8");
const core = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/code/core.md"), "utf8");

test("quality is a routed Code sub-medium with its own aliases", () => {
  const entry = manifest.domains.code.subs.quality;
  assert.ok(entry, "code/quality missing from manifest");
  assert.equal(entry.file, "mediums/code/quality.md");
  assert.match(entry.when, /quality/i);
  for (const alias of ["code quality", "code quality report", "kualitas kode", "secure coding", "technical debt"]) assert.ok(entry.aliases.includes(alias), `missing alias ${alias}`);
  assert.equal(Object.values(manifest.domains).reduce((n, d) => n + Object.keys(d.subs).length, 0), 46);
  for (const q of ["write a code quality report for the parser module", "tulis laporan kualitas kode untuk modul ini"]) {
    const r = routeQuery(q);
    assert.equal(r.chosen.sub, "code/quality", q);
    assert.equal(r.needsReview, false, q);
  }
  assert.equal(routeQuery("write API reference docs for the refunds endpoint").chosen.sub, "code/api-reference");
  assert.match(core, /quality\.md/);
});

test("quality reference and standards crosswalk cover global standards and paired cases", () => {
  assert.match(ref, /^# Code quality/m);
  assert.match(ref, /^Use when: .*quality reports/im);
  for (const part of ["## Specific checks", "## Standards lenses", "## Avoid", "## Example", "## Second pass for this medium", "ISO/IEC 25010:2023", "ISO/IEC 5055:2021", "OWASP ASVS 5.0.0", "CWE", "NIST SP 800-218 SSDF 1.1", "WCAG 2.2", "[fill in:"]) {
    assert.ok(ref.includes(part), `quality.md missing ${part}`);
  }
  assert.match(ref, /not proof of compliance|not a compliance claim/i);
  for (const part of ["Checked 31 December 2026", "ISO/IEC 25010", "ISO/IEC 5055", "OWASP ASVS", "CWE Top 25", "NIST SP 800-218", "SEI CERT", "WCAG", "Google Engineering Practices", "https://www.iso.org/standard/78176.html", "https://www.iso.org/standard/80623.html", "https://asvs.owasp.org/", "https://csrc.nist.gov/pubs/sp/800/218/final", "https://www.w3.org/TR/WCAG22/", "not a certification", "Coverage is about 93.9% lines and 84.0% branches"]) {
    assert.ok(doc.includes(part), `CODE-QUALITY missing ${part}`);
  }
  const cases = behaviour.filter((c) => c.about === "code-quality");
  assert.deepEqual(cases.map((c) => c.lang).sort(), ["en", "id"]);
  for (const c of cases) {
    assert.ok(c.judge.length >= 3, c.name);
    assert.ok(c.keep.every((p) => new RegExp(p).test(c.prompt)), `${c.name}: keep pattern not in prompt`);
  }
});
