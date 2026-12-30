# Texts

These texts are used to choose and to test the rules. They are here so that anyone can check our numbers, try a new rule or add a language.

One JSON object per line: `id`, `lang` (`en` or `id`), `label` (`human` or `ai`), `genre`, `model`, `licence`, `ref` or `credit` for the source, and `text`.

| Folder | What it holds | In git |
|---|---|---|
| `texts/` | Texts whose licence allows passing them on | yes |
| `cache/` | Texts we may read and count but not pass on. `node tools/fetch-data.mjs` downloads them | no |

## Sources

| File | Texts | Licence | Where from |
|---|---|---|---|
| `wasit-en` | English, human and machine, many genres | Per line: CC-BY-4.0, CC0, public domain, MIT and others | [WasItAIGenerated benchmark](https://huggingface.co/datasets/wasitaigeneratedcom/ai-detector-benchmark-2026-09) |
| `slopbench-en` | English, human | Per line, with credit | [SlopBench](https://huggingface.co/datasets/sloptotal/slopbench) |
| `humanizerbench-en` | English, machine | CC-BY-4.0 | [HumanizerBench](https://huggingface.co/datasets/HumanizerBench/humanizerbench) |
| `posts-en` | LinkedIn posts, machine half | CC-BY-4.0 | [slop-detect-dataset-v6](https://huggingface.co/datasets/VoightKampffLabs/slop-detect-dataset-v6). The human half is only measured |
| `globalvoices-id` | Indonesian journalism before November 2022 | CC-BY-3.0 | [Global Voices bahasa Indonesia](https://id.globalvoices.org), link per line |
| `wiki-id` | Featured and good articles as they stood on 31 October 2022 | CC-BY-SA-4.0 | [Indonesian Wikipedia](https://id.wikipedia.org), revision per line |
| `talk-id` | Discussions among editors, up to 2021 | CC-BY-SA-4.0 | Archives of Warung Kopi, Indonesian Wikipedia, revision per line |
| `talk-id-recent` | 343 recent discussions among editors, 2022 to 2026 | CC-BY-SA-4.0 | Bahasa, Teknis and Lain-lain archives of Warung Kopi, Indonesian Wikipedia; signatures, pings, handles, policy disputes and sensitive topics filtered out; revision per line |
| `casual-id-human` | Casual Indonesian blog posts, 2005 to 2012 | Per line: CC-BY-3.0, CC-BY-4.0, CC-BY-SA-2.5, CC-BY-SA-4.0 | Five personal blogs, credit and link per line. The licences were read in the archived pages of February 2016 |
| `generated-id` | Indonesian, machine, eight genres | CC0-1.0 | Our prompts in `prompts-id.json`, `node tools/generate.mjs` |
| `casual-generated` | Casual posts, reviews and messages in both languages, machine | CC0-1.0 | Our prompts in `prompts-casual.json` |
| `indonlu-id` | Indonesian human reviews: 320 restaurant/place, 240 hotel, 240 car | MIT | [IndoNLU](https://github.com/IndoNLP/indonlu) SmSA, HoASA and CASA; credit and link per line. Curated by `tools/curate-indonlu.mjs`; links, handles, contact details, emoji, politics and personal topics are filtered out |
| `karya-id-spoken` | 29 Indonesian human spoken transcripts | CC-BY-4.0 | [Karya Bahasa Indonesia Spontaneous Speech](https://www.karya.in/data-catalogue/2) public 50-clip sample; `social-curate.mjs` plus manual audit, speaker IDs and audio removed, Javanese-only and health/inaudible rows dropped. Read the caveats below |
| `arena-id`, `news-id` (cache) | Indonesian chat answers and news | Measured only | [Arena](https://huggingface.co/datasets/lmarena-ai/arena-human-preference-140k), [COLING 2025 task](https://huggingface.co/datasets/Jinyan1/COLING_2025_MGT_multingual) |
| `casual-id-human` (cache) | 820 casual Indonesian blog pages | Measured only | Common Crawl, February 2016, found through C4Corpus |

The MIT licence of this repository covers the code and the skill. **Each text keeps its own licence.** If you pass on the CC-BY-SA texts, keep the credit
and the same licence. Did we label something wrong, or is a text yours and you want it gone? Open an issue and we remove it.

Markup, signatures and link targets were stripped, and long texts were cut at a sentence end after about 450 words. Email addresses and phone
numbers were masked. The casual blog posts were also cut to about 220 words, and we removed links, handles and one first name.
`data/CHECKSUMS.sha256` hashes every tracked file here (`node tools/checksums.mjs` checks it, `--write` rewrites it after an intended data change),
and `tests/data.test.mjs` scans every `text` field for email addresses and phone numbers other than the `name@example.com` and `000-0000` placeholders.

## What is missing

- **Casual Indonesian by people, from the last ten years.** We may share 16 blog posts by 5 writers, none newer than 2012, and only count 820 more.
  Threads, captions and chats with a clear licence are hard to find. Recent discussion prose is in `talk-id-recent` (343 comments from 2022 to 2026), but those are Wikipedia technical and language discussions, not everyday casual writing. Do you have some of your own? See below.
- **Spoken Indonesian is only a small supplement.** `karya-id-spoken` has 29 verbatim picture-description transcripts: disfluent speech, not
  typed posts, and the public sample has no recording dates. It does not close the written casual gap.
- **Human texts in Indonesian for academic, career and code.** Product and service reviews are now covered by `indonlu-id` (800 texts), but the
  machine side has academic, career and code texts that have no human counterpart yet. False alarms in those genres are therefore unknown.
- **Social media texts.** We do not yet have a shareable social-media set with consent and a clear licence. Use the `social-data-curator` subagent
  and `tools/social-curate.mjs` to collect and filter one; see [docs/DATASETS.md](../docs/DATASETS.md).
- **Mandarin Chinese texts.** Rules and a reference exist, but no human or machine corpus yet; rule weights for Chinese still use defaults.
- **Newer habits.** Models change. The newest machine texts here are from December 2026.

## Adding texts

1. Use texts that people wrote before November 2022, or whose author you know, and that carry a licence you can link to.
2. Remove private data. No emails, chats or application letters of real people without their consent.
3. Add a source to `tools/fetch-data.mjs`, or a `.jsonl` file with the fields above, and name it in the table.
4. Run `node tools/measure.mjs --write` and look at what changed in `docs/evidence.md`.
