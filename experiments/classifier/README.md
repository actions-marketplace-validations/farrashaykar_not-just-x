# Lightweight classifier vs the slop rule score

This is a style and habit experiment on held-out corpus rows. It does not show who wrote a text. A high score is not proof that a machine wrote it, and a low score is not proof that a person did.

## Answer first

| Question | Answer |
|---|---|
| Does the classifier beat the current rule score on the held-out rows? | **Yes, clearly.** English AUC rises from 0.788 to 0.981, Indonesian from 0.898 to 0.999. It also wins every matched-genre slice tested. |
| Is it safe enough to apply? | **No, not as a detector.** The corpus confounds genre, source, era, prompt, model and formatting with the human/AI labels. The evidence supports a better benchmark score, not safe real-world use. |

**Recommendation: do not apply** this classifier as a detector, authorship claim, or automatic gate, and do not replace the rule score in the user-facing tool. Keep it as an offline experiment and baseline. The rule score is weaker on these rows, but it shows its reasons as quoted findings; the classifier's high score is opaque and partly built from corpus artefacts.

## Method

- **Data:** only `data/texts/*.jsonl`, with `lang` in `en`/`id` and `label` in `human`/`ai`. The recorded run used the 4,260-row snapshot before the 200 English and 200 Indonesian Hoppscotch and Jitsi UI rows were added for the 0.30.0 candidate: English 1,057 human / 1,592 AI; Indonesian 1,379 human / 232 AI. Four duplicate-text rows (two pairs, all AI, both test) were kept. `data/cache` is not used. Rerun `run.mjs` to refresh the tables on the current corpus.
- **Split:** copied from `tools/measure.mjs`:

  ```js
  parseInt(sha256(String(t.pair ?? t.title ?? t.id)).slice(0, 8), 16) % 10 < 6 ? "train" : "test"
  ```

  Test counts: English 425 human / 610 AI; Indonesian 567 human / 106 AI. Rows are processed in a fixed sort order (split key, label, file, line), with no random seed or shuffling.
- **Features:** lowercased word unigrams plus character 3-5 grams over the whole text (NFC, CRLF normalised to LF). Terms are hashed with 32-bit FNV-1a and a finaliser into 2^20 buckets, weighted by sublinear TF-IDF (`(1 + log tf) * idf`, smooth IDF from the 60% train rows only), and L2-normalised. Raw English has 371,749 vocabulary terms in 313,303 buckets (58,446 extra colliding terms); raw Indonesian has 246,918 terms in 219,959 buckets (26,959 extra).
- **Model:** class-balanced L2 logistic regression fitted with deterministic full-batch AdaGrad, 40 epochs, learning rate 0.1. Lambda is chosen from `[1e-5, 1e-4, 1e-3, 1e-2]` by AUC on a 20% dev slice of training keys (`sha256("dev|" + key)` mod 5 == 0). The dev model fits on the other 80% of train; the final model refits on all 60% train. Chosen lambda: English `1e-5`, Indonesian `1e-3` for both raw and plain.
- **Rule baseline:** `inspect(text, { mode }).score` from `skills/not-just-x/scripts/slop.mjs`, using the same genre-to-mode map as `tools/measure.mjs`, on exactly the same test rows. Rule weights are the repository's pre-fitted weights. They were fitted on a larger corpus that includes `data/cache`, so the rule baseline here differs from `docs/evidence.md` (English AUC 0.788 vs 0.796 there; Indonesian 0.898 vs 0.919).
- **Metrics:** AUC uses average ranks for ties, same as `tools/measure.mjs`. Accuracy uses probability >= 0.5 for the classifier and rule score >= 50. TPR/FPR at the 5% target use `score > cut`, with each cut set at the 95th percentile of human scores. For the classifier the cut comes from **held-out dev humans** (a subset of train humans); for the rule it comes from all train humans. Accuracy at the cut is in `results.json`.
- **Why dev humans for the classifier cut:** taking the 95th percentile of the *same* fitted model's training-human scores gives a tiny cut. For English raw that cut is 0.0801 and the test FPR becomes 81.4% (train FPR 4.9%); for Indonesian raw it is 0.3547 with 16.1% test FPR. A held-out cut gives 3.1% and 3.2%. The in-sample values are kept in `results.json` as a warning.
- **Plain sanity variant:** `plainText()` strips fenced code, inline backticks, Markdown links/images, URLs, heading markers, blockquotes, list markers, horizontal rules, emphasis characters and emoji, then collapses whitespace. It does **not** remove wording, bracketed placeholders, meta wrappers or topic cues. It is applied identically to train and test for both labels; the rule score is always computed on raw text.

