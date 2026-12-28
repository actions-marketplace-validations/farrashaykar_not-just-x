#!/usr/bin/env node
// Held-out experiment: hashed TF-IDF + L2 logistic regression vs the slop rule score.
// Plain Node 20 built-ins only; no network, no packages. Run: node experiments/classifier/run.mjs
//
// Design notes:
// - Rows come only from data/texts/*.jsonl (the shareable set), labels human/ai, languages en/id.
// - The 60/40 split is copied from tools/measure.mjs and keyed by sha256(String(pair ?? title ?? id)).
// - Rule scores use inspect(text, { mode }) from skills/not-just-x/scripts/slop.mjs with the same
//   genre-to-mode map as tools/measure.mjs, on exactly the same test rows as the classifier.
// - Hyperparameters (L2 lambda) are chosen on a 20% dev slice of the training split, never on test.
// - "raw" means the stored text. "plain" strips common Markdown/link/emoji/layout artefacts and
//   collapses whitespace, as a sanity check for how much the raw result depends on formatting.
// - Nothing here identifies an author. It is a style/habit classification experiment.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { inspect } from "../../skills/not-just-x/scripts/slop.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");

export const MODE = {
  linkedin: "content",
  casual: "content",
  marketing_copy: "product",
  application_essay: "career",
  academic_essay: "academic",
  biomedical: "academic",
  "academic-arxiv": "academic",
  essay: "academic",
};

export const HASH_BITS = 20;
const HASH_SIZE = 1 << HASH_BITS;
const HASH_MASK = HASH_SIZE - 1;
const TARGET_FPR = 0.05;
const DEFAULT_CUT = 0.5;
const DEFAULT_RULE_CUT = 50;
const DEV_MOD = 5; // one fifth of training keys (~20%) are dev
const GRID = [
  { lambda: 1e-5, lr: 0.1, epochs: 40 },
  { lambda: 1e-4, lr: 0.1, epochs: 40 },
  { lambda: 1e-3, lr: 0.1, epochs: 40 },
  { lambda: 1e-2, lr: 0.1, epochs: 40 },
];

// Matched-genre sanity groups. Only reasonably comparable genres are included.
// Everything not listed here has no usable human/AI counterpart in data/texts.
const MATCHED = {
  en: [
    {
      group: "news",
      humanGenres: ["news-wikinews"],
      aiGenres: ["news_article"],
      note: "WikiNews vs generated news article; small AI side",
    },
    {
      group: "essays",
      humanGenres: ["essay-college", "essay-hewlett", "essay-toefl"],
      aiGenres: ["academic_essay", "application_essay"],
      note: "student/formal essays vs generated academic/application essays",
    },
  ],
  id: [
    {
      group: "journalism",
      humanGenres: ["journalism"],
      aiGenres: ["journalism"],
      note: "Global Voices vs generated journalism; exact genre label",
    },
    {
      group: "casual",
      humanGenres: ["casual"],
      aiGenres: ["casual"],
      note: "old personal blogs vs generated casual posts; small human side",
    },
  ],
};

// Simple textual audit, reported alongside the model. These cues are not removed from "raw";
// most are removed by plainText(). They are not used as model features directly.
const PLACEHOLDER_WORDS =
  "nama|name|kota|city|tanggal|date|perusahaan|company|topik|topic|insert|isi|lengkap|alamat|address|usia|age|pekerjaan|jabatan|position|posisi|nim|ipk|email|e-mail|telepon|phone|nomor|number|school|universitas|university|department|departemen|orang|penerima|dosen|program studi|aplikasi|surel|whatsapp|instagram|linkedin";
