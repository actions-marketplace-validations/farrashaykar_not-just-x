import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { loadReferences, buildIndexes, tokenize } from "./run.mjs";

const REFS = "C:/Users/IP330.472/AppData/Local/Temp/opencode/refactor-v2/references";
const refs = loadReferences(REFS);
const params = { k1: 1.2, b: 0.75, titleWeight: 4, whenWeight: 4, bodyWeight: 1 };
const built = buildIndexes(refs, params);

function explain(index, kind, query, docId) {
  const tokens = [...new Set(tokenize(query))];
  const rec = index.records.find((r) => (r.doc.id ?? r.doc.key) === docId);
  const contribs = [];
  for (const token of tokens) {
    const tf = rec.tf.get(token);
    if (!tf) continue;
    const idf = index.idf(token);
    const denom = tf + index.k1 * (1 - index.b + index.b * (rec.length / index.avgLength));
    const value = idf * ((tf * (index.k1 + 1)) / denom);
    contribs.push({ token, tf, idf: +idf.toFixed(3), value: +value.toFixed(3) });
  }
  contribs.sort((a, b) => b.value - a.value);
  console.log(`  [${kind}] ${docId} len=${rec.length.toFixed(0)} tf=${contribs.reduce((a, c) => a + c.value, 0).toFixed(3)} :: ${contribs.map((c) => `${c.token}:${c.value}(${c.tf.toFixed(0)})`).join(" ")}`);
}

function show(label, query, domainId, subKey) {
  console.log(`\n=== ${label} ===`);
  console.log("tokens:", tokenize(query).join(" "));
  const ds = built.domainIndex.scoreTokens(tokenize(query)).sort((a, b) => b.score - a.score);
  const ss = built.subIndex.scoreTokens(tokenize(query)).sort((a, b) => b.score - a.score);
  console.log("top domains:", ds.slice(0, 5).map((x) => `${x.doc.id}:${x.score.toFixed(2)}`).join(", "));
  console.log("top subs:", ss.slice(0, 5).map((x) => `${x.doc.key}:${x.score.toFixed(2)}`).join(", "));
  explain(built.domainIndex, "dom", query, domainId);
  if (subKey) explain(built.subIndex, "sub", query, subKey);
}

const practice = {};
for (const lang of ["en", "id"]) {
  const dir = join("evals/compare/practice", lang);
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const raw = readFileSync(join(dir, f), "utf8").replace(/\r/g, "");
    const parts = raw.split(/^---\n/m);
    const fields = {};
    for (const line of parts[1].split("\n")) {
      const m = line.match(/^(\w+): ?(.*)$/);
      if (m) fields[m[1]] = m[2];
    }
    practice[`${lang}/${f.slice(0, -3)}`] = { ...fields, draft: parts.slice(2).join("---\n").trim() };
  }
}

const q = process.argv[2];
if (q && practice[q]) {
  const item = practice[q];
  const subMap = {
    "en/academic-abstract-trees": "academic/abstract",
    "en/code-readme-csvsplit": "code/readme-docs",
    "en/content-email-delay": "content/email",
    "en/content-library-fines": "content/caption",
    "en/content-weekend-support": "content/caption",
    "en/product-release-note": "product/pricing-support",
    "id/academic-abstrak-paylater": "academic/abstract",
    "id/academic-kesimpulan-air": "academic/paper",
    "id/code-readme-ongkir": "code/readme-docs",
    "id/career-admin-gudang": "career/profile",
    "id/career-ringkasan-perawat": "career/profile",
    "id/content-email-dosen": "content/email",
    "id/product-laundry": "product/landing",
    "id/product-fitur-qris": "product/pricing-support",
  };
  show(`${q} request`, item.request, item.domain, subMap[q]);
  if (process.argv[3] === "draft") show(`${q} request+draft`, `${item.request}\n\n${item.draft}`, item.domain, subMap[q]);
}
