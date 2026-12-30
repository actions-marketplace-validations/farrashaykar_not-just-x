#!/usr/bin/env node
// Sync every published version marker and generated file to one version.
//   node tools/set-version.mjs 0.29.0
// Used by the release workflow and safe to run locally before tagging.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const raw = process.argv[2] ?? "";
const version = raw.replace(/^v/, "");
if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) {
  console.error("Usage: node tools/set-version.mjs <version> (for example 0.29.0 or v0.29.0)");
  process.exit(1);
}

function replace(rel, pattern, next) {
  const file = join(ROOT, rel), text = readFileSync(file, "utf8");
  if (!pattern.test(text)) throw new Error(`${rel}: version marker not found`);
  pattern.lastIndex = 0;
  writeFileSync(file, text.replace(pattern, next));
}

replace("package.json", /"version":\s*"[^"]+"/, `"version": "${version}"`);
replace(".claude-plugin/plugin.json", /"version":\s*"[^"]+"/, `"version": "${version}"`);
writeFileSync(join(ROOT, "skills/not-just-x/VERSION"), `${version}\n`);
replace("CITATION.cff", /^version: .*$/m, `version: ${version}`);
replace("tools/mcp-server.mjs", /const VERSION = "[^"]+";/, `const VERSION = "${version}";`);
replace("docs/ACTION.md", /@v\d+\.\d+\.\d+/g, `@v${version}`);
replace(".github/ISSUE_TEMPLATE/bug.yml", /placeholder: "\d+\.\d+\.\d+ or commit hash"/, `placeholder: "${version} or commit hash"`);

const built = spawnSync(process.execPath, [join(ROOT, "tools/build-playground.mjs")], { stdio: "inherit" });
if (built.status !== 0) process.exit(built.status ?? 1);
console.log(`version set to ${version}`);