## Overall held-out results

Cuts: English rule 51, raw classifier 0.6125, plain classifier 0.6284. Indonesian rule 36, raw classifier 0.4133, plain classifier 0.4166.

| Language | Detector | Test H / A | AUC | Acc @ 0.5 / 50 | TPR at 5% FPR cut | FPR at cut |
|---|---|---|---:|---:|---:|---:|
| English | Rule score | 425 / 610 | 0.788 | 69.5% | 52.5% | 6.8% |
| English | Classifier, raw | 425 / 610 | 0.981 | 93.0% | 88.0% | 3.1% |
| English | Classifier, plain | 425 / 610 | 0.980 | 93.0% | 86.9% | 2.8% |
| Indonesian | Rule score | 567 / 106 | 0.898 | 91.8% | 71.7% | 5.6% |
| Indonesian | Classifier, raw | 567 / 106 | 0.999 | 99.3% | 99.1% | 3.2% |
| Indonesian | Classifier, plain | 567 / 106 | 0.999 | 99.1% | 99.1% | 4.4% |

The classifier beats the rule score on AUC, accuracy and recall at a controlled false-positive rate in both languages. On these rows, the margin is large.

## Matched-genre and same-title robustness

Groups are deliberately narrow. English "essays" is approximate (student/formal essays vs generated academic/application essays); English "news" has only seven AI test rows. Everything else in `data/texts` has no usable human/AI counterpart: in English, 565 of 610 AI test rows (92.6%) and 269 of 425 human test rows (63.3%) are outside these groups. In Indonesian, 57 of 106 AI test rows (53.8%) and 160 of 567 human test rows (28.2%) are inside them.

| Language | Slice | Test H / A | Detector | AUC | Acc @ 0.5 / 50* | TPR at cut | FPR at cut |
|---|---|---|---:|---:|---:|---:|---:|
| English | News | 36 / 7 | Rule | 0.837 | 86.0% | 28.6% | 2.8% |
| English | News | 36 / 7 | Raw classifier | 1.000 | 100.0% | 100.0% | 0.0% |
| English | News | 36 / 7 | Plain classifier | 1.000 | 100.0% | 100.0% | 0.0% |
| English | Essays | 120 / 38 | Rule | 0.983 | 92.4% | 89.5% | 5.8% |
| English | Essays | 120 / 38 | Raw classifier | 1.000 | 98.1% | 100.0% | 0.8% |
| English | Essays | 120 / 38 | Plain classifier | 1.000 | 98.1% | 100.0% | 0.8% |
| Indonesian | Journalism | 150 / 32 | Rule | 0.823 | 86.3% | 59.4% | 12.7% |
| Indonesian | Journalism | 150 / 32 | Raw classifier | 0.997 | 98.4% | 96.9% | 4.7% |
| Indonesian | Journalism | 150 / 32 | Plain classifier | 0.995 | 98.4% | 96.9% | 6.7% |
| Indonesian | Casual | 10 / 25 | Rule | 0.782 | 65.7% | 64.0% | 20.0% |
| Indonesian | Casual | 10 / 25 | Raw classifier | 1.000 | 100.0% | 100.0% | 30.0% |
| Indonesian | Casual | 10 / 25 | Plain classifier | 1.000 | 97.1% | 100.0% | 50.0% |
| Indonesian | Same-title pairs | 16 / 32 | Rule | 0.786 | 62.5% | 59.4% | 25.0% |
| Indonesian | Same-title pairs | 16 / 32 | Raw classifier | 0.994 | 93.8% | 96.9% | 6.3% |
| Indonesian | Same-title pairs | 16 / 32 | Plain classifier | 0.992 | 93.8% | 96.9% | 12.5% |

