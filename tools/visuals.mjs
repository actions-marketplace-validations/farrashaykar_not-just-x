#!/usr/bin/env node
// Generates the static SVG assets in docs/assets: banner.svg and social-preview.svg. Zero dependencies, no scripts inside the SVGs.
//   node tools/visuals.mjs            write docs/assets/*.svg
//   node tools/visuals.mjs --check    fail if an asset is out of date
// The PNG exports (banner.png, social-preview.png) and the real terminal screenshot (demo.png) are committed static files.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, ".."), ASSETS = join(ROOT, "docs/assets");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const svg = (w, h, title, desc, body, bg = "#0f172a") => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">${esc(desc)}</desc>
  <rect width="${w}" height="${h}" fill="${bg}"/>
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
  <text x="70" y="150" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-weight:800;font-size:82px;letter-spacing:-2px;fill:#ffffff">not-just-x</text>
  <text x="73" y="200" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:27px;fill:#e9d5ff">Anti-slop &amp; humanizer for every medium</text>
  <text x="73" y="233" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:17px;fill:#a5b4fc">English + Indonesian · 109 rules · blind evals · open data · zero dependencies</text>
  <g style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
    <rect x="73" y="256" width="84" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="115" y="276" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Detect</text>
    <rect x="167" y="256" width="104" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="219" y="276" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Transform</text>
    <rect x="281" y="256" width="78" height="30" rx="15" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="320" y="276" text-anchor="middle" style="font-size:13px;fill:#ede9fe">Guard</text>
  </g>
  <g style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
    <rect x="900" y="70" width="320" height="180" rx="22" fill="#ffffff" fill-opacity="0.08" stroke="#c4b5fd" stroke-opacity="0.4"/>
    <text x="932" y="131" style="font-size:21px;fill:#c4b5fd">It's not just X, it's Y.</text>
    <line x1="930" y1="124" x2="1180" y2="124" stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"/>
    <text x="932" y="176" style="font-size:19px;fill:#ffffff">Cut the slop.</text>
    <text x="932" y="205" style="font-size:19px;fill:#ffffff">Keep the facts.</text>
    <text x="932" y="229" style="font-size:13px;fill:#a5b4fc">Keep the voice.</text>
  </g>`;
  return svg(1280, 320, "not-just-x — anti-slop and humanizer for every medium", "Dark violet banner with the project name, tagline and three pillars: Detect, Transform, Guard.", body);
}

// ---- Social preview (1280 x 640) ----
function socialPreview() {
  const body = `<defs>
    <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
    <radialGradient id="sglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#a78bfa" stop-opacity="0.35"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1280" height="640" fill="url(#sg)"/>
  <circle cx="1180" cy="90" r="360" fill="url(#sglow)"/>
  <rect x="72" y="70" width="52" height="6" rx="3" fill="#a78bfa"/>
  <text x="72" y="190" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:104px;font-weight:800;letter-spacing:-3px;fill:#ffffff">not-just-x</text>
  <text x="75" y="255" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:34px;fill:#e9d5ff">Anti-slop &amp; humanizer for every medium</text>
  <text x="75" y="298" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:19px;fill:#a5b4fc">English + Indonesian · 109 rules · blind evals · open data · zero dependencies</text>
  <g style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
    <rect x="75" y="330" width="88" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="119" y="352" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Detect</text>
    <rect x="173" y="330" width="116" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="231" y="352" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Transform</text>
    <rect x="299" y="330" width="84" height="34" rx="17" fill="#ffffff" fill-opacity="0.10" stroke="#c4b5fd" stroke-opacity="0.45"/>
    <text x="341" y="352" text-anchor="middle" style="font-size:14px;fill:#ede9fe">Guard</text>
  </g>
  <rect x="720" y="86" width="488" height="410" rx="24" fill="#ffffff" fill-opacity="0.08" stroke="#c4b5fd" stroke-opacity="0.35"/>
  <rect x="754" y="122" width="92" height="28" rx="14" fill="#ffffff" fill-opacity="0.12"/>
  <text x="800" y="141" text-anchor="middle" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;fill:#cbd5e1">BEFORE</text>
  <text x="754" y="190" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:23px;fill:#cbd5e1">Failure isn't the opposite of success,</text>
  <line x1="752" y1="182" x2="1020" y2="182" stroke="#f472b6" stroke-width="2"/>
  <text x="754" y="223" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:23px;fill:#cbd5e1">it's part of it.</text>
  <line x1="752" y1="215" x2="888" y2="215" stroke="#f472b6" stroke-width="2"/>
  <rect x="754" y="270" width="92" height="28" rx="14" fill="#d1fae5"/>
  <text x="800" y="289" text-anchor="middle" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.06em;fill:#065f46">AFTER</text>
  <text x="754" y="340" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:26px;font-weight:700;fill:#ffffff">Last year I launched a course and</text>
  <text x="754" y="376" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:26px;font-weight:700;fill:#ffffff">sold 7 seats.</text>
  <text x="754" y="424" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:21px;fill:#e9d5ff">I should have listened to my audience first.</text>
  <text x="754" y="458" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:19px;fill:#c4b5fd">[fill in: what they told you afterwards]</text>
  <text x="72" y="582" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:23px;font-weight:600;fill:#ffffff">Cut the slop. Keep the facts. Keep the voice.</text>
  <text x="1208" y="582" text-anchor="end" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:18px;fill:#a5b4fc">github.com/farrashaykar/not-just-x</text>`;
  return svg(1280, 640, "not-just-x — anti-slop and humanizer for every medium", "Social preview card: not-just-x title, tagline, Detect Transform Guard pills, and a before/after example.", body);
}

const files = { "banner.svg": banner(), "social-preview.svg": socialPreview() };
if (!existsSync(ASSETS)) mkdirSync(ASSETS, { recursive: true });
let stale = 0;
for (const [name, content] of Object.entries(files)) {
  const p = join(ASSETS, name);
  if (process.argv.includes("--check")) { if (!existsSync(p) || readFileSync(p, "utf8") !== content) { console.log(`out of date: docs/assets/${name}`); stale++; } }
  else { writeFileSync(p, content); console.log(`wrote docs/assets/${name} (${content.length} bytes)`); }
}
if (process.argv.includes("--check")) { if (stale) process.exit(1); console.log("visuals up to date"); }
