import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const REF = join(ROOT, "skills/not-just-x/references");
const manifest = JSON.parse(readFileSync(join(REF, "manifest.json"), "utf8"));
const readmes = ["README.md", "README.id.md", "README.ms.md", "README.es.md", "README.ja.md", "README.zh.md"];
const DOMAIN_ABOUT = {
  content: ["content"],
  product: ["product", "seo"],
  career: ["profile"],
  academic: ["academic"],
  code: ["code", "api-reference"],
  ux: ["ux", "alt-text"],
  docs: ["docs"],
  prompt: ["prompt", "image-prompt"],
  data: ["data"],
  education: ["education"],
  formal: ["formal", "slide-deck"],
};
const DOMAIN_QUERY = {
  content: "edit this newsletter issue and its subject line",
  product: "write an SEO title and meta description for this coffee shop page",
  career: "perbaiki surat lamaran kerja yang kaku",
  academic: "edit this thesis abstract for a journal",
  code: "write API reference docs for the refunds endpoint",
  ux: "write alt text for a photo of a red bike outside the shop",
  docs: "write a help center article about refunds",
  prompt: "write an image prompt for a product photo of a red bike",
  data: "rapihin ringkasan dashboard penjualan buat direksi",
  education: "rapihin rubrik penilaian dan rencana pembelajaran",
  formal: "rapihin slide presentasi ini",
};

test("every medium domain has a core reference, sub references with aliases and second-pass guidance", () => {
  for (const [id, domain] of Object.entries(manifest.domains)) {
    const core = readFileSync(join(REF, domain.core), "utf8");
    assert.match(core, /^# /m, `${id} core heading`);
    assert.match(core, /^## (?:Read first|Ask first|Before writing)\b/m, `${id} core read-first section`);
    assert.match(core, /^## Examples?\b/m, `${id} core examples`);
    assert.match(core, /^## Second pass for this medium\b/m, `${id} core second pass`);
    const subs = Object.entries(domain.subs);
    assert.ok(subs.length >= 2, `${id} needs at least two sub-mediums`);
    for (const [sub, entry] of subs) {
      assert.ok(Array.isArray(entry.aliases) && entry.aliases.length >= 1, `${id}/${sub} needs at least one alias`);
      const ref = readFileSync(join(REF, entry.file), "utf8");
      assert.match(ref, /^# /m, `${id}/${sub} heading`);
      assert.match(ref, /^Use when:/im, `${id}/${sub} Use when line`);
    }
  }
});

test("every sub-medium reference has a guidance section and a worked example", () => {
  for (const [id, domain] of Object.entries(manifest.domains)) {
    for (const [sub, entry] of Object.entries(domain.subs)) {
      const ref = readFileSync(join(REF, entry.file), "utf8");
      assert.match(ref, /^## \S/m, `${id}/${sub} needs a guidance section`);
      assert.match(ref, /Example|Before:|Sebelum:/i, `${id}/${sub} needs a worked example`);
    }
  }
});

test("every medium domain has paired English and Indonesian behaviour cases", () => {
  for (const [id, abouts] of Object.entries(DOMAIN_ABOUT)) {
    for (const lang of ["en", "id"]) {
      assert.ok(behaviour.some((c) => c.lang === lang && abouts.includes(c.about)), `${id}: missing ${lang} behaviour case`);
    }
  }
  assert.equal(Object.keys(DOMAIN_ABOUT).sort().join(","), Object.keys(manifest.domains).sort().join(","));
});

test("every medium domain routes from a clear request to its own core", () => {
  for (const [id, query] of Object.entries(DOMAIN_QUERY)) {
    const r = routeQuery(query);
    assert.equal(r.needsReview, false, query);
    assert.equal(r.chosen?.domain, id, `${query} -> ${r.chosen?.domain}`);
    assert.ok(r.chosen?.core.endsWith(`/mediums/${id}/core.md`), `${id} core path`);
  }
});

test("all six READMEs mark every medium domain Ready in the medium table", () => {
  for (const file of readmes) {
    const text = readFileSync(join(ROOT, file), "utf8");
    for (const [id, domain] of Object.entries(manifest.domains)) {
      const row = text.split(/\r?\n/).find((line) => line.includes(`skills/not-just-x/references/${domain.core}`));
      assert.ok(row, `${file}: missing row for ${id}`);
      assert.match(row, /\|\s*(?:Ready|Siap|Sedia|Listo|就绪|対応済み)\s*\|/, `${file}: ${id} is not marked Ready`);
      assert.ok(!/\|\s*(?:Beta|ベータ)\s*\|/.test(row), `${file}: ${id} still marked Beta`);
    }
    assert.ok(!/\|\s*(?:Beta|ベータ)\s*\|/.test(text.split("## What it handles")[1]?.split("## ")[0] ?? ""), `${file}: Beta medium status remains`);
  }
});
