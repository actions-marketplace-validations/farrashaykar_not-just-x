# Evidence for the rules and the score

Written by `node tools/measure.mjs --write`. Do not edit by hand. The texts are described in [data/README.md](../data/README.md).

How to read this:

- The score counts habits of machine text. It does not say who wrote a text. People write some of these habits too, and good machine text has few of them.
- The weights were chosen on 60% of the texts. The tables with thresholds use only the other 40%.
- The ratio says how much more often a rule fires in machine texts than in human texts. Below 1 the habit is more common in human text, and the rule then
  weighs nothing. It is still shown as a cliché if it makes a text worse for the reader.
- Rows by genre use all texts, so they are slightly flattering. Small groups are noisy.
- Machine texts here come from many models and simple prompts. A text that was prompted or edited with care will score lower.

## English: 3133 human and 1602 machine texts

On the 1845 texts kept apart: AUC 0.802.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 53 | 5.5% | 51.3% |
| 10.0% of the human training texts | 37 | 9.0% | 60.4% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| leftover-placeholder | 0.0% | 2.6% | 162.3 (10.0-2636.3) | 0.97 |
| en-title-case-headings | 0.0% | 1.7% | 101.9 (6.2-1670.0) | 0.77 |
| bold-label-bullets | 0.0% | 1.1% | 68.4 (4.1-1137.2) | 0.58 |
| en-formula-ending | 0.0% | 2.3% | 48.9 (9.6-249.7) | 0.51 |
| en-by-doing | 0.0% | 0.7% | 45.0 (2.7-762.6) | 0.06 |
| en-connectors | 0.1% | 3.3% | 38.2 (10.7-135.7) | 0.81 |
| en-template-heading | 0.0% | 0.3% | too rare | default |
| en-false-balance | 0.0% | 0.2% | too rare | default |
| bold-title | 0.0% | 1.3% | 15.9 (0.9-275.6) | 0.37 |
| en-post-lesson | 0.5% | 9.1% | 15.7 (5.4-45.8) | 1.34 |
| en-post-most-people | 0.8% | 12.3% | 13.6 (5.8-31.9) | 1.34 |
| hashtag-pile | 0.0% | 0.2% | too rare | default |
| en-contrast-frame | 0.8% | 9.5% | 11.7 (7.7-17.7) | 1.37 |
| en-post-insight | 0.3% | 3.9% | 11.6 (6.1-22.3) | 0.97 |
| en-no-tradeoff | 0.1% | 1.3% | 11.4 (3.7-35.2) | 0.54 |
| en-importance-claim | 0.4% | 4.7% | 11.1 (6.2-19.7) | 0.92 |
| en-chat-wrapper | 0.0% | 0.5% | 11.1 (2.0-62.8) | 0.77 |
| en-report-words | 1.7% | 18.4% | 11.0 (8.2-14.6) | 0.98 |
| en-contrast-tail | 0.6% | 6.5% | 10.0 (6.2-15.9) | 0.80 |
| en-plain-adjectives | 1.3% | 11.5% | 8.5 (6.1-11.8) | 1.40 |
| en-self-answer | 0.0% | 0.3% | too rare | default |
| en-staged-reveal | 0.5% | 3.1% | 5.9 (3.4-10.2) | 0.74 |
| en-fancy-is | 0.0% | 0.2% | too rare | default |
| triads | 2.4% | 13.7% | 5.7 (4.4-7.3) | 0.83 |
| en-post-if-you | 3.7% | 20.0% | 5.4 (3.5-8.3) | 1.41 |
| en-honestly-beat | 0.1% | 0.8% | 5.3 (1.8-15.5) | 0.62 |
| en-inflated-business | 1.9% | 9.9% | 5.3 (3.9-7.2) | 0.63 |
| en-participle-tail | 2.8% | 14.2% | 5.1 (4.0-6.5) | 0.91 |
| en-noun-pile | 2.7% | 12.6% | 4.7 (3.6-6.1) | 0.94 |
| even-rhythm | 3.4% | 15.4% | 4.4 (3.6-5.5) | 0.81 |
| en-held-back | 0.3% | 1.3% | 4.4 (2.1-9.5) | 0.46 |
| en-inflated-words | 2.7% | 9.9% | 3.6 (2.8-4.7) | 0.45 |
| en-product-cliche | 0.4% | 1.3% | 2.9 (1.5-5.7) | 0.65 |
| en-negation-list | 0.4% | 1.2% | 2.6 (1.3-5.2) | 0.46 |
| en-mind-reading | 0.2% | 0.4% | 2.5 (0.8-7.6) | 0.17 |
| en-stock-opening | 0.9% | 2.3% | 2.5 (1.5-4.0) | 0.02 |
| en-vague-authority | 0.8% | 1.9% | 2.4 (1.4-4.0) | 0.22 |
| en-academic-cliche | 2.5% | 4.8% | 2.2 (0.5-9.0) | 0.00 |
| en-quick-question | 0.2% | 0.3% | 2.0 (0.6-6.4) | 0.00 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| en-cutoff-note | 0.0% | 0.0% | too rare | default |
| en-colon-turn | 1.1% | 1.9% | 1.7 (1.0-2.7) | 0.33 |
| emoji-line-ends | 0.3% | 0.4% | 1.5 (0.5-4.0) | 0.00 |
| en-generic-cta | 1.1% | 1.4% | 1.2 (0.7-2.1) | 0.00 |
| emoji-bullets | 0.1% | 0.1% | too rare | default |
| en-aphorism | 0.6% | 0.6% | 1.0 (0.4-2.1) | 0.00 |
| bold-scatter | 0.4% | 0.3% | 0.9 (0.3-2.3) | 0.00 |
| en-filler | 1.2% | 0.9% | 0.8 (0.4-1.4) | 0.00 |
| same-opening | 1.7% | 1.1% | 0.7 (0.4-1.2) | 0.00 |
| en-leftover-chat | 0.1% | 0.0% | too rare | default |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic-arxiv | human | 150 | 0 | 6.7% |
| academic_essay | ai | 42 | 87 | 76.2% |
| ai_paraphrase | ai | 46 | 28 | 32.6% |
| ai_raw | ai | 697 | 39 | 35.3% |
| application_essay | ai | 42 | 93 | 85.7% |
| biomedical | human | 13 | 0 | 7.7% |
| blog_post | ai | 42 | 68 | 54.8% |
| casual | ai | 40 | 43 | 27.5% |
| classics-gutenberg | human | 87 | 0 | 0.0% |
| creative-writingprompts | human | 150 | 0 | 0.7% |
| discussion_board | ai | 21 | 79 | 71.4% |
| docs | human | 200 | 0 | 1.0% |
| encyclopedia-wikipedia | human | 150 | 0 | 1.3% |
| essay | human | 78 | 0 | 0.0% |
| essay-college | human | 70 | 7 | 1.4% |
| essay-hewlett | human | 88 | 0 | 2.3% |
| essay-toefl | human | 90 | 0 | 2.2% |
| explanation-eli5 | human | 150 | 0 | 4.7% |
| jabarian | human | 59 | 0 | 13.6% |
| learner | human | 87 | 0 | 1.1% |
| linkedin | ai | 600 | 62 | 50.5% |
| linkedin | human | 600 | 0 | 8.3% |
| marketing_copy | ai | 42 | 89 | 76.2% |
| news-bbc | human | 60 | 0 | 0.0% |
| news-ccnews | human | 90 | 0 | 0.0% |
| news-wikinews | human | 90 | 0 | 2.2% |
| news_article | ai | 21 | 56 | 38.1% |
| old_testset | human | 15 | 0 | 0.0% |
| prompt | human | 180 | 0 | 0.0% |
| qa-stackexchange | human | 150 | 0 | 2.0% |
| review-amazon | human | 150 | 0 | 1.3% |
| social-reddit | human | 150 | 0 | 0.7% |
| speech | human | 76 | 0 | 5.3% |
| ui | human | 200 | 0 | 0.0% |

