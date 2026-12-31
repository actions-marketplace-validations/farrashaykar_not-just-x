# Reference retrieval experiment

**Question.** Given a user request (and optionally the draft), can a tiny deterministic, zero-dependency retrieval layer pick the right domain `core.md` and the right sub file from the staged reference layout?

**Short answer.** Yes on the development sets, with one important caveat: a small hand-built English/Indonesian routing lexicon does much of the work. Raw BM25 is useful; BM25 plus metadata weighting and the lexicon is strong enough to try as an **optional routing helper**, but not yet as a hard router.

> **These are development-set numbers.** The 40 in-scope practice items and 25 labelled behaviour prompts were both visible while building and tuning the lexicon, stopword/task-word lists, field weights and labels. `evals/compare/tasks/` was not read or used. Treat the numbers below as an optimistic upper bound, not a held-out result.

## Headline results

The main set is the 40 in-scope practice items (20 English, 20 Indonesian); behaviour is extra coverage.

| Set / query | Method | Domain R@1 | Domain R@3 | Sub R@1 | Sub R@3 | Routed sub R@1 | Routed sub R@3 |
|---|---|---:|---:|---:|---:|---:|---:|
| Practice, request only (n=40) | BM25 + lexicon | **85.0%** | **97.5%** | **90.0%** | **97.5%** | **85.0%** | **85.0%** |
| Practice, request only (n=40) | keyword baseline | 75.0% | 97.5% | 85.0% | 97.5% | 70.0% | 75.0% |
| Practice, request + draft (n=40) | BM25 + lexicon | **87.5%** | **100.0%** | **92.5%** | **100.0%** | **85.0%** | **87.5%** |
| Practice, request + draft (n=40) | keyword baseline | 82.5% | 97.5% | 72.5% | 100.0% | 67.5% | 82.5% |
| Behaviour, obvious medium (n=25) | BM25 + lexicon | **92.0%** | **100.0%** | **92.0%** | **100.0%** | **84.0%** | **92.0%** |
| Behaviour, obvious medium (n=25) | keyword baseline | 88.0% | 100.0% | 88.0% | 100.0% | 76.0% | 88.0% |

- `Domain R@k`: correct domain is in the top k of 11.
- `Sub R@k`: correct sub file is in the top k of all 46 subs.
- `Routed sub R@k`: two-stage routing. Take the top-1 domain, rank only that domain's subs, and check whether the correct sub is in the top k. A wrong domain automatically counts as a miss.
- The keyword baseline is stronger than it looks on domain R@3 because it already uses the manifest's sub titles and `when` lines. BM25's main advantage is top-1 domain routing and sub routing.

## Method

### Files

- [`run.mjs`](run.mjs): evaluation, CLI, BM25, baseline, bilingual lexicon. Node 20 built-ins only; no packages and no network.
- [`results.json`](results.json): full output, including per-query top-3 domains/subs and ranks. The current references used for the committed results have hash `5fdf01904343112a` (`meta.refsHash`).
- No files outside `experiments/retrieval/` were modified by this experiment.

Run it:

```powershell
# Default reference directory: skills/not-just-x/references
node experiments/retrieval/run.mjs

# The staged layout this experiment was requested to test
node experiments/retrieval/run.mjs --refs "C:/Users/IP330.472/AppData/Local/Temp/opencode/refactor-v2/references"

# Useful flags
node experiments/retrieval/run.mjs --refs <dir> --no-write --misses
node experiments/retrieval/run.mjs --refs <dir> --no-expansion --no-write   # ablation
```

Other flags: `--out <file>`, `--json-only`, `--k1`, `--b`, `--title-weight`, `--when-weight`, `--scope-weight`, `--domain-body-weight`, `--sub-body-weight`, `--request-weight`, `--draft-weight`. `--no-write` avoids touching `results.json`. A flat reference folder without `manifest.json` also loads, but sub retrieval is then unavailable.

### Reference layout and index

