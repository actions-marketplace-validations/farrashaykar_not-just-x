#!/usr/bin/env node
// Keeps the GitHub About description, homepage and topics in sync with .github/repo-meta.json.
//   node tools/repo-meta.mjs           update the repo through the GitHub CLI (gh)
//   node tools/repo-meta.mjs --check   list differences and exit 1 when the repo is out of date
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const META = JSON.parse(readFileSync(join(import.meta.dirname, "..", ".github", "repo-meta.json"), "utf8"));
const gh = (args) => {
  const r = spawnSync("gh", args, { encoding: "utf8" });
  if (r.status !== 0) { console.error((r.stderr || r.stdout || "gh failed").trim()); process.exit(1); }
  return r.stdout;
};
const cur = JSON.parse(gh(["repo", "view", META.repo, "--json", "description,repositoryTopics,homepageUrl"]));
const have = cur.repositoryTopics.map((x) => x.name).sort(), want = [...new Set(META.topics)].sort();
const add = want.filter((x) => !have.includes(x)), remove = have.filter((x) => !want.includes(x));
const desc = META.description ?? "", home = META.homepage ?? "";
const changes = [];
if ((cur.description ?? "") !== desc) changes.push(`description: ${JSON.stringify(cur.description ?? "")} -> ${JSON.stringify(desc)}`);
if ((cur.homepageUrl ?? "") !== home) changes.push(`homepage: ${JSON.stringify(cur.homepageUrl ?? "")} -> ${JSON.stringify(home)}`);
if (add.length) changes.push(`add topics: ${add.join(", ")}`);
if (remove.length) changes.push(`remove topics: ${remove.join(", ")}`);

if (!changes.length) { console.log(`${META.repo} metadata is up to date`); process.exit(0); }
for (const c of changes) console.log(c);
if (process.argv.includes("--check")) process.exit(1);

const args = ["repo", "edit", META.repo, "--description", desc];
if (home) args.push("--homepage", home);
for (const x of add) args.push("--add-topic", x);
for (const x of remove) args.push("--remove-topic", x);
gh(args);
console.log("Updated GitHub repository metadata.");
