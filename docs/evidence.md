# Evidence for the rules and the score

Written by `node tools/measure.mjs --write`. Do not edit by hand. The texts are described in [data/README.md](../data/README.md).

How to read this:

- The score counts habits of machine text. It does not say who wrote a text. People write some of these habits too, and good machine text has few of them.
- The weights were chosen on 60% of the texts. The tables with thresholds use only the other 40%.
- The ratio says how much more often a rule fires in machine texts than in human texts. Below 1 the habit is more common in human text, and the rule then
  weighs nothing. It is still shown as a cliché if it makes a text worse for the reader.
- Rows by genre use all texts, so they are slightly flattering. Small groups are noisy.
- Machine texts here come from many models and simple prompts. A text that was prompted or edited with care will score lower.

## English: 3033 human and 1602 machine texts

On the 1799 texts kept apart: AUC 0.800.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 52 | 5.7% | 51.3% |
| 10.0% of the human training texts | 38 | 8.9% | 59.1% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| leftover-placeholder | 0.0% | 2.6% | 157.1 (9.7-2552.2) | 0.98 |
| en-title-case-headings | 0.0% | 1.7% | 98.4 (6.0-1612.2) | 0.77 |
| bold-label-bullets | 0.0% | 1.1% | 66.2 (4.0-1100.9) | 0.58 |
| en-formula-ending | 0.0% | 2.3% | 47.3 (9.3-241.7) | 0.51 |
| en-by-doing | 0.0% | 0.7% | 43.5 (2.6-738.3) | 0.06 |
| en-connectors | 0.1% | 3.3% | 36.9 (10.4-131.0) | 0.81 |
| en-template-heading | 0.0% | 0.3% | too rare | default |
| en-false-balance | 0.0% | 0.2% | too rare | default |
| bold-title | 0.0% | 1.3% | 15.9 (0.9-275.6) | 0.37 |
| en-post-lesson | 0.5% | 9.1% | 15.7 (5.4-45.8) | 1.34 |
| en-post-most-people | 0.8% | 12.3% | 13.6 (5.8-31.9) | 1.34 |
| hashtag-pile | 0.0% | 0.2% | too rare | default |
| en-contrast-frame | 0.8% | 9.5% | 11.3 (7.5-17.1) | 1.36 |
| en-post-insight | 0.3% | 3.9% | 11.3 (5.9-21.6) | 0.96 |
| en-no-tradeoff | 0.1% | 1.3% | 11.0 (3.6-34.0) | 0.54 |
| en-importance-claim | 0.4% | 4.7% | 10.7 (6.0-19.1) | 0.91 |
| en-chat-wrapper | 0.0% | 0.5% | 10.7 (1.9-60.8) | 0.77 |
| en-report-words | 1.7% | 18.4% | 10.6 (8.0-14.2) | 0.97 |
| en-contrast-tail | 0.7% | 6.5% | 9.6 (6.0-15.4) | 0.79 |
| en-plain-adjectives | 1.4% | 11.5% | 8.3 (6.0-11.5) | 1.39 |
| en-self-answer | 0.0% | 0.3% | too rare | default |
| en-fancy-is | 0.0% | 0.2% | too rare | default |
| en-staged-reveal | 0.5% | 3.1% | 5.7 (3.3-9.9) | 0.73 |
| triads | 2.5% | 13.7% | 5.5 (4.3-7.1) | 0.82 |
| en-post-if-you | 3.7% | 20.0% | 5.4 (3.5-8.3) | 1.40 |
| en-honestly-beat | 0.1% | 0.8% | 5.1 (1.7-15.0) | 0.62 |
| en-inflated-business | 1.9% | 9.9% | 5.1 (3.8-6.9) | 0.62 |
| en-participle-tail | 2.9% | 14.2% | 4.9 (3.9-6.2) | 0.90 |
| en-noun-pile | 2.8% | 12.6% | 4.5 (3.5-5.9) | 0.93 |
| even-rhythm | 3.6% | 15.4% | 4.3 (3.5-5.3) | 0.80 |
| en-held-back | 0.3% | 1.3% | 4.3 (2.0-9.2) | 0.46 |
| en-inflated-words | 2.8% | 9.9% | 3.5 (2.7-4.5) | 0.44 |
| en-product-cliche | 0.5% | 1.3% | 2.8 (1.4-5.5) | 0.64 |
| en-negation-list | 0.5% | 1.2% | 2.5 (1.3-5.0) | 0.46 |
| en-mind-reading | 0.2% | 0.4% | 2.4 (0.8-7.3) | 0.17 |
| en-stock-opening | 1.0% | 2.3% | 2.4 (1.5-3.9) | 0.01 |
| en-vague-authority | 0.8% | 1.9% | 2.3 (1.4-3.9) | 0.21 |
| en-academic-cliche | 2.5% | 4.8% | 2.2 (0.5-9.0) | 0.00 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| en-cutoff-note | 0.0% | 0.0% | too rare | default |
| en-quick-question | 0.2% | 0.3% | 1.9 (0.6-6.2) | 0.00 |
| en-colon-turn | 1.2% | 1.9% | 1.6 (1.0-2.7) | 0.32 |
| emoji-line-ends | 0.3% | 0.4% | 1.4 (0.5-3.9) | 0.00 |
| en-generic-cta | 1.2% | 1.4% | 1.2 (0.7-2.0) | 0.00 |
| emoji-bullets | 0.1% | 0.1% | too rare | default |
| en-aphorism | 0.6% | 0.6% | 0.9 (0.4-2.0) | 0.00 |
| bold-scatter | 0.4% | 0.3% | 0.8 (0.3-2.3) | 0.00 |
| en-filler | 1.3% | 0.9% | 0.7 (0.4-1.3) | 0.00 |
| same-opening | 1.7% | 1.1% | 0.7 (0.4-1.1) | 0.00 |
| en-leftover-chat | 0.1% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic-arxiv | human | 150 | 0 | 6.7% |
| academic_essay | ai | 42 | 86 | 76.2% |
| ai_paraphrase | ai | 46 | 28 | 32.6% |
| ai_raw | ai | 697 | 38 | 34.9% |
| application_essay | ai | 42 | 93 | 85.7% |
| biomedical | human | 13 | 0 | 7.7% |
| blog_post | ai | 42 | 68 | 54.8% |
| casual | ai | 40 | 43 | 27.5% |
| classics-gutenberg | human | 87 | 0 | 0.0% |
| creative-writingprompts | human | 150 | 0 | 0.7% |
| discussion_board | ai | 21 | 78 | 71.4% |
| docs | human | 200 | 0 | 1.0% |
| encyclopedia-wikipedia | human | 150 | 0 | 1.3% |
| essay | human | 78 | 0 | 0.0% |
| essay-college | human | 70 | 7 | 1.4% |
| essay-hewlett | human | 88 | 0 | 2.3% |
| essay-toefl | human | 90 | 0 | 2.2% |
| explanation-eli5 | human | 150 | 0 | 4.7% |
| jabarian | human | 59 | 0 | 13.6% |
| learner | human | 87 | 0 | 1.1% |
| linkedin | ai | 600 | 61 | 50.5% |
| linkedin | human | 600 | 0 | 8.2% |
| marketing_copy | ai | 42 | 89 | 76.2% |
| news-bbc | human | 60 | 0 | 0.0% |
| news-ccnews | human | 90 | 0 | 0.0% |
| news-wikinews | human | 90 | 0 | 2.2% |
| news_article | ai | 21 | 55 | 38.1% |
| old_testset | human | 15 | 0 | 0.0% |
| prompt | human | 180 | 0 | 0.0% |
| qa-stackexchange | human | 150 | 0 | 2.0% |
| review-amazon | human | 150 | 0 | 1.3% |
| social-reddit | human | 150 | 0 | 0.7% |
| speech | human | 76 | 0 | 5.3% |
| ui | human | 100 | 0 | 0.0% |

