<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x — anti-slop and humanizer for every medium" width="100%">
</p>

<p align="center">
  <a href="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml"><img src="https://github.com/farrashaykar/not-just-x/actions/workflows/test.yml/badge.svg" alt="tests"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License: MIT"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 or newer"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="Zero dependencies">
  <a href="#what-it-handles"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID-7c3aed.svg" alt="English and Indonesian"></a>
  <a href="#install"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Claude Code plugin"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.2.0-0f172a.svg" alt="version 0.2.0"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="PRs welcome"></a>
</p>

# not-just-x

**An anti-slop & humanizer skill for every medium — English and Indonesian.**

It finds the habits that make text sound machine-made, says why, and rewrites them so they read like a careful person wrote
them — without touching the facts. It works on prose, captions, product pages, career documents, papers, code comments and
developer text, UI strings, documentation, prompts and data narratives. One skill folder, zero dependencies, plain Markdown
references plus small Node scripts.

> The name comes from the sentence every model loves: "It's not just X, it's Y."

## Before and after

<img src="docs/assets/demo.svg" alt="Before: Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators. After: Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]" width="100%">

The gap at the end is on purpose. The draft does not say what the audience told them, so the skill asks instead of making it up.

## What it does

- **Detects** the sentences worth fixing with reasons and a 0–100 slop score. Every point traces to a rule and a sentence
- **Transforms** by checking, editing, writing from notes, or retelling machine-shaped sentences while keeping the writer's
  good lines, jokes, sign-offs, paragraph breaks and register
- **Guards facts**: compares numbers, units, dates, names, quotes, links, citations and hedges before and after. Missing
  facts become `[fill in: ...]` gaps, not inventions
- **Matches a voice** from two or three samples of someone's own writing
- **Keeps the register**: casual stays casual, formal stays formal. "Gue", "nggak" and mixed Indonesian–English are not
  mistakes; nor is a CV bullet without "I"
- **Checks papers**: citations against the reference list, p-values, percentages and, on request, DOIs and retractions
- **Speaks English and Indonesian** with separate rules, examples and data for both — not translated from one another

## What it handles

<img src="docs/assets/domain-coverage.svg" alt="Medium coverage map: Content, Product, Career, Academic and Code are ready; UI/UX, Docs and Prompts are in beta; Data, Education, Formal and More are planned." width="100%">

| Medium | Status | What it covers | Reference |
|---|---|---|---|
| **Content** | Ready | Posts, captions, threads, newsletters, email, articles, ads | [content.md](skills/not-just-x/references/content.md) |
| **Product** | Ready | Landing pages, shop listings, pricing, FAQ, interface text, support replies | [product.md](skills/not-just-x/references/product.md) |
| **Career** | Ready | CVs, cover letters, surat lamaran, profiles, reviews, interviews | [career.md](skills/not-just-x/references/career.md) |
| **Academic** | Ready | Papers, theses, abstracts, citations, figures, AI disclosure | [academic.md](skills/not-just-x/references/academic.md) |
| **Code** | Ready | Comments, commits, pull requests, reviews, READMEs, errors, logs, change notes | [code.md](skills/not-just-x/references/code.md) |
| **UI/UX** | Beta | Microcopy, errors, empty/loading/success states, onboarding, notifications, accessibility | [ux.md](skills/not-just-x/references/ux.md) |
| **Docs** | Beta | Technical docs, API reference, ADRs, runbooks, postmortems, changelogs | [docs.md](skills/not-just-x/references/docs.md) |
| **Prompts** | Beta | System prompts, agent instructions, tool descriptions, RAG citations, output contracts | [prompt.md](skills/not-just-x/references/prompt.md) |
| **Data** | Planned | Dashboard narratives, chart captions, metric stories, data dictionaries | [roadmap](docs/ROADMAP.md) |
| **Education** | Planned | Feedback, rubrics, lesson plans, explanations, quiz items | [roadmap](docs/ROADMAP.md) |
| **Formal** | Planned | Surat resmi, announcements, SOPs, policies, notices | [roadmap](docs/ROADMAP.md) |

All mediums share the language layer: [English](skills/not-just-x/references/english.md),
[Indonesian](skills/not-just-x/references/indonesian.md), [register](skills/not-just-x/references/register.md) and
[voice](skills/not-just-x/references/voice.md).

## Install

### Claude Code plugin

```
claude plugin marketplace add farrashaykar/not-just-x
claude plugin install not-just-x@not-just-x
```

### Other agents

Copy the folder [`skills/not-just-x`](skills/not-just-x) to the place where your agent keeps skills (for example
`.claude/skills/`, `.opencode/skills/`, `.agents/skills/`). The skill is plain `SKILL.md` + Markdown references + Node scripts,
so any agent that reads skills can use it. The scripts need Node 20 or newer and no packages; without Node the skill still works
from its reference files.

### Use the scripts alone

```
node skills/not-just-x/scripts/slop.mjs draft.md                    score and findings
node skills/not-just-x/scripts/check.mjs --start draft.md           before you edit: keep the original and list findings
node skills/not-just-x/scripts/check.mjs draft.md                   after you edit: score change and fact diff
node skills/not-just-x/scripts/facts.mjs before.md after.md         every number, name, quote or hedge that moved
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
```

Everything runs on your computer. Only `paper.mjs --lookup` uses the network, and it sends nothing but the DOIs.

Then ask in your own words:

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## How it works

<img src="docs/assets/architecture.svg" alt="How not-just-x works: Input, Decide, Detect, Transform, Guard, Output, plus a data and evidence feedback loop." width="100%">

