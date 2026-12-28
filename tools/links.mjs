#!/usr/bin/env node
// Checks local Markdown links and images in README translations and docs, plus encoding and translation switchers.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const readmes = readdirSync(ROOT).filter((f) => /^README(?:\.[\w-]+)?\.md$/.test(f)).sort();
const files = [...readmes, "CONTRIBUTING.md", "SECURITY.md", "CHANGELOG.md", "docs/ROADMAP.md", "docs/ARCHITECTURE.md", "docs/BENCHMARKS.md", "docs/FAQ.md", "docs/MCP.md", "docs/DATASETS.md", "docs/MODELS.md", "data/README.md", "evals/README.md", "evals/compare/README.md", "evals/detectors/README.md", "skills/not-just-x/SKILL.md", ...readdirSync(join(ROOT, "skills/not-just-x/references")).filter((f) => f.endsWith(".md")).map((f) => `skills/not-just-x/references/${f}`)];
let bad = 0;
for (const rel of files) {
  const file = join(ROOT, rel);
  if (!existsSync(file)) continue; // optional docs may be absent on an old branch
  const text = readFileSync(file, "utf8");
  if (text.includes("\uFFFD")) { console.log(`${rel}: replacement character`); bad++; }
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const link = m[1];
    if (/^(?:https?:|mailto:|#)/.test(link)) continue;
    const target = resolve(dirname(file), link.split("#")[0]);
    if (!existsSync(target)) { console.log(`${rel}: missing link target ${link}`); bad++; }
  }
  for (const m of text.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    if (/^https?:/.test(m[1])) continue;
    if (!existsSync(resolve(dirname(file), m[1]))) { console.log(`${rel}: missing image ${m[1]}`); bad++; }
  }
}
for (const r of readmes) {
  const text = readFileSync(join(ROOT, r), "utf8");
  for (const other of readmes) if (other !== r && !text.includes(`href="${other}"`)) { console.log(`${r}: switcher is missing ${other}`); bad++; }
}
if (!readmes.includes("README.md")) { console.log("README.md is missing"); bad++; }
console.log(`${files.length} markdown files checked, ${readmes.length} README translations (${readmes.join(", ")})`);
if (bad) { console.log(`${bad} problem${bad === 1 ? "" : "s"} found`); process.exit(1); }
console.log("links, images, encoding and switchers ok");
