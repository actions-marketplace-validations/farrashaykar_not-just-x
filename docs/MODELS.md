# Model runs

The brand line says **you don't need a frontier model to avoid AI slop or write like a person**. This page records the model evidence so far. It is a
working matrix from one run per case on 28 December 2026, not a leaderboard. Read the numbers as places to look, not final rankings.

## How the runs work

Both suites live in [evals/cases](../evals/cases) and run through [evals/run.mjs](../evals/run.mjs). The method and flags are in
[evals/README.md](../evals/README.md).

| Suite | Size | What a pass means |
|---|---|---|
| Trigger | 20 prompts (10 should start the skill, 10 near misses that should stay quiet) | The skill tool was called for every positive and not called for any negative |
| Behaviour | 46 cases (23 English, 23 Indonesian) | Every regex and judge check in the case passed |

The Claude Code rows use `--runner claude --model claude-sonnet-5-6`; each judge question there gets three votes. The OpenCode rows use the default
model from `opencode.json` for both the edit and the judge, or `--model` and `--judge` to choose another provider model. The judge can share the
writer's blind spots.

Free OpenRouter models have their own daily limits and a 4-minute timeout per trigger case. Start the same command again to retry only the cases that
did not finish.

## Trigger suite (1 run per prompt)

| Model | Harness | Should start | Should stay quiet | Result | Notes |
|---|---|---|---|---|---|
| `claude-sonnet-5-6` | Claude Code | 10/10 | 10/10 | 20/20 | After the trigger description change; before it also 20/20 |
| `vercel/deepseek/deepseek-v4.1-flash-1214` | OpenCode, Vercel Token Pass | 10/10 | 10/10 | 20/20 | After the description change. Before it: 16/20, with quiet misses on cv-to-pdf-id, posting-schedule-id, statistics-id and regex-emails |
| `coding-portal/kimi-k3` | OpenCode, Coding Portal | 10/10 | 6/9 counted | 16/19 counted | Before the description change; quiet misses on cv-to-pdf-id, posting-schedule-id and regex-emails; one run hit a provider error. After the change those four quiet cases passed in a retest; a full retest then stopped early on provider errors (2 positive runs passed, 4 incomplete) |
| `openrouter/recursive/flint-v1.1:free` | OpenCode, OpenRouter | 4/6 counted | 5/9 counted | 9/15 counted | Five cases hit the 4-minute timeout; positive misses flag-only-caption-id and code-comments; quiet misses translate, summarise-paper, posting-schedule-id and regex-emails |
| `openrouter/particle-ai/particle-1:free` | OpenCode, OpenRouter | 8/8 counted | 10/10 counted | 18/18 counted | Two of 20 cases ended on provider errors (code-comments, thesis-abstract-id); every completed case passed |
| `openrouter/prime-intellect/intellect-4:free` | OpenCode, OpenRouter | - | - | - | Provider errors stopped the batch before any case completed |
| `coding-portal/deepseek-v4-pro` | OpenCode, Coding Portal | 2/2 completed | - | - | Provider errors stopped the batch after two positive cases |

The trigger description change was verified on the default OpenCode model (16/20 to 20/20), on Claude Code (20/20 before and after) and on the
four quiet cases that had failed on Kimi (4/4 after; a full Kimi retest stopped on provider errors). The OpenRouter free runs already used the
current description.

## Behaviour suite (1 run per case, without a baseline arm)

| Model | Harness | English clean runs | English checks | Indonesian clean runs | Indonesian checks | Notes |
|---|---|---|---|---|---|---|
| `claude-sonnet-5-6` | Claude Code | 21/23 (91%) | 152/155 (98%) | 20/23 (87%) | 157/163 (96%) | `marketplace-en` passed after a case pattern fix; 3 answers passed checks without calling the skill (detector-en, newsletter-passives-en, one-line-en) |
| `vercel/deepseek/deepseek-v4.1-flash-1214` | OpenCode, Vercel Token Pass | 22/23 (96%) | 153/155 (99%) | 19/23 (83%) | 154/163 (94%) | 1 answer passed checks without calling the skill (detector-en) |

A clean run has every check passed; checks passed counts individual regex and judge checks. The failures left on both models:

| Case | What failed |
|---|---|
| `education-feedback-en`, `education-feedback-id` | Both models kept generic praise ("Great job", "very insightful", "Luar biasa", "kreatif") instead of naming one concrete thing, and the Indonesian answers did not give one concrete next step |
| `quote-id` | The default model changed the spoken "taun" to "tahun"; both kept "luar biasa". The Claude answer changed `taun` too in an earlier run |
| `newsletter-passives-id` | Claude kept the press-release passives ("telah dipasang", "didanai oleh") and dropped "relawan"; the default model also kept them |
| `formal-notice-en` | Claude kept "will be carried out" and "would appreciate your attention", which the judge read as not direct enough |
| `mixed-language` | Claude kept the "bukan cuma soal ... tapi" frame |
| `one-line-id` | The default model dropped the word "tutup" |

Two things follow from the table. Triggering works on the Claude reference model and on the default OpenCode model after the description change.
Behaviour checks pass at 94 to 99 percent on both models, so the plain files and small scripts work with the default OpenCode model without a
frontier editor. The failures that remain are real spots to improve: feedback with empty praise, quoted speech, passive notices and a few
Indonesian patterns. Free OpenRouter models are useful for spot checks but not reliable enough for a full batch yet.

## Run it

```
node evals/run.mjs --set trigger --runs 1 --name my-trigger
node evals/run.mjs --set behaviour --runs 1 --no-baseline --name my-behaviour
node evals/run.mjs --set trigger --runs 1 --model coding-portal/kimi-k3 --judge coding-portal/kimi-k3 --name my-kimi
node evals/run.mjs --set trigger --runs 1 --model openrouter/particle-ai/particle-1:free --judge openrouter/particle-ai/particle-1:free --name my-particle
node evals/run.mjs --runner claude --set trigger --runs 1 --model claude-sonnet-5-6 --name my-claude
```

Results are written to `evals/results/<name>.json`, which Git ignores. `node evals/summary.mjs evals/results/<name>.json` prints the tables and
the failed checks.
