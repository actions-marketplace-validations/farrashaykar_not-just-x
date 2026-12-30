import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { inspectAlt } from "../skills/not-just-x/scripts/alt.mjs";

const ROOT = join(import.meta.dirname, "..");
const SCRIPT = join(ROOT, "skills/not-just-x/scripts/alt.mjs");
const BIN = join(ROOT, "bin/not-just-x.mjs");

test("clean HTML, SVG and Markdown alt text produces no findings", () => {
  const html = `<img src="bike.jpg" alt="Red children's bike with a front basket outside the shop">
<img src="divider.svg" alt="">
<img src="{hero}" alt="{alt}">`;
  assert.deepEqual(inspectAlt(html, { file: "page.html" }).findings, []);
  const svg = `<svg><image href="x.png"/><img src="icon.svg" alt="Open cart"></svg>`;
  assert.deepEqual(inspectAlt(svg, { file: "icon.svg" }).findings, []);
  const md = "![Settings page with the Reset password button](settings.png)\n\n![](divider.svg)\n\n```html\n<img src=\"x.png\">\n```\n\nInline `<img src=\"y.png\">` code.";
  assert.deepEqual(inspectAlt(md, { file: "page.md" }).findings, []);
});

test("HTML alt check finds missing, generic, filename, redundant, keyword, long and duplicate alt", () => {
  const html = [
    `<img src="a.jpg">`,
    `<img src="b.jpg" alt="image">`,
    `<img src="c.jpg" alt="IMG_2041.jpg">`,
    `<img src="d.jpg" alt="Photo of a red bike">`,
    `<img src="e.jpg" alt="red bike | basket | Jakarta #promo">`,
    `<img src="f.jpg" alt="Red children's bike with a front basket, parked outside the shop on a sunny Saturday morning near the market stalls and the old clock tower">`,
    `<img src="g.jpg" alt="Red cargo bike parked by the harbour">`,
    `<img src="h.jpg" alt="Red cargo bike parked by the harbour">`,
  ].join("\n");
  const result = inspectAlt(html, { file: "bad.html" });
  const rules = result.findings.map((f) => f.rule);
  for (const rule of ["alt-missing", "alt-generic", "alt-filename", "alt-redundant", "alt-keywords", "alt-long", "alt-duplicate"]) assert.ok(rules.includes(rule), `${rule} in ${rules.join(", ")}`);
  const lines = result.findings.map((f) => `${f.line}:${f.rule}`);
  assert.ok(lines.includes("1:alt-missing") && lines.includes("8:alt-duplicate"));
});

test("Markdown and Indonesian alt text patterns are checked with line numbers", () => {
  const md = [
    "# Gallery",
    "![gambar sepeda](bike.jpg)",
    "![Foto sepeda](shoe.jpg)",
    "![bike-photo-01.jpg](bike.jpg)",
    "![Sepeda anak merah dengan keranjang](bike.jpg)",
    "![Sepeda anak merah dengan keranjang](bike.jpg)",
    "![Sepeda anak merah, keranjang, jakarta, promo](bike.jpg)",
  ].join("\n");
  const found = inspectAlt(md, { file: "gallery.md" }).findings.map((f) => `${f.line}:${f.rule}`);
  assert.deepEqual(found, ["2:alt-redundant", "3:alt-redundant", "4:alt-filename", "6:alt-duplicate", "7:alt-keywords"]);
});

test("alt CLI, npm bin wrapper, --redact and --fail exit code work", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-alt-"));
  try {
    const file = join(dir, "bad.html");
    writeFileSync(file, `<img src="a.jpg">\n<img src="b.jpg" alt="Photo of sales@example.com next to a red bike">\n`);
    const json = spawnSync(process.execPath, [SCRIPT, file, "--json"], { encoding: "utf8" });
    assert.equal(json.status, 0, json.stderr);
    const out = JSON.parse(json.stdout);
    assert.equal(out.findings[0].rule, "alt-missing");
    assert.ok(out.findings.some((f) => f.rule === "alt-redundant"));
    const failed = spawnSync(process.execPath, [SCRIPT, file, "--fail"], { encoding: "utf8" });
    assert.equal(failed.status, 2);
    const redacted = spawnSync(process.execPath, [SCRIPT, file, "--json", "--redact"], { encoding: "utf8" });
    assert.match(redacted.stdout, /\[email\]/);
    assert.doesNotMatch(redacted.stdout, /sales@example\.com/);
    const wrapped = spawnSync(process.execPath, [BIN, "alt", file], { encoding: "utf8" });
    assert.equal(wrapped.status, 0, wrapped.stderr);
    assert.match(wrapped.stdout, /alt text finding/);
    const help = spawnSync(process.execPath, [BIN, "--help"], { encoding: "utf8" });
    assert.match(help.stdout, /alt\s+check image alt text/);
    const badExt = join(dir, "notes.txt");
    writeFileSync(badExt, "x");
    assert.equal(spawnSync(process.execPath, [SCRIPT, badExt]).status, 1);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
