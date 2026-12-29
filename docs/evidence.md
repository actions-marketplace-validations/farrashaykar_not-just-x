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

On the 1641 texts kept apart: AUC 0.795.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 53 | 6.3% | 50.8% |
| 10.0% of the human training texts | 39 | 9.2% | 58.0% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| leftover-placeholder | 0.0% | 2.6% | 134.5 (8.3-2184.5) | 0.99 |
| en-title-case-headings | 0.0% | 1.7% | 83.0 (5.1-1359.9) | 0.78 |
| bold-label-bullets | 0.0% | 1.1% | 56.7 (3.4-942.3) | 0.59 |
| en-formula-ending | 0.0% | 2.3% | 40.5 (7.9-206.9) | 0.51 |
| en-by-doing | 0.0% | 0.7% | 37.3 (2.2-631.9) | 0.08 |
| en-connectors | 0.1% | 3.3% | 31.1 (8.8-110.5) | 0.82 |
| en-template-heading | 0.0% | 0.3% | too rare | default |
| bold-title | 0.0% | 1.3% | 15.9 (0.9-275.6) | 0.37 |
| en-post-lesson | 0.5% | 9.1% | 15.7 (5.4-45.8) | 1.32 |
| en-fancy-is | 0.0% | 0.2% | too rare | default |
| en-false-balance | 0.0% | 0.2% | too rare | default |
| en-post-most-people | 0.8% | 12.3% | 13.6 (5.8-31.9) | 1.31 |
| hashtag-pile | 0.0% | 0.2% | too rare | default |
| en-report-words | 1.8% | 18.4% | 10.0 (7.4-13.6) | 0.98 |
| en-contrast-frame | 1.0% | 9.5% | 9.7 (6.4-14.7) | 1.33 |
| en-post-insight | 0.4% | 3.9% | 9.6 (5.0-18.5) | 0.93 |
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
| en-inflated-business | 2.3% | 9.9% | 4.4 (3.2-5.9) | 0.54 |
| en-participle-tail | 3.2% | 14.2% | 4.4 (3.4-5.6) | 0.84 |
| en-honestly-beat | 0.2% | 0.8% | 4.3 (1.5-12.6) | 0.61 |
| even-rhythm | 4.2% | 15.4% | 3.7 (3.0-4.6) | 0.70 |
| en-held-back | 0.3% | 1.3% | 3.7 (1.7-7.8) | 0.45 |
| en-inflated-words | 3.2% | 9.9% | 3.1 (2.4-4.0) | 0.36 |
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
| academic-arxiv | human | 150 | 0 | 6.0% |
| academic_essay | ai | 42 | 84 | 76.2% |
| ai_paraphrase | ai | 46 | 24 | 30.4% |
| ai_raw | ai | 697 | 38 | 33.4% |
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

## Indonesian: 3268 human and 1386 machine texts