The committed results use the current `skills/not-just-x/references` manifest: `manifest.json` + 11 domains + 46 sub files = 57 indexed files. The rerun after adding `code/quality` lowered BM25 request-only domain@1 to 85.0% and sub@3 to 97.5% because both labelled code practice items were pulled to another domain; the current tables reflect that honest result. Earlier runs on 45 sub files (56 indexed files), 44 sub files (55 indexed files), 43 sub files (54 indexed files) and 42 sub files (53 indexed files) are superseded, and the staged 36-sub run (47 indexed files) before that is history; the three subs added before the 39-sub run were `content/script`, `formal/speech` and `docs/guide`. The experiment keeps its 40 labelled practice items and 8 out-of-scope items (6 casual, 2 clean); retired official tasks that now also live in `practice/` are skipped. `core.md`, `language/*.md` and shared files are not domain or sub targets, so they are not indexed.

For each reference document, text fields are tokenised, field weights are multiplied into term frequencies, and standard BM25 scoring is applied (`k1 = 1.2`, `b = 0.75`, `idf = ln(1 + (N - df + 0.5)/(df + 0.5))`; unique query terms).

| Index | Fields and weights |
|---|---|
| Domain | title × 4; scope = titles + `Use when` lines of its sub files × 4; core body × 0.25 |
| Sub | title × 4; `Use when` = manifest `when` + markdown `Use when:` line × 4; body × 0.1 |

The layout is exposed by the manifest, but the retrieval problem is also **routing by metadata**: sub body text is mostly examples and detailed checks, and at full weight it was noisy (e.g. rare numbers or example nouns beat `title`/`Use when` matches). Keeping body weight small lets title and `Use when` decide, with body only breaking ties or catching an extra term.

Text preprocessing, shared by BM25 and the baseline:

1. Unicode NFKC, lowercase, split on non-letter/number characters, drop tokens shorter than 2 characters.
2. Drop English and Indonesian function words, plus generic editing boilerplate (`please`, `edit`, `rewrite`, `write`, `fix`, `rapiin`, `benerin`, `ai`, `chatgpt`, `template`, `kaku`, etc.). These describe the task, not the medium.
3. Light English plural folding (`posts → post`, `notices → notice`, `policies → policy`). No full stemmer.
4. Apply a small deterministic phrase/token lexicon. The references are mostly English while half the practice requests are Indonesian, so this maps medium vocabulary (e.g. `abstrak → abstract`, `skripsi → thesis`, `laporan penjualan → dashboard summary report executive`, `halaman depan → landing page`) and resolves a few phrase ambiguities (`linkedin post → social post caption`, `linkedin about → about profile summary`, `office notice → office notice announcement`, complaint phrases such as `mirip iklan` do not expand to `ads`). The full tables are `PHRASE_EXPANSIONS`, `TOKEN_EXPANSIONS`, `SUPPRESS_TOKEN_EXPANSION`, `STOPWORDS` and `TASK_WORDS` in `run.mjs`.

The **keyword baseline** uses the same tokenisation and lexicon. It scores each candidate by exact distinct-term overlap with metadata: title term +2, `when` term +1 for sub files; domain title term +2 and its sub titles/`when` terms +1 for domain files. It has no body terms, term frequency, IDF, saturation or length normalisation.

When a draft is supplied (`request+draft`), the request and draft are ranked **separately**, each list is divided by its own top score, and the blended score is `0.6 × request + 0.4 × draft`. The same blending is applied to BM25 and the baseline. This avoided the draft's length and numeric details drowning out the stated medium; concatenating request + draft in an earlier iteration was slightly worse.

### Data and labels

- **Practice (main set).** Read from `evals/compare/practice/{en,id}/*.md` frontmatter `request`, optional draft body (everything after frontmatter), and `domain` as the domain label. No `register`, generation `prompt`, or other fields are used as queries. `evals/compare/tasks/` is untouched.
- Of 48 practice files, **40 are in scope** (20 en, 20 id). `clean` (2 items) has no reference domain and is skipped. `casual` (6 items) is a register label, not one of the 11 domains, so it is also out of the main set. As a sensitivity check only, those six casual drafts are all social captions/posts, so they are mapped to `content/caption` and reported separately.
- **Sub labels.** Every in-scope practice item is hand-mapped to a sub in `PRACTICE_SUB_LABELS`. The judgement calls:
  - newsletters, articles, LinkedIn posts and Instagram/Threads captions → `content/long-form` or `content/caption`;
  - LinkedIn About/profile summaries → `career/profile`; cover letters and `surat lamaran` → `career/cover-letter`;
  - release notes and announcements in the practice `product` items → `product/pricing-support` (the manifest explicitly gives that file release notes and announcements);
  - thesis chapters (introduction, discussion, conclusion) → `academic/paper`; `abstract` → `academic/abstract`.
