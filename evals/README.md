# Evaluation

An anti-slop or humanizer skill can do harm quietly. It can drop a "maybe", invent a customer, or flatten a person's voice, and the text still looks
better. So every change is checked for that first, and for style second. Everything is counted per language, and both languages have to reach the
same bar.

| Question | Where | Judged by |
|---|---|---|
| Does each rule fire where it should, and stay silent where it should? | `tests/`, runs on every push | code |
| How often does a rule fire on people, and how often on machines? | `tools/measure.mjs`, results in [docs/evidence.md](../docs/evidence.md) | code |
| Does the skill start when it should, and stay out when it should not? 10 prompts each | `cases/trigger.mjs` | code |
| Does it follow the task, keep facts and hedges, match a voice, leave good text alone, cope with hard input? 46 cases | `cases/behaviour.mjs` | code and a model |
| Do the scripts run on real files in Claude Code? | `scripts.mjs` | code |
| Is the result better than no skill, and than seven other skills? | [compare/](compare/README.md) | a model that does not know who wrote what |
| How do texts score on AI detectors, before and after? | [detectors/](detectors/README.md) | seven open detectors |

## Run it

```
node --test tests/*.test.mjs                                 no model, a few seconds
node evals/run.mjs --set trigger --runs 1                    OpenCode default model when one is set in opencode.json
node evals/run.mjs --set behaviour --lang id --runs 1
node evals/run.mjs --runner claude --set trigger             the Claude Code `claude plugin eval` path
node evals/run.mjs --model coding-portal/qwen3.8-max --judge coding-portal/qwen3.8-max --name qwen-trigger --set trigger --runs 1
node evals/summary.mjs evals/results/latest.json --answers   what failed, and what the skill wrote
node evals/summary.mjs evals/results/latest.json --against evals/baseline.json
node evals/scripts.mjs
```

When `~/.config/opencode/opencode.json` has a default `model`, the runner starts each case with `opencode run` in a temp folder that holds only
the skill, and grades the answer with deterministic regex checks plus a judge that uses the same default model. No Claude Code quota is used.
`--model` and `--judge` override the pair for a model comparison, `--name` keeps each matrix in its own result file, and `--no-baseline` skips the
run without the skill. Any model selector that OpenCode can authenticate works, including `coding-portal/...`, `mecutinai/...` and OpenRouter models
such as `openrouter/<vendor>/<model>:free` once OpenRouter is connected in OpenCode. Finished runs are saved in `evals/results/<name>.json`; start
the same command again after a rate limit and it continues. `--runner claude` keeps the older `claude plugin eval` path.

`--against` compares with the last accepted version and fails if a check that used to pass got worse. After a change you are happy with, `--save
evals/baseline.json` moves the bar.

## How to read the numbers

- **A run that broke off proves nothing.** It is counted as unfinished, never as passed. The summary then says that it must not be quoted.
- **Three runs are few.** One failure in three can be chance. We look at what the answer says before we change the skill.
- **We wrote the cases.** They show that known mistakes do not come back. They do not show how the skill does on your text.
- **The judge is a model** of the same family as the writer. It votes three times on each question. It can share the writer's blind spots.
- **Not tested yet:** agents other than Claude Code, models from other companies, and readers who are people.

## Practice and test are kept apart

`compare/practice/` holds drafts we read while we improve the skill. `compare/tasks/` is for the final comparison only. If someone tunes the skill on a
test task, that task moves to practice and a new one takes its place. Rules follow the same idea: weights are chosen on 60% of the texts and reported on the rest.
