# Roadmap

**Direction:** `not-just-x` is an **anti-slop & humanizer skill for every medium**, in English and Indonesian, with Mandarin Chinese
in beta (reference, rules and README, no corpus yet). It detects machine-made habits, transforms text while keeping voice and facts,
and guards numbers, names, quotes, citations and register. It is not only a prose writing skill.

Three pillars: **Detect** · **Transform** · **Guard**.

This roadmap is phased on purpose. Nothing new is advertised in the README before its reference, rules/tests and evaluation
tasks exist.

## Status at a glance

| Phase | Focus | Status |
|---|---|---|
| 0 | Rebrand, README visuals, repo hygiene, releases v0.2.0 and v0.3.0 | Done |
| 1 | Harden the five existing mediums + evaluation reliability | In progress |
| 2 | New mediums: UI/UX, Docs, Prompts | Beta: references, behaviour cases and practice tasks |
| 3 | New mediums: Data, Education, Formal | Beta: references, behaviour cases and practice tasks |
| 4 | Productisation, ecosystem, multilingual | Ongoing: MCP server, EN/ID/ZH, GitHub Action |
| Audit | Full audit and revised plan (29 December 2026) | [docs/AUDIT.md](AUDIT.md) |

---

## Audit and revised priorities (29 December 2026)

The full audit is in [AUDIT.md](AUDIT.md). Its top findings shape the next releases:

- **P0**: finish the slang and abbreviation capability with behaviour and practice cases; add evaluation coverage for `content/script`, `formal/speech` and `docs/guide`; run a fresh held-out official comparison for the current skill. (Behaviour cases and practice tasks are in place as of 0.19.0; both 61-case matrix reruns are recorded by 0.22.0; the fresh held-out official comparison was published on 30 December 2026, `not-just-x` mean rank 3.5/7 English and 4.3/9 Indonesian; data gaps and detector reruns remain open.)
- **P1**: close the data gaps that change decisions: everyday Indonesian casual writing, human Indonesian academic/career/code texts, English docs/UI samples and a Mandarin corpus; finish the English detector matrix on a GPU and recalibrate Indonesian.
- **P1**: CLI and distribution: `--stdin`, `--lang`, multi-file `check.mjs`, `.notjustx.json`, static playground.
- **P2**: engineering hardening (JSDoc/jsconfig, lint, golden tests, performance/ReDoS audit, prompt-injection cases, PII redaction), then medium expansion and community templates.

## Language capability: slang and abbreviations

- [x] Shared reference `references/language/slang-abbreviations.md` for English, Indonesian and Mandarin slang, chat spelling, contractions, acronyms, ambiguous forms and examples.
- [x] Manifest shared entry, `SKILL.md` routing, `register.md` cross-link, six README links and reference tests.
- [x] Added eight practice tasks covering slang and abbreviations, short video scripts, speeches and help center guides in English and Indonesian (`evals/compare/practice/`).
- [x] Add EN/ID/ZH behaviour cases for keeping slang, expanding chat spelling for a higher register and handling ambiguous abbreviations, plus EN/ID cases for content/script, formal/speech and docs/guide.
- [x] Rerun the 61-case behaviour matrix with Claude Code on 29 December 2026: EN 22/29 clean (212/220 checks, 96%), ID 22/29 clean (218/228 checks, 96%), ZH beta 3/3 clean (28/28 checks); four answers skipped the skill.
- [x] Rerun the 61-case behaviour matrix with the OpenCode default model on the 0.21.0 files, 29 to 30 December 2026: EN 25/29 clean (213/220 checks, 97%), ID 22/29 clean (219/228 checks, 96%), ZH beta 2/3 clean (27/28 checks); two answers skipped the skill (`detector-en`, `slang-ambiguous-zh`), and one Chinese beta check is a judge inconsistency. Results and failures are in [MODELS.md](MODELS.md).

---

## Phase 0 — Rebrand, README and repo hygiene (done)

- [x] Reposition metadata: `SKILL.md` frontmatter, `plugin.json`, `marketplace.json`, README, LinkedIn copy.
- [x] README overhaul: banner, badges, before/after demo, Markdown benchmark and evidence tables, quickstart, install,
      data/evidence, roadmap, limits and ethics.
