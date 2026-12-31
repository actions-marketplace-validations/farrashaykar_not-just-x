// Checks skills/not-just-x/references against its manifest.json.
// Copy to tests/references.test.mjs after migrating the reference files.
// Zero dependencies: Node built-ins only, so it runs on Linux, macOS and Windows.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { test } from "node:test";

const SKILL = join(import.meta.dirname, "..", "skills", "not-just-x");
const REF_DIR = join(SKILL, "references");
const MANIFEST = join(REF_DIR, "manifest.json");
const DOMAINS = ["academic", "career", "code", "content", "data", "docs", "education", "formal", "product", "prompt", "ux"];
const LANGUAGES = ["en", "id", "zh"];

const posix = (p) => p.split(sep).join("/");
const filled = (v) => typeof v === "string" && v.trim().length > 0;
const fileOf = (v) => (typeof v === "string" ? v : v && typeof v === "object" ? (v.file ?? v.path) : v);

function loadManifest() {
  assert.ok(existsSync(MANIFEST), `missing ${posix(relative(SKILL, MANIFEST))}`);
  try {
    return JSON.parse(readFileSync(MANIFEST, "utf8"));
  } catch (error) {
    assert.fail(`manifest.json is not valid JSON: ${error.message}`);
  }
}

const manifest = loadManifest();

