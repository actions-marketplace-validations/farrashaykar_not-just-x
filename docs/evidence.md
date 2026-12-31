# Evidence for the rules and the score

Written by `node tools/measure.mjs --write`. Do not edit by hand. The texts are described in [data/README.md](../data/README.md).

How to read this:

- The score counts habits of machine text. It does not say who wrote a text. People write some of these habits too, and good machine text has few of them.
- The weights were chosen on 60% of the texts. The tables with thresholds use only the other 40%.
- The ratio says how much more often a rule fires in machine texts than in human texts. Below 1 the habit is more common in human text, and the rule then
  weighs nothing. It is still shown as a cliché if it makes a text worse for the reader.
- Rows by genre use all texts, so they are slightly flattering. Small groups are noisy.
- Machine texts here come from many models and simple prompts. A text that was prompted or edited with care will score lower.

## English: 3433 human and 1602 machine texts

On the 1976 texts kept apart: AUC 0.807.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 54 | 5.5% | 51.5% |
| 10.0% of the human training texts | 37 | 8.4% | 61.2% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| leftover-placeholder | 0.0% | 2.6% | 177.8 (10.9-2888.7) | 0.96 |
| en-title-case-headings | 0.0% | 1.7% | 112.5 (6.9-1843.2) | 0.76 |
| bold-label-bullets | 0.0% | 1.1% | 75.0 (4.5-1246.1) | 0.57 |
| en-formula-ending | 0.0% | 2.3% | 53.6 (10.5-273.6) | 0.50 |
| en-by-doing | 0.0% | 0.7% | 49.3 (2.9-835.6) | 0.05 |
| en-connectors | 0.1% | 3.3% | 42.1 (11.9-149.7) | 0.80 |
| en-template-heading | 0.0% | 0.3% | too rare | default |
| en-false-balance | 0.0% | 0.2% | too rare | default |
| bold-title | 0.0% | 1.3% | 15.9 (0.9-275.6) | 0.36 |
| en-post-lesson | 0.5% | 9.1% | 15.7 (5.4-45.8) | 1.34 |
| hashtag-pile | 0.0% | 0.2% | too rare | default |
| en-post-most-people | 0.8% | 12.3% | 13.6 (5.8-31.9) | 1.36 |
| en-contrast-frame | 0.7% | 9.5% | 12.8 (8.5-19.4) | 1.38 |
| en-post-insight | 0.3% | 3.9% | 12.8 (6.7-24.5) | 0.98 |
| en-no-tradeoff | 0.1% | 1.3% | 12.6 (4.1-38.8) | 0.54 |
| en-importance-claim | 0.4% | 4.7% | 12.1 (6.8-21.6) | 0.93 |
| en-chat-wrapper | 0.0% | 0.5% | 12.1 (2.1-68.8) | 0.77 |
| en-report-words | 1.5% | 18.4% | 12.0 (9.0-16.0) | 1.02 |
| en-contrast-tail | 0.6% | 6.5% | 10.9 (6.8-17.5) | 0.82 |
| en-plain-adjectives | 1.2% | 11.5% | 9.4 (6.7-13.0) | 1.44 |
| en-self-answer | 0.0% | 0.3% | too rare | default |
| en-staged-reveal | 0.5% | 3.1% | 6.4 (3.7-11.2) | 0.74 |
| en-fancy-is | 0.0% | 0.2% | too rare | default |
| triads | 2.2% | 13.7% | 6.2 (4.8-8.0) | 0.86 |
| en-honestly-beat | 0.1% | 0.8% | 5.8 (2.0-17.1) | 0.62 |
| en-inflated-business | 1.7% | 9.9% | 5.8 (4.3-7.9) | 0.66 |
| en-participle-tail | 2.5% | 14.2% | 5.6 (4.4-7.1) | 0.94 |
| en-post-if-you | 3.7% | 20.0% | 5.4 (3.5-8.3) | 1.43 |
| en-noun-pile | 2.4% | 12.6% | 5.2 (4.0-6.7) | 0.99 |
| even-rhythm | 3.1% | 15.4% | 4.9 (3.9-6.1) | 0.86 |
| en-held-back | 0.3% | 1.3% | 4.8 (2.3-10.4) | 0.46 |
| en-inflated-words | 2.5% | 9.9% | 4.0 (3.1-5.1) | 0.49 |
| en-product-cliche | 0.4% | 1.3% | 3.2 (1.6-6.3) | 0.65 |
| en-negation-list | 0.4% | 1.2% | 2.9 (1.5-5.7) | 0.47 |
| en-mind-reading | 0.2% | 0.4% | 2.8 (0.9-8.4) | 0.19 |
| en-stock-opening | 0.8% | 2.3% | 2.7 (1.7-4.4) | 0.04 |
| en-vague-authority | 0.7% | 1.9% | 2.6 (1.6-4.4) | 0.23 |
| en-academic-cliche | 2.5% | 4.8% | 2.2 (0.5-9.0) | 0.00 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| en-cutoff-note | 0.0% | 0.0% | too rare | default |
| en-quick-question | 0.1% | 0.3% | 2.1 (0.7-7.0) | 0.00 |
| en-colon-turn | 1.0% | 1.9% | 1.9 (1.1-3.0) | 0.35 |
| emoji-line-ends | 0.3% | 0.4% | 1.6 (0.6-4.5) | 0.00 |
| en-generic-cta | 1.0% | 1.4% | 1.3 (0.8-2.3) | 0.00 |
| emoji-bullets | 0.1% | 0.1% | too rare | default |
| en-aphorism | 0.6% | 0.6% | 1.0 (0.5-2.3) | 0.00 |
| bold-scatter | 0.3% | 0.3% | 0.9 (0.3-2.6) | 0.00 |
| en-filler | 1.1% | 0.9% | 0.8 (0.5-1.5) | 0.00 |
| same-opening | 1.5% | 1.1% | 0.8 (0.4-1.3) | 0.04 |
| en-leftover-chat | 0.1% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic-arxiv | human | 150 | 0 | 6.7% |
| academic_essay | ai | 42 | 88 | 76.2% |
| ai_paraphrase | ai | 46 | 30 | 32.6% |
| ai_raw | ai | 697 | 41 | 35.7% |
| application_essay | ai | 42 | 94 | 85.7% |
| biomedical | human | 13 | 0 | 7.7% |
| blog_post | ai | 42 | 69 | 57.1% |
| casual | ai | 40 | 43 | 27.5% |
| classics-gutenberg | human | 87 | 0 | 0.0% |
| creative-writingprompts | human | 150 | 0 | 0.7% |
| discussion_board | ai | 21 | 80 | 71.4% |
| docs | human | 200 | 0 | 1.0% |
| encyclopedia-wikipedia | human | 150 | 0 | 2.0% |
| essay | human | 78 | 0 | 0.0% |
| essay-college | human | 70 | 7 | 2.9% |
| essay-hewlett | human | 88 | 0 | 2.3% |
| essay-toefl | human | 90 | 0 | 2.2% |
| explanation-eli5 | human | 150 | 0 | 4.7% |
| jabarian | human | 59 | 0 | 13.6% |
| learner | human | 87 | 0 | 1.1% |
| linkedin | ai | 600 | 63 | 50.8% |
| linkedin | human | 600 | 0 | 8.8% |
| marketing_copy | ai | 42 | 90 | 76.2% |
| news-bbc | human | 60 | 0 | 0.0% |
| news-ccnews | human | 90 | 0 | 0.0% |
| news-wikinews | human | 90 | 0 | 2.2% |
| news_article | ai | 21 | 57 | 38.1% |
| old_testset | human | 15 | 0 | 0.0% |
| prompt | human | 180 | 0 | 0.0% |
| qa-stackexchange | human | 150 | 0 | 2.0% |
| review-amazon | human | 150 | 0 | 1.3% |
| social-reddit | human | 150 | 0 | 1.3% |
| speech | human | 76 | 0 | 5.3% |
| ui | human | 500 | 0 | 0.0% |

