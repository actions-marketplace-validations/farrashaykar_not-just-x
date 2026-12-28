import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { localVersion, newer, parseVersion, syncDir } from "../skills/not-just-x/scripts/update.mjs";

const ROOT = join(import.meta.dirname, "..");
test("version comparison follows semantic order", () => {
  assert.deepEqual(parseVersion("v0.4.0"), [0, 4, 0]);
  assert.deepEqual(parseVersion("0.3.9"), [0, 3, 9]);
  assert.equal(parseVersion("not a version"), null);
  assert.equal(newer("0.4.0", "0.3.9"), true);
  assert.equal(newer("0.3.9", "0.4.0"), false);
  assert.equal(newer("0.4.0", "0.4.0"), false);
});
test("the update script copies new files and removes stale ones", () => {
  const a = join(tmpdir(), `njx-upd-a-${process.pid}`), b = join(tmpdir(), `njx-upd-b-${process.pid}`);
  try {
    mkdirSync(join(a, "scripts"), { recursive: true }); mkdirSync(join(b, "scripts"), { recursive: true }); mkdirSync(join(b, "old"), { recursive: true });
    writeFileSync(join(a, "VERSION"), "0.4.0\n"); writeFileSync(join(a, "scripts", "x.mjs"), "new");
    writeFileSync(join(b, "VERSION"), "0.3.0\n"); writeFileSync(join(b, "scripts", "x.mjs"), "old"); writeFileSync(join(b, "old", "stale.txt"), "x");
    syncDir(a, b);
    assert.equal(readFileSync(join(b, "VERSION"), "utf8").trim(), "0.4.0");
    assert.equal(readFileSync(join(b, "scripts", "x.mjs"), "utf8"), "new");
    assert.equal(existsSync(join(b, "old")), false);
  } finally { rmSync(a, { recursive: true, force: true }); rmSync(b, { recursive: true, force: true }); }
});
test("VERSION, package.json, plugin.json, citation and MCP server agree", () => {
  const version = localVersion();
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version, version);
  assert.equal(JSON.parse(readFileSync(join(ROOT, ".claude-plugin/plugin.json"), "utf8")).version, version);
  assert.match(readFileSync(join(ROOT, "CITATION.cff"), "utf8"), new RegExp(`^version: ${version.replaceAll(".", "\\.")}$`, "m"));
  assert.match(readFileSync(join(ROOT, "tools/mcp-server.mjs"), "utf8"), new RegExp(`const VERSION = "${version.replaceAll(".", "\\.")}"`));
  const cli = spawnSync(process.execPath, [join(ROOT, "skills/not-just-x/scripts/update.mjs"), "--version"], { encoding: "utf8" });
  assert.equal(cli.status, 0);
  assert.equal(cli.stdout.trim(), version);
});
