import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { inspectSeo } from "../skills/not-just-x/scripts/seo.mjs";

const ROOT = join(import.meta.dirname, "..");
const SCRIPT = join(ROOT, "skills/not-just-x/scripts/seo.mjs");
const BIN = join(ROOT, "bin/not-just-x.mjs");

test("clean HTML page metadata produces no SEO findings", () => {
  const html = `<!doctype html>
<html lang="en">
<head>
  <title>Kenari Coffee: pour-over from Rp32,000 in Bandung</title>
  <meta content="Single-origin beans roasted in Bandung. Pour-over from Rp32,000, open 08.00-17.00 at Jalan Braga 14." name="description">
  <script>const sample = "<title>bad title | No.1 coffee | order now</title>";</script>
  <!-- <h1>Old heading</h1> -->
</head>
<body><h1>Kenari Coffee</h1><p>Pour-over and beans.</p></body>
</html>`;
  assert.deepEqual(inspectSeo(html, { file: "page.html" }).findings, []);
});

test("SEO check finds long or stuffed titles, descriptions, claims, stock phrases and H1 problems", () => {
  const bad = `<title>Best Coffee Shop in Bandung | Kenari Coffee | No.1 Coffee | Order Now</title>
<meta name="description" content="Looking for the best coffee? Look no further! Coffee, coffee, coffee, coffee, limited time, order now, open daily at Jalan Braga 14 in Bandung and ready for everyone today.">
<h1>Kenari Coffee</h1>
<h1>Our menu</h1>`;
  const result = inspectSeo(bad, { file: "bad.html" });
  const rules = result.findings.map((f) => f.rule);
  for (const rule of ["seo-title-long", "seo-keyword-stuffing", "seo-ranking-claim", "seo-slop-phrase", "seo-description-long", "seo-multiple-h1"]) assert.ok(rules.includes(rule), `${rule} in ${rules.join(", ")}`);
  assert.ok(result.findings.some((f) => f.rule === "seo-keyword-stuffing" && /^title:/.test(f.quote)));
  assert.ok(result.findings.some((f) => f.rule === "seo-keyword-stuffing" && /^description:/.test(f.quote)));
  const missing = inspectSeo("<html><body><p>No metadata at all.</p></body></html>", { file: "empty.html" }).findings.map((f) => f.rule);
  for (const rule of ["seo-missing-title", "seo-missing-description", "seo-missing-h1"]) assert.ok(missing.includes(rule), `${rule} in ${missing.join(", ")}`);
  const short = inspectSeo(`<title>Kenari Coffee</title>\n<meta name="description" content="Coffee in Bandung.">\n<h1>Kenari Coffee</h1>`, { file: "short.html" }).findings.map((f) => f.rule);
  assert.deepEqual(short, ["seo-description-short"]);
});

test("SEO findings carry line numbers and decode HTML entities", () => {
  const html = `<html>
<head>
<title>Kenari &amp; Co</title>
<meta name="description" content="Coffee &amp; tea in Bandung.">
</head>
<body>
<h1>Kenari</h1>
</body>
</html>`;
  const result = inspectSeo(html, { file: "lines.html" });
  assert.equal(result.findings.length, 1);
  assert.equal(result.findings[0].rule, "seo-description-short");
  assert.equal(result.findings[0].line, 4);
  assert.match(result.findings[0].quote, /Coffee & tea/);
});

test("SEO CLI, npm bin wrapper, --redact and --fail exit code work", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-seo-"));
  try {
    const file = join(dir, "bad.html");
    writeFileSync(file, `<title>Email sales@example.com | No.1 Coffee | Bandung</title>\n<meta name="description" content="Coffee in Bandung.">\n<h1>Kenari Coffee</h1>\n`);
    const json = spawnSync(process.execPath, [SCRIPT, file, "--json"], { encoding: "utf8" });
    assert.equal(json.status, 0, json.stderr);
    const out = JSON.parse(json.stdout);
    assert.ok(out.findings.some((f) => f.rule === "seo-ranking-claim"));
    const failed = spawnSync(process.execPath, [SCRIPT, file, "--fail"], { encoding: "utf8" });
    assert.equal(failed.status, 2);
    const redacted = spawnSync(process.execPath, [SCRIPT, file, "--json", "--redact"], { encoding: "utf8" });
    assert.match(redacted.stdout, /\[email\]/);
    assert.doesNotMatch(redacted.stdout, /sales@example\.com/);
    const wrapped = spawnSync(process.execPath, [BIN, "seo", file], { encoding: "utf8" });
    assert.equal(wrapped.status, 0, wrapped.stderr);
    assert.match(wrapped.stdout, /SEO finding/);
    const help = spawnSync(process.execPath, [BIN, "--help"], { encoding: "utf8" });
    assert.match(help.stdout, /seo\s+check HTML SEO title, meta description and H1/);
    const badExt = join(dir, "notes.txt");
    writeFileSync(badExt, "x");
    assert.equal(spawnSync(process.execPath, [SCRIPT, badExt]).status, 1);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
