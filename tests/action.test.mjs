import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

const ROOT = join(import.meta.dirname, ".."), ACTION = join(ROOT, "tools/action.mjs");
const BAD = "It's not just a shop, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer. It isn't just service, it's a passion. Let's dive in.";

test("action.yml is a zero-dependency composite action", () => {
  const yml = readFileSync(join(ROOT, "action.yml"), "utf8");
  assert.match(yml, /using: "composite"/);
  assert.match(yml, /INPUT_FILES: \$\{\{ inputs\.files \}\}/);
  assert.match(yml, /INPUT_LANG: \$\{\{ inputs\.lang \}\}/);
  assert.match(yml, /INPUT_PRESET: \$\{\{ inputs\.preset \}\}/);
  assert.match(yml, /INPUT_ONLY: \$\{\{ inputs\.only \}\}/);
  assert.match(yml, /INPUT_SKIP: \$\{\{ inputs\.skip \}\}/);
  assert.match(yml, /INPUT_FAIL_ON: \$\{\{ inputs\.fail-on \}\}/);
  assert.match(yml, /tools\/action\.mjs/);
  assert.match(yml, /default: "60"/);
  assert.ok(existsSync(join(ROOT, "docs/ACTION.md")));
});

test("the action helper checks files, writes a summary and fails on the threshold", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-action-"));
  try {
    const summary = join(dir, "summary.md");
    mkdirSync(join(dir, "docs"), { recursive: true });
    writeFileSync(join(dir, "bad.md"), BAD);
    writeFileSync(join(dir, "clean.md"), "We sold 40 loaves on Monday.");
    writeFileSync(join(dir, "docs/guide.md"), "Buka app.acme.id lalu pilih Lupa kata sandi. Tautan dikirim dalam 10 menit.");
    const env = { ...process.env, INPUT_FILES: "", INPUT_MODE: "", INPUT_PRESET: "", INPUT_LANG: "", INPUT_ONLY: "", INPUT_SKIP: "", INPUT_FAIL_ON: "", GITHUB_STEP_SUMMARY: summary };
    const run = (...args) => spawnSync(process.execPath, [ACTION, ...args], { cwd: dir, env, encoding: "utf8" });
    const bad = run("--fail-on", "70", "bad.md");
    assert.equal(bad.status, 2);
    assert.match(bad.stdout, /slop score \d+ of 100/);
    assert.match(bad.stdout, /bad\.md/);
    assert.match(bad.stdout, /::error file=bad\.md/);
    assert.match(readFileSync(summary, "utf8"), /\| `bad\.md` \| general \| \d+ \|/);
    const clean = run("--fail-on", "70", "clean.md");
    assert.equal(clean.status, 0);
    const glob = run("--fail-on", "100", "docs/**/*.md");
    assert.equal(glob.status, 0);
    assert.match(glob.stdout, /docs\/guide\.md:/);
    const multi = spawnSync(process.execPath, [ACTION, "--fail-on", "70"], { cwd: dir, env: { ...env, INPUT_FILES: "clean.md\nbad.md" }, encoding: "utf8" });
    assert.equal(multi.status, 2);
    assert.match(multi.stdout, /bad\.md/);
    const forced = run("--lang", "id", "docs/guide.md");
    assert.equal(forced.status, 0);
    assert.match(forced.stdout, /docs\/guide\.md:.*, id, general mode/);
    assert.equal(run("--lang", "fr", "clean.md").status, 1);
    assert.equal(run("--mode", "poem", "clean.md").status, 1);
    assert.equal(run("missing.md").status, 1);

    const preset = run("--preset", "caption", "bad.md");
    assert.equal(preset.status, 0, preset.stderr);
    assert.match(preset.stdout, /content mode/);
    const picked = run("--only", "en-contrast-frame", "bad.md");
    assert.equal(picked.status, 0, picked.stderr);
    assert.match(picked.stdout, /en-contrast-frame/);
    assert.doesNotMatch(picked.stdout, /en-inflated-words/);
    const skipped = run("--skip", "en-contrast-frame,en-stock-opening", "bad.md");
    assert.equal(skipped.status, 0, skipped.stderr);
    assert.doesNotMatch(skipped.stdout, /en-contrast-frame/);
    const envPicked = spawnSync(process.execPath, [ACTION], { cwd: dir, env: { ...env, INPUT_FILES: "bad.md", INPUT_PRESET: "caption", INPUT_ONLY: "en-contrast-frame" }, encoding: "utf8" });
    assert.equal(envPicked.status, 0, envPicked.stderr);
    assert.match(envPicked.stdout, /en-contrast-frame/);
    assert.doesNotMatch(envPicked.stdout, /en-inflated-words/);
    assert.equal(run("--preset", "poem", "clean.md").status, 1);
    assert.equal(run("--mode", "product", "--preset", "caption", "clean.md").status, 1);
    assert.equal(run("--only", "en-nope", "clean.md").status, 1);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
