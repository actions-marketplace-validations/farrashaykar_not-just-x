# Community feedback and follow-up plan

Public posts and replies about not-just-x were collected on 30 December 2026 ([source notes](../README.md#community-and-feedback)). The maintainer reads criticism and suggestions across platforms, especially X and Threads, and turns the useful ones into tests, rules and docs.

## What readers said

- **Chinese needs depth, not just a label.** The early posts highlighted that Chinese had far fewer rules than English and Indonesian, and that machine habits such as 「不是……而是……」, 「首先/其次/最后」, dashes and officialese openings are common in Chinese drafts.
- **The fact guard is the reason people trust edits.** Readers liked that numbers, dates, names and links are compared instead of "polished". One reply asked to also freeze units, definitions, time windows and vague number words, because 「15 分钟」 turning into 「十几分钟」 can slip past a number-only check.
- **Do not leave placeholders in a finished draft.** If a gap cannot be filled, remove the sentence instead of shipping `[fill in: ...]` to a reader.
- **Do not turn casual speech into officialese.** The most common fear was that removing AI flavor would flatten spoken language into a formal notice.
- **The web chat path cannot run scripts.** Pasting `SKILL.md` into a chat works for editing by eye, but not for `facts.mjs`. An offline playground and a clear note about what runs in chat versus local scripts help.
- **Honesty about detectors is a feature.** "Does not promise a detector pass" made readers more willing to try the tool, not less.
- **Install should stay short.** Two install lines for Claude Code and a copyable skill folder were quoted in almost every thread. Keep that first screen clean.

## Follow-up plan

| Priority | Follow-up | How it lands |
|---|---|---|
| P0 | Chinese depth and stability | Raise Chinese rule coverage toward English and Indonesian, cover the patterns named in feedback (contrast frames, connectors, dashes, officialese, casual particles), add reviewed drafts and behaviour cases, collect a licence-clear Mandarin corpus, then decide the stable label from evidence rather than announcement |
| P0 | Data gaps | Collect licence-clear Indonesian casual and academic/career/code texts, English docs/UI/prompt texts and Mandarin human and machine texts; record licences, provenance, checksums, PII scans and measured evidence |
| P1 | Fact guard for units, time windows and vague quantities | Add tests and checks for unit changes, vague number replacements ("15 minutes" to "a dozen minutes"), scope/time-window changes, and leftover placeholder brackets in a finished edit |
| P1 | Register protection | Keep casual particles, slang and line breaks in edits; add regression cases that reject officialese rewrites of spoken drafts. `references/language/register.md`, behaviour cases and `scripts/register.mjs` (English and Indonesian draft/edit comparison for dropped casual terms, added officialese, pronoun shifts and collapsed line breaks) cover it |
| P1 | Typography and layout guidance | `references/formatting.md` gives font, size, line-height and margin guidance for every medium; `scripts/format.mjs` checks CSS/HTML for font piles, tiny text and cramped margins |
| P1 | Reader-friendly README | Shorter first screen: what it is, install, one example, proof summary, links to deep docs; keep the six translations aligned |
| P1 | Local scripts without a chat | Offline `playground/` for the rule engine and fact guard; note clearly that chat-only Markdown cannot run JavaScript |
| P2 | npm package | `npx not-just-x` and global installs run the same scripts shown in the repo |
| P2 | More beta language packs | Korean, Japanese and French beta packs follow the Chinese gate: references, rules with firing and quiet examples, drafts, behaviour cases, data plan and README in that language |
| P2 | Sponsors | `.github/FUNDING.yml` and a short sponsor note; sponsorship funds data collection, GPU detector runs and language review |

## Non-goals

- No promise that a text passes AI detectors.
- No fake native review: language packs without native review stay labelled beta and list what is missing.
- No engagement bait in the README; the feedback section stays short and links here for detail.