On the 1924 texts kept apart: AUC 0.920.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 54 | 4.6% | 73.7% |
| 10.0% of the human training texts | 30 | 9.7% | 83.1% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| bold-label-bullets | 0.0% | 14.7% | 964.0 (60.1-15453.5) | 1.60 |
| bold-scatter | 0.0% | 11.8% | 770.7 (48.0-12365.7) | 1.24 |
| bold-title | 0.0% | 26.7% | 452.8 (27.5-7457.4) | 1.00 |
| id-leftover-chat | 0.0% | 4.9% | 322.9 (20.0-5211.2) | 1.34 |
| emoji-bullets | 0.0% | 2.4% | 157.9 (9.7-2575.5) | 0.37 |
| leftover-placeholder | 0.0% | 4.3% | 93.5 (18.5-472.0) | 1.13 |
| id-chat-wrapper | 0.0% | 3.5% | 77.8 (15.3-394.3) | 1.21 |
| emoji-line-ends | 0.1% | 3.3% | 31.3 (10.6-92.6) | 0.99 |
| id-casual-lesson | 0.1% | 1.8% | 24.0 (6.6-88.0) | 0.25 |
| id-report-words | 0.7% | 17.9% | 23.9 (15.9-36.0) | 1.42 |
| id-aphorism | 0.1% | 1.9% | 18.5 (6.1-56.2) | 0.67 |
| id-false-balance | 0.1% | 1.2% | 16.5 (4.4-62.0) | 0.13 |
| id-casual-cta | 0.0% | 0.7% | 16.5 (3.0-91.2) | 0.14 |
| id-hopeful-ending | 1.3% | 20.3% | 15.3 (11.2-20.9) | 1.52 |
| id-word-pairs | 0.8% | 11.9% | 14.7 (9.8-22.1) | 1.36 |
| even-rhythm | 2.7% | 33.1% | 12.4 (9.9-15.4) | 1.63 |
| id-lebih | 0.6% | 7.3% | 12.3 (7.6-19.8) | 0.66 |
| id-negation-list | 0.0% | 0.1% | too rare | default |
| hashtag-pile | 0.2% | 2.2% | 11.1 (4.8-25.7) | 0.58 |
| id-not-only | 0.1% | 1.4% | 10.2 (3.7-28.4) | 0.41 |
| id-importance-claim | 1.8% | 18.1% | 10.1 (7.7-13.4) | 1.53 |
| id-connectors | 3.5% | 35.7% | 10.0 (8.3-12.1) | 1.30 |
| id-noun-pile | 1.0% | 9.6% | 9.1 (6.3-13.2) | 0.93 |
| id-contrast-frame | 0.2% | 2.0% | 9.0 (4.0-20.0) | 0.63 |
| id-vague-amount | 0.1% | 0.6% | 8.0 (2.0-32.8) | 0.07 |
| id-anonymous-quote | 0.3% | 2.2% | 7.8 (3.8-16.1) | 0.75 |
| id-inflated-business | 1.5% | 11.6% | 7.5 (5.5-10.3) | 0.35 |
| id-vague-authority | 0.1% | 0.6% | 6.4 (1.9-21.8) | 0.11 |
| id-filler | 1.0% | 6.3% | 6.0 (4.1-8.8) | 0.73 |
| id-inflated-words | 0.9% | 4.6% | 5.0 (3.3-7.6) | 0.50 |
| triads | 1.6% | 8.1% | 5.0 (3.6-6.8) | 0.66 |
| id-product-cliche | 0.4% | 2.1% | 4.8 (2.6-9.0) | 0.39 |
| id-jujur-opener | 0.2% | 1.0% | 4.6 (1.9-11.0) | 0.67 |
| id-stiff-translation | 1.8% | 7.8% | 4.4 (3.2-6.0) | 0.41 |
| id-tail-clause | 1.2% | 4.7% | 4.0 (2.7-5.9) | 0.47 |
| id-stock-opening | 0.7% | 2.5% | 3.6 (2.1-6.0) | 0.36 |
| id-generic-cta | 0.3% | 0.9% | 2.6 (1.2-5.7) | 0.19 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| id-colon-turn | 0.4% | 0.9% | 2.2 (1.0-4.7) | 0.32 |
| same-opening | 0.8% | 1.4% | 1.8 (1.0-3.2) | 0.19 |
| id-quick-question | 0.4% | 0.4% | 1.1 (0.4-2.9) | 0.18 |
| id-staged-reveal | 0.3% | 0.4% | 1.1 (0.4-3.1) | 0.08 |
| id-self-answer | 0.2% | 0.1% | 0.8 (0.2-3.3) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic | ai | 14 | 84 | 71.4% |
| caption | ai | 14 | 97 | 92.9% |
| career | ai | 14 | 93 | 78.6% |
| casual | ai | 60 | 74 | 51.7% |
| casual | human | 836 | 0 | 1.6% |
| chat answer | ai | 454 | 96 | 68.7% |
| discussion | human | 442 | 0 | 5.0% |
| email | ai | 14 | 100 | 100.0% |
| encyclopedia | human | 94 | 0 | 3.2% |
| journalism | ai | 74 | 59 | 45.9% |
| journalism | human | 370 | 0 | 2.4% |
| news | ai | 700 | 90 | 77.4% |
| news | human | 697 | 0 | 9.0% |
| product copy | ai | 14 | 62 | 50.0% |
| product | human | 800 | 0 | 0.6% |
| readme | ai | 12 | 83 | 50.0% |
| social post | ai | 16 | 93 | 68.8% |
| spoken | human | 29 | 0 | 0.0% |