\* Accuracy uses the 0.5 / 50 cut, not the operating cut. `results.json` has both. In Indonesian casual, FPR 30% and 50% are 3/10 and 5/10 humans, so the cut is not precise. The 37 same-title keys are human Global Voices articles and generated journalism rows sharing a title; the split keeps a key on one side, so these test pairs share topic and title but not split leakage. Their presence in both train and test means topic repetition is part of the corpus design.

The matched slices matter: they show the rule score is already close on English essays (AUC 0.983 vs 1.000) and much weaker on Indonesian journalism and casual text. But each slice still compares a specific human source and era against 2026 generated text from one or two models. A high score there is not evidence of a general authorship signal.

## What the classifier learned

Top weights are positive for AI and negative for human. `df` is the number of training documents containing the feature; `coll` is extra terms sharing that hash bucket. Full top-12 lists are in `results.json`.

| Language / model | Direction | Top weighted features (weight, df, coll) |
|---|---|---|
| English raw | AI | `w:fairy` +0.562 (2, 0), `w:mab` +0.555 (1, 0), `c:"n mab"` +0.555 (1, 0), `c:"wn be"` +0.530 (10, 1), `w:hey` +0.521 (14, 0), `w:figured` +0.509 (4, 0) |
| English raw | Human | `c:"sdk m"` -0.577 (1, 0), `c:" sdk "` -0.561 (2, 0), `c:"ceshi"` -0.556 (2, 0), `c:" aws"` -0.553 (8, 0), `c:"we pr"` -0.546 (32, 0), `c:" cat "` -0.532 (7, 0) |
| Indonesian raw | AI | `c:"\n\n*"` +0.645 (83, 1), `c:"**\n"` +0.618 (60, 0), `c:"\n**"` +0.608 (66, 0), `c:"\n\n**"` +0.607 (66, 0), `c:"** "` +0.586 (64, 0), `c:"---"` +0.539 (69, 0) |
| Indonesian raw | Human | `w:nya` -0.700 (237, 0), `c:" nya "` -0.693 (230, 1), `c:" nya"` -0.684 (329, 0), `c:" , "` -0.672 (196, 0), `c:" . "` -0.659 (197, 0), `c:" ny"` -0.657 (341, 0); `c:"kamar"` -0.574 (117, 0) |
| Indonesian plain | AI | `c:" ng"` +0.545 (73, 0), `w:nggak` +0.504 (37, 0), `c:" ngga"` +0.468 (40, 0), `c:" [n"` +0.465 (27, 0), `c:" ngg"` +0.453 (42, 0), `c:" [nam"` +0.435 (25, 0) |
| Indonesian plain | Human | `w:nya` -0.707 (237, 0), `c:" nya "` -0.700 (230, 1), `c:" nya"` -0.688 (329, 0), `c:" , "` -0.679 (196, 0), `c:" . "` -0.667 (204, 0), `c:" ny"` -0.660 (341, 0); `c:"kamar"` -0.580 (117, 0) |

Reading these features:

- **English top weights are mostly rare source tokens, not habits.** `fairy` and `mab` come from a Gutenberg classics text and one AI `ai_raw` story about the Fairy Queen and Queen Mab. `sdk` comes from human AWS-style docs; `ceshi` is a character 5-gram inside "apprenticeships" in a human speech; `aws` comes from docs and AI application essays; `we pr` / `we propose` comes from human arXiv abstracts. The English plain model has nearly the same top weights (`w:fairy` +0.560, `w:mab` +0.552, `c:"sdk m"` -0.587). This is corpus/source memorisation, not a stable stylistic marker.
- **Indonesian raw leans heavily on Markdown.** The top AI weights are bold markers, blank-line-plus-asterisk, and horizontal rules. `plainText()` removes those, and plain top weights become casual Indonesian markers (`nggak`, `gue`, `ng`), bracketed placeholder fragments (`[nam` from `[Nama Lengkap]` and similar), and human `nya` / `kamar` cues.
- **Plain still leaves boilerplate.** `[Nama Lengkap]`, `[Nama Perusahaan]`, `[Your Name]`, opening wrappers such as "Berikut draf..." and "Here's a short..." are ordinary text to `plainText()`, so the near-identical raw/plain AUC does not separate style from boilerplate.
- **Hash collisions are small at the top but present.** Top-12 buckets have at most two extra colliding terms; overall 15.7% of raw English terms and 10.9% of raw Indonesian terms share a bucket. Reported labels are the most frequent training term in the bucket.