- **Behaviour (extra coverage).** 25 of 105 cases in `evals/cases/behaviour.mjs` were given obvious-medium labels across the eight requested domains: content 6, code 5, formal 3, product 3, education 2, prompt 2, data 2, ux 2 (13 en, 12 id). Labels are in `BEHAVIOUR_LABELS`.
  - `newsletter-passives-id` is deliberately excluded: its Indonesian prompt calls the text `pengumuman warga` (community announcement), which the manifest assigns to `formal/notices` as well as `content/long-form`. The English twin is included.
  - Remaining behaviour cases are about function/voice/facts/honesty/restraint, or are too medium-ambiguous to label confidently, and are outside this extra set.

## Detailed results

### Practice — request only (main set)

| Method | Slice | n | Domain R@1 | Domain R@3 | Sub R@1 | Sub R@3 | Routed R@1 | Routed R@3 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| BM25 + lexicon | overall | 40 | 85.0% | 97.5% | 90.0% | 97.5% | 85.0% | 85.0% |
| BM25 + lexicon | en | 20 | 80.0% | 95.0% | 85.0% | 95.0% | 80.0% | 80.0% |
| BM25 + lexicon | id | 20 | 90.0% | 100.0% | 95.0% | 100.0% | 90.0% | 90.0% |
| keyword baseline | overall | 40 | 75.0% | 97.5% | 85.0% | 97.5% | 70.0% | 75.0% |
| keyword baseline | en | 20 | 70.0% | 95.0% | 80.0% | 95.0% | 65.0% | 70.0% |
| keyword baseline | id | 20 | 80.0% | 100.0% | 90.0% | 100.0% | 75.0% | 80.0% |

BM25 MRR: domain 0.915, sub 0.934. Per-domain BM25 domain@1 / sub@1: academic 6 (100% / 100%), career 6 (100% / 100%), code 2 (0% / 100%), content 7 (85.7% / 85.7%), data 2 (100% / 100%), docs 2 (50% / 100%), education 2 (100% / 100%), formal 2 (100% / 100%), product 7 (85.7% / 71.4%), prompt 2 (100% / 100%), ux 2 (50% / 50%). Request-only domain errors are in code, content, docs, product and ux.

### Practice — request + draft

| Method | Slice | n | Domain R@1 | Domain R@3 | Sub R@1 | Sub R@3 | Routed R@1 | Routed R@3 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| BM25 + lexicon | overall | 40 | 87.5% | 100.0% | 92.5% | 100.0% | 85.0% | 87.5% |
| BM25 + lexicon | en | 20 | 90.0% | 100.0% | 90.0% | 100.0% | 90.0% | 90.0% |
| BM25 + lexicon | id | 20 | 85.0% | 100.0% | 95.0% | 100.0% | 80.0% | 85.0% |
| keyword baseline | overall | 40 | 82.5% | 97.5% | 72.5% | 100.0% | 67.5% | 82.5% |
| keyword baseline | en | 20 | 80.0% | 95.0% | 65.0% | 100.0% | 65.0% | 80.0% |
| keyword baseline | id | 20 | 85.0% | 100.0% | 80.0% | 100.0% | 70.0% | 85.0% |

BM25 MRR: domain 0.929, sub 0.963. Adding the draft helps the baseline's domain routing a lot but does not beat BM25 on sub routing. For BM25, request-only and request+draft are close different trade-offs: with draft, sub@1 rises (90.0% to 92.5%) and domain@1 rises from 85.0% to 87.5%.

### Behaviour — obvious-medium prompts (n=25)