export const ARTEFACTS = {
  markdownBold: { label: "Markdown bold", re: /\*\*[^*\n]+\*\*/ },
  markdownHeading: { label: "Markdown heading", re: /^#{1,6}\s+/m },
  markdownRule: { label: "Markdown horizontal rule", re: /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/m },
  bracketPlaceholder: {
    label: "Bracketed fill-in placeholder",
    re: new RegExp(`\\[(?=[^\\]]*(?:${PLACEHOLDER_WORDS}))[^\\]]{1,50}\\]`, "i"),
  },
  metaWrapperStart: {
    label: "Meta/opening wrapper cue at start",
    re: /^(?:berikut|ini|oke|okay|here'?s|sure|tentu(?: saja)?|baik|maaf|this is|below is|i can|saya tidak|aku tidak|sebagai ai|as an ai)\b/i,
  },
  bareUrl: { label: "Bare URL", re: /\b(?:https?:\/\/|www\.)\S+/i },
  emoji: { label: "Emoji", re: /\p{Extended_Pictographic}/u },
};

const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const round = (x, digits = 4) => Number(x.toFixed(digits));
const pctText = (x) => `${(100 * x).toFixed(1)}%`;
const pctCell = (x) => `${(100 * x).toFixed(1)}%`;

export function auditArtefacts(rowsToAudit) {
  const out = { definitions: {}, human: {}, ai: {} };
  for (const [id, spec] of Object.entries(ARTEFACTS)) {
    out.definitions[id] = spec.label;
    for (const label of ["human", "ai"]) {
      const subset = rowsToAudit.filter((row) => row.label === label);
      const hits = subset.filter((row) => spec.re.test(row.text)).length;
      out[label][id] = { hits, n: subset.length, share: hits / subset.length };
    }
  }
  return out;
}

const sha8 = (value) => createHash("sha256").update(value).digest("hex").slice(0, 8);

export function splitOf(t) {
  return parseInt(sha8(String(t.pair ?? t.title ?? t.id)), 16) % 10 < 6 ? "train" : "test";
}

export const isDevKey = (key) => parseInt(sha8(`dev|${key}`), 16) % DEV_MOD === 0;

// ---------------------------------------------------------------------------
// Data loading
// ---------------------------------------------------------------------------

export function loadRows() {
  const dir = join(ROOT, "data/texts");
  const rows = [];
  const excluded = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".jsonl")).sort()) {
    const lines = readFileSync(join(dir, file), "utf8").split(/\r?\n/);
    lines.forEach((line, index) => {
      if (!line.trim()) return;
      let t;
      try {
        t = JSON.parse(line);
      } catch {
        excluded.push({ file, line: index + 1, reason: "invalid JSON" });
        return;
      }
      let reason = null;
      if (!t || typeof t !== "object" || Array.isArray(t)) reason = "not an object";
      else if (t.lang !== "en" && t.lang !== "id") reason = "unsupported language";
      else if (t.label !== "human" && t.label !== "ai") reason = "unsupported label";
      else if (typeof t.text !== "string" || t.text.trim().length === 0) reason = "empty or invalid text";
      else if (t.pair == null && t.title == null && t.id == null) reason = "missing split key";
      if (reason) {
        excluded.push({ file, line: index + 1, reason });
        return;
      }
      const key = String(t.pair ?? t.title ?? t.id);
      rows.push({
        ...t,
        file,
        line: index + 1,
        key,
        split: splitOf(t),
        mode: MODE[t.genre] ?? "general",
      });
    });
  }
  // Fixed order independent of filesystem enumeration or locale.
  rows.sort(
    (a, b) =>
      cmp(a.key, b.key) || cmp(a.label, b.label) || cmp(a.file, b.file) || a.line - b.line,
  );
  return { rows, excluded };
}