## Indonesian: 4194 human and 1386 machine texts

On the 2286 texts kept apart: AUC 0.921.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 55 | 3.8% | 73.4% |
| 10.0% of the human training texts | 31 | 9.4% | 81.9% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| bold-label-bullets | 0.0% | 14.7% | 1237.0 (77.2-19831.9) | 1.62 |
| bold-title | 0.0% | 26.7% | 474.4 (28.8-7814.1) | 0.99 |
| id-leftover-chat | 0.0% | 4.9% | 414.4 (25.7-6687.7) | 1.37 |
| emoji-bullets | 0.0% | 2.4% | 202.6 (12.4-3305.2) | 0.48 |
| leftover-placeholder | 0.0% | 4.3% | 120.0 (23.8-605.8) | 1.15 |
| id-chat-wrapper | 0.0% | 3.5% | 99.8 (19.7-506.0) | 1.20 |
| emoji-line-ends | 0.1% | 3.3% | 40.2 (13.6-118.9) | 1.01 |
| id-casual-lesson | 0.0% | 1.8% | 30.9 (8.4-112.9) | 0.29 |
| id-false-balance | 0.0% | 1.2% | 21.2 (5.6-79.6) | 0.20 |
| bold-scatter | 0.6% | 11.8% | 20.2 (13.3-30.7) | 0.84 |
| id-aphorism | 0.1% | 1.9% | 18.5 (6.8-50.0) | 0.69 |
| even-rhythm | 2.1% | 33.1% | 15.4 (12.4-19.1) | 1.80 |
| id-negation-list | 0.0% | 0.1% | too rare | default |
| hashtag-pile | 0.1% | 2.2% | 14.2 (6.1-33.0) | 0.60 |
| id-report-words | 1.3% | 17.9% | 14.0 (10.5-18.8) | 1.06 |
| id-not-only | 0.1% | 1.4% | 13.1 (4.7-36.5) | 0.44 |
| id-casual-cta | 0.0% | 0.7% | 12.7 (3.2-50.4) | 0.11 |
| id-hopeful-ending | 1.6% | 20.3% | 12.3 (9.5-15.8) | 1.43 |
| id-connectors | 2.9% | 35.7% | 12.1 (10.1-14.6) | 1.38 |
| id-word-pairs | 1.0% | 11.9% | 11.8 (8.5-16.4) | 1.27 |
| id-contrast-frame | 0.2% | 2.0% | 11.5 (5.2-25.6) | 0.69 |
| id-importance-claim | 1.6% | 18.1% | 10.9 (8.5-14.2) | 1.59 |
| id-anonymous-quote | 0.2% | 2.2% | 10.0 (4.9-20.7) | 0.81 |
| id-lebih | 0.7% | 7.3% | 9.7 (6.6-14.5) | 0.49 |
| id-inflated-business | 1.6% | 11.6% | 7.0 (5.3-9.2) | 0.46 |
| id-inflated-words | 0.7% | 4.6% | 6.2 (4.1-9.4) | 0.57 |
| id-jujur-opener | 0.2% | 1.0% | 5.8 (2.4-14.1) | 0.69 |
| id-product-cliche | 0.4% | 2.1% | 5.8 (3.1-10.6) | 0.46 |
| id-vague-amount | 0.1% | 0.6% | 5.7 (1.8-17.9) | 0.00 |
| id-filler | 1.2% | 6.3% | 5.2 (3.7-7.4) | 0.64 |
| id-stiff-translation | 1.6% | 7.8% | 4.9 (3.7-6.7) | 0.49 |
| triads | 1.7% | 8.1% | 4.8 (3.6-6.5) | 0.55 |
| id-noun-pile | 2.2% | 9.6% | 4.4 (3.4-5.7) | 0.36 |
| id-tail-clause | 1.1% | 4.7% | 4.1 (2.8-5.9) | 0.48 |
| id-stock-opening | 0.7% | 2.5% | 3.8 (2.3-6.1) | 0.42 |
| id-generic-cta | 0.3% | 0.9% | 3.3 (1.5-7.3) | 0.28 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| id-colon-turn | 0.4% | 0.9% | 2.3 (1.1-4.8) | 0.32 |
| same-opening | 0.7% | 1.4% | 2.0 (1.1-3.4) | 0.26 |
| id-quick-question | 0.3% | 0.4% | 1.5 (0.6-3.7) | 0.21 |
| id-self-answer | 0.2% | 0.1% | 1.0 (0.2-4.2) | 0.00 |
| id-staged-reveal | 0.4% | 0.4% | 1.0 (0.4-2.6) | 0.00 |
| id-vague-authority | 1.1% | 0.6% | 0.6 (0.3-1.2) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic | ai | 14 | 66 | 64.3% |
| academic | human | 108 | 23 | 13.0% |
| caption | ai | 14 | 98 | 92.9% |
| career | ai | 14 | 89 | 71.4% |
| casual | ai | 60 | 74 | 51.7% |
| casual | human | 876 | 0 | 1.5% |
| chat answer | ai | 454 | 93 | 67.0% |
| code | human | 278 | 0 | 5.4% |
| discussion | human | 442 | 0 | 4.1% |
| email | ai | 14 | 100 | 100.0% |
| encyclopedia | human | 94 | 0 | 3.2% |
| journalism | ai | 74 | 62 | 54.1% |
| journalism | human | 370 | 0 | 2.7% |
| news | ai | 700 | 90 | 78.3% |
| news | human | 697 | 0 | 11.3% |
| product copy | ai | 14 | 62 | 50.0% |
| product | human | 800 | 0 | 0.6% |
| readme | ai | 12 | 83 | 50.0% |
| social post | ai | 16 | 89 | 68.8% |
| spoken | human | 29 | 0 | 0.0% |
| ui | human | 500 | 0 | 0.2% |

