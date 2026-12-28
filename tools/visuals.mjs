#!/usr/bin/env node
// Generates the static SVG assets in docs/assets from docs/assets/data/benchmarks.json. Zero dependencies, no scripts inside the SVGs.
//   node tools/visuals.mjs            write docs/assets/*.svg
//   node tools/visuals.mjs --check    fail if an asset is out of date
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, ".."), ASSETS = join(ROOT, "docs/assets");
const DATA = JSON.parse(readFileSync(join(ASSETS, "data/benchmarks.json"), "utf8"));
const C = { ink: "#111827", muted: "#6b7280", line: "#e5e7eb", bg: "#ffffff", soft: "#f8fafc", brand: "#7c3aed", brandSoft: "#ede9fe", brandInk: "#4c1d95", green: "#059669", greenSoft: "#d1fae5", greenInk: "#065f46", gray: "#cbd5e1", slate: "#f1f5f9" };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const text = (x, y, s, cls = "", extra = "") => `<text x="${x}" y="${y}" class="${cls}"${extra ? ` ${extra}` : ""}>${esc(s)}</text>`;
const svg = (w, h, title, desc, body, bg = C.bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">${esc(desc)}</desc>
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <style>
    text { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; fill: ${C.ink}; }
    .title { font-size: 24px; font-weight: 700; }
    .sub { font-size: 14px; fill: ${C.muted}; }
    .h2 { font-size: 17px; font-weight: 700; }
    .label { font-size: 14px; }
    .small { font-size: 12px; fill: ${C.muted}; }
    .tiny { font-size: 11px; fill: ${C.muted}; }
    .bold { font-weight: 700; }
    .white { fill: #ffffff; }
    .brand { fill: ${C.brand}; }
    .muted { fill: ${C.muted}; }
    .mono { font-family: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace; }
  </style>
${body}
</svg>
`;

// ---- Banner ----
function banner() {
  const body = `<defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#a78bfa" stop-opacity="0.35"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1280" height="320" fill="url(#g)"/>
  <circle cx="1120" cy="60" r="260" fill="url(#glow)"/>
  <circle cx="1010" cy="300" r="150" fill="#7c3aed" opacity="0.12"/>
  <rect x="70" y="58" width="46" height="5" rx="2.5" fill="#a78bfa"/>
  <text x="70" y="150" class="white bold" style="font-size:82px;letter-spacing:-2px">not-just-x</text>
  <text x="73" y="200" style="font-size:27px;fill:#e9d5ff">Anti-slop &amp; humanizer for every medium</text>
  <text x="73" y="233" style="font-size:17px;fill:#a5b4fc">English + Indonesian · 94 rules · blind evals · open data · zero dependencies</text>
  <g>
    <rect x="73" y="256" width="84" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="115" y="276" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Detect</text>
    <rect x="167" y="256" width="104" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="219" y="276" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Transform</text>
    <rect x="281" y="256" width="78" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="320" y="276" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Guard</text>
  </g>
  <g>
    <rect x="900" y="70" width="320" height="180" rx="22" fill="#ffffff" fill-opacity="0.08" stroke="#c4b5fd" stroke-opacity="0.4"/>
    <text x="932" y="131" style="font-size:21px;fill:#c4b5fd">It's not just X, it's Y.</text>
    <line x1="930" y1="124" x2="1180" y2="124" stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"/>
    <text x="932" y="176" style="font-size:19px;fill:#ffffff">Cut the slop.</text>
    <text x="932" y="205" style="font-size:19px;fill:#ffffff">Keep the facts.</text>
    <text x="932" y="229" style="font-size:13px;fill:#a5b4fc">Keep the voice.</text>
  </g>`;
  return svg(1280, 320, "not-just-x — anti-slop and humanizer for every medium", "Dark violet banner with the project name, tagline and three pillars: Detect, Transform, Guard.", body, "#0f172a");
}

// ---- Before / after demo ----
function demo() {
  const before = ["Failure isn't the opposite of success,", "it's part of it. Last year I launched a", "course that sold just 7 seats. It taught me", "the real value of listening to your audience.", "Most creators skip this step.", "Don't be most creators."];
  const after = ["Last year I launched a course and sold 7 seats.", "I should have listened to my audience first.", "[fill in: what they told you afterwards]"];
  const lines = (arr, x, y0, lh, cls = "label") => arr.map((l, i) => text(x, y0 + i * lh, l, cls)).join("");
  const body = `${text(44, 42, "Before → after, with the gap left on purpose", "h2")}
  <rect x="40" y="66" width="492" height="316" rx="18" fill="${C.soft}" stroke="${C.line}"/>
  <rect x="64" y="88" width="112" height="28" rx="14" fill="#e2e8f0"/>
  ${text(120, 107, "BEFORE", "small bold", 'text-anchor="middle" style="fill:#475569;font-size:12px;font-weight:700;letter-spacing:0.06em"')}
  ${lines(before, 64, 158, 32, "label")}
  <rect x="588" y="66" width="492" height="316" rx="18" fill="#faf5ff" stroke="#c4b5fd"/>
  <rect x="612" y="88" width="128" height="28" rx="14" fill="${C.greenSoft}"/>
  ${text(676, 107, "AFTER", "tiny", 'text-anchor="middle" style="fill:#065f46;font-size:12px;font-weight:700;letter-spacing:0.06em"')}
  ${lines(after, 612, 158, 34, "label")}
  <line x1="542" y1="224" x2="576" y2="224" stroke="${C.brand}" stroke-width="3" stroke-linecap="round"/>
  <path d="M576 224 l-10 -7 v14 z" fill="${C.brand}"/>
  ${text(560, 420, "Facts stay. Gaps stay visible. Voice stays yours.", "sub", 'text-anchor="middle"')}`;
  return svg(1120, 440, "Before and after editing example", "A slop-heavy paragraph on the left becomes a shorter, honest paragraph with a visible gap for the missing fact on the right.", body);
}

// ---- Benchmark chart ----
function chartBenchmark() {
  const W = 1240, H = 720;
  const panel = (key, x, title) => {
    const arms = DATA.comparison.arms[key], y0 = 164, y1 = 600, plotX = x + 146, scale = 44, barH = 24, max = 6;
    const rowH = (y1 - y0) / arms.length;
    let s = text(x, 128, title, "h2");
    for (let k = 1; k <= max; k++) {
      const gx = plotX + k * scale;
      s += `<line x1="${gx}" y1="${y0}" x2="${gx}" y2="${y1}" stroke="${C.line}" stroke-width="1"/>`;
      s += text(gx, y1 + 20, String(k), "tiny", 'text-anchor="middle"');
    }
    arms.forEach((a, i) => {
      const cy = y0 + rowH * (i + 0.5), bw = a.mean * scale, y = cy - barH / 2, mine = a.name === "not-just-x";
      s += text(x, cy + 4, a.name, mine ? "label bold" : "label");
      s += `<rect x="${plotX}" y="${y}" width="${Math.max(2, bw)}" height="${barH}" rx="6" fill="${mine ? C.brand : C.gray}"/>`;
      s += `<line x1="${plotX + a.low * scale}" y1="${cy}" x2="${plotX + a.high * scale}" y2="${cy}" stroke="${mine ? C.brandInk : C.ink}" stroke-width="2"/>`;
      for (const v of [a.low, a.high]) s += `<line x1="${plotX + v * scale}" y1="${cy - 6}" x2="${plotX + v * scale}" y2="${cy + 6}" stroke="${mine ? C.brandInk : C.ink}" stroke-width="2"/>`;
      s += text(x + 548, cy + 4, a.mean.toFixed(1), mine ? "label bold" : "label", 'text-anchor="end"');
    });
    return s;
  };
  const body = `${text(44, 44, "Official comparison — mean rank against peer skills", "title")}
  ${text(44, 72, "24 held-out drafts · editor claude-sonnet-5-6 · judge claude-opus-5-6 · rank 1 is best (lower is better)", "sub")}
  <line x1="44" y1="92" x2="1196" y2="92" stroke="${C.line}"/>
  ${panel("en", 46, "English · 6 arms")}
  ${panel("id", 642, "Indonesian · 8 arms")}
  <rect x="44" y="650" width="14" height="14" rx="3" fill="${C.brand}"/>
  ${text(66, 662, "not-just-x", "small")}
  <rect x="150" y="650" width="14" height="14" rx="3" fill="${C.gray}"/>
  ${text(172, 662, "peer skills / plain prompt", "small")}
  ${text(1196, 662, "bars = mean rank · whiskers = 95% bootstrap intervals over tasks", "small", 'text-anchor="end"')}
  ${text(44, 696, "Full tables, intervals and the judge's reasons: evals/compare/RESULTS.md", "small")}`;
  return svg(W, H, "Official comparison mean rank chart", "Two horizontal bar charts show mean rank for English and Indonesian arms; lower is better. not-just-x is highlighted in violet, with 95% bootstrap intervals shown as whiskers.", body);
}

// ---- Detectors chart ----
function chartDetectors() {
  const W = 1000, H = 450, rows = DATA.detectors.rows;
  const x0 = 104, x1 = 948, yBase = 330, yTop = 120, h = yBase - yTop;
  let s = text(44, 44, "Open AI-text detectors — English texts above threshold", "title");
  s += text(44, 72, "Share above each detector's 5% false-alarm threshold · 12 pairs per arm (draft vs not-just-x)", "sub");
  s += `<line x1="44" y1="92" x2="956" y2="92" stroke="${C.line}"/>`;
  for (const v of [0, 25, 50, 75, 100]) {
    const y = yBase - (v / 100) * h;
    s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${v === 0 ? "#94a3b8" : C.line}" stroke-width="${v === 0 ? 1.5 : 1}"/>`;
    s += text(x0 - 12, y + 4, `${v}%`, "tiny", 'text-anchor="end"');
  }
  const band = (x1 - x0) / rows.length;
  rows.forEach((r, i) => {
    const cx = x0 + band * (i + 0.5), bw = 58, gap = 10;
    const bx = cx - bw - gap / 2, ax = cx + gap / 2;
    const bh = (r.before / 100) * h, ah = (r.after / 100) * h;
    s += `<rect x="${bx}" y="${yBase - bh}" width="${bw}" height="${bh}" rx="6" fill="${C.gray}"/>`;
    s += `<rect x="${ax}" y="${yBase - ah}" width="${bw}" height="${ah}" rx="6" fill="${C.brand}"/>`;
    s += text(bx + bw / 2, yBase - bh - 8, `${r.before.toFixed(1)}%`, "small", 'text-anchor="middle" style="font-size:11px;font-weight:700;fill:#475569"');
    s += text(ax + bw / 2, yBase - ah - 8, `${r.after.toFixed(1)}%`, "small", 'text-anchor="middle" style="font-size:11px;font-weight:700;fill:#5b21b6"');
    s += text(cx, yBase + 24, r.name, "label", 'text-anchor="middle"');
  });
  s += `<rect x="740" y="104" width="12" height="12" rx="3" fill="${C.gray}"/>${text(758, 115, "before", "small")}`;
  s += `<rect x="820" y="104" width="12" height="12" rx="3" fill="${C.brand}"/>${text(838, 115, "after", "small")}`;
  s += text(44, 398, "Every arm lowers scores a little; plain prompts do about as much. Detectors are a secondary measure, not proof of authorship.", "small");
  s += text(44, 420, "fast-detectgpt is left out (it found only 12% of machine texts); no Indonesian detector reached the calibration bar.", "small");
  return svg(W, H, "Detector benchmark before and after", "Grouped bar chart of desklib, tropa-mini, greyscope and held-out vanguard, showing the share of English texts above the 5% false-alarm threshold before and after not-just-x.", s);
}

