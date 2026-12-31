import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { RULES } from "../skills/not-just-x/scripts/slop.mjs";

const ROOT = join(import.meta.dirname, ".."), read = (f) => readFileSync(join(ROOT, f), "utf8");
const readmes = ["README.md", "README.id.md", "README.ms.md", "README.es.md", "README.ja.md", "README.zh.md"];

test("the seven hardening areas stay wired into manifest, skill, docs and tests", () => {
  const hardening = read("skills/not-just-x/references/hardening.md");
  const manifest = JSON.parse(read("skills/not-just-x/references/manifest.json"));
  assert.ok(manifest.shared.includes("hardening.md"));
  for (const heading of [
    "Banned vocabulary and cliché list",
    "Punctuation and symbol hygiene",
    "Sentence rhythm and burstiness",
    "Structural formula ban",
    "Voice, tone and register",
    "Citation and evidence grounding",
    "Negative constraints and self-correction checklist",
  ]) assert.ok(hardening.includes(heading), `hardening missing ${heading}`);
  for (const lang of ["English", "Indonesian", "Mandarin"]) assert.ok(hardening.includes(lang), `hardening missing ${lang}`);
  assert.match(hardening, /em dash/i);
  assert.match(hardening, /Never invent|Never, unless/i);
  assert.ok(read("skills/not-just-x/SKILL.md").includes("references/hardening.md"));
  for (const f of readmes) {
    const text = read(f);
    assert.ok(text.includes("references/hardening.md"), `${f}: hardening link missing`);
    for (const badge of ["support-GitHub", "harness%20%26%20IDE-Claude", "interfaces-CLI"]) assert.ok(text.includes(badge), `${f}: ${badge} badge missing`);
  }
  assert.match(read("docs/ARCHITECTURE.md"), /hardening\.md/);
  for (const asset of ["docs/assets/banner.svg", "docs/assets/social-preview.svg"]) assert.ok(read(asset).includes(`${RULES.length} rules`), `${asset}: rule count is stale`);
});
