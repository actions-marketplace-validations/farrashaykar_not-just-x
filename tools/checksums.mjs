#!/usr/bin/env node
// Checks or writes sha256 checksums for every file under data/ that is part of the repository.
// data/cache/ is skipped on purpose: those texts may be read and counted but not passed on.
//   node tools/checksums.mjs            compare data/CHECKSUMS.sha256 with the files on disk
//   node tools/checksums.mjs --write    rewrite the manifest after an intended data change
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const DATA = join(ROOT, "data");
const NAME = "CHECKSUMS.sha256";

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "cache") out.push(...walk(full));
    } else if (name !== NAME) out.push(full);
  }
  return out;
}

/**
 * Build the manifest text for the tracked files under a data folder.
 * @param {string} [root] repository root
 * @returns {string}
 */
export function manifest(root = ROOT) {
  return walk(join(root, "data")).map((full) => {
    const hash = createHash("sha256").update(readFileSync(full)).digest("hex");
    return `${hash}  ${relative(root, full).replaceAll("\\", "/")}`;
  }).join("\n") + "\n";
}

/**
 * Compare the manifest on disk with the current data files.
 * @param {string} [root] repository root
 * @returns {{ ok: boolean, changed: string[], missing: string[], extra: string[] }}
 */
export function checkManifest(root = ROOT) {
  const file = join(root, "data", NAME);
  const parse = (text) => new Map(text.split(/\r?\n/).filter(Boolean).map((line) => {
    const [hash, ...path] = line.split("  ");
    return [path.join("  "), hash];
  }));
  const want = parse(manifest(root));
  const have = existsSync(file) ? parse(readFileSync(file, "utf8")) : new Map();
  const changed = [], missing = [], extra = [];
  for (const [path, hash] of want) {
    if (!have.has(path)) missing.push(path);
    else if (have.get(path) !== hash) changed.push(path);
  }
  for (const path of have.keys()) if (!want.has(path)) extra.push(path);
  return { ok: !changed.length && !missing.length && !extra.length, changed, missing, extra };
}

if (process.argv[1]?.endsWith("checksums.mjs")) {
  const file = join(DATA, NAME);
  if (process.argv.includes("--write")) {
    writeFileSync(file, manifest());
    console.log(`${walk(DATA).length} files hashed in data/${NAME}`);
  } else {
    const r = checkManifest();
    for (const p of r.changed) console.log(`changed: ${p}`);
    for (const p of r.missing) console.log(`not in manifest: ${p}`);
    for (const p of r.extra) console.log(`missing on disk: ${p}`);
    if (!r.ok) {
      console.error("data checksums differ. Run node tools/checksums.mjs --write only after an intended data change.");
      process.exit(1);
    }
    console.log(`data checksums ok: ${manifest().trim().split("\n").length} files`);
  }
}