## Indonesian: 3794 human and 1386 machine texts

On the 2130 texts kept apart: AUC 0.918.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 56 | 4.0% | 73.0% |
| 10.0% of the human training texts | 33 | 9.4% | 81.0% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| bold-label-bullets | 0.0% | 14.7% | 1119.1 (69.8-17940.6) | 1.62 |
| bold-title | 0.0% | 26.7% | 474.4 (28.8-7814.1) | 0.99 |
| id-leftover-chat | 0.0% | 4.9% | 374.8 (23.2-6049.9) | 1.38 |
| emoji-bullets | 0.0% | 2.4% | 183.3 (11.2-2990.0) | 0.48 |
| leftover-placeholder | 0.0% | 4.3% | 108.5 (21.5-548.0) | 1.14 |
| id-chat-wrapper | 0.0% | 3.5% | 90.3 (17.8-457.7) | 1.20 |
| emoji-line-ends | 0.1% | 3.3% | 36.4 (12.3-107.5) | 1.01 |
| id-casual-lesson | 0.1% | 1.8% | 27.9 (7.6-102.1) | 0.29 |
| id-false-balance | 0.1% | 1.2% | 19.2 (5.1-72.0) | 0.20 |
| bold-scatter | 0.6% | 11.8% | 18.3 (12.0-27.8) | 0.82 |
| id-aphorism | 0.1% | 1.9% | 16.7 (6.2-45.2) | 0.70 |
| even-rhythm | 2.4% | 33.1% | 13.9 (11.2-17.3) | 1.75 |
| id-negation-list | 0.0% | 0.1% | too rare | default |
| hashtag-pile | 0.2% | 2.2% | 12.8 (5.5-29.9) | 0.59 |
| id-report-words | 1.4% | 17.9% | 12.7 (9.5-17.0) | 1.03 |
| id-not-only | 0.1% | 1.4% | 11.9 (4.3-33.0) | 0.44 |
| id-casual-cta | 0.1% | 0.7% | 11.5 (2.9-45.6) | 0.11 |
| id-hopeful-ending | 1.8% | 20.3% | 11.2 (8.7-14.5) | 1.42 |
| id-connectors | 3.2% | 35.7% | 11.0 (9.1-13.2) | 1.34 |
| id-word-pairs | 1.1% | 11.9% | 10.7 (7.6-14.8) | 1.24 |
| id-contrast-frame | 0.2% | 2.0% | 10.4 (4.7-23.2) | 0.68 |
| id-importance-claim | 1.8% | 18.1% | 9.9 (7.6-12.8) | 1.56 |
| id-anonymous-quote | 0.2% | 2.2% | 9.1 (4.4-18.7) | 0.81 |
| id-lebih | 0.8% | 7.3% | 8.8 (5.9-13.1) | 0.48 |
| id-inflated-business | 1.8% | 11.6% | 6.4 (4.8-8.4) | 0.44 |
| id-inflated-words | 0.8% | 4.6% | 5.6 (3.7-8.5) | 0.56 |
| id-jujur-opener | 0.2% | 1.0% | 5.3 (2.2-12.7) | 0.68 |
| id-product-cliche | 0.4% | 2.1% | 5.2 (2.8-9.6) | 0.47 |
| id-vague-amount | 0.1% | 0.6% | 5.2 (1.7-16.2) | 0.00 |
| id-filler | 1.3% | 6.3% | 4.7 (3.4-6.7) | 0.62 |
| id-stiff-translation | 1.7% | 7.8% | 4.5 (3.3-6.0) | 0.46 |
| triads | 1.8% | 8.1% | 4.4 (3.3-5.8) | 0.53 |
| id-noun-pile | 2.4% | 9.6% | 3.9 (3.1-5.1) | 0.31 |
| id-tail-clause | 1.3% | 4.7% | 3.7 (2.6-5.3) | 0.46 |
| id-stock-opening | 0.7% | 2.5% | 3.4 (2.1-5.6) | 0.40 |
| id-generic-cta | 0.3% | 0.9% | 3.0 (1.3-6.6) | 0.27 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| id-colon-turn | 0.4% | 0.9% | 2.1 (1.0-4.3) | 0.29 |
| same-opening | 0.8% | 1.4% | 1.8 (1.0-3.1) | 0.24 |
| id-quick-question | 0.3% | 0.4% | 1.3 (0.5-3.4) | 0.20 |
| id-self-answer | 0.2% | 0.1% | 0.9 (0.2-3.8) | 0.00 |
| id-staged-reveal | 0.4% | 0.4% | 0.9 (0.3-2.4) | 0.00 |
| id-vague-authority | 1.2% | 0.6% | 0.6 (0.3-1.1) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic | ai | 14 | 65 | 50.0% |
| academic | human | 108 | 22 | 13.0% |
| caption | ai | 14 | 98 | 92.9% |
| career | ai | 14 | 88 | 71.4% |
| casual | ai | 60 | 74 | 51.7% |
| casual | human | 876 | 0 | 1.4% |
| chat answer | ai | 454 | 93 | 66.5% |
| code | human | 278 | 0 | 5.0% |
| discussion | human | 442 | 0 | 4.1% |
| email | ai | 14 | 100 | 100.0% |
| encyclopedia | human | 94 | 0 | 3.2% |
| journalism | ai | 74 | 60 | 48.6% |
| journalism | human | 370 | 0 | 2.4% |
| news | ai | 700 | 89 | 77.0% |
| news | human | 697 | 0 | 10.3% |
| product copy | ai | 14 | 61 | 50.0% |
| product | human | 800 | 0 | 0.6% |
| readme | ai | 12 | 84 | 50.0% |
| social post | ai | 16 | 89 | 68.8% |
| spoken | human | 29 | 0 | 0.0% |
| ui | human | 100 | 0 | 0.0% |

