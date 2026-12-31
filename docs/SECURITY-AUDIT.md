# ClawHub security audit follow-up

Checked 1 January 2027 against the ClawHub security audit for `farrashaykar/not-just-x`: https://clawhub.ai/farrashaykar/skills/not-just-x/security-audit

The first audit page reviewed (version 1.0.2, 30 December 2026) listed 18 findings. The latest published version 1.0.3 (audit 31 December 2026, 20:04 UTC) lists 23 findings: the same concerns plus a pasted-draft retention finding and a Japanese politeness finding, and it splits the incomplete-file finding into six rows. This page records the follow-up for all 23 rows. It is an internal checklist, not a certification or an independent audit. The ClawHub page changes only after a new skill version is published and rescanned.

## Summary

- Real issues fixed: pasted-draft retention guidance, Japanese politeness edge case, generic routing aliases, career notes retention guidance, Mandarin caveat handling, folder-local updates, and disclosure of optional network and maintenance behaviour.
- Ambiguous scanner matches removed: the illustrative code examples that looked like warehouse data submission now use a local report writer and are labelled documentation-only.
- Incomplete inspection reduced: `SKILL.md` is now 198 lines, with the long CLI list and second-pass checklist moved to `references/cli.md` and `references/revision.md`.
- Expected capabilities documented: `paper.mjs --lookup` sends only validated DOI strings to three public registry hosts; `update.mjs` checks GitHub and, only with `--apply`, replaces files in this skill folder.
- No credentials, environment variables or user text are sent by any editing or scoring script.

## Finding by finding (latest audit, version 1.0.3)

