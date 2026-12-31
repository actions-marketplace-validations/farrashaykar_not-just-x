import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const ref = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/formal/slides.md"), "utf8");

test("slides are a routed formal sub-medium with their own aliases", () => {
  const entry = manifest.domains.formal.subs.slides;
  assert.ok(entry, "formal/slides missing from manifest");
  assert.equal(entry.file, "mediums/formal/slides.md");
  assert.match(entry.when, /slide decks/i);
  for (const alias of ["slide deck", "pitch deck", "speaker notes", "presentasi"]) assert.ok(entry.aliases.includes(alias), `missing alias ${alias}`);
  assert.equal(Object.values(manifest.domains).reduce((n, d) => n + Object.keys(d.subs).length, 0), 46);
  for (const q of ["turn these notes into a 3-slide deck outline with speaker notes", "rapihin slide presentasi ini"]) {
    const r = routeQuery(q);
    assert.equal(r.chosen.sub, "formal/slides", q);
    assert.equal(r.needsReview, false, q);
  }
  assert.equal(routeQuery("perbaiki pidato sambutan perpisahan").chosen.sub, "formal/speech");
});

test("slides reference covers one idea per slide, exact facts, speaker notes and paired cases", () => {
  assert.match(ref, /^# Slide decks/m);
  assert.match(ref, /^Use when: .*slide/im);
  for (const part of ["One idea per slide", "[fill in:", "speaker notes", "Thank you!", "alt-text.md", "## Second pass for this medium"]) {
    assert.ok(ref.includes(part), `slides.md missing ${part}`);
  }
  assert.match(ref, /\[alt-text\.md\]\(\.\.\/ux\/alt-text\.md\)/);
  assert.match(ref, /\[speech\.md\]\(speech\.md\)/);
  assert.match(ref, /\[formatting\.md\]\(\.\.\/\.\.\/formatting\.md\)/);
  const cases = behaviour.filter((c) => c.about === "slide-deck");
  assert.deepEqual(cases.map((c) => c.lang).sort(), ["en", "id"]);
  for (const c of cases) {
    assert.ok(c.judge.length >= 3, c.name);
    assert.ok(c.keep.every((p) => new RegExp(p, "i").test(c.prompt)), `${c.name}: keep pattern not in prompt`);
  }
});