## Chinese: 320 human and 288 machine texts

On the 260 texts kept apart: AUC 0.599.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 0 | 8.3% | 27.3% |
| 10.0% of the human training texts | 0 | 8.3% | 27.3% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| zh-filler | 0.0% | 5.9% | 38.9 (2.3-643.6) | 1.92 |
| zh-leftover-chat | 0.0% | 3.5% | 23.3 (1.4-396.3) | 1.49 |
| even-rhythm | 0.3% | 9.4% | 20.4 (4.0-104.5) | 2.21 |
| emoji-bullets | 0.0% | 1.4% | too rare | default |
| hashtag-pile | 0.0% | 1.0% | too rare | default |
| zh-contrast-frame | 0.0% | 1.0% | too rare | default |
| zh-stock-opening | 0.0% | 1.0% | too rare | default |
| zh-vague-filler | 0.6% | 5.2% | 6.9 (1.8-25.9) | 1.12 |
| zh-list-announcement | 0.3% | 2.8% | 6.3 (1.1-35.5) | 1.33 |
| zh-translationese | 0.9% | 6.3% | 5.9 (1.9-18.2) | 1.24 |
| zh-action-slogan | 0.0% | 0.7% | too rare | default |
| zh-officialese-verbs | 0.0% | 0.7% | too rare | default |
| zh-stock-metaphor | 0.0% | 0.7% | too rare | default |
| emoji-line-ends | 0.0% | 0.3% | too rare | default |
| zh-ai-disclaimer | 0.0% | 0.3% | too rare | default |
| zh-hollow-importance | 0.0% | 0.3% | too rare | default |
| zh-assistant-preamble | 0.0% | 0.3% | too rare | default |
| zh-trend-opening | 0.0% | 0.3% | too rare | default |
| zh-report-words | 0.3% | 1.0% | too rare | default |
| zh-vague-source | 0.3% | 1.0% | too rare | default |
| zh-you-ever | 0.6% | 1.4% | too rare | default |
| zh-hope-ending | 1.6% | 2.8% | 1.7 (0.6-5.0) | 0.00 |
| leftover-placeholder | 0.0% | 0.0% | too rare | default |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| zh-staged-reveal | 0.0% | 0.0% | too rare | default |
| zh-importance-claim | 0.0% | 0.0% | too rare | default |
| zh-empty-cta | 0.0% | 0.0% | too rare | default |
| zh-self-answer | 0.0% | 0.0% | too rare | default |
| zh-not-only-stack | 0.0% | 0.0% | too rare | default |
| zh-buzzword-stack | 0.0% | 0.0% | too rare | default |
| zh-video-bait | 0.0% | 0.0% | too rare | default |
| zh-bold-label-cjk | 0.0% | 0.0% | too rare | default |
| zh-parallel-pile | 0.0% | 0.0% | too rare | default |
| zh-imagine-frame | 0.0% | 0.0% | too rare | default |
| zh-era-opening | 0.0% | 0.0% | too rare | default |
| zh-preachy-tone | 0.0% | 0.0% | too rare | default |
| zh-hype-hook | 0.0% | 0.0% | too rare | default |
| zh-pseudo-insight | 0.0% | 0.0% | too rare | default |
| zh-connector-pile | 1.6% | 1.0% | 0.7 (0.2-2.7) | 0.00 |
| zh-hedge-stack | 0.3% | 0.0% | too rare | default |
| zh-overpromise | 0.6% | 0.0% | too rare | default |
| zh-dash-pile | 1.3% | 0.0% | too rare | default |
| same-opening | 5.9% | 0.0% | 0.0 (0.0-0.5) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 20 | 0 | 5.0% |
| encyclopedia | human | 100 | 0 | 0.0% |
| finance | ai | 90 | 0 | 18.9% |
| finance | human | 90 | 0 | 2.2% |
| journalism | ai | 20 | 18 | 25.0% |
| qa | ai | 130 | 0 | 30.0% |
| qa | human | 130 | 0 | 4.6% |

