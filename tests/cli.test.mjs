import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { isMain } from "../skills/not-just-x/scripts/cli.mjs";

const ROOT = realpathSync(join(import.meta.dirname, ".."));

function withTempDir(fn) {
  const dir = mkdtempSync(join(tmpdir(), "not-just-x-cli-"));
  try { return fn(dir); } finally { rmSync(dir, { recursive: true, force: true }); }
}

test("isMain accepts the real path and rejects other files", () => {
  const script = join(ROOT, "skills/not-just-x/scripts/cli.mjs"), url = pathToFileURL(script).href;
  assert.equal(isMain(url, script), true);
  assert.equal(isMain(url, join(ROOT, "package.json")), false);
  assert.equal(isMain(url, ""), false);
});

for (const [script, args, expected] of [
  ["slop.mjs", ["draft.md"], /slop score \d+ of 100/],
  ["facts.mjs", ["draft.md", "draft.md"], /No fact changed|changed/],
  ["voice.mjs", ["draft.md"], /words|sentences/],
  ["paper.mjs", ["draft.md"], /Nothing found|citation|p-value|abstract/],
]) {
  test(`${script} prints output when reached through a symlinked folder`, () => withTempDir((dir) => {
    const link = join(dir, "linked-repo");
    symlinkSync(ROOT, link, process.platform === "win32" ? "junction" : "dir");
    writeFileSync(join(dir, "draft.md"), "It's not just a tool, it's a mindset. We shipped the update on Monday.");
    const r = spawnSync(process.execPath, [join(link, "skills/not-just-x/scripts", script), ...args.map((a) => join(dir, a))], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.ok(r.stdout.trim().length > 0, `${script} printed nothing`);
    assert.match(r.stdout, expected);
  }));
}
