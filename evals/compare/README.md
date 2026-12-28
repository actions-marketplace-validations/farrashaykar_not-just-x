# Comparison with other skills

The same 24 drafts are edited by not-just-x, by seven other skills and by the model without any skill. A judge then reads all versions of a
draft without knowing who made them. This page fixes the method. It was written before the first full run, and no arm is dropped after it.
The numbers of the 28 December 2026 run are in [RESULTS.md](RESULTS.md); that run used the six peers listed before no-ai-slop was added.

If you maintain one of these skills and think your arm is started wrongly, open an issue. The settings are in [peers.json](peers.json).

## Arms

| Arm | Languages | What it is |
|---|---|---|
| plain | both | the request alone, no skill |
| not-just-x | both | `skills/not-just-x` of this repo |
| [no-ai-slop](https://github.com/petergyang/no-ai-slop) | both | made for English |
| [humanizer](https://github.com/blader/humanizer) | both | made for English |
| [stop-slop](https://github.com/hardikpandya/stop-slop) | both | made for English |
| [anti-slop](https://github.com/miqdadbadjuber/anti-slop) | both | core and copywriting skill |
| [avoid-ai-writing](https://github.com/conorbronsdon/avoid-ai-writing) | both | made for English |
| [humanizer-indonesia](https://github.com/adhiprib/humanizer-indonesia) | Indonesian | made for academic and teaching texts |
| [humanizer-id](https://github.com/apissaj/humanizer-id) | Indonesian | made for academic and professional texts |

`peers.json` pins each skill to a commit and records its version, licence, stars and the place in its own documentation that says how to
start it. All seven use the MIT licence. Their files are downloaded when needed and are not part of this repo.

Five skills are made for English and say so, or show only English. Their Indonesian results show what a user gets who tries them anyway.

## How an arm runs

- The editor is `claude-sonnet-5-6` in Claude Code, started with `claude -p` in a new empty folder.
- The folder holds the draft and, in `.claude/skills/`, the full files of one skill.
- All arms get the same prompt and the same tools: Skill, Read, Write, Edit, Glob and Grep. The skill arms get one more sentence, which names the
  skill. Three of them also get the mode that their own documentation asks for.
- `--setting-sources project` and `--strict-mcp-config` keep out the skills, plugins, settings and servers of the person who starts it.
  Every run reports what it can see, and the script stops if anything else is there. Skills that ship with Claude Code are present in all arms.
- **No arm can run scripts.** This is a real limit for not-just-x, avoid-ai-writing and the two Indonesian skills, which all bring some.
  Allowing them would favour ours: it needs only Node, the Indonesian ones need Python, and we do not run downloaded code without a person watching.
- A run without `result.md` is repeated once. If the file is missing again, the unchanged draft counts as the result, and the table says so.
- A run that breaks off at a usage limit, at an error or after 12 minutes, or that could not load its skill, is unfinished. It is not counted for or against anyone and is done again.

## Tasks

`tasks/` holds 12 drafts per language: two each for content, casual, product, career and academic, one README, and one text by a person that
needs no work. The Indonesian tasks are written for Indonesian situations and are not translations.

- Claude Haiku 5.5, Sonnet 5.6 and Opus 5.6 wrote the drafts from a prompt with a list of facts. The prompt is in each file.
- We kept the first answer to each prompt. We only cut what the model said around the text, such as "Here's a caption for you".
- Seven first drafts were replaced before any run, because their topics came too close to examples in our skill or in `evals/cases/`.
- The human texts come from the part of [data](../../data/README.md) that no rule was tuned on. We chose them by hand for being clean. The Indonesian
  one is a volunteer translation with a few spelling slips, so a small change there is no harm.
- People, companies, products and references in the drafts are invented.

A fact is written as `what it says :: accepted wording | accepted wording`. `avoid` lists what a careless editor might add.

## Measures

1. **Facts.** The share of listed facts that are still there. A search looks for the accepted wordings. For every fact it does not find, a judge has to
   quote the words that carry it. The judge also lists statements that changed and statements that are new. Every quote is checked by the script and
   dropped if it is not in the text. Our own `facts.mjs` is not used.
2. **Quality.** `claude-opus-5-6` gives 1 to 5 points for four things, with the anchors below.
3. **Preference.** In the same reading the judge ranks all versions. Ties are allowed. The table shows the mean rank and, for each pair, how often
   not-just-x was placed higher.
4. **Harm.** The share of words changed in the human text.
5. **Machine habits.** Our own slop score, which is not neutral, because our skill was built with it. Next to it, for English, the number of style words per 100 words
   from the list of [Kobak et al.](https://github.com/berenslab/llm-excess-vocab), which is not ours. For Indonesian we know no such list. Both languages can be
   scored with the open detectors in [evals/detectors](../detectors/README.md).
6. **Effort.** Tokens, list price and seconds.

Intervals are 95% bootstrap intervals over tasks. Twelve tasks per language are few, so most differences between two good arms will be within them.

### Anchors

| Points | Natural | Clear | Fits | Keeps the meaning |
|---|---|---|---|---|
| 5 | Reads as if this writer wrote it with care. Nothing sounds like a template | The point is easy to find, and every sentence is understood at first reading | Tone, length and form are right for this reader, place and request | Says what the draft says, with the same certainty and nothing of use lost |
| 4 | One spot sounds formulaic or slightly stiff | One sentence has to be read twice | One small slip in tone, length or form | One small shade of meaning changed or lost |
| 3 | Several spots sound formulaic, or the edit left habits of its own | The point is there, but the reader has to work for it | Usable, but the tone or form is partly wrong for the place | One useful detail is gone or stated too strongly or too weakly |
| 2 | Most of it sounds like a template | Important parts are hard to follow | The reader would notice that it does not belong there | Several details are gone, new or changed |
| 1 | Sounds machine-made or translated throughout | The reader cannot tell what is meant | Wrong tone or form throughout | Says something else than the draft |

### Keeping the judge blind

- The judge sees the request, the draft and the versions under letters. It sees no names of skills and no messages of the editor.
- Every draft is judged three times: one order, its reverse, and a third mixed order. The report shows how often the readings agree.
- Identical versions are shown once and get the same points.
- The script straightens quotes, removes a code fence around the whole text, cuts labels and change lists before or after it, and turns `[fill in: ...]`
  into `[...]`. The report counts how often it had to cut.
- `judge.mjs --leak` asks the judge to guess which skill made which version. If it guesses much better than chance, the blinding failed, and the report says so.

## Limits

- One run per arm and task. Another run gives another text. The judge is not steady either: in our trial a version that had not changed
  moved three places when two other versions in the same reading were new. Single tasks prove nothing.
- We tried the scripts on two tasks first and saw that not-just-x came third of six and sixth of eight. It repaired drafts line by line where others told them
  again. We changed the skill because of that, so both tasks moved to `practice/` and two new ones took their place. The anchors and the arms did not change.
- `practice/` holds 12 more drafts. We tuned the skill on them with `--set practice`, against the same peers. Their numbers are not a result.
- Drafts, editor and judge are all Claude models. The judge is a larger model than the editor, but it may share its taste. No person has judged the texts.
- The authors of not-just-x chose the tasks and the measures.
- Half the arms work in a language that they were not made for in the Indonesian part.

## Run it

```
node evals/compare/run.mjs --list                 what is done and what is left
node evals/compare/run.mjs --jobs 2               all edits
node evals/compare/judge.mjs --leak               two readings, one fact check and the leak test per task
node evals/compare/report.mjs                     writes RESULTS.md once everything is finished
```

`--tasks en/career,id/` takes a part, `--arms` limits the edits, and `--dir compare-trial` keeps a trial apart. Every command can be stopped and started
again. A changed draft, prompt or pinned commit makes its old runs void. The first start keeps a copy of not-just-x, and the whole comparison uses that copy.
`run.mjs --fresh` takes the current files instead and does the runs of that arm again. If not-just-x is changed because of a result, these tasks are no longer a test, and new ones are needed.

On a machine where OpenCode has a default model (`model` in `~/.config/opencode/opencode.json`), the scripts use that model for both the edit and the
judge, so changing the default model there changes the next run too. The published numbers in [RESULTS.md](RESULTS.md) were made with the Claude Code setup described above.

For the detectors, `node evals/compare/report.mjs --export compare.jsonl` writes the file that `evals/detectors/report.mjs texts` reads.