function countBy(items, keyFn) {
  const map = new Map();
  for (const item of items) {
    const key = keyFn(item);
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return map;
}

// ---------------------------------------------------------------------------
// Text and feature extraction
// ---------------------------------------------------------------------------

// Deterministic "plain" normalisation: remove common Markdown/URL/emoji/layout cues,
// keep wording and ordinary sentence punctuation, collapse all whitespace to one space.
export function plainText(text) {
  return text
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`\n]*)`/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\b(?:https?:\/\/|www\.)[^\s)\]>]+/gi, " ")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+[.)]\s+/gm, "")
    .replace(/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/gm, " ")
    .replace(/[*_~]{1,3}/g, "")
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const WORD_RE = /[\p{L}\p{N}]+(?:['\u2019-][\p{L}\p{N}]+)*/gu;

export function makeExtractor({ plain = false } = {}) {
  return function extract(text) {
    let s = plain ? plainText(text) : text;
    s = s.normalize("NFC").toLowerCase().replace(/\r\n?/g, "\n").trim();
    const terms = new Map();
    const bump = (term) => terms.set(term, (terms.get(term) ?? 0) + 1);
    for (const m of s.matchAll(WORD_RE)) bump(`w:${m[0]}`);
    // Character 3-5 grams cover punctuation, spacing, line breaks and word fragments.
    for (let n = 3; n <= 5; n++) {
      for (let i = 0; i + n <= s.length; i++) bump(`c:${s.slice(i, i + n)}`);
    }
    return terms;
  };
}

// FNV-1a (32-bit) + Murmur3-style finaliser, masked to HASH_BITS.
export function hashBucket(term) {
  let h = 0x811c9dc5;
  for (let i = 0; i < term.length; i++) {
    h ^= term.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x7feb352d);
  h ^= h >>> 15;
  h = Math.imul(h, 0x846ca68b);
  h ^= h >>> 16;
  return (h >>> 0) & HASH_MASK;
}

export function fitIdf(trainRows, extract) {
  const n = trainRows.length;
  const df = new Uint32Array(HASH_SIZE);
  const bucketTerms = new Uint16Array(HASH_SIZE);
  const vocab = new Map(); // term -> number of training docs it appears in
  let collidingTerms = 0;

  for (const row of trainRows) {
    const terms = extract(row.text);
    const docBuckets = new Set();
    for (const [term] of terms) {
      const bucket = hashBucket(term);
      docBuckets.add(bucket);
      const prev = vocab.get(term);
      if (prev === undefined) {
        vocab.set(term, 1);
        const count = ++bucketTerms[bucket];
        if (count > 1) collidingTerms++;
      } else {
        vocab.set(term, prev + 1);
      }
    }
    for (const bucket of docBuckets) df[bucket]++;
  }

  const idf = new Float64Array(HASH_SIZE);
  for (let b = 0; b < HASH_SIZE; b++) idf[b] = Math.log((1 + n) / (1 + df[b])) + 1;
  const distinctBuckets = vocab.size - collidingTerms;
  return { idf, vocab, n, vocabSize: vocab.size, collidingTerms, distinctBuckets, df };
}

function vectorize(text, idf, extract) {
  const terms = extract(text);
  const acc = new Map();
  for (const [term, tf] of terms) {
    const bucket = hashBucket(term);
    const value = (1 + Math.log(tf)) * idf[bucket];
    acc.set(bucket, (acc.get(bucket) ?? 0) + value);
  }
  let sq = 0;
  for (const value of acc.values()) sq += value * value;
  const norm = Math.sqrt(sq);
  const idx = new Int32Array(acc.size);
  const val = new Float64Array(acc.size);
  let i = 0;
  for (const [bucket, value] of acc) {
    idx[i] = bucket;
    val[i] = norm > 0 ? value / norm : 0;
    i++;
  }
  return { idx, val };
}

export function vectorizeRows(rows, idf, extract) {
  return rows.map((row) => vectorize(row.text, idf, extract));
}

// ---------------------------------------------------------------------------
// Model and metrics
// ---------------------------------------------------------------------------

function sigmoid(z) {
  if (z >= 0) {
    const e = Math.exp(-z);
    return 1 / (1 + e);
  }
  const e = Math.exp(z);
  return e / (1 + e);
}

// Class-balanced logistic loss:
//   sum_i cw_i * logloss_i + (lambda / 2) * ||w||^2,  cw_i = 0.5 / n_class
// Optimised with deterministic full-batch AdaGrad. Rows and features are in fixed order.
export function fitLogistic(rows, vectors, { lr, epochs, lambda }) {
  const w = new Float64Array(HASH_SIZE);
  const acc = new Float64Array(HASH_SIZE);
  const grad = new Float64Array(HASH_SIZE);
  const labels = new Int8Array(rows.length);
  const nAI = rows.reduce((n, row, i) => {
    labels[i] = row.label === "ai" ? 1 : 0;
    return n + labels[i];
  }, 0);
  const nHuman = rows.length - nAI;
  if (!nHuman || !nAI) throw new Error("need both classes to fit");
  const weights = new Float64Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    weights[i] = labels[i] ? 0.5 / nAI : 0.5 / nHuman;
  }

  let bias = 0;
  let biasAcc = 0;
  const eps = 1e-8;

  for (let epoch = 0; epoch < epochs; epoch++) {
    grad.fill(0);
    let gradBias = 0;
    for (let i = 0; i < rows.length; i++) {
      const vec = vectors[i];
      let z = bias;
      for (let k = 0; k < vec.idx.length; k++) z += w[vec.idx[k]] * vec.val[k];
      const err = (sigmoid(z) - labels[i]) * weights[i];
      gradBias += err;
      for (let k = 0; k < vec.idx.length; k++) grad[vec.idx[k]] += err * vec.val[k];
    }
    biasAcc += gradBias * gradBias;
    bias -= (lr * gradBias) / (Math.sqrt(biasAcc) + eps);
    for (let b = 0; b < HASH_SIZE; b++) {
      const wb = w[b];
      const g0 = grad[b];
      if (g0 === 0 && wb === 0) continue;
      const g = g0 + lambda * wb;
      const a = (acc[b] += g * g);
      w[b] = wb - (lr * g) / (Math.sqrt(a) + eps);
    }
  }
  return { w, bias };
}

export function scoreVectors(vectors, model) {
  return vectors.map((vec) => {
    let z = model.bias;
    for (let k = 0; k < vec.idx.length; k++) z += model.w[vec.idx[k]] * vec.val[k];
    return sigmoid(z);
  });
}

// Same rank/AUC implementation as tools/measure.mjs (average ranks for ties).
export function auc(humanScores, aiScores) {
  const all = [
    ...humanScores.map((score) => [score, 0]),
    ...aiScores.map((score) => [score, 1]),
  ].sort((a, b) => a[0] - b[0]);
  let rank = 0;
  let sum = 0;
  for (let i = 0; i < all.length; ) {
    let j = i;
    while (j < all.length && all[j][0] === all[i][0]) j++;
    rank = (i + j + 1) / 2;
    for (let k = i; k < j; k++) if (all[k][1]) sum += rank;
    i = j;
  }
  return (sum - (aiScores.length * (aiScores.length + 1)) / 2) / (aiScores.length * humanScores.length);
}

// Same order-statistic convention as tools/measure.mjs, with "score > cut" as the positive call.
export function operatingCut(trainHumanScores, targetFpr = TARGET_FPR) {
  const sorted = [...trainHumanScores].sort((a, b) => a - b);
  return sorted[Math.ceil((1 - targetFpr) * sorted.length) - 1];
}

export function evalMetrics(humanScores, aiScores, cut, defaultCut) {
  const nHuman = humanScores.length;
  const nAI = aiScores.length;
  if (!nHuman || !nAI) throw new Error("need both classes to evaluate");
  const correct =
    humanScores.filter((s) => s < defaultCut).length +
    aiScores.filter((s) => s >= defaultCut).length;
  const correctAtCut =
    humanScores.filter((s) => s <= cut).length + aiScores.filter((s) => s > cut).length;
  return {
    nHuman,
    nAI,
    auc: auc(humanScores, aiScores),
    accuracy: correct / (nHuman + nAI),
    tprAt5Fpr: aiScores.filter((s) => s > cut).length / nAI,
    fprAt5Fpr: humanScores.filter((s) => s > cut).length / nHuman,
    cut,
    accuracyAtCut: correctAtCut / (nHuman + nAI),
  };
}

function balancedLogLoss(labels, scores) {
  let lossH = 0;
  let lossA = 0;
  let nH = 0;
  let nA = 0;
  for (let i = 0; i < scores.length; i++) {
    const p = Math.min(1 - 1e-12, Math.max(1e-12, scores[i]));
    if (labels[i] === 1) {
      lossA -= Math.log(p);
      nA++;
    } else {
      lossH -= Math.log(1 - p);
      nH++;
    }
  }
  return 0.5 * (lossH / nH + lossA / nA);
}

// ---------------------------------------------------------------------------
// Interpretation helpers
// ---------------------------------------------------------------------------

function displayTerm(term) {
  if (term.startsWith("w:")) return term;
  return `c:${JSON.stringify(term.slice(2))}`;
}

function topFeatures(model, vocab, k = 12) {
  const positive = [];
  const negative = [];
  let nonzero = 0;
  for (let b = 0; b < HASH_SIZE; b++) {
    const weight = model.w[b];
    if (weight === 0) continue;
    nonzero++;
    if (weight > 0) positive.push([b, weight]);
    else negative.push([b, weight]);
  }
  positive.sort((a, b) => b[1] - a[1]);
  negative.sort((a, b) => a[1] - b[1]);
  const topPositive = positive.slice(0, k);
  const topNegative = negative.slice(0, k);
  const wanted = new Set([...topPositive, ...topNegative].map(([b]) => b));
  const candidates = new Map([...wanted].map((b) => [b, []]));
  for (const [term, df] of vocab) {
    const bucket = hashBucket(term);
    if (candidates.has(bucket)) candidates.get(bucket).push({ term, df });
  }
  const describe = ([bucket, weight]) => {
    const hits = candidates.get(bucket).sort((a, b) => b.df - a.df || cmp(a.term, b.term));
    const best = hits[0];
    return {
      bucket,
      weight: round(weight),
      term: best?.term ?? null,
      display: best ? displayTerm(best.term) : `bucket:${bucket}`,
      trainDocs: best?.df ?? 0,
      collidingTerms: Math.max(0, hits.length - 1),
    };
  };
  return {
    nonzeroWeights: nonzero,
    aiLeaning: topPositive.map(describe),
    humanLeaning: topNegative.map(describe),
  };
}

// ---------------------------------------------------------------------------
// Experiment
// ---------------------------------------------------------------------------

function selectConfig(fitRows, fitVectors, devRows, devVectors, log) {
  const devLabels = devRows.map((row) => (row.label === "ai" ? 1 : 0));
  const candidates = [];
  let best = null;

  for (const cfg of GRID) {
    const model = fitLogistic(fitRows, fitVectors, cfg);
    const devScores = scoreVectors(devVectors, model);
    const devHuman = devScores.filter((_, i) => devLabels[i] === 0);
    const devAI = devScores.filter((_, i) => devLabels[i] === 1);
    const devAuc = auc(devHuman, devAI);
    const devLogLoss = balancedLogLoss(devLabels, devScores);
    const devHumanCut = operatingCut(devHuman);
    const result = {
      ...cfg,
      devAuc: round(devAuc),
      devLogLoss: round(devLogLoss),
    };
    candidates.push(result);
    if (
      !best ||
      devAuc > best.devAucRaw + 1e-12 ||
      (Math.abs(devAuc - best.devAucRaw) <= 1e-12 && devLogLoss < best.devLogLossRaw - 1e-12)
    ) {
      best = {
        ...result,
        devAucRaw: devAuc,
        devLogLossRaw: devLogLoss,
        config: cfg,
        devHumanCut,
        devHumanCount: devHuman.length,
        devHumanFprAtCut:
          devHuman.filter((score) => score > devHumanCut).length / devHuman.length,
      };
    }
  }
  log(
    `  dev selection (${fitRows.length} fit / ${devRows.length} dev): ` +
      candidates
        .map((c) => `lambda=${c.lambda} auc=${c.devAuc.toFixed(3)} logloss=${c.devLogLoss.toFixed(3)}`)
        .join(" | "),
  );
  const {
    devAucRaw,
    devLogLossRaw,
    config,
    devHumanCut,
    devHumanCount,
    devHumanFprAtCut,
    ...chosen
  } = best;
  return {
    config,
    chosen,
    candidates,
    calibration: {
      source: "held-out dev humans (20% of training keys) scored by the dev model fitted on the other 80%",
      nHuman: devHumanCount,
      cut: devHumanCut,
      trainFprAtCut: devHumanFprAtCut,
    },
  };
}

function runVariant({ label, plain, langRows, trainRows, testRows, ruleTestScores, ruleCut, log }) {
  const started = Date.now();
  const extract = makeExtractor({ plain });
  // Vectorise once with IDF fitted on all 60% training rows (unsupervised; no test rows).
  // Dev selection then only fits model weights on the 80% fit slice, never using dev labels
  // for gradients, so test rows stay untouched until the final evaluation.
  const idf = fitIdf(trainRows, extract);
  const trainVectors = vectorizeRows(trainRows, idf.idf, extract);
  const testVectors = vectorizeRows(testRows, idf.idf, extract);
  const devRows = [];
  const devVectors = [];
  const fitRows = [];
  const fitVectors = [];
  for (let i = 0; i < trainRows.length; i++) {
    if (isDevKey(trainRows[i].key)) {
      devRows.push(trainRows[i]);
      devVectors.push(trainVectors[i]);
    } else {
      fitRows.push(trainRows[i]);
      fitVectors.push(trainVectors[i]);
    }
  }
  const selection = selectConfig(fitRows, fitVectors, devRows, devVectors, log);
  const { config, candidates } = selection;

  // Final model: selected weights refit on all training rows.
  const model = fitLogistic(trainRows, trainVectors, config);
  const trainScores = scoreVectors(trainVectors, model);
  const testScores = scoreVectors(testVectors, model);

  // In-sample train-human cut is recorded only as a diagnostic. The operating cut comes from
  // held-out dev humans, because an in-sample cut on a high-dimensional fitted model collapses
  // toward zero and does not control test FPR.
  const trainHumanScores = [];
  for (let i = 0; i < trainRows.length; i++) {
    if (trainRows[i].label === "human") trainHumanScores.push(trainScores[i]);
  }
  const inSampleTrainHumanCut = operatingCut(trainHumanScores);
  const cut = selection.calibration.cut;
  const humanTest = [];
  const aiTest = [];
  for (let i = 0; i < testRows.length; i++) {
    (testRows[i].label === "human" ? humanTest : aiTest).push(testScores[i]);
  }
  const overall = evalMetrics(humanTest, aiTest, cut, DEFAULT_CUT);
  const top = topFeatures(model, idf.vocab, 12);

  // Matched-genre and same-title-pair sanity checks on test rows.
  const subsets = {};
  for (const group of MATCHED[langRows[0].lang]) {
    const hGenres = new Set(group.humanGenres);
    const aGenres = new Set(group.aiGenres);
    const idx = [];
    for (let i = 0; i < testRows.length; i++) {
      const row = testRows[i];
      if (row.label === "human" && hGenres.has(row.genre)) idx.push(i);
      if (row.label === "ai" && aGenres.has(row.genre)) idx.push(i);
    }
    const human = idx.filter((i) => testRows[i].label === "human");
    const ai = idx.filter((i) => testRows[i].label === "ai");
    if (human.length && ai.length) {
      subsets[group.group] = {
        note: group.note,
        humanGenres: group.humanGenres,
        aiGenres: group.aiGenres,
        classifier: evalMetrics(
          human.map((i) => testScores[i]),
          ai.map((i) => testScores[i]),
          cut,
          DEFAULT_CUT,
        ),
        rule: evalMetrics(
          human.map((i) => ruleTestScores[i]),
          ai.map((i) => ruleTestScores[i]),
          ruleCut,
          DEFAULT_RULE_CUT,
        ),
      };
    }
  }

  let paired = null;
  if (langRows[0].lang === "id") {
    const labelsByKey = new Map();
    for (const row of langRows) {
      if (!labelsByKey.has(row.key)) labelsByKey.set(row.key, new Set());
      labelsByKey.get(row.key).add(row.label);
    }
    const pairedKeys = new Set(
      [...labelsByKey].filter(([, labels]) => labels.size === 2).map(([key]) => key),
    );
    const human = [];
    const ai = [];
    for (let i = 0; i < testRows.length; i++) {
      if (!pairedKeys.has(testRows[i].key)) continue;
      (testRows[i].label === "human" ? human : ai).push(i);
    }
    if (human.length && ai.length) {
      paired = {
        note: "same title/key appears with both human and AI rows (split keeps a key on one side); all journalism",
        classifier: evalMetrics(
          human.map((i) => testScores[i]),
          ai.map((i) => testScores[i]),
          cut,
          DEFAULT_CUT,
        ),
        rule: evalMetrics(
          human.map((i) => ruleTestScores[i]),
          ai.map((i) => ruleTestScores[i]),
          ruleCut,
          DEFAULT_RULE_CUT,
        ),
      };
    }
  }

  log(`  ${label} done in ${((Date.now() - started) / 1000).toFixed(1)}s`);
  return {
    label,
    config,
    selected: selection.chosen,
    candidates,
    calibration: {
      ...selection.calibration,
      inSampleTrainHumanCut: round(inSampleTrainHumanCut),
      inSampleTrainHumanFpr: round(
        trainHumanScores.filter((score) => score > inSampleTrainHumanCut).length /
          trainHumanScores.length,
      ),
      inSampleTrainHumanTestFpr: round(
        humanTest.filter((score) => score > inSampleTrainHumanCut).length / humanTest.length,
      ),
      inSampleTrainHumanTestTpr: round(
        aiTest.filter((score) => score > inSampleTrainHumanCut).length / aiTest.length,
      ),
    },
    modelStats: {
      vocabSize: idf.vocabSize,
      collidingTerms: idf.collidingTerms,
      distinctBuckets: idf.distinctBuckets,
      nonzeroWeights: top.nonzeroWeights,
      hashBits: HASH_BITS,
      bias: round(model.bias),
    },
    overall: { classifier: overall, rule: null },
    matched: subsets,
    paired,
    topFeatures: { aiLeaning: top.aiLeaning, humanLeaning: top.humanLeaning },
    _testScores: testScores,
    _cut: cut,
  };
}

function main() {
  const t0 = Date.now();
  const { rows, excluded } = loadRows();
  const byLang = {
    en: rows.filter((row) => row.lang === "en"),
    id: rows.filter((row) => row.lang === "id"),
  };

  console.log(
    `Loaded ${rows.length} valid rows from data/texts/*.jsonl (${excluded.length} excluded).`,
  );

  // Rule scores: every test row plus every train human (needed for the 5% FPR cut).
  const tRule = Date.now();
  let ruleCalls = 0;
  for (const row of rows) {
    if (row.split === "test" || row.label === "human") {
      row.ruleScore = inspect(row.text, { mode: row.mode }).score;
      ruleCalls++;
    }
  }
  console.log(
    `Rule scores: ${ruleCalls} inspect() calls in ${((Date.now() - tRule) / 1000).toFixed(1)}s.`,
  );

  const result = {
    meta: {
      description:
        "Held-out comparison of hashed TF-IDF logistic regression against the slop rule score; style/habit experiment, not authorship attribution.",
      data: "data/texts/*.jsonl only (en/id, label human/ai, non-empty text)",
      split: "parseInt(sha256(String(t.pair ?? t.title ?? t.id)).slice(0,8),16) % 10 < 6 => train, else test (same as tools/measure.mjs)",
      devSplit: `train keys with parseInt(sha256("dev|" + key).slice(0,8),16) % ${DEV_MOD} === 0; dev rows are excluded from gradient fitting during selection and calibration, then the final model is refit on all train rows`,
      idfFit: "fitted on all 60% train rows only (unsupervised), reused for dev selection and final fit",
      ruleMode: "inspect(text, {mode: MODE[genre] ?? 'general'}).score with MODE copied from tools/measure.mjs",
      targetFpr: TARGET_FPR,
      rulePositiveCut: "score >= 50 for accuracy; score > train-human 95th-percentile cut for TPR/FPR at 5%",
      classifierPositiveCut: "probability >= 0.5 for accuracy; probability > held-out dev-human 95th-percentile cut for TPR/FPR at 5% (in-sample train-human cut is also recorded as a diagnostic)",
      features:
        "lowercased word unigrams + character 3-5 grams; FNV-1a hashed into 2^20 buckets; sublinear TF-IDF fitted on training split; L2-normalized",
      model:
        "class-balanced logistic regression, L2 penalty, full-batch deterministic AdaGrad in fixed key order; lambda selected on dev",
      grid: GRID,
      validRows: rows.length,
      excludedRows: excluded,
      duplicateText: (() => {
        const byText = new Map();
        for (const row of rows) {
          const key = row.text.trim();
          byText.set(key, (byText.get(key) ?? 0) + 1);
        }
        const groups = [...byText.values()].filter((n) => n > 1);
        return { groups: groups.length, rows: groups.reduce((s, n) => s + n, 0) };
      })(),
    },
    languages: {},
  };

  for (const lang of ["en", "id"]) {
    const langRows = byLang[lang];
    const trainRows = langRows.filter((row) => row.split === "train");
    const testRows = langRows.filter((row) => row.split === "test");
    const ruleTrainHumanScores = trainRows
      .filter((row) => row.label === "human")
      .map((row) => row.ruleScore);
    const ruleTestScores = testRows.map((row) => row.ruleScore);
    const ruleCut = operatingCut(ruleTrainHumanScores);
    const ruleHumanTest = [];
    const ruleAITest = [];
    for (let i = 0; i < testRows.length; i++) {
      (testRows[i].label === "human" ? ruleHumanTest : ruleAITest).push(ruleTestScores[i]);
    }
    const ruleOverall = evalMetrics(ruleHumanTest, ruleAITest, ruleCut, DEFAULT_RULE_CUT);

    const count = (list, label) => list.filter((row) => row.label === label).length;
    const labelSet = new Map();
    for (const row of langRows) {
      if (!labelSet.has(row.key)) labelSet.set(row.key, new Set());
      labelSet.get(row.key).add(row.label);
    }
    const mixedKeys = [...labelSet.values()].filter((labels) => labels.size === 2).length;

    console.log("");
    console.log(
      `${lang.toUpperCase()}: train ${trainRows.length} (${count(trainRows, "human")}H/${count(trainRows, "ai")}A), ` +
        `test ${testRows.length} (${count(testRows, "human")}H/${count(testRows, "ai")}A)`,
    );

    const variants = [];
    for (const spec of [
      { label: "raw", plain: false },
      { label: "plain", plain: true },
    ]) {
      const variant = runVariant({
        ...spec,
        langRows,
        trainRows,
        testRows,
        ruleTestScores,
        ruleCut,
        log: console.log,
      });
      variants.push(variant);
    }

    const raw = variants[0];
    const plain = variants[1];

    // Coverage of matched groups and of test rows by genre.
    const matchedHumanGenres = new Set(MATCHED[lang].flatMap((g) => g.humanGenres));
    const matchedAIGenres = new Set(MATCHED[lang].flatMap((g) => g.aiGenres));
    const testHuman = testRows.filter((row) => row.label === "human");
    const testAI = testRows.filter((row) => row.label === "ai");
    // Raw and plain use the same row order, so matched tables should match; rule metrics live on both.
    const coverage = {
      testHumanInMatchedGenres: testHuman.filter((row) => matchedHumanGenres.has(row.genre)).length,
      testAIInMatchedGenres: testAI.filter((row) => matchedAIGenres.has(row.genre)).length,
      testHumanTotal: testHuman.length,
      testAITotal: testAI.length,
      testAIGenres: Object.fromEntries(
        [...countBy(testAI, (row) => row.genre)].sort((a, b) => cmp(a[0], b[0])),
      ),
      testHumanGenres: Object.fromEntries(
        [...countBy(testHuman, (row) => row.genre)].sort((a, b) => cmp(a[0], b[0])),
      ),
    };

    const cleanVariant = (variant) => ({
      config: variant.config,
      selected: variant.selected,
      candidates: variant.candidates,
      calibration: variant.calibration,
      modelStats: variant.modelStats,
      overall: variant.overall,
      matched: variant.matched,
      paired: variant.paired,
      topFeatures: variant.topFeatures,
    });

    const artefacts = auditArtefacts(testRows);

    result.languages[lang] = {
      counts: {
        total: { human: count(langRows, "human"), ai: count(langRows, "ai") },
        train: { human: count(trainRows, "human"), ai: count(trainRows, "ai") },
        test: { human: count(testRows, "human"), ai: count(testRows, "ai") },
        mixedLabelKeys: mixedKeys,
      },
      artefacts,
      rule: {
        overall: ruleOverall,
        trainHumanCut: ruleCut,
        // rule results inside matched/paired blocks are identical for raw/plain
        matched: raw.matched,
        paired: raw.paired,
      },
      coverage,
      raw: cleanVariant(raw),
      plain: cleanVariant(plain),
    };

    // Console report for this language.
    const printRow = (name, m) => {
      console.log(
        `  ${name.padEnd(18)} AUC ${m.auc.toFixed(3)}  acc ${pctCell(m.accuracy)}  ` +
          `TPR@5 ${pctCell(m.tprAt5Fpr)}  FPR@5 ${pctCell(m.fprAt5Fpr)}  cut ${typeof m.cut === "number" ? m.cut.toFixed(m.cut < 1 ? 4 : 0) : m.cut}`,
      );
    };
    console.log("Overall test:");
    printRow("rule score", ruleOverall);
    printRow("raw classifier", raw.overall.classifier);
    printRow("plain classifier", plain.overall.classifier);
    console.log("Matched test subsets (classifier raw / plain / rule):");
    for (const group of MATCHED[lang]) {
      const m = raw.matched[group.group];
      if (!m) continue;
      console.log(`  [${group.group}] ${m.classifier.nHuman}H/${m.classifier.nAI}A`);
      printRow("  raw", m.classifier);
      printRow("  plain", plain.matched[group.group].classifier);
      printRow("  rule", m.rule);
    }
    if (raw.paired) {
      console.log("Same-title paired subset:");
      printRow("  raw", raw.paired.classifier);
      printRow("  plain", plain.paired.classifier);
      printRow("  rule", raw.paired.rule);
    }
    console.log(`Raw model selected: lambda=${raw.config.lambda}, dev AUC=${raw.selected.devAuc}`);
    console.log("  AI-leaning raw features : " + raw.topFeatures.aiLeaning.slice(0, 8).map((f) => `${f.display}(${f.weight})`).join(", "));
    console.log("  Human-leaning raw feats : " + raw.topFeatures.humanLeaning.slice(0, 8).map((f) => `${f.display}(${f.weight})`).join(", "));
    console.log("  AI-leaning plain features: " + plain.topFeatures.aiLeaning.slice(0, 8).map((f) => `${f.display}(${f.weight})`).join(", "));
    console.log(
      "  Artefact audit (test human / AI): " +
        Object.keys(ARTEFACTS)
          .map(
            (id) =>
              `${id} ${pctText(artefacts.human[id].share)}/${pctText(artefacts.ai[id].share)}`,
          )
          .join(" | "),
    );
  }

  writeFileSync(join(HERE, "results.json"), `${JSON.stringify(result, null, 2)}\n`);
  console.log(
    `\nWrote ${join("experiments", "classifier", "results.json")} in ${((Date.now() - t0) / 1000).toFixed(1)}s total.`,
  );
}

const isMain = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;
if (isMain) main();
