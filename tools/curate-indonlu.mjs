#!/usr/bin/env node
// Curates human Indonesian product/service reviews from IndoNLU (MIT): SmSA positive reviews, HoASA hotel reviews, CASA car reviews.
//   node tools/curate-indonlu.mjs            preview counts and samples
//   node tools/curate-indonlu.mjs --write    rewrite data/texts/indonlu-id.jsonl
// Filters remove links, handles, contact details, emoji, politics, crime and personal topics. Deterministic by text hash.
import fs from "node:fs";
import crypto from "node:crypto";

const TARGET = { smsa: 320, hoasa: 240, casa: 240 };
const URLS = {
  smsa: "https://raw.githubusercontent.com/IndoNLP/indonlu/master/dataset/smsa_doc-sentiment-prosa/train_preprocess.tsv",
  hoasa: "https://raw.githubusercontent.com/IndoNLP/indonlu/master/dataset/hoasa_absa-airy/train_preprocess.csv",
  casa: "https://raw.githubusercontent.com/IndoNLP/indonlu/master/dataset/casa_absa-prosa/train_preprocess.csv",
};

function parseCSV(text) {
  const rows = []; let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false; }
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows;
}

const norm = (s) => s.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
const words = (s) => s.split(" ").filter(Boolean).length;
const bad = /\[username\]|\[url\]|https?:\/\/|www\.|@[\w.]+|[\w.+-]+@[\w-]+\.\w+|\b0\d{8,}\b|\b\d{10,}\b|[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFFFD]|\b(?:politik|partai|pemilu|presiden|gubernur|dpr|menteri|agama|islam|kristen|katolik|hindu|buddha|konghucu|gereja|masjid|kafir|murtad|porno|seks|bunuh|polisi|korupsi|kpk|demo|pacaran|selingkuh|nikah|cerai|hamil|aborsi|narkoba|judi|togel|anies|sandi|ahok|jokowi|prabowo|pks|pdi|golkar|gerindra|nasdem|demokrat|pkb|ppp|kriminal|curanmor|geng|tawuran|maling|rampok|penjara|bui|pengadilan|tersangka|saksi|mampus|bangsat|anjing|babi|tai|kontol|memek|ngentot)\b/iu;
const ok = (s, min, max) => /^[A-Za-z]/.test(s) && words(s) >= min && words(s) <= max && s.length >= 45 && s.length <= 400 && !bad.test(s);
const hash = (s) => crypto.createHash("sha1").update(s).digest("hex");

const text = {};
for (const [key, url] of Object.entries(URLS)) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${key}: HTTP ${res.status}`);
  text[key] = await res.text();
}
const smsa = text.smsa.split(/\r?\n/).filter(Boolean).slice(1).map((line) => { const i = line.lastIndexOf("\t"); return { value: norm(line.slice(0, i)), label: line.slice(i + 1).trim().toLowerCase() }; }).filter((r) => r.label === "positive" && ok(r.value, 18, 55)).map((r) => r.value);
const hoasa = parseCSV(text.hoasa).slice(1).map((r) => norm(r[0])).filter((s) => ok(s, 10, 55));
const casa = parseCSV(text.casa).slice(1).map((r) => norm(r[0])).filter((s) => ok(s, 9, 45));

const existing = new Set();
for (const f of fs.readdirSync("data/texts").filter((x) => x.endsWith(".jsonl") && x !== "indonlu-id.jsonl")) for (const l of fs.readFileSync(`data/texts/${f}`, "utf8").split("\n").filter(Boolean)) existing.add(JSON.parse(l).text.toLowerCase());
const seen = new Set(existing);
const pick = (list, n) => {
  const unique = [...new Set(list.map(norm))].filter((s) => !seen.has(s.toLowerCase())).sort((a, b) => (hash(a) < hash(b) ? -1 : 1));
  const out = unique.slice(0, n);
  for (const s of out) seen.add(s.toLowerCase());
  return out;
};
const rows = [];
const add = (prefix, credit, list) => list.forEach((s, i) => rows.push({ id: `indonlu-${prefix}-${String(i + 1).padStart(3, "0")}`, lang: "id", label: "human", genre: "product", model: null, licence: "MIT", credit, ref: "https://github.com/IndoNLP/indonlu", text: s }));
add("smsa", "IndoNLU SmSA reviews (Purwarianti & Crisdayanti, 2019)", pick(smsa, TARGET.smsa));
add("hoasa", "IndoNLU HoASA hotel reviews (Azhar et al., 2019)", pick(hoasa, TARGET.hoasa));
add("casa", "IndoNLU CASA car reviews (Ilmania et al., 2018)", pick(casa, TARGET.casa));

if (process.argv.includes("--write")) {
  fs.writeFileSync("data/texts/indonlu-id.jsonl", rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
  console.log("wrote", rows.length, "rows");
} else {
  console.log("candidates after filters:", { smsa: new Set(smsa).size, hoasa: new Set(hoasa).size, casa: new Set(casa).size });
  console.log("selected:", rows.length, "by source:", { smsa: rows.filter((r) => r.id.includes("smsa")).length, hoasa: rows.filter((r) => r.id.includes("hoasa")).length, casa: rows.filter((r) => r.id.includes("casa")).length });
  for (const r of rows.filter((_, i) => i % 80 === 0)) console.log(r.id, "|", r.text.slice(0, 110));
}