- [x] `tools/visuals.mjs`: zero-dependency SVG generator for the banner and social preview, with `--check` mode for CI.
- [x] `banner.png`, `social-preview.png` and a real terminal capture `demo.png`.
- [x] Repo hygiene: `package.json`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `CITATION.cff`, `docs/ROADMAP.md`,
      `docs/ARCHITECTURE.md`, `docs/BENCHMARKS.md`, `docs/FAQ.md`, issue templates, PR template.
- [x] CI runs tests plus visual consistency check.
- [x] Release tags `v0.2.0` and `v0.3.0` and GitHub releases.

**Definition of done:** a new visitor understands the category in 10 seconds, can install from copy-paste commands (plugin install or
copying the skill folder), sees honest evidence in Markdown tables, and knows what is ready vs planned. A true one-command npm install
remains open in the packaging backlog.

---

## Phase 1 — Harden existing mediums + evaluation reliability

### Content
- Sub-guides: personal caption, thread, newsletter, hard email, long-form article, ad.
- Checks: emoji decoration, hashtags, engagement bait, pusher CTA, paragraph rhythm, punchlines.
- Add 6–8 behaviour cases covering short captions, threads and newsletter passives.
- [x] Added the `script` sub-medium for video and podcast scripts, voiceovers and intros.

### Product
- Split shop listing / selectable marketplace layout vs landing page vs pricing/FAQ/support.
- Keep proof, seller promises and modal words ("siap"), grouped lists, checkout CTA, real opening questions.
- Add examples for Shopee/Tokopedia-style listings and SaaS landing pages.
- Add 8 behaviour cases.

### Career
- ATS-safe CV, cover letter (EN), surat lamaran (ID), LinkedIn About, performance review, recommendation.
- Privacy/PII guard; no upgrading of roles or results; no invented feelings.
- Add cases for formal Indonesian closing, profile preferences/motivation clauses and CV qualifiers.

### Academic
- Citation per claim, statistics language, abstract limits, scope phrases, disclosure.
- Extend `paper.mjs`: reference-list matching, p-value/percentage checks, optional DOI lookup limits.
- Add EN/ID academic cases and paired data.

### Code
- Expand from comments/commits/PR/README/error into API docs, CLI help, test names, review comments, issue templates, migration notes.
- Hard rule: do not change code logic, identifiers, commands, versions or tests unless asked.
- `--mode code` lint rules for comment narration and vague error text.

### Cross-cutting
- **Facts guard v2**: `--json` output and locks for qualifiers, bounds, percentages, dates and modality (must/should/recommended, wajib/disarankan, 必须/建议) added in 0.19.0; range and entity normalization still open.
- **Prompt injection suite**: hidden instructions in drafts, code comments, UI strings, notes and tool output.
- **Voice engine**: short samples, rhythm/length metrics, JSON output.
- **Register**: [x] explicit matrix for formal / neutral / relaxed / slang / chat in EN and ID in `register.md`, plus the shared `language/slang-abbreviations.md` reference for slang, chat spelling, acronyms and ambiguity.
- **Eval reliability**:
  - [x] Add accepted fact wording (`::`) to every practice task so a word search can verify facts before the judge is asked.
  - [x] Judge protocol: three readings (an order, its reverse and a mixed order), record judge model, report agreement in `report.mjs`.
  - [x] OpenCode default-model runner for the trigger and behaviour suites, without Claude Code quota, with resumable results and `--model`/`--judge` overrides for model comparisons.
  - [x] Freeze a **new held-out test set** not used for tuning (12 EN + 12 ID in `evals/compare/tasks/`, written 30 December 2026); the 28 December official tasks moved to `practice/`. Official comparison published in `evals/compare/RESULTS.md` (30 December 2026, 0.23.0 snapshot `a2f4ec8e7e8c`, 7 English and 9 Indonesian arms, 3 readings): mean rank 3.5/7 English, 4.3/9 Indonesian, listed facts kept 100% in both languages.
  - [x] Keep practice results out of README and `RESULTS.md`.

**Definition of done:** every existing medium has its own examples, rules where mechanical, behaviour tests and at least two practice
tasks per language; all tests pass; practice ranking stays top-group in both languages.

---

## Phase 2 — New mediums, wave 1

