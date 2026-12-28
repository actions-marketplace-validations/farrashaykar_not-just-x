# not-just-x

A writing skill for AI agents, in English and Indonesian. It finds the sentences that sound machine-made, says why, and rewrites them without
touching the facts. The name comes from the sentence every model loves: "It's not just X, it's Y."

> **Before:** Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real
> value of listening to your audience. Most creators skip this step. Don't be most creators.
>
> **After:** Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

The gap at the end is on purpose. The draft does not say what the audience told them, so the skill asks instead of making it up.

## What it does

- **Marks** the sentences worth fixing and gives a reason for each, without changing the text
- **Scores** a text from 0 to 100 by the habits it contains. Every point can be traced to a sentence
- **Edits and writes** for five domains: content, product, career, academic, code
- **Guards facts:** compares numbers, names, dates, quotes, links, citations and hedges before and after
- **Matches a voice** from two or three samples of someone's own writing
- **Keeps the register.** Casual text stays casual. "Gue", "nggak" and mixed Indonesian and English are not mistakes
- **Checks papers:** citations against the reference list, p-values, percentages and, if you ask for it, DOIs and retractions

## Install

In Claude Code:

```
claude plugin marketplace add farrashaykar/not-just-x
claude plugin install not-just-x@not-just-x
```

For other agents that read skills, copy the folder `skills/not-just-x` to the place where your agent keeps them. The scripts need Node 20 or newer
and no packages. Without Node the skill still works from its reference files.

Then ask in your own words:

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
```

## Use the scripts alone

```
node skills/not-just-x/scripts/check.mjs draft.md                    score and findings
node skills/not-just-x/scripts/check.mjs before.md after.md          what got better, and which facts moved
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
```

Everything runs on your computer. Only `--lookup` uses the network, and it sends nothing but the DOIs.

## How well it works

The comparison on 24 held-out drafts (12 English, 12 Indonesian) had a plain prompt, not-just-x and the other writing skills (four more in
English, six in Indonesian) edit the same draft, and a judge that did not know which version came from which arm ranked every version twice.
On the 28 December 2026 run (editor `claude-sonnet-5-6`, judge `claude-opus-5-6`):

- **Facts:** 100% of listed facts kept in both languages; 0.0 statements added per text; 0.1 changed statements per text in English and
  0.0 in Indonesian.
- **English** (6 arms): mean rank 3.6, fourth; strength in clarity (4.9/5) and meaning (4.8/5), weaker in fitting the request (4.5/5)
  and sounding natural (3.9/5). Anti-slop ranked first (2.8).
- **Indonesian** (8 arms): mean rank 4.5, fifth; strength in meaning (5.0/5) and clarity (4.8/5), weaker in sounding natural (3.8/5) and
  fitting the request (4.3/5). Avoid-ai-writing ranked first (3.7).
- **Detectors** (English, 12 pairs per arm): not-just-x lowered the share above threshold on desklib (41.7% to 25.0%), tropa-mini
  (50.0% to 41.7%) and greyscope (91.7% to 83.3%); vanguard was 83.3% before and after. No Indonesian detector reached the bar for a
  before/after table.

The full tables, intervals and the judge's reasons are in [evals/compare/RESULTS.md](evals/compare/RESULTS.md). Rule evidence is in
[docs/evidence.md](docs/evidence.md), and the detector benchmark in [evals/detectors/README.md](evals/detectors/README.md).

## What it cannot do

- **It does not prove who wrote a text.** The score counts habits. People have some of these habits, and careful machine text has few. Do not use it
  to accuse a student or an applicant.
- **It does not promise to pass an AI detector.** We test on detectors and publish what we find, but we do not tune the skill to them.
- **It does not know your story.** Where a detail is missing, it asks or leaves a gap. Thin notes give a short text.
- **It does not replace your reading.** Compare the facts yourself before something important goes out.
- **It is less proven in casual text.** We have few human-written casual texts with a licence that lets us share them. [data/](data/README.md) lists what is missing.

If your school or journal asks you to say that you used AI, say so. The skill never removes such a note.

## In this repository

| Folder | What is in it |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | the skill: instructions, reference files per language and domain, rules, scripts |
| [data](data/README.md) | human and machine texts in both languages, with the licence of each source, and how to add more |
| [docs/evidence.md](docs/evidence.md) | how often each rule fires on people and on machines |
| [evals](evals/README.md) | every test, how to run it, and the comparison with six other skills |
| [tests](tests) | checks without a model. Every rule carries its own examples, which are tests at the same time |

## Change a rule

1. Edit `skills/not-just-x/rules/en.mjs`, `id.mjs` or `shared.mjs`. Give the rule examples that it must catch and texts that it must leave alone.
2. Run `node --test tests/*.test.mjs`.
3. Run `node tools/measure.mjs` and see how often it fires on people. A rule that hits people as often as machines gets no weight.

Reports of false alarms help most: the sentence, and why it is fine.

## Licence and credits

The code and the instructions are under the [MIT licence](LICENSE). Texts in `data/` keep the licence of their source. [CREDITS.md](CREDITS.md) names the
skills, papers and data sets that this work learned from.
