import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { redactText, redactValue } from "../skills/not-just-x/scripts/redact.mjs";

const ROOT = join(import.meta.dirname, ".."), SCRIPTS = join(ROOT, "skills/not-just-x/scripts");
const run = (script, args) => spawnSync(process.execPath, [join(SCRIPTS, script), ...args], { encoding: "utf8" });
const dir = mkdtempSync(join(tmpdir(), "njx-redact-"));
const file = (name, text) => { writeFileSync(join(dir, name), text); return join(dir, name); };
test.after(() => rmSync(dir, { recursive: true, force: true }));

test("redaction masks emails, links, phone numbers and secret shapes but keeps ordinary facts", () => {
  const input = "Contact ana@example.com or +62 812-3456-7890. See https://example.com/a?token=abc123 and key sk-abcdefghijklmnop1234.";
  const out = redactText(input);
  assert.doesNotMatch(out, /ana@example\.com|812-3456|https:\/\/example\.com|sk-abcdef/);
  assert.match(out, /\[email\]/);
  assert.match(out, /\[phone\]/);
  assert.match(out, /\[link\]/);
  assert.match(out, /\[secret\]/);
  assert.equal(redactText("We sold 40 loaves on 12 March 2026 for Rp25.000."), "We sold 40 loaves on 12 March 2026 for Rp25.000.");
  assert.deepEqual(redactValue({ item: { from: "ana@example.com", count: 2 } }).item, { from: "[email]", count: 2 });
});

test("facts, check, slop and repro honour --redact without changing the facts", () => {
  const before = file("before.md", "We sold 40 loaves on Monday. Contact ana@example.com at https://example.com/shop for details.\n");
  const after = file("after.md", "We sold 50 loaves on Monday. Contact ana@example.com at https://example.com/shop for details.\n");
  const emailBefore = file("email-before.md", "Contact ana@example.com for the order.\n"), emailAfter = file("email-after.md", "Contact bob@example.com for the order.\n");
  const facts = run("facts.mjs", [emailBefore, emailAfter, "--json", "--redact"]);
  assert.equal(facts.status, 2);
  const fj = JSON.parse(facts.stdout);
  assert.equal(fj.changed, 2);
  assert.doesNotMatch(facts.stdout, /ana@example\.com|bob@example\.com/);
  assert.match(facts.stdout, /\[email\]/);
  const plainFacts = JSON.parse(run("facts.mjs", [emailBefore, emailAfter, "--json"]).stdout);
  assert.match(JSON.stringify(plainFacts), /ana@example\.com/);

  const check = run("check.mjs", [before, after, "--json", "--redact"]);
  assert.equal(check.status, 0, check.stderr);
  const cj = JSON.parse(check.stdout);
  assert.equal(cj.facts.changed, 2);
  assert.doesNotMatch(check.stdout, /ana@example\.com|https:\/\/example\.com/);

  const slop = run("slop.mjs", [before, "--json", "--redact"]);
  assert.equal(slop.status, 0, slop.stderr);
  assert.doesNotMatch(slop.stdout, /ana@example\.com|https:\/\/example\.com/);

  const repro = run("repro.mjs", [before, after, "--json", "--redact"]);
  assert.equal(repro.status, 0, repro.stderr);
  const rj = JSON.parse(repro.stdout);
  assert.equal(rj.facts.changed, 2);
  assert.doesNotMatch(repro.stdout, /ana@example\.com|https:\/\/example\.com/);
});