## Indonesian: 3894 human and 1386 machine texts

On the 2174 texts kept apart: AUC 0.919.

| Threshold set at | Score | Human texts above it | Machine texts above it |
|---|---|---|---|
| 5.0% of the human training texts | 56 | 3.8% | 73.2% |
| 10.0% of the human training texts | 33 | 9.3% | 81.0% |

| Rule | Human texts | Machine texts | Ratio (95% interval) | Weight |
|---|---|---|---|---|
| bold-label-bullets | 0.0% | 14.7% | 1148.6 (71.6-18413.4) | 1.62 |
| bold-title | 0.0% | 26.7% | 474.4 (28.8-7814.1) | 0.99 |
| id-leftover-chat | 0.0% | 4.9% | 384.7 (23.8-6209.4) | 1.38 |
| emoji-bullets | 0.0% | 2.4% | 188.2 (11.5-3068.8) | 0.48 |
| leftover-placeholder | 0.0% | 4.3% | 111.4 (22.1-562.4) | 1.14 |
| id-chat-wrapper | 0.0% | 3.5% | 92.7 (18.3-469.8) | 1.20 |
| emoji-line-ends | 0.1% | 3.3% | 37.3 (12.6-110.4) | 1.01 |
| id-casual-lesson | 0.1% | 1.8% | 28.6 (7.8-104.8) | 0.29 |
| id-false-balance | 0.1% | 1.2% | 19.7 (5.2-73.9) | 0.20 |
| bold-scatter | 0.6% | 11.8% | 18.7 (12.3-28.5) | 0.83 |
| id-aphorism | 0.1% | 1.9% | 17.2 (6.3-46.4) | 0.70 |
| even-rhythm | 2.3% | 33.1% | 14.3 (11.5-17.7) | 1.76 |
| id-negation-list | 0.0% | 0.1% | too rare | default |
| hashtag-pile | 0.2% | 2.2% | 13.2 (5.7-30.7) | 0.59 |
| id-report-words | 1.4% | 17.9% | 13.0 (9.8-17.4) | 1.04 |
| id-not-only | 0.1% | 1.4% | 12.2 (4.4-33.9) | 0.44 |
| id-casual-cta | 0.1% | 0.7% | 11.8 (3.0-46.8) | 0.11 |
| id-hopeful-ending | 1.7% | 20.3% | 11.5 (8.9-14.9) | 1.43 |
| id-connectors | 3.2% | 35.7% | 11.3 (9.3-13.6) | 1.35 |
| id-word-pairs | 1.1% | 11.9% | 10.9 (7.9-15.2) | 1.25 |
| id-contrast-frame | 0.2% | 2.0% | 10.7 (4.8-23.8) | 0.68 |
| id-importance-claim | 1.8% | 18.1% | 10.2 (7.8-13.2) | 1.56 |
| id-anonymous-quote | 0.2% | 2.2% | 9.3 (4.5-19.2) | 0.81 |
| id-lebih | 0.8% | 7.3% | 9.0 (6.1-13.4) | 0.48 |
| id-inflated-business | 1.8% | 11.6% | 6.5 (5.0-8.6) | 0.44 |
| id-inflated-words | 0.8% | 4.6% | 5.8 (3.8-8.8) | 0.56 |
| id-jujur-opener | 0.2% | 1.0% | 5.4 (2.3-13.1) | 0.69 |
| id-product-cliche | 0.4% | 2.1% | 5.3 (2.9-9.9) | 0.47 |
| id-vague-amount | 0.1% | 0.6% | 5.3 (1.7-16.6) | 0.00 |
| id-filler | 1.3% | 6.3% | 4.9 (3.5-6.8) | 0.63 |
| id-stiff-translation | 1.7% | 7.8% | 4.6 (3.4-6.2) | 0.47 |
| triads | 1.8% | 8.1% | 4.5 (3.3-6.0) | 0.53 |
| id-noun-pile | 2.4% | 9.6% | 4.1 (3.1-5.2) | 0.32 |
| id-tail-clause | 1.2% | 4.7% | 3.8 (2.6-5.5) | 0.46 |
| id-stock-opening | 0.7% | 2.5% | 3.5 (2.1-5.7) | 0.41 |
| id-generic-cta | 0.3% | 0.9% | 3.1 (1.4-6.8) | 0.27 |
| leftover-markup | 0.0% | 0.0% | too rare | default |
| id-colon-turn | 0.4% | 0.9% | 2.1 (1.0-4.4) | 0.30 |
| same-opening | 0.8% | 1.4% | 1.8 (1.1-3.2) | 0.24 |
| id-quick-question | 0.3% | 0.4% | 1.4 (0.5-3.4) | 0.20 |
| id-staged-reveal | 0.4% | 0.4% | 0.9 (0.4-2.5) | 0.00 |
| id-self-answer | 0.2% | 0.1% | 0.9 (0.2-3.9) | 0.00 |
| id-vague-authority | 1.2% | 0.6% | 0.6 (0.3-1.1) | 0.00 |

| Genre | Label | Texts | Median score | Above 60 |
|---|---|---|---|---|
| academic | ai | 14 | 65 | 57.1% |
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
| journalism | ai | 74 | 61 | 51.4% |
| journalism | human | 370 | 0 | 2.4% |
| news | ai | 700 | 90 | 77.3% |
| news | human | 697 | 0 | 10.5% |
| product copy | ai | 14 | 61 | 50.0% |
| product | human | 800 | 0 | 0.6% |
| readme | ai | 12 | 84 | 50.0% |
| social post | ai | 16 | 89 | 68.8% |
| spoken | human | 29 | 0 | 0.0% |
| ui | human | 200 | 0 | 0.0% |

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