| Method | Slice | n | Domain R@1 | Domain R@3 | Sub R@1 | Sub R@3 | Routed R@1 | Routed R@3 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| BM25 + lexicon | overall | 25 | 92.0% | 100.0% | 92.0% | 100.0% | 84.0% | 92.0% |
| BM25 + lexicon | en | 13 | 92.3% | 100.0% | 92.3% | 100.0% | 84.6% | 92.3% |
| BM25 + lexicon | id | 12 | 91.7% | 100.0% | 91.7% | 100.0% | 83.3% | 91.7% |
| keyword baseline | overall | 25 | 88.0% | 100.0% | 88.0% | 100.0% | 76.0% | 88.0% |
| keyword baseline | en | 13 | 84.6% | 100.0% | 92.3% | 100.0% | 76.9% | 84.6% |
| keyword baseline | id | 12 | 91.7% | 100.0% | 83.3% | 100.0% | 75.0% | 91.7% |

BM25 MRR: domain 0.960, sub 0.953. The 25 behaviour prompts are full prompts (instruction + embedded draft/code), so they are not directly comparable to practice request-only.

### Casual sensitivity (exploratory, n=6)

All six casual practice items are mapped to `content/caption` only for this check. With BM25: request-only domain R@1 83.3%, sub R@1 83.3%, routed R@1 83.3%; request+draft domain R@1 83.3%, sub R@1 66.7%, routed R@1 66.7%. Baseline gives the same request-only figures. Six items are too few to conclude anything, but the result is consistent with "casual is a register, not a medium": the router often lands in `content`, yet one forum-comment item (`en/casual-ebike`) goes to `code` on the request alone.

For the 8 skipped out-of-scope items there is no correctness label. The router always returns a domain: request-only BM25 sends 7/8 of them (including both `clean` items) to `content`, and `casual-ebike` to `code`; with a draft, `casual-ebike` goes to `career` and the other seven still go to `content`. There is no abstain/confidence threshold in this experiment.

### Ablation: BM25 without the bilingual expansion lexicon

Run with `--no-expansion` (same tokenizer, stopword/task filter, plural folding, weights and split/blend; only the phrase/token expansion tables are disabled):

| Set / query | Domain R@1 | Domain R@3 | Sub R@1 | Sub R@3 | Routed R@1 | Routed R@3 |
|---|---:|---:|---:|---:|---:|---:|
| Practice, request only | 70.0% | 87.5% | 65.0% | 85.0% | 67.5% | 70.0% |
| Practice, request + draft | 72.5% | 100.0% | 70.0% | 87.5% | 67.5% | 72.5% |
| Behaviour, obvious medium | 80.0% | 96.0% | 76.0% | 88.0% | 76.0% | 80.0% |

For Indonesian practice items alone, request-only BM25 drops from 100% domain@1 / 95% sub@1 to 65% / 60% without expansion. The baseline also drops (practice request-only domain@1 47.5%, sub@1 50.0%). Conclusion: BM25 + metadata weighting is the retrieval machinery, but **the lexicon is the main reason the numbers are high**, especially for Indonesian and for sub routing.

### Remaining BM25 misses

Request-only (4 queries):

| Item | Gold | What BM25 returned |
|---|---|---|
| `en/content-email-delay` | `content / email` | Domain #2 (`data` ahead); sub #3 behind `career/cover-letter`, `data/dashboard` ("email" also appears in cover-letter and analysis-email metadata) |
| `en/product-release-note` | `product / pricing-support` | Domain #5 (`ux`, `content`, `code` ahead); sub #3 behind `ux/notifications-a11y`, `docs/changelog-release` |
| `en/ux-error-checkout` | `ux / errors` | Domain #3 (`code`, `product` ahead); sub #3 behind `code/errors-logs`, `product/landing` |
| `id/product-fitur-qris` | `product / pricing-support` | Domain right; sub #3 behind `docs/changelog-release`, `formal/notices` |

Request+draft (5 queries):