## Japanese: 100 human and 68 machine texts

On the 86 texts kept apart: AUC 0.570.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 0 | 6.1% | 18.9% |
| 10.0% of the human training texts | 0 | 6.1% | 18.9% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| even-rhythm | 0.0% | 11.8% | 24.9 (1.5-424.1) | 2.12 |
| emoji-bullets | 0.0% | 4.4% | too rare | default |
| hashtag-pile | 0.0% | 4.4% | too rare | default |
| emoji-line-ends | 0.0% | 2.9% | too rare | default |
| leftover-markup | 0.0% | 1.5% | too rare | default |
| ja-dash-pile | 0.0% | 1.5% | too rare | default |
| leftover-placeholder | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| ja-leftover-chat | 0.0% | 0.0% | too rare | default |
| ja-contrast-frame | 0.0% | 0.0% | too rare | default |
| ja-stock-opening | 0.0% | 0.0% | too rare | default |
| ja-buzzword | 0.0% | 0.0% | too rare | default |
| ja-popularity-claim | 0.0% | 0.0% | too rare | default |
| ja-formal-pile | 0.0% | 0.0% | too rare | default |
| ja-hype-hook | 0.0% | 0.0% | too rare | default |
| ja-hope-ending | 0.0% | 0.0% | too rare | default |
| ja-thanks-closer | 0.0% | 0.0% | too rare | default |
| ja-connector-pile | 0.0% | 0.0% | too rare | default |
| ja-vague-source | 0.0% | 0.0% | too rare | default |
| ja-overpromise | 0.0% | 0.0% | too rare | default |
| ja-empty-cta | 0.0% | 0.0% | too rare | default |
| ja-hedge-stack | 0.0% | 0.0% | too rare | default |
| ja-pseudo-insight | 0.0% | 0.0% | too rare | default |
| ja-meta-opening | 2.0% | 0.0% | too rare | default |
| same-opening | 3.0% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 20 | 0 | 10.0% |
| encyclopedia | human | 100 | 0 | 0.0% |
| journalism | ai | 20 | 0 | 15.0% |