### Artefact audit on the test rows

| Cue | English human (425) | English AI (610) | Indonesian human (567) | Indonesian AI (106) |
|---|---:|---:|---:|---:|
| Markdown bold | 0.0% | 7.9% | 0.0% | 80.2% |
| Markdown heading | 0.0% | 4.4% | 0.2% | 31.1% |
| Markdown horizontal rule | 0.0% | 0.7% | 0.0% | 49.1% |
| Bracketed fill-in placeholder | 0.0% | 3.1% | 0.4% | 28.3% |
| Meta/opening wrapper cue at start | 0.9% | 1.0% | 1.2% | 17.0% |
| Bare URL | 0.9% | 9.3% | 1.8% | 0.9% |
| Emoji | 0.2% | 2.1% | 0.5% | 32.1% |

The Indonesian AI side is an extreme formatting outlier: 80.2% bold, 49.1% horizontal rules, 28.3% fill-in placeholders, 17.0% opening wrappers, 32.1% emoji. The English AI side has fewer Markdown tells but 9.3% bare URLs vs 0.9% in human text. These cues alone do not explain the AUC, because the plain model still scores well, but they show how far the generated corpus is from the human corpus in presentation as well as wording.

## Limits

- **Not authorship evidence.** Labels come from dataset construction. Human rows are pre-2022 or curated sources; AI rows are prompted generations, mostly from 2026. The model learns dataset differences. It cannot establish who wrote a text.
- **Genre and source confound is large.** English AI is dominated by LinkedIn (213 test rows) and `ai_raw` (269 test rows), while human English has no LinkedIn counterpart in `data/texts`; 92.6% of AI test rows have no matched human genre. Indonesian AI has only 232 rows total from two Claude models; human Indonesian includes 800 IndoNLU product reviews and old blogs/Wikipedia/Global Voices. Matched slices are small (7 AI news rows, 10 human casual rows) and still compare particular sources and eras.
- **Artefacts and rare-token overfitting.** Indonesian raw top weights are Markdown; English top weights are rare tokens from one or two documents. The plain variant removes layout and Markdown but not placeholders, wrappers, topic or wording.
- **Threshold fragility.** The naive in-sample 95th-percentile cut on training humans fails badly (test FPR 81.4% English raw, 16.1% Indonesian raw). The dev-based cut is small-sample (132 English and 165 Indonesian dev humans) and gives conservative test FPR 3.1%/3.2%, not exactly 5%. Probabilities are not calibrated for deployment, and a new model, genre or human population can move the cut.
- **Benchmark scope.** One 60/40 split, no confidence intervals or significance tests, lambda chosen on dev AUC (Indonesian dev AUC is 1.000), a single fixed learning rate and epoch count. No test of short text, humanised or edited AI, careful prompting, other languages, or adversarial formatting. Duplicate text rows and 37 same-title human/AI keys remain in the corpus.
- **Not a drop-in replacement for the rule.** The rule score exposes findings and quotes; the hashed classifier does not. The classifier also requires retraining and recalibration per language and domain.

## Reproduce

```bash
node experiments/classifier/run.mjs
```

Node 20 built-ins only; no packages, no network. It reads `data/texts/*.jsonl` and the rule script, prints the tables above, and writes `experiments/classifier/results.json`. Expected runtime here is about 3 minutes. The numbers are deterministic; timing is not stored in `results.json`.

## What would change the recommendation

Before using any learned detector, build a held-out benchmark that matches human and AI rows by genre, source type and approximate era; strips formatting, URLs, placeholders and wrappers before scoring; includes careful-prompt AI, humanised AI, edited AI and short texts; calibrates the cut on target-domain humans; and reports false positives with confidence intervals. The rule score plus human review is the safer current tool.