## Chinese: 420 human and 311 machine texts

On the 301 texts kept apart: AUC 0.614.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 37 | 5.5% | 23.5% |
| 10.0% of the human training texts | 0 | 7.9% | 30.1% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| zh-filler | 0.0% | 5.5% | 47.2 (2.9-782.4) | 1.89 |
| zh-leftover-chat | 0.0% | 3.2% | 28.3 (1.7-481.8) | 1.44 |
| zh-ai-disclaimer | 0.0% | 1.6% | too rare | default |
| emoji-bullets | 0.0% | 1.3% | too rare | default |
| hashtag-pile | 0.0% | 1.0% | too rare | default |
| zh-stock-opening | 0.0% | 1.0% | too rare | default |
| zh-vague-filler | 0.5% | 4.8% | 8.4 (2.2-31.6) | 1.19 |
| even-rhythm | 1.0% | 8.7% | 8.2 (3.1-22.1) | 1.60 |
| zh-list-announcement | 0.2% | 2.6% | 7.6 (1.4-43.1) | 1.33 |
| zh-action-slogan | 0.0% | 0.6% | too rare | default |
| zh-assistant-preamble | 0.0% | 0.6% | too rare | default |
| zh-stock-metaphor | 0.0% | 0.6% | too rare | default |
| zh-translationese | 1.2% | 6.1% | 4.8 (1.9-12.2) | 1.04 |
| emoji-line-ends | 0.0% | 0.3% | too rare | default |
| zh-hollow-importance | 0.0% | 0.3% | too rare | default |
| zh-trend-opening | 0.0% | 0.3% | too rare | default |
| zh-report-words | 0.2% | 1.0% | too rare | default |
| zh-contrast-frame | 0.5% | 1.6% | too rare | default |
| zh-vague-source | 0.5% | 1.6% | too rare | default |
| zh-you-ever | 0.5% | 1.3% | too rare | default |
| zh-officialese-verbs | 0.2% | 0.6% | too rare | default |
| zh-hope-ending | 1.7% | 2.6% | 1.5 (0.6-4.0) | 0.00 |
| leftover-placeholder | 0.0% | 0.0% | too rare | default |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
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
| zh-connector-pile | 1.4% | 1.3% | 0.9 (0.3-3.1) | 0.00 |
| zh-staged-reveal | 0.2% | 0.0% | too rare | default |
| zh-hedge-stack | 0.2% | 0.0% | too rare | default |
| zh-dash-pile | 1.2% | 0.3% | too rare | default |
| zh-overpromise | 0.5% | 0.0% | too rare | default |
| same-opening | 4.5% | 0.0% | 0.0 (0.0-0.6) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 21 | 0 | 4.8% |
| encyclopedia | human | 100 | 0 | 0.0% |
| finance | ai | 90 | 0 | 17.8% |
| finance | human | 90 | 0 | 3.3% |
| journalism | ai | 22 | 19 | 18.2% |
| news | human | 100 | 0 | 1.0% |
| qa | ai | 130 | 0 | 26.9% |
| qa | human | 130 | 0 | 4.6% |