## Korean: 100 human and 68 machine texts

On the 50 texts kept apart: AUC 0.662.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 34 | 3.2% | 26.3% |
| 10.0% of the human training texts | 0 | 3.2% | 36.8% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| even-rhythm | 0.0% | 7.4% | too rare | default |
| emoji-line-ends | 0.0% | 5.9% | too rare | default |
| emoji-bullets | 0.0% | 4.4% | too rare | default |
| ko-formal-pile | 0.0% | 2.9% | too rare | default |
| ko-hope-ending | 0.0% | 2.9% | too rare | default |
| hashtag-pile | 0.0% | 1.5% | too rare | default |
| ko-stock-opening | 0.0% | 1.5% | too rare | default |
| ko-empty-cta | 0.0% | 1.5% | too rare | default |
| leftover-placeholder | 0.0% | 0.0% | too rare | default |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| ko-leftover-chat | 0.0% | 0.0% | too rare | default |
| ko-contrast-frame | 0.0% | 0.0% | too rare | default |
| ko-meta-opening | 0.0% | 0.0% | too rare | default |
| ko-buzzword | 0.0% | 0.0% | too rare | default |
| ko-hype-hook | 0.0% | 0.0% | too rare | default |
| ko-thanks-closer | 0.0% | 0.0% | too rare | default |
| ko-connector-pile | 0.0% | 0.0% | too rare | default |
| ko-vague-source | 0.0% | 0.0% | too rare | default |
| ko-pseudo-insight | 0.0% | 0.0% | too rare | default |
| ko-dash-pile | 3.0% | 2.9% | too rare | default |
| ko-popularity-claim | 2.0% | 1.5% | too rare | default |
| ko-hedge-stack | 1.0% | 0.0% | too rare | default |
| ko-overpromise | 2.0% | 0.0% | too rare | default |
| same-opening | 15.0% | 0.0% | 0.0 (0.0-0.8) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 20 | 0 | 5.0% |
| encyclopedia | human | 100 | 0 | 2.0% |
| journalism | ai | 20 | 0 | 0.0% |

