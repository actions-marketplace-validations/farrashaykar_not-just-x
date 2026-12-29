import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { test } from "node:test";

test("repository lint passes", () => {
  const root = join(import.meta.dirname, "..");
  const r = spawnSync(process.execPath, [join(root, "tools/lint.mjs")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /^lint ok: \d+ scripts, \d+ json files, \d+ data rows, \d+ public docs, version \d+\.\d+\.\d+/);
});