## Japanese: 100 human and 129 machine texts

On the 107 texts kept apart: AUC 0.552.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 0 | 6.1% | 15.5% |
| 10.0% of the human training texts | 0 | 6.1% | 15.5% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| even-rhythm | 0.0% | 8.5% | 17.9 (1.1-299.6) | 1.69 |
| emoji-bullets | 0.0% | 2.3% | too rare | default |
| hashtag-pile | 0.0% | 2.3% | too rare | default |
| emoji-line-ends | 0.0% | 1.6% | too rare | default |
| leftover-markup | 0.0% | 0.8% | too rare | default |
| ja-leftover-chat | 0.0% | 0.8% | too rare | default |
| ja-connector-pile | 0.0% | 0.8% | too rare | default |
| ja-overpromise | 0.0% | 0.8% | too rare | default |
| ja-dash-pile | 0.0% | 0.8% | too rare | default |
| leftover-placeholder | 0.0% | 0.0% | too rare | default |
| bold-label-bullets | 0.0% | 0.0% | too rare | default |
| bold-scatter | 0.0% | 0.0% | too rare | default |
| triads | 0.0% | 0.0% | too rare | default |
| ja-contrast-frame | 0.0% | 0.0% | too rare | default |
| ja-stock-opening | 0.0% | 0.0% | too rare | default |
| ja-buzzword | 0.0% | 0.0% | too rare | default |
| ja-popularity-claim | 0.0% | 0.0% | too rare | default |
| ja-formal-pile | 0.0% | 0.0% | too rare | default |
| ja-hype-hook | 0.0% | 0.0% | too rare | default |
| ja-hope-ending | 0.0% | 0.0% | too rare | default |
| ja-thanks-closer | 0.0% | 0.0% | too rare | default |
| ja-vague-source | 0.0% | 0.0% | too rare | default |
| ja-empty-cta | 0.0% | 0.0% | too rare | default |
| ja-hedge-stack | 0.0% | 0.0% | too rare | default |
| ja-pseudo-insight | 0.0% | 0.0% | too rare | default |
| ja-meta-opening | 2.0% | 0.0% | too rare | default |
| same-opening | 3.0% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 32 | 0 | 0.0% |
| encyclopedia | human | 100 | 0 | 0.0% |
| journalism | ai | 33 | 0 | 9.1% |

