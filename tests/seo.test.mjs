import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const ref = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/product/seo.md"), "utf8");

test("SEO copy is a routed product sub-medium with its own aliases", () => {
  const entry = manifest.domains.product.subs.seo;
  assert.ok(entry, "product/seo missing from manifest");
  assert.equal(entry.file, "mediums/product/seo.md");
  assert.match(entry.when, /SEO titles/i);
  for (const alias of ["seo", "meta description", "title tag", "judul seo"]) assert.ok(entry.aliases.includes(alias), `missing alias ${alias}`);
  assert.equal(Object.values(manifest.domains).reduce((n, d) => n + Object.keys(d.subs).length, 0), 44);
  for (const q of ["write an SEO title and meta description for this coffee shop page", "tulis judul SEO dan meta description untuk halaman produk ini"]) {
    const r = routeQuery(q);
    assert.equal(r.chosen.sub, "product/seo", q);
    assert.equal(r.needsReview, false, q);
  }
  assert.equal(routeQuery("rapihin halaman landing produk ini").chosen.sub, "product/landing");
  assert.equal(routeQuery("bikinin deskripsi produk untuk marketplace").chosen.sub, "product/listing");
});

test("SEO reference covers snippets, slugs, keyword stuffing, exact facts and paired cases", () => {
  assert.match(ref, /^# SEO titles, meta descriptions and search copy/m);
  assert.match(ref, /^Use when: .*SEO titles/im);
  for (const part of ["50 to 60 characters", "140 to 160 characters", "[fill in:", "keyword stuffing", "URL slugs", "landing.md", "alt-text.md", "## Second pass for this medium"]) {
    assert.ok(ref.includes(part), `seo.md missing ${part}`);
  }
  assert.match(ref, /\[alt-text\.md\]\(\.\.\/ux\/alt-text\.md\)/);
  assert.match(ref, /\[landing\.md\]\(landing\.md\)/);
  const cases = behaviour.filter((c) => c.about === "seo");
  assert.deepEqual(cases.map((c) => c.lang).sort(), ["en", "id"]);
  for (const c of cases) {
    assert.ok(c.judge.length >= 3, c.name);
    assert.ok(c.keep.every((p) => new RegExp(p, "i").test(c.prompt)), `${c.name}: keep pattern not in prompt`);
  }
});
