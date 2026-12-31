# Beta-language peer landscape

Checked 1 January 2027. This page records the search for peer skills in Mandarin (`zh`), Japanese (`ja`), Korean (`ko`) and French (`fr`) before any beta-language comparison is run. Candidates are pinned to a commit and listed in `peers.json` under `beta_candidates`; they are not active comparison arms until the task set for that language exists and the runner supports it.

Search method: `gh search repos` for `chinese humanizer`, `japanese humanizer`, `korean humanizer`, `french humanizer`, `humanizer` and related terms; repository metadata, licence files, trees, READMEs and `SKILL.md` were read for the selected candidates. Stars are the values shown on 1 January 2027 and will drift.

## Accepted candidates (not yet run)

| Language | Candidate | Commit | Version | Licence | Stars | Skill path | Language fit and caveat |
|---|---|---|---|---:|---|---|---|---|
| Mandarin (`zh`) | [LifelongLazyLearner/qu-ai-wei](https://github.com/LifelongLazyLearner/qu-ai-wei) | `ee3ec4b84ec1b3a04e105696e634f67cf2b7ff2e` | 0.12.0 on main; latest release v0.11.0 | MIT | 1,261 | `.` (`SKILL.md` at root, plus `references/` and `agents/openai.yaml`) | Simplified Chinese rewrite and humanizer skill with a pattern catalogue, editing boundaries and examples; install via `npx skills@1.10.1 add https://github.com/LifelongLazyLearner/qu-ai-wei`; explicitly excludes Traditional Chinese and translation |
| Japanese (`ja`) | [geonwoo-jeong/japanese-humanizer](https://github.com/geonwoo-jeong/japanese-humanizer) | `09bb6c69a2f671f6c3223fab093fd023c61d5c84` | 0.1.0 | MIT | 6 | `plugins/japanese-humanizer/skills/japanese-humanizer` | Japanese-specific agent skill with taxonomy, quick rules, revision playbook and an optional Node profiling script; install via `npx skills add geonwoo-jeong/japanese-humanizer` or the Claude Code plugin marketplace; very small adoption, treat as an exploratory peer |
| Korean (`ko`) | [epoko77-ai/im-not-ai](https://github.com/epoko77-ai/im-not-ai) | `2b38e63cbb48ac23d2909bce6d8206e214f90b20` | 2.5.4 | MIT | 7,240 | `skills/humanize-korean` | Korean humanizer with 86 pattern taxonomy, route hints (light/standard/heavy) and lexicon; install via Claude Code plugin marketplace or `git clone` + `./install.sh`; includes Python scripts and deterministic gates, while the comparison harness disallows shell, so verify how well the skill works without its scripts before adding it as an active arm |
| French (`fr`) | [kofekod23/french-humanizer](https://github.com/kofekod23/french-humanizer) | `6e0913b227639d1c89c450f1a92ed20cee7e336c` | v0.6.0 | MIT (LICENSE text; GitHub API license field reports "Other" because of the adaptation notice) | 2 | `.` (`SKILL.md` at root, plus `references/` and `scripts/`) | French adaptation of `blader/humanizer` with 42 register profiles, French-specific patterns, examples and optional Python scan/clean scripts; install by cloning into `~/.claude/skills/french-humanizer` and invoking `/french-humanizer` or asking in plain French; very small adoption, treat as an exploratory peer |

All four candidates are complete skill folders with a `SKILL.md` and references or scripts. None has been scored in `evals/compare` yet. The runner now loads 12 native Mandarin tasks (`tasks/zh/`) and has a Chinese prompt branch; those drafts are hand-authored planning fixtures, and the full Mandarin comparison run has not been executed yet, so no Mandarin result is published. Japanese, Korean and French tasks and prompt branches do not exist yet.

## Screened and rejected candidates

| Language | Candidate | Licence check | Decision and reason |
|---|---|---|---|
| Mandarin (`zh`) | [non-convex/chinese-humanizer](https://github.com/non-convex/chinese-humanizer) | No licence detected in repository metadata | Rejected: licence is not clear |
| Mandarin (`zh`) | [redbaronyyyyy-eng/humanizer-zh-academic](https://github.com/redbaronyyyyy-eng/humanizer-zh-academic) | MIT | Rejected for general comparison: academic writing only; may be useful later as an academic specialist |
| Mandarin (`zh`) | [Frio99/humanizer-zh-editor](https://github.com/Frio99/humanizer-zh-editor) | MIT | Alternate, not selected: small adoption (1 star) and editor-style scope; keep as backup |
| Japanese (`ja`) | [kalt-sit/japanese-humanizer-skill](https://github.com/kalt-sit/japanese-humanizer-skill) | MIT | Alternate, not selected: 0 stars, less evidence of use |
| Japanese (`ja`) | [Tarachineno/japanese-humanizer](https://github.com/Tarachineno/japanese-humanizer) | MIT | Alternate, not selected: 0 stars and a narrower Chinese-LLM artifact focus |
| Korean (`ko`) | [dotoridot/korean-humanizer](https://github.com/dotoridot/korean-humanizer) | MIT | Alternate, not selected: smaller adoption (26 stars) than `im-not-ai` |
| Korean (`ko`) | [clicksye/humanizer-ko](https://github.com/clicksye/humanizer-ko) | Other | Rejected: licence field is not a recognised permissive licence |
| Korean (`ko`) | [ptec07/humanize-korean](https://github.com/ptec07/humanize-korean) | No licence detected | Rejected: licence is not clear |
| French (`fr`) | No second permissively licensed French skill found in the searched results | - | French remains a one-candidate language; check again before building the French task set |

## What comes next

- The 12 Mandarin tasks and Chinese prompt branch are ready; run the first recorded Mandarin comparison within the model budget, or record the run as blocked without publishing pass rates. Replace the hand-authored Mandarin drafts with generated or reviewed drafts before treating a result as comparable to the English/Indonesian run.
- Write 12 native-language tasks and a prompt branch for Japanese, Korean and French next; never translate the English or Indonesian drafts.
- Re-check each candidate's `SKILL.md` behaviour without shell access before making it an active arm, especially `im-not-ai` and `french-humanizer`, which ship optional scripts, and decide whether `qu-ai-wei` becomes an active Mandarin arm.
- Compare against the plain prompt baseline where a peer fails to load or is found to be a poor language fit; record sample sizes, judge limits and same-model bias in `RESULTS.md`.