### UI/UX and conversational microcopy (`references/mediums/ux/core.md`)
- Scope: buttons, errors, empty/loading/success states, forms, onboarding, notifications, tooltips, dialogs, accessibility.
- Checks: vague errors ("Terjadi kesalahan", "Something went wrong"), "Oops/please", exclamation marks, label length, placeholder
  count, sentence case vs Title Case, verb–noun buttons, pronoun consistency, jargon, apology tone.
- Script/mode: `ui.mjs` or `--mode ux` for JSON/string tables.
- Eval: 4 EN + 4 ID tasks.

### Docs and developer writing (`references/mediums/docs/core.md`)
- Scope: README, API reference, ADR, runbook, postmortem, changelog, release notes, migration guide, how-to guides, tutorials, help center articles.
- Checks: unsupported claims, missing version/scope, inconsistent names, filler sections, false "production-ready".
- Eval: 4 EN + 4 ID tasks.
- [x] Added the `docs/guide` sub-medium for how-to guides, tutorials and help center articles.

### Prompts and agents (`references/mediums/prompt/core.md`)
- Scope: system prompts, tool descriptions, RAG citations, output contracts, refusals, uncertainty.
- Checks: "You are a helpful assistant", "ensure", "comprehensive", "delve", vague goals, missing schema/format, invented citations.
- Eval: 4 EN + 4 ID tasks.

---

## Phase 3 — New mediums, wave 2

- **Data & analytics narratives (`references/mediums/data/core.md`)**: dashboard summaries, chart captions, metric stories, data dictionaries;
  correlation vs causation, units, precision, sample size, uncertainty.
- **Education & teaching (`references/mediums/education/core.md`)**: feedback, rubrics, lesson plans, explanations, quiz items, parent messages;
  do not do the student's homework; keep encouragement honest.
- **Formal & public writing (`references/mediums/formal/core.md`)**: surat resmi, announcements, SOPs, policies, notices; keep legal template
  frames and formal Indonesian; never add commitments.
- [x] Added the `formal/speech` sub-medium for speeches, toasts, formal remarks and MC scripts.
- **Wave 3 exploratory**: slide decks, alt text/image prompts, marketing/SEO, localization and more languages.

Each medium requires: reference file, rules if mechanical, examples EN+ID, behaviour cases, practice tasks and README update.

---

## Phase 4 — Productisation and ecosystem

