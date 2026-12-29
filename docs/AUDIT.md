# Repository audit and revised development plan

Audit date: 29 December 2026. Baseline: `v0.12.0`, commit `1dacb2a`. Scope: skill references, rules, data, evaluation evidence, CLI/scripts, tests, docs, packaging and release process. This is an internal audit; it does not replace the evidence pages linked below.

## Snapshot

| Area | Current state |
|---|---|
| Skill | 11 domains, 39 sub-mediums, 131 rules (19 shared, 44 English, 35 Indonesian, 33 Mandarin), universal core and language files |
| Tests | 257 tests pass in CI on Linux and Windows (macOS manual workflow), plus local links, visuals and repository metadata checks (`npm test`) |
| Languages | English and Indonesian ready; Mandarin beta with rules, references and README but no corpus |
| Data | 1,057 human and 1,592 machine English texts; 1,751 human and 232 machine Indonesian texts in `data/texts/`; held-out AUC 0.795 English, 0.920 Indonesian |
| Official peer comparison | 24 held-out tasks, 7 English and 9 Indonesian arms, 3 judge readings; frozen for the skill files of the 0.5.2 snapshot (`evals/compare/RESULTS.md`) |
| Detector benchmark | Calibration on 200 human and 200 machine texts per language; desklib rerun on the new 96-text English comparison (41.7% to 8.3% above the 5% threshold); larger English detectors still need a GPU |
| Tools | `slop`, `check`, `facts`, `voice`, `paper`, `route`, `update`, MCP server with 6 tools, GitHub Action and pre-commit helper |
| Docs | Six synchronized READMEs, architecture, roadmap, benchmarks, evidence, datasets, models, FAQ, MCP, brand, release checklist, action guide and changelog |

## What is working well

- **Determinism where it helps.** Rules, fact checks, routing and the score are zero-dependency Node scripts with tests; model guidance is layered on top instead of being the only check.
- **Honest evidence.** Facts kept, changed and added are measured separately from style. Practice results stay out of `RESULTS.md` and README numbers. Detector limits and held-out status are stated instead of hidden.
- **Licence and privacy discipline.** Every shareable row has a licence and a source link; recent Wikimedia data is filtered for signatures, handles, disputes and sensitive topics before it ships.
- **Documentation contracts.** Tests keep six README medium tables synchronized with `manifest.json`, check all relative links and images, and keep evaluation test counts current.
- **Release hygiene.** Semver tags, changelog, GitHub releases, repository About/topics sync, self-update script and an updated local Claude Code plugin.

## Findings

| Severity | Finding | Evidence | Action |
|---|---|---|---|
| High | Official peer comparison tests an older snapshot | `RESULTS.md` belongs to the 0.5.2 files (`8d4f5348e1f9`); quality pass, new sub-mediums and router changes came after | Run a fresh held-out official comparison for the current skill before claiming gains in README or release notes |
| High | Everyday Indonesian casual writing is still thin | Only 16 shareable blog posts, plus 343 recent Wikipedia discussion comments; the 820-page casual cache is not shareable | Curate 300 to 500 licence-clear recent casual texts (social posts with consent, forum or chat exports, community writing) and measure false alarms |
| High | Gap in language guidance for slang and abbreviations | `register.md` names slang and chat spelling, but there was no central rule for keeping slang, expanding chat shorthand, defining acronyms, or handling ambiguous abbreviations across English, Indonesian and Mandarin | Add `references/language/slang-abbreviations.md` and wire it into `SKILL.md`, the manifest, READMEs and tests; add behaviour and practice cases next |
| Medium | New sub-mediums lack dedicated evaluation coverage | `content/script`, `formal/speech` and `docs/guide` have reference files and routing tests, but no behaviour cases or practice tasks yet | Add EN and ID behaviour cases and at least two practice tasks per medium; rerun the behaviour matrix |
| Medium | Detector rerun is partial | Only desklib scored on the new comparison; tropa-mini, greyscope, fast-detectgpt and vanguard need GPU; no validated open Indonesian detector | Finish the English matrix on a GPU; re-check Indonesian calibration after any new ID data |
| Medium | Human Indonesian academic, career and code texts are missing | Machine-side genres exist in `generated-id`; human side has none beyond product reviews, journalism, encyclopedia, discussion and spoken transcripts | Curate 100 to 200 per genre from open theses, open journals and code docs with clear licences |
| Medium | Human English UI/UX, docs and prompt texts are missing | English human data is mostly academic and social; rules for docs and prompts are not calibrated against human examples | Add public MIT/CC-licensed docs and attributed StackExchange/UI data; measure false alarms by genre |
| Medium | Mandarin has no corpus | Chinese rules use default weights; `docs/evidence.md` says so | Find a licence-clear Mandarin human and machine set; until then keep Mandarin labelled beta |
| Low | CLI and packaging polish is incomplete | `--fail-on` exists on `check.mjs` and `slop.mjs`; `--stdin`, `--lang`, multi-file `check.mjs` and `.notjustx.json` are still missing | Add the flags and config file with tests; document one CLI contract |
| Low | Engineering hardening is below the roadmap target | No JSDoc/jsconfig, lint, coverage target, golden outputs, ReDoS/performance benchmark or PII redaction in reports | Add a lightweight lint/type check, golden tests for main scripts, a 100k-word benchmark and prompt-injection cases |
| Low | Distribution is thin | No documentation site or playground, no community rule/data templates, no npm package | Generate a static playground from `check.mjs`/`slop.mjs`; add templates and labels before considering packaging |