// ---- Architecture diagram ----
function architecture() {
  const box = (x, y, w, h, title, lines, opts = {}) => {
    const fill = opts.fill ?? C.soft, stroke = opts.stroke ?? C.line;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
    s += text(x + 18, y + 31, title, "h2");
    lines.forEach((l, i) => { s += text(x + 18, y + 55 + i * 20, l, "small", 'style="font-size:12.5px;fill:#4b5563"'); });
    return s;
  };
  const arrow = (x1, y1, x2, y2, color = C.brand) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.5" marker-end="url(#arrow)"/>`;
  const body = `<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${C.brand}"/></marker></defs>
  ${text(44, 44, "How not-just-x works", "title")}
  ${text(44, 72, "A small skill folder: plain-language references, deterministic rules, and a guard that checks the result against the input.", "sub")}
  ${box(40, 104, 330, 112, "1 · Input", ["draft · notes · code · UI string", "prompt · data story · document"])}
  ${box(415, 104, 330, 112, "2 · Decide", ["check · edit · retell · write · transform", "load language + medium reference"], { fill: "#faf5ff", stroke: "#c4b5fd" })}
  ${box(790, 104, 330, 112, "3 · Detect", ["94 rules + weights (EN / ID / shared)", "findings with reasons · 0–100 score"])}
  ${arrow(372, 160, 411, 160)}${arrow(747, 160, 786, 160)}
  ${box(790, 280, 330, 112, "4 · Transform", ["plain words, the writer's voice", "keep beats, line breaks and register"], { fill: "#faf5ff", stroke: "#c4b5fd" })}
  ${box(415, 280, 330, 112, "5 · Guard", ["facts · hedges · citations · units · names", "voice profile · register · safety"])}
  ${box(40, 280, 330, 112, "6 · Output", ["ready text + [fill in] gaps", "at most three short notes"])}
  ${arrow(955, 218, 955, 276)}
  ${arrow(786, 336, 749, 336)}${arrow(411, 336, 374, 336)}
  <rect x="40" y="446" width="1080" height="102" rx="16" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  ${text(64, 477, "Feedback loop · data + evidence", "h2", 'style="fill:#065f46"')}
  ${text(64, 502, "data/texts + tools/measure.mjs → skills/not-just-x/rules/weights.json + docs/evidence.md", "small", 'style="font-size:12.5px;fill:#166534"')}
  ${text(64, 524, "evals/compare (blind, two-pass judge + fact check) · practice set · evals/detectors → reports and charts", "small", 'style="font-size:12.5px;fill:#166534"')}
  <line x1="1040" y1="446" x2="1040" y2="396" stroke="${C.green}" stroke-width="2.5" stroke-dasharray="6 5" marker-end="url(#arrow)"/>`;
  return svg(1160, 590, "not-just-x architecture diagram", "Six-stage pipeline: Input, Decide, Detect, Transform, Guard, Output, with a data and evidence feedback loop underneath.", body);
}

// ---- Domain coverage map ----
function domainMap() {
  const cols = 4, gap = 18, cw = 250, ch = 104, x0 = 40, y0 = 100, W = 1160, H = 500;
  const cards = [
    ["Content", "captions · posts · newsletters", "Ready"],
    ["Product", "landing · listings · interface text", "Ready"],
    ["Career", "CV · letters · profiles", "Ready"],
    ["Academic", "papers · citations · disclosure", "Ready"],
    ["Code", "comments · commits · PRs · docs", "Ready"],
    ["UI/UX", "microcopy · errors · onboarding", "Beta"],
    ["Docs", "README · ADR · runbooks", "Beta"],
    ["Prompts", "system prompts · agents · RAG", "Beta"],
    ["Data", "dashboards · metric stories", "Planned"],
    ["Education", "feedback · rubrics · lessons", "Planned"],
    ["Formal", "surat resmi · SOP · notices", "Planned"],
    ["More", "slides · alt text · localization", "Planned"],
  ];
  const pill = (x, y, label, status) => {
    const m = { Ready: [C.greenSoft, C.greenInk, 58], Beta: ["#dbeafe", "#1e40af", 46], Planned: [C.slate, "#475569", 66] }[status];
    return `<rect x="${x}" y="${y}" width="${m[2]}" height="22" rx="11" fill="${m[0]}"/>${text(x + m[2] / 2, y + 15, label, "tiny", `text-anchor="middle" style="fill:${m[1]};font-weight:700"`)}`;
  };
  let body = text(40, 44, "Medium coverage map", "title") + text(40, 72, "Five domains are ready; UI/UX, Docs and Prompts are in beta; more mediums ship in phases — see docs/ROADMAP.md", "sub");
  cards.forEach((c, i) => {
    const x = x0 + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
    body += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="14" fill="${C.bg}" stroke="${C.line}" stroke-width="1.5"/>`;
    body += text(x + 16, y + 30, c[0], "h2");
    body += text(x + 16, y + 52, c[1], "small");
    body += pill(x + 16, y + 68, c[2], c[2]);
  });
  body += `<rect x="40" y="462" width="12" height="12" rx="3" fill="${C.greenSoft}"/>${text(58, 472, "Ready", "tiny")}`;
  body += `<rect x="112" y="462" width="12" height="12" rx="3" fill="#dbeafe"/>${text(130, 472, "Beta (reference + cases, eval tasks next)", "tiny")}`;
  body += `<rect x="376" y="462" width="12" height="12" rx="3" fill="${C.slate}"/>${text(394, 472, "Planned (Phase 3+)", "tiny")}`;
  return svg(W, H, "Medium coverage map", "Twelve cards showing Content, Product, Career, Academic and Code as Ready; UI/UX, Docs and Prompts as Beta; Data, Education, Formal and More as Planned.", body);
}

// ---- Social preview (1280 x 640, exported to PNG with a headless browser) ----
function socialPreview() {
  const body = `<defs>
    <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
    <radialGradient id="sglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#a78bfa" stop-opacity="0.35"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1280" height="640" fill="url(#sg)"/>
  <circle cx="1180" cy="90" r="360" fill="url(#sglow)"/>
  <rect x="72" y="70" width="52" height="6" rx="3" fill="#a78bfa"/>
  <text x="72" y="190" style="font-size:104px;font-weight:800;letter-spacing:-3px;fill:#ffffff">not-just-x</text>
  <text x="75" y="255" style="font-size:34px;fill:#e9d5ff">Anti-slop &amp; humanizer for every medium</text>
  <text x="75" y="298" style="font-size:19px;fill:#a5b4fc">English + Indonesian · 94 rules · blind evals · open data · zero dependencies</text>
  <g>
    <rect x="75" y="330" width="88" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="119" y="352" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Detect</text>
    <rect x="173" y="330" width="116" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="231" y="352" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Transform</text>
    <rect x="299" y="330" width="84" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="341" y="352" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Guard</text>
  </g>
  <rect x="720" y="86" width="488" height="410" rx="24" fill="#ffffff" fill-opacity="0.08" stroke="#c4b5fd" stroke-opacity="0.35"/>
  <rect x="754" y="122" width="92" height="28" rx="14" fill="#ffffff" fill-opacity="0.12"/>
  <text x="800" y="141" text-anchor="middle" style="font-size:12px;font-weight:700;letter-spacing:0.06em;fill:#cbd5e1">BEFORE</text>
  <text x="754" y="190" style="font-size:23px;fill:#cbd5e1">Failure isn't the opposite of success,</text>
  <line x1="752" y1="182" x2="1020" y2="182" stroke="#f472b6" stroke-width="2"/>
  <text x="754" y="223" style="font-size:23px;fill:#cbd5e1">it's part of it.</text>
  <line x1="752" y1="215" x2="888" y2="215" stroke="#f472b6" stroke-width="2"/>
  <rect x="754" y="270" width="92" height="28" rx="14" fill="#d1fae5"/>
  <text x="800" y="289" text-anchor="middle" style="font-size:12px;font-weight:700;letter-spacing:0.06em;fill:#065f46">AFTER</text>
  <text x="754" y="340" style="font-size:26px;font-weight:700;fill:#ffffff">Last year I launched a course and</text>
  <text x="754" y="376" style="font-size:26px;font-weight:700;fill:#ffffff">sold 7 seats.</text>
  <text x="754" y="424" style="font-size:21px;fill:#e9d5ff">I should have listened to my audience first.</text>
  <text x="754" y="458" style="font-size:19px;fill:#c4b5fd">[fill in: what they told you afterwards]</text>
  <text x="72" y="582" style="font-size:23px;font-weight:600;fill:#ffffff">Cut the slop. Keep the facts. Keep the voice.</text>
  <text x="1208" y="582" text-anchor="end" style="font-size:18px;fill:#a5b4fc">github.com/farrashaykar/not-just-x</text>`;
  return svg(1280, 640, "not-just-x — anti-slop and humanizer for every medium", "Social preview card: not-just-x title, tagline, Detect Transform Guard pills, and a before/after example.", body, "#0f172a");
}

const files = {
  "banner.svg": banner(),
  "demo.svg": demo(),
  "chart-benchmark.svg": chartBenchmark(),
  "chart-detectors.svg": chartDetectors(),
  "architecture.svg": architecture(),
  "domain-coverage.svg": domainMap(),
  "social-preview.svg": socialPreview(),
};
if (!existsSync(ASSETS)) mkdirSync(ASSETS, { recursive: true });
let stale = 0;
for (const [name, content] of Object.entries(files)) {
  const p = join(ASSETS, name);
  if (process.argv.includes("--check")) {
    if (!existsSync(p) || readFileSync(p, "utf8") !== content) { console.log(`out of date: docs/assets/${name}`); stale++; }
  } else {
    writeFileSync(p, content);
    console.log(`wrote docs/assets/${name} (${content.length} bytes)`);
  }
}
if (process.argv.includes("--check")) { if (stale) process.exit(1); console.log("visuals up to date"); }