- **CLI**: consistent flags (`--json`, `--stdin`, `--lang`, `--mode`/`--preset`, `--fail-on`, exit codes 0/2/3), config `.notjustx.json`. `--fail-on 0..100` exits with code 2 on `check.mjs` and `slop.mjs`; both accept `--lang` and stdin via `--stdin` or `-`; `.notjustx.json` sets `mode` or `preset`, `lang`, `failOn`, `only` and `skip` from the working directory or a parent. `check.mjs` takes three or more files as a batch, chooses code mode per file, returns an array with `--json`, and with `--fail-on` exits 2 if any scored file reaches the threshold. 0.22.0 adds 13 job presets, `--only`/`--rules`, `--skip`, `slop.mjs --list-rules`, `ruleHits` in JSON and `scripts/repro.mjs`; static playground is still open.
- **MCP server**: zero-dependency stdio server in `tools/mcp-server.mjs` exposing `score_text`, `check_edit`, `facts_diff`, `voice_profile`, `paper_check` and `route_text`; see [MCP.md](MCP.md).
- **Packaging**: `package.json` scripts; npm package and remaining CLI cleanup still planned.
- **CI integrations**: [x] composite GitHub Action for changed docs/UI strings (`action.yml`, `tools/action.mjs`) and a pre-commit example in [ACTION.md](ACTION.md).
- **Docs site / playground**: static page or GitHub Pages generated from same assets.
- **Release process**: semver tags, changelog, plugin version bump, GitHub Releases; `skills/not-just-x/VERSION` and `scripts/update.mjs` (`npm run update`) let copied folders check or apply updates; GitHub About and topics live in `.github/repo-meta.json` and are synced with `npm run meta` (checked with `npm run meta:check`).
- **Routing helper**: optional `scripts/route.mjs` (BM25 over the reference manifest, aliases stored with the references) suggests a domain core and sub-medium; `experiments/` keeps its evaluation and the classifier experiment (not applied while genre confounds dominate).
- **Data curation**: `agents/social-data-curator.md` subagent and `tools/social-curate.mjs` for licence-clear social media collection; see [DATASETS.md](DATASETS.md).
- **Community**: rule-proposal template now lists Mandarin Chinese (beta) and an other/new language option; a data-proposal template covers source, licence, privacy and sample checks; repository labels (`rule`, `false-positive`, `domain`, `data`, `bug`) exist.
- **Multilingual expansion** beyond EN/ID/ZH after those are proven. Planned queue: French (issue #1), Brazilian Portuguese (issue #2) and **Korean (ko)** (owner request, 29 December 2026). Proposals stay open as references and none ships before the EN/ID/ZH measurement work is done.

---

## Multilingual expansion plan (deferred)

These language packs are deliberately deferred until English, Indonesian and Mandarin have a fresh held-out comparison, a documented data position and no open P0 quality gap. They are tracked here so contributors know the order and the bar.

### Korean (ko) beta, planned

Goal: a Korean beta pack written from Korean usage, not translated from English or Mandarin, with the same honesty bar as Mandarin beta.

- [ ] `references/language/korean.md`: Hangul detection, formal/semi-formal/casual register (`합니다체`, `해요체`, `해체/반말`), honorifics and titles, particles, spacing, punctuation, loanwords and Korean-specific AI habits; native examples reviewed before release.
- [ ] Language plumbing: Hangul detection and sentence splitting in `voice.mjs`, `--lang ko` in the scripts and config, `manifest.json` `languages.ko`, `SKILL.md` routing, rule-proposal template option and `route.mjs` aliases.
- [ ] `rules/ko.mjs`: only after the reference file is reviewed; high-signal rules grounded in Korean usage, each with firing and quiet examples, plus a focused suite of 10 to 15 before/after drafts. No corpus, so default weights and the beta label stay.
- [ ] Behaviour and eval cases for register shifts, honorifics, numbers, dates and template AI phrasing, with the same fact and qualifier guard.
- [ ] Data plan: only licence-clear Korean human and machine texts; until then `README.ko.md` and all docs say Korean is beta with no corpus, and no AUC is claimed.
- [ ] Release gate: `README.ko.md` synced with the other READMEs, changelog, version bump and green CI. Do not advertise Korean before the files and tests exist.

French and Brazilian Portuguese use the same gate and are tracked in issues #1 and #2. The next language after Korean is decided by native contributors and available licence-clear data, not by adding files alone.

---

## Data roadmap

| Priority | Data | Status / source |
|---|---|---|
| P0 | Human Indonesian product/service reviews | Done: `data/texts/indonlu-id.jsonl` (800, MIT) |
| P1 | Human Indonesian casual, 2016–2026 | Partial: `talk-id-recent` adds 343 discussion comments from 2022 to 2026; everyday casual writing still open |
| P2 | Mandarin Chinese human and machine texts | No corpus yet; 33 beta rules are tested on examples and 12 focused drafts but use default weights |
| P1 | Human Indonesian academic, career, code | Open theses/articles with clear licences, code docs; target 100–200 each |
| P1 | Human English UI/UX, docs, prompts | Public docs repositories (MIT/CC), attributed StackExchange data |
| P2 | Validated Indonesian AI-text detector | Find open detector with 5% FPR threshold |
| P2 | Reproducible fetch scripts | Extend `tools/fetch-data.mjs`; hashes; PII scan |

Every dataset change runs `node tools/measure.mjs --write`; results go into `docs/evidence.md` and `weights.json`.

---

## Engineering hardening

- [x] Lightweight zero-dependency lint `tools/lint.mjs` (Node syntax, JSON/JSONL parse, version sync, public-doc provider names, README em dash and dash-bullet guard) runs in CI; JSDoc/`jsconfig.json` types are still open.
- [x] Hardening checklist `references/hardening.md` (0.21.0): banned vocabulary, punctuation and symbol hygiene, sentence rhythm and burstiness, structural formula ban, voice/tone/register, citation and evidence grounding, and negative constraints with a final self-correction checklist; linked from `SKILL.md`, manifest, six READMEs and `tests/hardening.test.mjs`.
- [x] Rule UX and trust evidence (0.22.0): 13 presets, `--only`/`--rules`/`--skip`, `--list-rules`, `preset`/`only`/`skip` in `.notjustx.json`, MCP and Action parity, `ruleHits` in JSON, `scripts/repro.mjs`, `docs/RULES.md`, `docs/CASE-STUDIES.md` with three licensed cases, and README real-world tests, FAQ and explicit mid-pack limitations.
- [x] Fact-guard hardening and hard gate (0.23.0): `check.mjs --fail-on-facts --allow-facts` exits 3 on changed facts outside the whitelist; Mandarin degree bounds (`最高`), dates, negation and certainty are covered with tests; `质的飞跃` is caught; short-text warning names characters for Mandarin; script-only demo added; detector results deduplicated to the newest run per detector.
- [x] Golden outputs for `facts.mjs`, `check.mjs`, `paper.mjs` and `voice.mjs` are checked by `tests/golden.test.mjs` (0.20.0). `npm run coverage` uses Node's built-in reporter (zero dependencies): 87.8% lines overall, with rules 100%, slop/check/facts 100%, paper 99.5%, voice 97.9%, route 94.9%; `update.mjs` at 53.4% is the next coverage gap.
- [x] Performance: `tools/bench.mjs` runs 100k-word English, Indonesian, Mandarin and code inputs plus adversarial text; lookbehind hot spots in boundary rules and O(n²) line lookup were fixed in 0.18.0, and a whitespace regression test runs with the suite. Zero dependencies kept.
- Security: timeout/rate-limit DOI lookup, no network elsewhere, prompt-injection cases, PII/secret redaction in reports.
- [x] Data validation in CI: lint checks JSON/JSONL encoding and version sync; tests check schema, duplicate ids and encoding; deterministic measure stays checked in `docs/evidence.md`.
- Docs: architecture, benchmarks, FAQ, roadmap stay current.

---

## README and visual system

- Minimal visual set: banner (`banner.svg`), social preview (`social-preview.svg`), a real terminal capture
  (`demo.png`) and Markdown tables for benchmarks. No decorative chart or diagram SVGs.
- `tools/visuals.mjs` generates the banner and social preview; CI runs `node tools/visuals.mjs --check`.
- Badges: tests workflow, MIT, Node ≥20, zero dependencies, EN/ID/ZH, Claude Code plugin, version, PRs welcome.
- README prose avoids dash-bullet lists and em dashes; use short paragraphs and tables instead.
- [x] README presentation pass in 0.14.0: proof table and start CTA above the demo, three-pillar capability table, toolbox table for scripts, MCP and Action, all six languages synced with existing evidence.
- [x] 0.19.0 README additions: no-Node copy-paste onboarding, three structural before/after examples with facts and qualifiers noted, `examples/brand-voice-template.md`, and a content-agent-kit workflow kit link in all six READMEs.
- [x] Refresh README proof numbers after the fresh official comparison (30 December 2026); the GPU detector rerun for the three larger English detectors is still open.

---

## Prioritised backlog

| Priority | Item | Effort |
|---|---|---|
| P0 | Tag/release v0.3.0, verify remote README renders, upload social preview | Done |
| P0 | Add accepted fact wording to all practice tasks; rerun report | Done |
| P1 | Harden Content/Product/Career/Academic/Code references + tests | Done |
| P1 | Add `ux.md`, `docs.md`, `prompt.md` + rules/scripts/tests | Done |
| P1 | New held-out test set + official comparison + detector rerun | Partial: 30 December 2026 held-out set, official comparison and RESULTS.md done (mean rank 3.5/7 English, 4.3/9 Indonesian; facts 100% / 100%); desklib rerun on the 28 December 96-text set done (41.7% to 8.3%); larger English detectors and Indonesian calibration still need a GPU or a validated open detector |
| P1 | Core + sub-medium references, `manifest.json`, `route.mjs` retrieval helper, classifier experiment | Done: 0.4.0 refactor, 0.5.0 routing helper; classifier stays in `experiments/` |
| P1 | Update script + README/FAQ auto-update guidance + repo metadata sync | Done: `VERSION`, `scripts/update.mjs`, `tools/repo-meta.mjs` |
| P1 | Multi-model trigger and behaviour matrix across Claude Code and OpenCode with several models | Done for first matrix: [MODELS.md](MODELS.md) |
| P2 | Add `data.md`, `education.md`, `formal.md` | Done |
| P2 | Curate human Indonesian casual/academic/career/code data | 2–4 d |
| P3 | CLI package/MCP/GitHub Action/release automation | 1 w |