## French: 100 human and 68 machine texts

On the 65 texts kept apart: AUC 0.574.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 0 | 5.1% | 19.2% |
| 10.0% of the human training texts | 0 | 5.1% | 19.2% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| emoji-bullets | 0.0% | 7.4% | too rare | default |
| leftover-placeholder | 0.0% | 5.9% | too rare | default |
| hashtag-pile | 0.0% | 4.4% | too rare | default |
| emoji-line-ends | 0.0% | 4.4% | too rare | default |
| even-rhythm | 0.0% | 1.5% | too rare | default |
| fr-contrast-frame | 0.0% | 1.5% | too rare | default |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| fr-leftover-chat | 0.0% | 0.0% | too rare | default |
| fr-stock-opening | 0.0% | 0.0% | too rare | default |
| fr-meta-opening | 0.0% | 0.0% | too rare | default |
| fr-buzzword | 0.0% | 0.0% | too rare | default |
| fr-popularity-claim | 0.0% | 0.0% | too rare | default |
| fr-hype-hook | 0.0% | 0.0% | too rare | default |
| fr-hope-ending | 0.0% | 0.0% | too rare | default |
| fr-thanks-closer | 0.0% | 0.0% | too rare | default |
| fr-connector-pile | 0.0% | 0.0% | too rare | default |
| fr-vague-source | 0.0% | 0.0% | too rare | default |
| fr-overpromise | 0.0% | 0.0% | too rare | default |
| fr-empty-cta | 0.0% | 0.0% | too rare | default |
| fr-hedge-stack | 0.0% | 0.0% | too rare | default |
| fr-pseudo-insight | 0.0% | 0.0% | too rare | default |
| fr-dash-pile | 7.0% | 2.9% | 0.5 (0.1-2.0) | 0.00 |
| fr-formal-pile | 4.0% | 0.0% | too rare | default |
| same-opening | 10.0% | 0.0% | 0.1 (0.0-1.2) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 20 | 0 | 0.0% |
| encyclopedia | human | 100 | 0 | 0.0% |
| journalism | ai | 20 | 0 | 0.0% |