## What the audit changes

1. **Slang and abbreviations become a first-class language capability.** The shared reference now covers preserving slang, when to expand chat spellings, acronym definitions, ambiguous abbreviations, units and titles, and Mandarin internet shorthand. It must be paired with `register.md`.
2. **Evaluation catches up with the reference tree.** New sub-mediums and language guidance need behaviour and practice cases; reference files alone are not enough.
3. **Fresh evidence beats old claims.** The frozen comparison stays published and labelled, but the next peer comparison runs on the current skill; detector results stay partial until the GPU run finishes.
4. **Data work targets missing genres, not volume.** Another Wikipedia discussion batch adds little; everyday casual Indonesian, academic/career/code, English docs/UI and Mandarin are the gaps.

## Revised development plan

| Priority | Work | Done when |
|---|---|---|
| P0 | Slang and abbreviation capability | Shared reference in the manifest, routing in `SKILL.md`, README links, tests pass; release 0.13.0 |
| P0 | README positioning and proof layering | Proof table, start CTA, capability and toolbox tables in all six READMEs; links and README tests pass |
| P0 | Evaluation coverage for new language and medium guidance | Practice tasks added in 0.15.0; EN/ID/ZH slang and new-medium behaviour cases added in 0.19.0; 61-case Claude Code matrix rerun in 0.20.0 (EN/ID 96% checks, 22/29 clean each, ZH beta 28/28); 61-case OpenCode default-model rerun recorded in 0.22.0 (EN 25/29 clean, 97% checks; ID 22/29, 96%; ZH beta 2/3, 96%) |
| P0 | Fresh official held-out comparison | New held-out tasks and three-reading comparison for the current skill; `RESULTS.md` updated with its frozen snapshot |
| P1 | Data for the real gaps | 300 to 500 everyday Indonesian casual texts, 100 to 200 human Indonesian academic/career/code texts, English docs/UI sample, Mandarin corpus plan |
| P1 | Full detector run | English detector matrix on GPU; Indonesian calibration rerun; published limitations updated |
| P1 | CLI and docs distribution | `--stdin`, `--lang` and `.notjustx.json` added in 0.16.0; multi-file batch `check.mjs` added in 0.19.0; 0.22.0 adds presets, `--only`/`--rules`/`--skip`, `--list-rules`, `ruleHits`, `repro.mjs`, `docs/RULES.md`, `docs/CASE-STUDIES.md`, README FAQ and real-world tests; 0.23.0 adds the `check.mjs --fail-on-facts` hard gate with `--allow-facts`, a script-only demo, Mandarin degree-bound/date/negation fact coverage and detector result deduplication; static playground and one-command install examples still open |
| P2 | Engineering hardening | Lint added in 0.17.0; benchmark and ReDoS fixes added in 0.18.0; qualifier/modality/date locks and 22 new Mandarin rules with a focused draft suite added in 0.19.0; golden CLI tests, a data-proposal template and Node built-in coverage baseline (87.8% lines) added in 0.20.x; seven-area hardening checklist added in 0.21.0; `update.mjs` coverage, JSDoc/jsconfig, prompt-injection cases and PII redaction still open |
| P2 | Medium expansion | Slide decks, alt text/image prompts, marketing/SEO and localization reference work after the current mediums have coverage |
| P3 | Community and packaging | Rule/data templates and issue labels exist; optional npm package remains open. Language queue documented in ROADMAP: French (#1), Brazilian Portuguese (#2) and Korean (owner request), all deferred until EN/ID/ZH are measured |

## Verification for this audit

- `npm test` (203 tests), `npm run links`, `npm run visuals:check`, `npm run meta:check`
- Manual review of six READMEs against `manifest.json`, `docs/evidence.md`, `docs/ROADMAP.md`, `evals/compare/RESULTS.md` and `evals/detectors/README.md`
- No public provider or gateway names in READMEs, docs or release notes