The skill first decides whether the user wants a check, an edit, a new text from notes, or a voice match. It reads the matching
language and medium references, uses deterministic rules when a script is available, then runs a second pass that looks for
what editing breaks: lost facts and qualifiers, lost jokes or sign-offs, merged paragraphs, flattened wording, a register shift
or a run of choppy sentences. More detail: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## How well it works

The comparison on 24 held-out drafts (12 English, 12 Indonesian) had a plain prompt, not-just-x and the other writing skills
(four more in English, six in Indonesian) edit the same draft, and a judge that did not know which version came from which arm
ranked every version twice. On the 28 December 2026 run (editor `claude-sonnet-5-6`, judge `claude-opus-5-6`):

<img src="docs/assets/chart-benchmark.svg" alt="Mean rank chart: English arms anti-slop 2.8, avoid-ai-writing 3.1, stop-slop 3.5, not-just-x 3.6, plain 3.8, humanizer 4.2; Indonesian arms avoid-ai-writing 3.7, stop-slop 4.1, humanizer-id 4.1, anti-slop 4.3, not-just-x 4.5, plain 4.8, humanizer 5.0, humanizer-indonesia 5.5. Lower is better." width="100%">

- **Facts:** 100% of listed facts kept in both languages; 0.0 statements added per text; 0.1 changed statements per text in
  English and 0.0 in Indonesian.
- **English** (6 arms): mean rank **3.6**, fourth; strongest on clarity (4.9/5) and meaning (4.8/5), weaker on fitting the
  request (4.5/5) and sounding natural (3.9/5). Anti-slop ranked first (2.8).
- **Indonesian** (8 arms): mean rank **4.5**, fifth; strongest on meaning (5.0/5) and clarity (4.8/5), weaker on sounding
  natural (3.8/5) and fitting the request (4.3/5). Avoid-ai-writing ranked first (3.7).

The skill has improved since that published run through tuning on a separate practice set (never counted as a result). The full
tables, intervals, judge agreement and reasons are in [evals/compare/RESULTS.md](evals/compare/RESULTS.md); the method is in
[evals/compare/README.md](evals/compare/README.md); a summary is in [docs/BENCHMARKS.md](docs/BENCHMARKS.md).

### Detectors

<img src="docs/assets/chart-detectors.svg" alt="Detector chart: share of English texts above threshold before and after not-just-x: desklib 41.7% to 25.0%, tropa-mini 50.0% to 41.7%, greyscope 91.7% to 83.3%, vanguard 83.3% to 83.3%." width="100%">

Detectors are a secondary measure, not proof of authorship. English calibration (200 human + 200 machine texts): greyscope
96.0% found at 5% false alarms (AUC 0.991), tropa-mini 80.0% (0.945), desklib 56.5% (0.870), fast-detectgpt 12.0% (0.533,
excluded from before/after). No Indonesian detector reached the 50% bar. Full tables and limits:
[evals/detectors/README.md](evals/detectors/README.md).

## Data and evidence

- Shareable texts in `data/texts/`: **English** 1,057 human + 1,592 machine; **Indonesian** 859 human + 232 machine — human
  journalism, Wikipedia, blogs, discussions, curated IndoNLU reviews and machine texts across genres. See
  [data/README.md](data/README.md) for every source and licence.
- Rule evidence: 92 rules (13 shared, 44 English, 35 Indonesian). On held-out texts: AUC **0.796** English, **0.913**
  Indonesian. Full per-rule tables: [docs/evidence.md](docs/evidence.md).
- Tests: **150+** rule, script, fact and evaluation tests, run on Linux, Windows and macOS via CI.

## Roadmap

| Phase | Focus | Status |
|---|---|---|
| 0 | Rebrand, README visuals, repo hygiene, release | Done |
| 1 | Harden Content, Product, Career, Academic, Code + evaluation reliability | Next |
| 2 | New mediums: UI/UX, Docs, Prompts | Started (reference + behaviour cases) |
| 3 | New mediums: Data, Education, Formal | Planned |
| 4 | CLI package, GitHub Action, MCP server, multilingual | Ongoing |

Read the detailed, itemised plan in [docs/ROADMAP.md](docs/ROADMAP.md).

## What it cannot do

- **It does not prove who wrote a text.** The score counts habits. People have some of these habits, and careful machine text has
  few. Do not use it to accuse a student or an applicant.
- **It does not promise to pass an AI detector.** We test on detectors and publish what we find, but we do not tune the skill to
  them.
- **It does not know your story.** Where a detail is missing, it asks or leaves a gap. Thin notes give a short text.
- **It does not replace your reading.** Compare the facts yourself before something important goes out.
- **It is less proven in casual text.** We have few human-written casual texts with a licence that lets us share them.
  [data/README.md](data/README.md) lists what is missing.

If your school or journal asks you to say that you used AI, say so. The skill never removes such a note.

## In this repository

| Folder | What is in it |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | the skill: instructions, references per language and medium, rules, scripts |
| [data](data/README.md) | human and machine texts in both languages, with the licence of each source |
| [docs](docs/ROADMAP.md) | roadmap, architecture, benchmarks, evidence, FAQ and visual assets |
| [evals](evals/README.md) | behaviour/trigger tests, comparison with other skills, detector benchmark |
| [tests](tests) | checks without a model; every rule carries its own examples |
| [tools](tools) | data fetching, generation, measurement and visual generation |

## Contributing

Reports of false alarms help most: the sentence, and why it is fine. Rule ideas, new examples, data with a clear licence and
new medium references are welcome — read [CONTRIBUTING.md](CONTRIBUTING.md). For security issues see [SECURITY.md](SECURITY.md).

## Licence and credits

The code and instructions are under the [MIT licence](LICENSE). Texts in `data/` keep the licence of their source.
[CREDITS.md](CREDITS.md) names the skills, papers and data sets this work learned from. Citation metadata is in
[CITATION.cff](CITATION.cff).
