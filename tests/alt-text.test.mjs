import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const ref = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/ux/alt-text.md"), "utf8");

test("alt-text is a routed UI/UX sub-medium with its own aliases", () => {
  const entry = manifest.domains.ux.subs["alt-text"];
  assert.ok(entry, "ux/alt-text missing from manifest");
  assert.equal(entry.file, "mediums/ux/alt-text.md");
  assert.match(entry.when, /image alt text/i);
  for (const alias of ["alt text", "image description", "teks alternatif", "deskripsi gambar"]) assert.ok(entry.aliases.includes(alias), `missing alias ${alias}`);
  assert.equal(Object.values(manifest.domains).reduce((n, d) => n + Object.keys(d.subs).length, 0), 44);
  assert.ok(!manifest.domains.data.subs.charts.aliases.includes("alt text"), "generic alt text alias belongs to ux/alt-text");
  assert.ok(!manifest.domains.ux.subs["notifications-a11y"].aliases.includes("alt text"), "generic alt text alias belongs to ux/alt-text");
  for (const q of ["write alt text for a photo of a red bike outside the shop", "tulis deskripsi gambar untuk foto produk sepatu"]) {
    const r = routeQuery(q);
    assert.equal(r.chosen.sub, "ux/alt-text", q);
    assert.equal(r.needsReview, false, q);
  }
  assert.equal(routeQuery("write chart alt text for this bar chart").chosen.sub, "data/charts");
});

test("alt-text reference covers image roles, decorative alt, exact facts and paired behaviour cases", () => {
  assert.match(ref, /^# Alt text/m);
  assert.match(ref, /^Use when: .*alt text/im);
  for (const part of ["alt=\"\"", "decorative", "image of", "IMG_", "125 characters", "[fill in:", "gambar", "foto", "alt.mjs", "## Second pass for this medium"]) {
    assert.ok(ref.includes(part), `alt-text.md missing ${part}`);
  }
  assert.match(ref, /\[charts\.md\]\(\.\.\/data\/charts\.md\)/);
  assert.match(ref, /\[notifications-a11y\.md\]\(notifications-a11y\.md\)/);
  const cases = behaviour.filter((c) => c.about === "alt-text");
  assert.deepEqual(cases.map((c) => c.lang).sort(), ["en", "id"]);
  for (const c of cases) {
    assert.ok(c.judge.length >= 3, c.name);
    assert.ok(c.keep.every((p) => new RegExp(p).test(c.prompt)), `${c.name}: keep pattern not in prompt`);
  }
});