| Item | Gold | What BM25 returned |
|---|---|---|
| `en/product-release-note` | `product / pricing-support` | Domain #3 (`ux`, `content` ahead); sub #2 behind `ux/notifications-a11y` |
| `en/ux-error-checkout` | `ux / errors` | Domain #3 (`code`, `product` ahead); sub #2 behind `code/errors-logs` |
| `id/academic-abstrak-paylater` | `academic / abstract` | Domain right; sub #2 behind `academic/paper` (draft has methods/results cues) |
| `id/code-readme-ongkir` | `code / readme-docs` | Domain #2 (`docs` ahead); sub right (#1) |
| `id/content-email-dosen` | `content / email` | Sub right (#1); domain #3 behind `career`, `data` (the draft is a formal lecturer email with Indonesian words also present in career/formal examples) |

Behaviour (3 queries): `quote-en` (domain `content` right, sub #2 behind `formal/notices`), `readme-en` (sub `code/readme-docs` #1, domain #2 behind `docs`), `code-error-id` (sub `code/errors-logs` #1, domain #2 behind `ux`).

Nearly every remaining miss is a taxonomy boundary, not a failure to match the words: release notes/announcements appear in `product/pricing-support`, `docs/changelog-release` and `ux/notifications-a11y`; READMEs appear in `code/readme-docs` and `docs/readme-api`; error text appears in `ux/errors`, `code/errors-logs` and `product`; an abstract is also part of a paper.

### Latency and build time

Measured in the final run on this machine (Windows, Node v26.15.1; the script uses Node 20-compatible APIs but was not timed on Node 20). Timings are approximate and vary between runs.

| Measurement | Result |
|---|---|
| In-memory index build, 25 rebuilds | **22.9 ms median** (min 20.0 ms, max 53.1 ms) |
| File load from disk (54 files + manifest) | 65.9 ms (cold build including load: 96.8 ms) |
| BM25 query latency, 117 router calls × 40 reps | **0.36 ms average**, p95 0.86 ms |
| Keyword baseline query latency, same calls | 0.47 ms average, p95 1.14 ms |
| BM25 query latency without expansion (ablation run) | 0.18 ms average, p95 0.41 ms |

These are the values stored in `results.json` for the final run; earlier runs ranged roughly 20 to 57 ms for the build and 0.2 to 1.4 ms per BM25 query depending on machine load. The timings vary with machine load.

A `request+draft` call performs two rankings plus the blend, so its cost is included in the average. Even with that, both methods are sub-millisecond.

## Limits

1. **Not held out.** Practice is the tuning set, and our lexicon phrases, stopwords, field weights, blend weight and sub labels were chosen while looking at practice and behaviour outputs. No official `tasks/` were used, but neither set is a clean test. Numbers should be re-measured on held-out prompts before release claims.
2. **The bilingual lexicon is manual and is the main fragile part.** It was written against medium vocabulary seen in this repo. Raw BM25 without it falls to 70.0% domain@1 / 65.0% sub@1 on practice request-only, and 65% / 60% on Indonesian. New idioms, new mediums or a third language will need more aliases. Keeping a hidden lexicon in `run.mjs` also duplicates knowledge that belongs with the references.
3. **Taxonomy overlap is the dominant error source.** The staged layout deliberately separates close mediums, but `code/readme-docs` vs `docs/readme-api`, `product/pricing-support` vs `docs/changelog-release` vs `ux/notifications-a11y`, and `ux/errors` vs `code/errors-logs` share their `Use when` vocabulary. As more mediums/subs are added, these collisions will grow unless the manifest boundaries or redirect rules are sharpened.
4. **Sub body text barely participates.** With sub body weight 0.1, a sub whose title/`Use when` lacks the user's words will not be rescued by its body. This was a deliberate precision trade-off on the current corpus; it may need re-tuning as files change.
5. **Register, language and the clean/check-only mode are out of scope.** `core.md`, `language/*.md` and shared files are not indexed. There is no abstain class: `casual` (register) and `clean` (no-edit/no-domain) requests still get a domain. `clean` items were sent to `content` in this run. A router needs a separate intent/register decision.
6. **Labels are judgement calls.** Sub labels are ours; release notes/announcements could be assigned to `docs/changelog-release`, error strings to `code/errors-logs`, and READMEs to either `code/readme-docs` or `docs/readme-api`. The three behaviour domain misses and several practice misses are cases where a second label is defensible. The casual sensitivity map is also exploratory.
7. **Small, narrow evaluation.** 40 in-scope practice items, 25 behaviour prompts, one language pair, 11 domains, 46 subs. Behaviour labels were limited to cases with obvious medium cues and excluded several ambiguous or function-only cases; this is extra coverage, not a second benchmark. No Chinese queries were tested.
8. **Timing is single-machine and noisy.** Read/write caching, antivirus and Node JIT affect the build numbers; the relative ordering (BM25 ~0.6 ms, sub-millisecond either way) is the useful part.

## Earlier held-out check (28 December 2026 official set, now in `practice/`)

This check used the earlier 18 in-scope official task requests (casual and clean excluded); those tasks have since moved to `practice/` and the check has not been repeated on the 30 December set. Treat it as a historical calibration note, not a current result. The router was run once to check
the calibration from the development sets. Domain Recall@1 was 88.9% (16/18) and Recall@3 was 100% (18/18). The two misses were cross-domain:
`id/career-surat-pengunduran-diri` (a resignation letter labelled career; routed to `formal/letters`) and
`id/content-linkedin-rabu-tanpa-rapat` (a LinkedIn feed post labelled content; routed to `career/profile`). Nothing was tuned on these tasks after
the check.

## Recommendation: integrate?

**Conditional yes: ship it as an optional routing helper, not as a hard gate, and clean up the taxonomy/aliases first.**

What the experiment supports:

- A deterministic zero-dependency BM25 router over the reference files is fast enough to run on every request and accurate enough on the development sets to be useful for suggesting a domain and 1–3 sub files.
- The manifest's title + `Use when` metadata carries most of the signal; BM25 adds real value mainly for sub routing (routed sub R@1 92.5% vs 67.5% baseline request-only) and for top-1 domain ranking (92.5% vs 72.5%).
- The tiny keyword baseline is not a drop-in replacement for sub routing (routed sub R@1 67.5% request-only, 70.0% with draft), though it is close on domain R@3.

What should change before calling it production routing:

1. **Move aliases out of the script into reference metadata.** Add an `aliases` / `when_id` field to each sub in `manifest.json` (or a `Route when:` line in the sub markdown), carrying the Indonesian/English vocabulary that actually belongs to that sub. Index those fields with the same weight as `Use when`. Then `route.mjs` stays a generic BM25 router and reference authors own the vocabulary. Without this, the script's lexicon will silently rot as the manifest evolves.
2. **Expose a small read-only helper.** A `skills/not-just-x/scripts/route.mjs` module (or a `route_text` tool in `tools/mcp-server.mjs`) could return:
   `{ domains: [{ id, score, margin }], subs: [{ domain, sub, score, margin }], needsReview }`.
   Build the index lazily once per process. Return top-2 candidates when the top score or margin is small; let the model override the suggestion.
3. **Add an abstain/confidence path.** Use score thresholds or margins plus a quick check for register/clean/check-only requests. At minimum, do not force a domain when the request is pure register/style ("make this caption casual") or a no-change review. Report `general`/`unclear` instead of guessing.
4. **Resolve overlapping sub ownership.** Pick one owner or add explicit "use X instead when Y" pointers for:
   - `code/readme-docs` vs `docs/readme-api`;
   - `product/pricing-support` vs `docs/changelog-release` (end-user release notes vs developer changelog is the likely cut);
   - `ux/errors` vs `code/errors-logs` (UI copy vs error strings in call sites/tests);
   - `content/caption` vs `career/profile` (LinkedIn post vs LinkedIn About);
   - `formal/notices` vs `content/long-form` for Indonesian community announcements.
   Most remaining misses would disappear or become harmless ties.
5. **Validate on held-out prompts before wiring into `SKILL.md`.** Run the helper against the official `tasks/` and fresh real requests (including requests with no medium cue), and compare with the simple metadata baseline. A reasonable gate is ≥85% top-1 domain and ≥80% routed sub R@1 on held-out data, plus no regression on `casual`/`clean` abstention. If held-out accuracy lands near the raw-BM25 ablation rather than these tuning numbers, keep the router as an MCP/dev helper only.

If integration effort must stay tiny: adding `when_id`/aliases to the manifest is still the highest-value step even without BM25, because the baseline already gets 85.0% domain@1 on practice request+draft and 88.0% on behaviour; but sub selection is where BM25 clearly earns its place.
