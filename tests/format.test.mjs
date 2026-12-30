import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { inspectFormat } from "../skills/not-just-x/scripts/format.mjs";

const ROOT = join(import.meta.dirname, "..");
const SCRIPT = join(ROOT, "skills/not-just-x/scripts/format.mjs");
const BIN = join(ROOT, "bin/not-just-x.mjs");

test("clean typography produces no findings", () => {
  const css = `
    :root { font-family: "Source Sans 3", system-ui, sans-serif; }
    body { font-size: 16px; line-height: 1.5; margin: 0 auto; padding: 0 24px; max-width: 68ch; }
    h1 { font-size: 2rem; line-height: 1.2; }
    @page { margin: 20mm; }
  `;
  assert.deepEqual(inspectFormat(css, { file: "site.css" }).findings, []);
});

test("format guard finds font pile, tiny text, tight leading, wide measure and cramped pages", () => {
  const css = `
    body { font-family: Inter, Arial, sans-serif; font-size: 12px; line-height: 1.1; max-width: 100ch; margin: 0; padding: 0; }
    h1 { font-family: Georgia, serif; }
    .quote { font-family: "Courier New", monospace; }
    @page { margin: 5mm; }
  `;
  const rules = inspectFormat(css, { file: "bad.css" }).findings.map((f) => f.rule);
  for (const rule of ["format-font-pile", "format-tiny-text", "format-tight-leading", "format-wide-measure", "format-cramped-margin"]) assert.ok(rules.includes(rule), `${rule} in ${rules.join(", ")}`);
});

test("HTML style blocks, inline styles and legacy font tags are checked", () => {
  const html = `<style>p { font-size: 10px; }</style><p style="line-height: 1.1">Small text</p><font size="2">Tiny</font>`;
  const rules = inspectFormat(html, { file: "page.html" }).findings.map((f) => f.rule);
  assert.ok(rules.includes("format-tiny-text"));
  assert.ok(rules.includes("format-tight-leading"));
});

test("format CLI, npm bin wrapper and --fail exit code work", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-format-"));
  try {
    const file = join(dir, "bad.css");
    writeFileSync(file, "body { font-size: 11px; }\n");
    const json = spawnSync(process.execPath, [SCRIPT, file, "--json"], { encoding: "utf8" });
    assert.equal(json.status, 0, json.stderr);
    assert.equal(JSON.parse(json.stdout).findings[0].rule, "format-tiny-text");
    const failed = spawnSync(process.execPath, [SCRIPT, file, "--fail"], { encoding: "utf8" });
    assert.equal(failed.status, 2);
    const wrapped = spawnSync(process.execPath, [BIN, "format", file], { encoding: "utf8" });
    assert.equal(wrapped.status, 0, wrapped.stderr);
    assert.match(wrapped.stdout, /typography finding/);
    const help = spawnSync(process.execPath, [BIN, "--help"], { encoding: "utf8" });
    assert.match(help.stdout, /format/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