| # | Severity | Audit finding | Status | Change and evidence |
|---|---|---|---|---|
| 1 | High | Updater fetches releases and changes installed code beyond the text-editing purpose | Fixed and disclosed | `SKILL.md` and `references/cli.md` now state that only two optional commands use the network and that nothing runs automatically. `allowed-tools` is declared in frontmatter. `update.mjs` still requires explicit `--apply`. |
| 2 | High | Batched data submission in a documentation snippet | Removed / false positive | `references/mediums/code/comments.md` now uses a local CSV report writer, `write_rows`, and is labelled "Documentation example only; the skill never executes this snippet." |
| 3 | High | Data submission and request pacing in a snippet | Removed / false positive | The `post(...)` and "warehouse API" wording was removed from the code references. No skill script runs these snippets. |
| 4 | High | Data-transfer behaviour in a code-comments reference | Removed / false positive | Both `references/mediums/code/comments.md` and `references/mediums/code/core.md` use the local report example and documentation-only label. |
| 5 | High | Incomplete inspection of `SKILL.md` near line 208 | Fixed | Long CLI and guard descriptions moved out of `SKILL.md` into `references/cli.md`; the file is 198 lines and both new references are listed in `manifest.json`. |
| 6 | High | Incomplete inspection of `SKILL.md` near line 210 (alt text) | Fixed | The same restructure removes the long script list from `SKILL.md`; details live in `references/cli.md`. |
| 7 | High | Incomplete inspection of `SKILL.md` near line 210 (paper) | Fixed | The same restructure removes the long script list from `SKILL.md`. |
| 8 | High | Incomplete inspection of `SKILL.md` near line 210 (register) | Fixed | The same restructure removes the long script list from `SKILL.md`. |
| 9 | High | Incomplete inspection of `SKILL.md` near line 210 (SEO/slides) | Fixed | The same restructure removes the long script list from `SKILL.md`. |
| 10 | High | Incomplete inspection of `SKILL.md` near line 210 (tail of file) | Fixed | The second-pass edit checklist moved to `references/revision.md`; `SKILL.md` stays at 198 lines. |
| 11 | Medium | No tool scope declared while network capability exists | Fixed | Frontmatter now declares `allowed-tools: Read, Write, Edit, Glob, Grep, Bash(node:*)`. Network use is limited to opt-in `paper.mjs --lookup` and `update.mjs`; no environment variables are used. |
| 12 | Medium | Pasted drafts are saved to disk without a privacy or retention warning | Fixed | `references/cli.md` now requires a private temporary folder outside the project, repository and cloud sync, owner-only permissions where supported, saving only the two versions needed and deleting both after the check. `check.mjs --start` already uses directory mode `0700` and file mode `0600` where supported, removes copies older than one day on later runs, and its header now says so. `SECURITY.md` records the same rule. |
| 13 | Medium | Unbounded output | Documented / false positive | No script loops, watches or generates background output. `references/cli.md` states that each command reads only passed files, prints one bounded report per input and exits, and suggests job timeouts and input caps. |
| 14 | Medium | Everyday aliases (`price`, `plan`, `support`, `refund`, `summary`, `explanation`) route unrelated requests | Fixed | Generic bare aliases were removed from `manifest.json`; more specific phrases replace them, and `tests/route.test.mjs` asserts none of the six generic aliases remain. |
| 15 | Medium | Career guidance said to put everything in `notes.md` | Fixed | `references/mediums/career/core.md` now requires a private temporary file outside the project and version control, `--redact` for the fact check, and deletion afterwards; sensitive personal data must not be copied into a persistent file. |
| 16 | Medium | Autonomous decision making in metric definitions | Clarified / false positive | The text already told the model to ask instead of inventing. `references/mediums/data/metrics-dictionary.md` now also says the medium is a text edit only and must not change data, run queries or alter formulas. |
| 17 | Medium | Japanese pack flags ordinary politeness by itself | Fixed | `rules/ja.mjs` `ja-formal-pile` now uses a `measure` that flags only report-style phrases, double politeness, or two formal markers in one sentence; single conventional requests such as `ご確認いただければ幸いです` and `ご確認のほどよろしくお願いいたします` are listed as fine and stay untouched. `references/language/japanese.md` says to keep a single ordinary request. |
| 18 | Medium | Mandarin disclaimer rule could delete substantive caveats | Fixed | `rules/zh.mjs` now matches only generic boilerplate sign-offs. `references/language/chinese.md` states that real limits, risk warnings, legal/medical/financial notes, capability limits and AI-use disclosures stay. `tests/zh.test.mjs` checks substantive caveats stay quiet. |
| 19 | Medium | External transmission in `paper.mjs` lookup | Expected, tightened | `paper.mjs --lookup` is opt-in and sends only DOI strings to `doi.org`, `api.crossref.org` and `api.datacite.org`, with 15-second timeouts, 250 ms spacing and redirects disabled. DOI format and host allowlist are checked before fetch. `tests/paper.test.mjs` covers rejection of non-DOI input before any request. |
| 20 | Medium | Second external transmission match in `paper.mjs` | Expected, tightened | Same as above. The draft text never leaves the machine; without `--lookup`, `paper.mjs` is fully offline. |
| 21 | Medium | External transmission in `update.mjs` GitHub version check | Expected, disclosed | `update.mjs` contacts GitHub with no user data and only checks versions unless `--apply` is passed. `SECURITY.md`, `SKILL.md` and `references/cli.md` document this. |
| 22 | Medium | Remote self-update and installed-code replacement | Disclosed and hardened | `--apply` is explicit, verifies the release `VERSION` matches the checked version, refuses symlinks and unsafe paths, and syncs only the skill folder. It is described as optional maintenance, not part of text editing. |
| 23 | Medium | Git branch pulled the containing repository instead of the skill folder | Fixed | The `git pull` update path was removed from `update.mjs`. Every `--apply` downloads the exact checked release and syncs only the installed skill folder; it never runs git or edits parent folders. |

The version 1.0.2 audit additionally listed an output-writer finding for `repro.mjs --out` that was not repeated in 1.0.3; it is fixed as well: `repro.mjs` resolves path, real path and device/inode before writing and refuses any `--out` that matches an input file, including hard links. `tests/repro.test.mjs` verifies the refusal and unchanged inputs.

## Verification

- `npm test` covers the new guards, alias checks, link/manifest checks and documentation drift; the suite has 410 tests.
- `node tools/lint.mjs`, `node tools/links.mjs`, `node tools/visuals.mjs --check`, `node tools/checksums.mjs` and `node tools/build-playground.mjs --check` run with the rest of the repository gates.
- `node skills/not-just-x/scripts/repro.mjs before.md after.md --out before.md` exits 1 with `--out cannot overwrite an input file` and leaves the draft unchanged.
- `node skills/not-just-x/scripts/update.mjs --version` stays local; `--apply` is only used with an explicit release target.

## Remaining limits

- Automated scanners can still flag the two expected network tools and the optional updater; those are now declared, documented and limited.
- This follow-up is not an independent security audit or a guarantee. See [SECURITY.md](../SECURITY.md) for vulnerability reporting and the security model.
- A fresh ClawHub scan requires publishing the updated skill folder as a new ClawHub version.
