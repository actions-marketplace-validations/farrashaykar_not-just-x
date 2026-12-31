#!/usr/bin/env node
// Checks local Markdown links and images in README translations and docs, plus encoding and translation switchers.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const readmes = readdirSync(ROOT).filter((f) => /^README(?:\.[\w-]+)?\.md$/.test(f)).sort();
const walkMd = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => { const p = join(dir, e.name); return e.isDirectory() ? walkMd(p) : e.name.endsWith(".md") ? [relative(ROOT, p).split("\\").join("/")] : []; });
const files = [...readmes, "CONTRIBUTING.md", "SECURITY.md", "CHANGELOG.md", "docs/ROADMAP.md", "docs/ARCHITECTURE.md", "docs/BENCHMARKS.md", "docs/FAQ.md", "docs/MCP.md", "docs/DATASETS.md", "docs/MODELS.md", "docs/RELEASE_CHECKLIST.md", "docs/BRAND.md", "data/README.md", "evals/README.md", "evals/compare/README.md", "evals/detectors/README.md", "experiments/README.md", "experiments/classifier/README.md", "experiments/retrieval/README.md", "skills/not-just-x/SKILL.md", ...walkMd(join(ROOT, "docs")), ...walkMd(join(ROOT, "skills/not-just-x/references"))];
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
// Published GitHub Pages files: local links and assets must resolve, external links must use https.
const sitePages = ["playground/index.html", "playground/site/index.html"];
let siteLinks = 0;
for (const rel of sitePages) {
  const file = join(ROOT, rel);
  if (!existsSync(file)) { console.log(`${rel}: missing published page`); bad++; continue; }
  const html = readFileSync(file, "utf8");
  if (html.includes("\uFFFD")) { console.log(`${rel}: replacement character`); bad++; }
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const link = m[1];
    if (link.startsWith("#")) continue;
    if (/^https?:\/\//.test(link)) {
      if (!link.startsWith("https://")) { console.log(`${rel}: external link is not https: ${link}`); bad++; }
      siteLinks++;
      continue;
    }
    if (/^[a-z][\w+.-]*:/i.test(link)) { console.log(`${rel}: unsupported link scheme: ${link}`); bad++; continue; }
    const target = resolve(dirname(file), link.split("#")[0].split("?")[0]);
    if (!existsSync(target)) { console.log(`${rel}: missing link target ${link}`); bad++; }
    siteLinks++;
  }
}
console.log(`${files.length} markdown files checked, ${sitePages.length} published HTML pages (${siteLinks} links), ${readmes.length} README translations (${readmes.join(", ")})`);
if (bad) { console.log(`${bad} problem${bad === 1 ? "" : "s"} found`); process.exit(1); }
console.log("links, images, site pages, encoding and switchers ok");
