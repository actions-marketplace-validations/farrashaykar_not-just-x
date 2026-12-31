import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import behaviour from "../evals/cases/behaviour.mjs";
import { routeQuery } from "../skills/not-just-x/scripts/route.mjs";

const ROOT = join(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(ROOT, "skills/not-just-x/references/manifest.json"), "utf8"));
const ref = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/content/newsletter.md"), "utf8");

test("newsletter is a routed Content sub-medium with its own aliases", () => {
  const entry = manifest.domains.content.subs.newsletter;
  assert.ok(entry, "content/newsletter missing from manifest");
  assert.equal(entry.file, "mediums/content/newsletter.md");
  assert.match(entry.when, /newsletter/i);
  for (const alias of ["newsletter", "buletin", "email newsletter", "mailing list"]) assert.ok(entry.aliases.includes(alias), `missing alias ${alias}`);
  assert.equal(Object.values(manifest.domains).reduce((n, d) => n + Object.keys(d.subs).length, 0), 45);
  assert.ok(!manifest.domains.content.subs["long-form"].aliases.includes("newsletter"), "newsletter alias belongs to content/newsletter");
  for (const q of ["edit this newsletter issue and its subject line", "tulis newsletter bulanan untuk anggota koperasi"]) {
    const r = routeQuery(q);
    assert.equal(r.chosen.sub, "content/newsletter", q);
    assert.equal(r.needsReview, false, q);
  }
  assert.equal(routeQuery("write a long article about local buses").chosen.sub, "content/long-form");
});

test("email and long-form references point newsletter requests to the newsletter file", () => {
  const email = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/content/email.md"), "utf8");
  const longForm = readFileSync(join(ROOT, "skills/not-just-x/references/mediums/content/long-form.md"), "utf8");
  assert.match(email, /newsletter\.md/);
  assert.match(longForm, /newsletter\.md/);
  assert.ok(!manifest.domains.content.subs["long-form"].aliases.includes("newsletter"));
});

test("newsletter reference covers subject lines, exact facts and paired behaviour cases", () => {
  assert.match(ref, /^# Newsletter/m);
  assert.match(ref, /^Use when: .*newsletter/im);
  for (const part of ["subject line", "preview text", "[fill in:", "## Avoid", "## Example", "## Second pass for this medium"]) {
    assert.ok(ref.includes(part), `newsletter.md missing ${part}`);
  }
  assert.match(ref, /email\.md/);
  assert.match(ref, /long-form\.md/);
  const cases = behaviour.filter((c) => c.name.startsWith("newsletter-subject-"));
  assert.deepEqual(cases.map((c) => c.lang).sort(), ["en", "id"]);
  for (const c of cases) {
    assert.ok(c.judge.length >= 3, c.name);
    assert.ok(c.keep.every((p) => new RegExp(p).test(c.prompt)), `${c.name}: keep pattern not in prompt`);
  }
});
