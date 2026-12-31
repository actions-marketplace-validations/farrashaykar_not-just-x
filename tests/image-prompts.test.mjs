import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const ref = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/prompt/image-prompts.md"), "utf8");

test("image prompts are a routed prompt sub-medium with their own aliases", () => {
  const entry = manifest.domains.prompt.subs["image-prompts"];
  assert.ok(entry, "prompt/image-prompts missing from manifest");
  assert.equal(entry.file, "mediums/prompt/image-prompts.md");
  assert.match(entry.when, /text-to-image/i);
  for (const alias of ["image prompt", "text-to-image", "inpainting", "prompt gambar"]) assert.ok(entry.aliases.includes(alias), `missing alias ${alias}`);
  assert.equal(Object.values(manifest.domains).reduce((n, d) => n + Object.keys(d.subs).length, 0), 44);
  for (const q of ["write an image prompt for a product photo of a red bike", "bikinin prompt gambar untuk thumbnail podcast"]) {
    const r = routeQuery(q);
    assert.equal(r.chosen.sub, "prompt/image-prompts", q);
    assert.equal(r.needsReview, false, q);
  }
  assert.equal(routeQuery("tighten this system prompt and keep the JSON keys").chosen.sub, "prompt/system");
});

test("image prompt reference covers facts, framing, quality-word bans and paired behaviour cases", () => {
  assert.match(ref, /^# Image prompts/m);
  assert.match(ref, /^Use when: .*prompt/im);
  for (const part of ["aspect ratio", "4:5", "masterpiece", "8k", "inpainting", "[fill in:", "alt-text.md", "## Second pass for this medium"]) {
    assert.ok(ref.includes(part), `image-prompts.md missing ${part}`);
  }
  assert.match(ref, /\[alt-text\.md\]\(\.\.\/ux\/alt-text\.md\)/);
  const cases = behaviour.filter((c) => c.about === "image-prompt");
  assert.deepEqual(cases.map((c) => c.lang).sort(), ["en", "id"]);
  for (const c of cases) {
    assert.ok(c.judge.length >= 3, c.name);
    assert.ok(c.keep.every((p) => new RegExp(p, "i").test(c.prompt)), `${c.name}: keep pattern not in prompt`);
  }
});
