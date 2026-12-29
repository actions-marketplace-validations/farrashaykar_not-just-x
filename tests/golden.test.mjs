import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const ROOT = join(import.meta.dirname, "..");
const DIR = join(ROOT, "tests/fixtures/golden");
const SCRIPTS = join(ROOT, "skills/not-just-x/scripts");
const read = (name) => JSON.parse(readFileSync(join(DIR, name), "utf8"));

const CASES = [
  ["facts", "facts.golden.json", 2, ["facts.mjs", "before.txt", "after.txt", "--json"]],
  ["check", "check.golden.json", 0, ["check.mjs", "before.txt", "after.txt", "--json"]],
  ["paper", "paper.golden.json", 2, ["paper.mjs", "paper.txt", "--json"]],
  ["voice", "voice.golden.json", 0, ["voice.mjs", "voice-sample.txt", "--draft", "voice-draft.txt", "--json"]],
];

test("golden outputs for facts, check, paper and voice stay stable", () => {
  for (const [name, expectedFile, status, args] of CASES) {
    const r = spawnSync(process.execPath, [join(SCRIPTS, args[0]), ...args.slice(1)], { cwd: DIR, encoding: "utf8" });
    assert.equal(r.status, status, `${name} exit code: ${r.stderr}`);
    assert.deepEqual(JSON.parse(r.stdout), read(expectedFile), `${name} output changed`);
  }
});
