# Evidence for the rules and the score

Written by `node tools/measure.mjs --write`. Do not edit by hand. The texts are described in [data/README.md](../data/README.md).

How to read this:

- The score counts habits of machine text. It does not say who wrote a text. People write some of these habits too, and good machine text has few of them.
- The weights were chosen on 60% of the texts. The tables with thresholds use only the other 40%.
- The ratio says how much more often a rule fires in machine texts than in human texts. Below 1 the habit is more common in human text, and the rule then
  weighs nothing. It is still shown as a cliché if it makes a text worse for the reader.
- Rows by genre use all texts, so they are slightly flattering. Small groups are noisy.
- Machine texts here come from many models and simple prompts. A text that was prompted or edited with care will score lower.

## English: 2596 human and 1602 machine texts

On the 1641 texts kept apart: AUC 0.796.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 53 | 6.1% | 50.8% |
| 10.0% of the human training texts | 39 | 9.2% | 58.0% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| leftover-placeholder | 0.0% | 2.6% | 134.5 (8.3-2184.5) | 0.99 |
| en-title-case-headings | 0.0% | 1.7% | 83.0 (5.1-1359.9) | 0.78 |
| bold-label-bullets | 0.0% | 1.1% | 56.7 (3.4-942.3) | 0.59 |
| en-formula-ending | 0.0% | 2.3% | 40.5 (7.9-206.9) | 0.52 |
| en-by-doing | 0.0% | 0.7% | 37.3 (2.2-631.9) | 0.08 |
| en-connectors | 0.1% | 3.3% | 31.1 (8.8-110.5) | 0.82 |
| en-template-heading | 0.0% | 0.3% | too rare | default |
| bold-title | 0.0% | 1.3% | 15.9 (0.9-275.6) | 0.38 |
| en-post-lesson | 0.5% | 9.1% | 15.7 (5.4-45.8) | 1.32 |
| en-fancy-is | 0.0% | 0.2% | too rare | default |
| en-false-balance | 0.0% | 0.2% | too rare | default |
| en-post-most-people | 0.8% | 12.3% | 13.6 (5.8-31.9) | 1.31 |
| hashtag-pile | 0.0% | 0.2% | too rare | default |
| en-report-words | 1.8% | 18.4% | 10.0 (7.4-13.6) | 0.98 |
| en-contrast-frame | 1.0% | 9.5% | 9.7 (6.4-14.7) | 1.33 |
| en-post-insight | 0.4% | 3.9% | 9.6 (5.0-18.5) | 0.94 |
| en-no-tradeoff | 0.1% | 1.3% | 9.3 (3.0-28.6) | 0.52 |
| en-chat-wrapper | 0.0% | 0.5% | 9.2 (1.6-52.0) | 0.77 |
| en-importance-claim | 0.5% | 4.7% | 9.2 (5.2-16.3) | 0.87 |
| en-contrast-tail | 0.7% | 6.5% | 8.7 (5.4-14.0) | 0.79 |
| en-plain-adjectives | 1.6% | 11.5% | 7.1 (5.1-9.8) | 1.30 |
| en-self-answer | 0.0% | 0.3% | too rare | default |
| en-post-if-you | 3.7% | 20.0% | 5.4 (3.5-8.3) | 1.34 |
| en-noun-pile | 2.4% | 12.6% | 5.2 (3.9-7.0) | 1.00 |
| en-staged-reveal | 0.6% | 3.1% | 5.2 (2.9-9.1) | 0.71 |
| triads | 2.8% | 13.7% | 4.8 (3.7-6.3) | 0.78 |
| en-inflated-business | 2.3% | 9.9% | 4.4 (3.2-5.9) | 0.53 |
| en-participle-tail | 3.2% | 14.2% | 4.4 (3.4-5.6) | 0.84 |
| en-honestly-beat | 0.2% | 0.8% | 4.3 (1.5-12.6) | 0.61 |
| even-rhythm | 4.2% | 15.5% | 3.7 (3.0-4.6) | 0.73 |
| en-held-back | 0.3% | 1.3% | 3.7 (1.7-7.8) | 0.45 |
| en-inflated-words | 3.2% | 9.9% | 3.1 (2.4-4.0) | 0.37 |
| en-colon-turn | 0.8% | 1.9% | 2.4 (1.3-4.2) | 0.39 |
| en-product-cliche | 0.6% | 1.3% | 2.4 (1.2-4.7) | 0.62 |
| en-negation-list | 0.5% | 1.2% | 2.3 (1.2-4.7) | 0.43 |
| en-academic-cliche | 2.5% | 4.8% | 2.2 (0.5-9.0) | 0.00 |
| en-stock-opening | 1.1% | 2.3% | 2.1 (1.3-3.5) | 0.00 |
| en-mind-reading | 0.2% | 0.4% | 2.1 (0.7-6.2) | 0.12 |
| en-vague-authority | 1.0% | 1.9% | 2.0 (1.2-3.4) | 0.17 |
| bold-scatter | 0.2% | 0.3% | 2.0 (0.6-6.9) | 0.00 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| en-cutoff-note | 0.0% | 0.0% | too rare | default |
| en-quick-question | 0.2% | 0.3% | 1.6 (0.5-5.3) | 0.00 |
| emoji-line-ends | 0.3% | 0.4% | 1.2 (0.4-3.3) | 0.00 |
| en-generic-cta | 1.4% | 1.4% | 1.0 (0.6-1.8) | 0.00 |
| emoji-bullets | 0.1% | 0.1% | too rare | default |
| en-aphorism | 0.7% | 0.6% | 0.8 (0.4-1.7) | 0.00 |
| en-filler | 1.5% | 0.9% | 0.6 (0.4-1.1) | 0.00 |
| same-opening | 2.0% | 1.1% | 0.6 (0.3-1.0) | 0.00 |
| en-leftover-chat | 0.1% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic-arxiv | human | 150 | 0 | 5.3% |
| academic_essay | ai | 42 | 84 | 76.2% |
| ai_paraphrase | ai | 46 | 25 | 30.4% |
| ai_raw | ai | 697 | 38 | 33.9% |
| application_essay | ai | 42 | 92 | 85.7% |
| biomedical | human | 13 | 0 | 7.7% |
| blog_post | ai | 42 | 66 | 54.8% |
| casual | ai | 40 | 43 | 27.5% |
| classics-gutenberg | human | 87 | 0 | 0.0% |
| creative-writingprompts | human | 150 | 0 | 0.7% |
| discussion_board | ai | 21 | 77 | 71.4% |
| docs | human | 43 | 0 | 2.3% |
| encyclopedia-wikipedia | human | 150 | 0 | 1.3% |
| essay | human | 78 | 0 | 0.0% |
| essay-college | human | 70 | 5 | 0.0% |
| essay-hewlett | human | 88 | 0 | 2.3% |
| essay-toefl | human | 90 | 0 | 2.2% |
| explanation-eli5 | human | 150 | 0 | 4.7% |
| jabarian | human | 59 | 0 | 11.9% |
| learner | human | 87 | 0 | 0.0% |
| linkedin | ai | 600 | 60 | 49.3% |
| linkedin | human | 600 | 0 | 8.0% |
| marketing_copy | ai | 42 | 90 | 76.2% |
| news-bbc | human | 60 | 0 | 0.0% |
| news-ccnews | human | 90 | 0 | 0.0% |
| news-wikinews | human | 90 | 0 | 1.1% |
| news_article | ai | 21 | 52 | 38.1% |
| old_testset | human | 15 | 0 | 0.0% |
| qa-stackexchange | human | 150 | 0 | 2.0% |
| review-amazon | human | 150 | 0 | 0.7% |
| social-reddit | human | 150 | 0 | 0.7% |
| speech | human | 76 | 0 | 5.3% |