## Korean: 100 human and 122 machine texts

On the 62 texts kept apart: AUC 0.610.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 33 | 3.2% | 22.6% |
| 10.0% of the human training texts | 0 | 3.2% | 25.8% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| even-rhythm | 0.0% | 7.4% | 15.6 (0.9-264.8) | 1.93 |
| emoji-line-ends | 0.0% | 3.3% | too rare | default |
| emoji-bullets | 0.0% | 2.5% | too rare | default |
| ko-formal-pile | 0.0% | 2.5% | too rare | default |
| ko-hope-ending | 0.0% | 2.5% | too rare | default |
| leftover-placeholder | 0.0% | 0.8% | too rare | default |
| hashtag-pile | 0.0% | 0.8% | too rare | default |
| ko-stock-opening | 0.0% | 0.8% | too rare | default |
| ko-empty-cta | 0.0% | 0.8% | too rare | default |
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
| ko-dash-pile | 3.0% | 1.6% | too rare | default |
| ko-popularity-claim | 2.0% | 0.8% | too rare | default |
| ko-hedge-stack | 1.0% | 0.0% | too rare | default |
| ko-overpromise | 2.0% | 0.0% | too rare | default |
| same-opening | 15.0% | 0.0% | 0.0 (0.0-0.4) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 31 | 0 | 6.5% |
| encyclopedia | human | 100 | 0 | 2.0% |
| journalism | ai | 32 | 0 | 18.8% |

## French: 100 human and 124 machine texts

On the 80 texts kept apart: AUC 0.544.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 2 | 5.1% | 19.5% |
| 10.0% of the human training texts | 0 | 12.8% | 19.5% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| leftover-placeholder | 0.0% | 11.3% | 23.4 (1.4-388.0) | 2.33 |
| even-rhythm | 0.0% | 4.8% | too rare | default |
| emoji-bullets | 0.0% | 4.0% | too rare | default |
| hashtag-pile | 0.0% | 2.4% | too rare | default |
| emoji-line-ends | 0.0% | 2.4% | too rare | default |
| fr-empty-cta | 0.0% | 2.4% | too rare | default |
| fr-contrast-frame | 0.0% | 0.8% | too rare | default |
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
| fr-hedge-stack | 0.0% | 0.0% | too rare | default |
| fr-pseudo-insight | 0.0% | 0.0% | too rare | default |
| fr-dash-pile | 7.0% | 3.2% | 0.5 (0.2-1.5) | 0.03 |
| same-opening | 10.0% | 0.8% | 0.1 (0.0-0.6) | 0.00 |
| fr-formal-pile | 4.0% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| encyclopedia | ai | 32 | 0 | 0.0% |
| encyclopedia | human | 100 | 0 | 0.0% |
| journalism | ai | 31 | 0 | 9.7% |