// Manifest paths are normally relative to references/ ("core.md", "mediums/content/core.md").
// Paths written relative to the skill folder ("references/core.md") are accepted too.
function refPath(value, label) {
  assert.ok(filled(value), `${label} must be a non-empty path`);
  const raw = value.replaceAll("\\", "/").replace(/^\.\//, "");
  assert.ok(!isAbsolute(raw) && !/^[a-zA-Z]:/.test(raw), `${label} must be a relative path: ${value}`);
  for (const candidate of [raw, raw.replace(/^references\//, "")]) {
    const abs = resolve(REF_DIR, candidate);
    const rel = posix(relative(REF_DIR, abs));
    if (!rel.startsWith("../") && rel !== ".." && existsSync(abs) && statSync(abs).isFile()) return { abs, rel };
  }
  assert.fail(`${label} points to a missing file under references/: ${value}`);
}

function readRef(value, label) {
  const ref = refPath(fileOf(value), label);
  assert.ok(ref.rel.endsWith(".md"), `${label} must point to a .md file: ${value}`);
  const text = readFileSync(ref.abs, "utf8").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  assert.ok(text.trim().length > 0, `${label} is empty: ${ref.rel}`);
  return { ...ref, text };
}

function domains() {
  assert.ok(manifest.domains && typeof manifest.domains === "object" && !Array.isArray(manifest.domains), "manifest.domains must be an object");
  return Object.entries(manifest.domains);
}

function subs(id, domain) {
  assert.ok(domain && typeof domain === "object", `domains.${id} must be an object`);
  assert.ok(domain.subs && typeof domain.subs === "object" && !Array.isArray(domain.subs), `domains.${id}.subs must be an object`);
  return Object.entries(domain.subs);
}

function shared() {
  const value = manifest.shared ?? [];
  if (Array.isArray(value)) return value.map((item, index) => ({ file: fileOf(item), label: `shared[${index}]` }));
  assert.ok(typeof value === "object" && !Array.isArray(value), "manifest.shared must be an array of paths or objects");
  return Object.entries(value).map(([key, item]) => ({ file: fileOf(item), label: `shared.${key}` }));
}

function languages() {
  assert.ok(manifest.languages && typeof manifest.languages === "object" && !Array.isArray(manifest.languages), "manifest.languages must be an object");
  for (const code of LANGUAGES) assert.ok(code in manifest.languages, `languages.${code} is missing`);
  return Object.entries(manifest.languages).map(([code, item]) => ({ file: fileOf(item), label: `languages.${code}` }));
}

function listMarkdown(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? listMarkdown(full) : entry.name.endsWith(".md") ? [full] : [];
  });
}

test("manifest is version 1 and lists the 11 domains", () => {
  assert.equal(manifest.version, 1);
  assert.deepEqual(Object.keys(manifest.domains ?? {}).sort(), DOMAINS);
});

test("core, language, shared, domain core and sub paths exist and are non-empty markdown", () => {
  readRef(manifest.core, "core");
  for (const { file, label } of languages()) readRef(file, label);
  for (const { file, label } of shared()) readRef(file, label);
  for (const [id, domain] of domains()) {
    readRef(domain?.core, `domains.${id}.core`);
    for (const [sub, entry] of subs(id, domain)) readRef(entry?.file, `domains.${id}.subs.${sub}.file`);
  }
});

test("each domain has a title, mode, core and 2-6 subs with when", () => {
  assert.deepEqual(Object.keys(manifest.domains ?? {}).sort(), DOMAINS);
  for (const [id, domain] of domains()) {
    assert.ok(filled(domain.title), `domains.${id}.title is missing`);
    assert.ok(filled(domain.mode), `domains.${id}.mode is missing`);
    assert.ok(filled(fileOf(domain.core)), `domains.${id}.core is missing`);
    const entries = subs(id, domain);
    assert.ok(entries.length >= 2 && entries.length <= 6, `domains.${id} has ${entries.length} subs, expected 2 to 6`);
    for (const [sub, entry] of entries) {
      assert.ok(entry && typeof entry === "object", `domains.${id}.subs.${sub} must be an object`);
      assert.ok(filled(fileOf(entry.file)), `domains.${id}.subs.${sub}.file is missing`);
      assert.ok(filled(entry.when), `domains.${id}.subs.${sub}.when is missing`);
    }
  }
});

test("core and language files are non-empty", () => {
  const core = readRef(manifest.core, "core");
  assert.ok(core.text.trim().length > 0, `${core.rel} is empty`);
  for (const { file, label } of languages()) {
    const entry = readRef(file, label);
    assert.ok(entry.text.trim().length > 0, `${entry.rel} is empty`);
  }
  const slang = readRef("language/slang-abbreviations.md", "slang and abbreviations");
  assert.match(slang.text, /Indonesian/i);
  assert.match(slang.text, /English/i);
  assert.match(slang.text, /Mandarin/i);
  assert.match(slang.text, /`yg`[\s\S]*`bgt`/);
  assert.match(slang.text, /Never invent an expansion/i);
  assert.match(slang.text, /Ambiguous forms need context/i);
});

test("every sub file has a '# ' heading and a 'Use when' line", () => {
  for (const [id, domain] of domains()) {
    for (const [sub, entry] of subs(id, domain)) {
      const { text, rel } = readRef(entry?.file, `domains.${id}.subs.${sub}.file`);
      assert.match(text, /^#\s+\S/m, `${rel} needs a '# ' heading`);
      assert.match(text, /^(?:>\s*)?(?:[-*+]\s+|\d+\.\s+)?(?:\*\*|__)?Use when\b/im, `${rel} needs a 'Use when' line`);
    }
  }
});

test("every markdown file under references is listed in the manifest", () => {
  const listed = new Set();
  const add = (file, label) => listed.add(refPath(fileOf(file), label).rel);
  add(manifest.core, "core");
  for (const { file, label } of languages()) add(file, label);
  for (const { file, label } of shared()) add(file, label);
  for (const [id, domain] of domains()) {
    add(domain?.core, `domains.${id}.core`);
    for (const [sub, entry] of subs(id, domain)) add(entry?.file, `domains.${id}.subs.${sub}.file`);
  }
  const onDisk = listMarkdown(REF_DIR).map((file) => posix(relative(REF_DIR, file))).sort();
  const orphans = onDisk.filter((file) => !listed.has(file));
  assert.deepEqual(orphans, [], `markdown files not listed in manifest.json: ${orphans.join(", ")}`);
});

test("relative markdown links inside references resolve", () => {
  const problems = [];
  for (const file of listMarkdown(REF_DIR)) {
    const rel = posix(relative(REF_DIR, file));
    const text = readFileSync(file, "utf8").replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1\s*$/gm, "");
    for (const match of text.matchAll(/\]\(\s*<?([^)\s>]+)>?/g)) {
      const target = match[1];
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target)) continue;
      const withoutAnchor = target.split("#")[0].split("?")[0];
      if (!withoutAnchor) continue;
      let decoded = withoutAnchor;
      try { decoded = decodeURIComponent(withoutAnchor); } catch { /* keep the raw path */ }
      if (!existsSync(resolve(dirname(file), decoded))) problems.push(`${rel}: missing link target ${target}`);
    }
  }
  assert.deepEqual(problems, [], problems.join("\n"));
});