## Indonesian: 2096 human and 1386 machine texts

On the 1421 texts kept apart: AUC 0.909.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 54 | 4.3% | 70.5% |
| 10.0% of the human training texts | 39 | 9.9% | 77.8% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| bold-label-bullets | 0.0% | 14.7% | 618.4 (38.6-9911.9) | 1.61 |
| bold-scatter | 0.0% | 11.8% | 494.4 (30.8-7931.4) | 1.25 |
| bold-title | 0.0% | 26.7% | 452.8 (27.5-7457.4) | 1.01 |
| id-leftover-chat | 0.0% | 4.9% | 207.1 (12.8-3342.5) | 1.36 |
| emoji-bullets | 0.0% | 2.4% | 101.3 (6.2-1651.9) | 0.38 |
| leftover-placeholder | 0.0% | 4.3% | 60.0 (11.9-302.7) | 1.12 |
| id-chat-wrapper | 0.0% | 3.5% | 49.9 (9.8-252.9) | 1.20 |
| emoji-line-ends | 0.1% | 3.3% | 20.1 (6.8-59.4) | 0.93 |
| id-report-words | 1.0% | 17.9% | 16.7 (10.9-25.6) | 1.35 |
| id-casual-lesson | 0.1% | 1.8% | 15.4 (4.2-56.4) | 0.28 |
| id-hopeful-ending | 1.6% | 20.3% | 12.7 (8.9-18.1) | 1.73 |
| id-word-pairs | 1.0% | 11.9% | 12.2 (7.8-19.2) | 1.37 |
| id-aphorism | 0.1% | 1.9% | 11.9 (3.9-36.1) | 0.68 |
| id-false-balance | 0.1% | 1.2% | 10.6 (2.8-39.8) | 0.13 |
| id-casual-cta | 0.0% | 0.7% | 10.6 (1.9-58.5) | 0.15 |
| id-lebih | 0.9% | 7.3% | 8.3 (5.1-13.6) | 0.62 |
| even-rhythm | 4.2% | 33.8% | 7.9 (6.4-9.8) | 1.37 |
| id-negation-list | 0.0% | 0.1% | too rare | default |
| id-noun-pile | 1.3% | 9.6% | 7.3 (4.9-11.0) | 0.90 |
| hashtag-pile | 0.3% | 2.2% | 7.1 (3.1-16.5) | 0.56 |
| id-importance-claim | 2.7% | 18.1% | 6.6 (5.0-8.7) | 1.33 |
| id-not-only | 0.2% | 1.4% | 6.6 (2.4-18.2) | 0.37 |
| id-connectors | 5.4% | 35.7% | 6.5 (5.4-7.9) | 1.14 |
| id-contrast-frame | 0.3% | 2.0% | 5.7 (2.6-12.8) | 0.55 |
| id-inflated-business | 2.2% | 11.6% | 5.1 (3.7-7.1) | 0.31 |
| id-vague-amount | 0.1% | 0.6% | 5.1 (1.3-21.0) | 0.02 |
| id-anonymous-quote | 0.4% | 2.2% | 5.0 (2.4-10.3) | 0.69 |
| id-filler | 1.3% | 6.3% | 4.6 (3.1-7.0) | 0.73 |
| id-vague-authority | 0.1% | 0.6% | 4.1 (1.2-14.0) | 0.09 |
| id-inflated-words | 1.3% | 4.6% | 3.4 (2.2-5.3) | 0.43 |
| id-jujur-opener | 0.3% | 1.0% | 3.4 (1.3-8.5) | 0.61 |
| triads | 2.5% | 8.1% | 3.2 (2.4-4.5) | 0.53 |
| id-product-cliche | 0.7% | 2.1% | 3.1 (1.6-5.7) | 0.39 |
| id-stiff-translation | 2.5% | 7.8% | 3.1 (2.2-4.2) | 0.33 |
| id-tail-clause | 1.8% | 4.7% | 2.6 (1.8-3.9) | 0.31 |
| id-stock-opening | 1.0% | 2.5% | 2.6 (1.5-4.5) | 0.32 |
| id-generic-cta | 0.4% | 0.9% | 2.2 (0.9-5.3) | 0.15 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| id-colon-turn | 0.6% | 0.9% | 1.4 (0.7-3.0) | 0.23 |
| same-opening | 1.1% | 1.4% | 1.3 (0.7-2.3) | 0.08 |
| id-quick-question | 0.5% | 0.4% | 0.9 (0.4-2.5) | 0.17 |
| id-staged-reveal | 0.5% | 0.4% | 0.7 (0.3-2.0) | 0.03 |
| id-self-answer | 0.3% | 0.1% | 0.5 (0.1-2.1) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic | ai | 14 | 81 | 64.3% |
| caption | ai | 14 | 97 | 92.9% |
| career | ai | 14 | 92 | 71.4% |
| casual | ai | 60 | 73 | 51.7% |
| casual | human | 836 | 0 | 0.8% |
| chat answer | ai | 454 | 96 | 67.2% |
| discussion | human | 99 | 0 | 5.1% |
| email | ai | 14 | 100 | 100.0% |
| encyclopedia | human | 94 | 0 | 2.1% |
| journalism | ai | 74 | 51 | 41.9% |
| journalism | human | 370 | 0 | 0.5% |
| news | ai | 700 | 85 | 75.0% |
| news | human | 697 | 0 | 6.5% |
| product copy | ai | 14 | 59 | 42.9% |
| readme | ai | 12 | 83 | 50.0% |
| social post | ai | 16 | 92 | 68.8% |
