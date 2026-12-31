import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { RULES } from "../skills/not-just-x/scripts/slop.mjs";

const ROOT = join(import.meta.dirname, "..");
const doc = readFileSync(join(ROOT, "docs/LANGUAGE-READINESS.md"), "utf8");
const texts = readdirSync(join(ROOT, "data/texts")).filter((f) => f.endsWith(".jsonl"));
const rows = texts.flatMap((f) => readFileSync(join(ROOT, "data/texts", f), "utf8").split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line)));
const readmes = ["README.md", "README.id.md", "README.ms.md", "README.es.md", "README.ja.md", "README.zh.md"];
const BETA = {
  zh: { name: "Mandarin", cases: 6, reference: "chinese.md" },
  ja: { name: "Japanese", cases: 5, reference: "japanese.md" },
  ko: { name: "Korean", cases: 5, reference: "korean.md" },
  fr: { name: "French", cases: 5, reference: "french.md" },
};

test("language readiness table matches rules, corpus rows, cases and beta labels", () => {
  for (const [lang, meta] of Object.entries(BETA)) {
    const human = rows.filter((r) => r.lang === lang && r.label === "human").length;
    const machine = rows.filter((r) => r.lang === lang && r.label === "ai").length;
    const rules = RULES.filter((r) => r.id.startsWith(`${lang}-`)).length;
    const cases = behaviour.filter((c) => c.lang === lang).length;
    assert.equal(cases, meta.cases, `${lang} behaviour cases`);
    const row = doc.split(/\r?\n/).find((line) => line.startsWith(`| ${meta.name} (\`${lang}\`) |`));
    assert.ok(row, `${lang} readiness row missing`);
    assert.match(row, new RegExp(`^\\| ${meta.name} \\(\\\`${lang}\\\`\\) \\| beta \\| ${rules} \\| ${human} \\| ${machine} \\|`), `${lang} readiness counts: ${row}`);
    assert.match(row, new RegExp(`\\| ${cases} \\|`), `${lang} case count`);
    assert.ok(doc.includes(`references/language/${meta.reference}`) || readFileSync(join(ROOT, "skills/not-just-x/references/language", meta.reference), "utf8").includes("beta"), `${lang} beta marker`);
  }
});

test("beta language references state beta and readiness doc keeps the native-review gate", () => {
  for (const meta of Object.values(BETA)) {
    const ref = readFileSync(join(ROOT, "skills/not-just-x/references/language", meta.reference), "utf8");
    assert.match(ref, /beta/i, `${meta.reference} lacks beta marker`);
  }
  for (const heading of ["## Criteria before any stable label", "## Native review sign-off", "## Current status", "No pack will be renamed stable by an autonomous batch"]) assert.ok(doc.includes(heading), `LANGUAGE-READINESS missing ${heading}`);
  for (const name of Object.values(BETA).map((m) => m.name)) {
    const signoff = doc.split(/\r?\n/).find((line) => line.startsWith(`| ${name} (\``) && line.includes("not yet recorded"));
    assert.ok(signoff, `${name} native review must stay recorded as missing`);
  }
  assert.equal((doc.match(/not yet recorded/g) ?? []).length >= 4, true, "native review table must not claim a review");
});

test("readiness criteria and native sign-off table cover every beta pack", () => {
  for (const n of [1, 2, 3, 4, 5]) assert.match(doc, new RegExp(`^${n}\\. \\*\\*`, "m"), `criterion ${n}`);
  for (const meta of Object.values(BETA)) {
    const row = doc.split(/\r?\n/).find((line) => line.startsWith(`| ${meta.name} (\``) && line.includes("not yet recorded"));
    assert.ok(row && row.includes("blocked pending native review"), `${meta.name} sign-off row`);
  }
  assert.ok(doc.includes("At least 300 human texts"), "human corpus criterion");
  assert.ok(doc.includes("native review"), "native review criterion");
});

test("all six READMEs link the language readiness page", () => {
  for (const f of readmes) {
    const text = readFileSync(join(ROOT, f), "utf8");
    assert.ok(text.includes("docs/LANGUAGE-READINESS.md"), `${f}: missing language readiness link`);
  }
});
