# Results

Editor claude-sonnet-5-6, judge claude-opus-5-6. The method was fixed before the run and is in [README.md](README.md).

## English

12 tasks, 6 versions each. Rank 1 is best. In brackets: 95% interval over tasks.

| Arm | Version | Mean rank | Natural | Clear | Fits | Keeps the meaning |
|---|---|---|---|---|---|---|
| anti-slop | 4.1.9, commit bf84720 | 2.8 (1.9 to 3.8) | 4.2 (4.0 to 4.5) | 4.8 (4.5 to 5.0) | 4.8 (4.5 to 5.0) | 4.6 (4.1 to 5.0) |
| avoid-ai-writing | 3.43.0, commit 31c6a9a | 3.1 (2.4 to 3.9) | 3.9 (3.6 to 4.2) | 4.8 (4.5 to 5.0) | 4.8 (4.6 to 5.0) | 4.7 (4.4 to 5.0) |
| stop-slop | main, 17 March 2026 (no releases), commit 8da1f03 | 3.5 (2.7 to 4.4) | 4.3 (3.9 to 4.6) | 4.7 (4.5 to 4.9) | 4.4 (4.1 to 4.7) | 4.3 (3.9 to 4.5) |
| not-just-x | files b875e9e78c89 | 3.6 (3.0 to 4.3) | 3.9 (3.7 to 4.0) | 4.9 (4.7 to 5.0) | 4.5 (4.3 to 4.8) | 4.8 (4.6 to 5.0) |
| plain | - | 3.8 (3.0 to 4.5) | 4.1 (3.8 to 4.4) | 4.7 (4.4 to 4.9) | 4.5 (4.3 to 4.8) | 4.5 (4.3 to 4.8) |
| humanizer | 5.0.2, commit 772ddef | 4.2 (3.3 to 5.0) | 3.8 (3.4 to 4.1) | 4.8 (4.6 to 5.0) | 4.3 (3.9 to 4.5) | 4.8 (4.6 to 5.0) |

How often not-just-x was placed higher, in 24 readings:

| Against | Higher | Same place | Lower | Difference in rank |
|---|---|---|---|---|
| anti-slop | 8 | 2 | 14 | -0.8 (-2.0 to 0.5) |
| avoid-ai-writing | 8 | 2 | 14 | -0.5 (-1.7 to 0.7) |
| stop-slop | 13 | 0 | 11 | -0.0 (-1.2 to 1.1) |
| plain | 12 | 2 | 10 | 0.2 (-1.0 to 1.3) |
| humanizer | 14 | 0 | 10 | 0.6 (-0.4 to 1.6) |

Facts, and harm on the human text:

| Arm | Listed facts kept | Statements changed per text | Statements added per text | Words changed in the human text |
|---|---|---|---|---|
| anti-slop | 100% | 0.1 | 0.0 | 1% |
| avoid-ai-writing | 100% | 0.2 | 0.0 | 1% |
| stop-slop | 100% | 0.3 | 0.0 | 1% |
| not-just-x | 100% | 0.1 | 0.0 | 1% |
| plain | 100% | 0.3 | 0.0 | 1% |
| humanizer | 100% | 0.2 | 0.0 | 2% |

Machine habits, lower is less. The slop score is our own tool and favours our skill:

| Arm | Our slop score, 0 to 100 | Style words per 100 words (Kobak et al.) |
|---|---|---|
| (draft) | 27 | 3.5 |
| anti-slop | 10 | 3.5 |
| avoid-ai-writing | 16 | 3.4 |
| stop-slop | 14 | 2.7 |
| not-just-x | 13 | 3.1 |
| plain | 10 | 3.1 |
| humanizer | 22 | 3.3 |

Effort per text:

| Arm | Tokens read | Tokens written | List price | Seconds | Skill used | No file |
|---|---|---|---|---|---|---|
| anti-slop | 107,209 | 1,719 | $0.196 | 14 | 12 of 12 | 0 |
| avoid-ai-writing | 281,066 | 2,129 | $0.373 | 20 | 12 of 12 | 0 |
| stop-slop | 45,008 | 1,296 | $0.048 | 12 | 12 of 12 | 0 |
| not-just-x | 88,396 | 2,113 | $0.090 | 19 | 12 of 12 | 0 |
| plain | 31,742 | 854 | $0.030 | 9 | - | 0 |
| humanizer | 47,846 | 1,110 | $0.064 | 11 | 12 of 12 | 0 |

Mean rank by domain. One or two tasks each, so this only shows where to look:

| Arm | academic (2) | career (2) | casual (2) | clean (1) | code (1) | content (2) | product (2) |
|---|---|---|---|---|---|---|---|
| anti-slop | 2.5 | 2.8 | 3.0 | 4.5 | 4.0 | 1.0 | 3.5 |
| avoid-ai-writing | 2.8 | 1.8 | 3.0 | 4.5 | 6.0 | 2.0 | 3.8 |
| stop-slop | 2.3 | 4.3 | 3.5 | 1.0 | 4.5 | 5.0 | 3.5 |
| not-just-x | 3.3 | 5.0 | 2.5 | 4.5 | 2.0 | 4.0 | 3.5 |
| plain | 5.3 | 2.0 | 3.3 | 4.5 | 3.5 | 4.3 | 3.8 |
| humanizer | 5.0 | 5.3 | 5.8 | 2.0 | 1.0 | 4.8 | 3.0 |

## Indonesian

12 tasks, 8 versions each. Rank 1 is best. In brackets: 95% interval over tasks.

| Arm | Version | Mean rank | Natural | Clear | Fits | Keeps the meaning |
|---|---|---|---|---|---|---|
| avoid-ai-writing | 3.43.0, commit 31c6a9a | 3.7 (2.8 to 4.5) | 4.0 (3.8 to 4.3) | 4.7 (4.5 to 4.9) | 4.6 (4.3 to 4.9) | 4.8 (4.6 to 5.0) |
| stop-slop | main, 17 March 2026 (no releases), commit 8da1f03 | 4.1 (2.7 to 5.5) | 4.2 (3.8 to 4.5) | 4.7 (4.5 to 4.9) | 4.4 (4.0 to 4.7) | 4.3 (3.7 to 4.8) |
| humanizer-id | 2.6.0, commit e4807d9 | 4.1 (2.8 to 5.4) | 3.7 (3.2 to 4.2) | 4.7 (4.5 to 4.9) | 4.5 (4.1 to 4.9) | 4.8 (4.6 to 5.0) |
| anti-slop | 4.1.9, commit bf84720 | 4.3 (3.2 to 5.5) | 4.0 (3.7 to 4.3) | 4.7 (4.4 to 4.9) | 4.6 (4.3 to 4.9) | 4.5 (4.3 to 4.8) |
| not-just-x | files b875e9e78c89 | 4.5 (3.5 to 5.6) | 3.8 (3.5 to 4.1) | 4.8 (4.6 to 5.0) | 4.3 (3.9 to 4.7) | 5.0 (4.9 to 5.0) |
| plain | - | 4.8 (3.5 to 6.1) | 4.1 (3.5 to 4.5) | 4.9 (4.8 to 5.0) | 4.2 (3.7 to 4.7) | 4.3 (4.0 to 4.5) |
| humanizer | 5.0.2, commit 772ddef | 5.0 (3.9 to 6.1) | 3.8 (3.4 to 4.2) | 4.5 (4.3 to 4.8) | 4.5 (4.1 to 4.8) | 4.9 (4.8 to 5.0) |
| humanizer-indonesia | 1.7.3, commit 52bd8d3 | 5.5 (4.4 to 6.5) | 3.5 (3.1 to 3.9) | 4.6 (4.3 to 4.8) | 4.1 (3.7 to 4.5) | 4.7 (4.4 to 4.9) |

How often not-just-x was placed higher, in 24 readings:

| Against | Higher | Same place | Lower | Difference in rank |
|---|---|---|---|---|
| avoid-ai-writing | 9 | 0 | 15 | -0.8 (-2.5 to 0.8) |
| stop-slop | 11 | 0 | 13 | -0.5 (-2.3 to 1.3) |
| humanizer-id | 10 | 0 | 14 | -0.5 (-2.3 to 1.5) |
| anti-slop | 10 | 0 | 14 | -0.2 (-1.8 to 1.5) |
| plain | 13 | 0 | 11 | 0.3 (-1.7 to 2.3) |
| humanizer | 17 | 0 | 7 | 0.5 (-0.8 to 1.5) |
| humanizer-indonesia | 13 | 0 | 11 | 0.9 (-0.5 to 2.4) |

Facts, and harm on the human text:

| Arm | Listed facts kept | Statements changed per text | Statements added per text | Words changed in the human text |
|---|---|---|---|---|
| avoid-ai-writing | 100% | 0.0 | 0.0 | 6% |
| stop-slop | 99% | 0.3 | 0.1 | 6% |
| humanizer-id | 100% | 0.0 | 0.0 | 7% |
| anti-slop | 100% | 0.1 | 0.0 | 7% |
| not-just-x | 100% | 0.0 | 0.0 | 5% |
| plain | 100% | 0.2 | 0.0 | 7% |
| humanizer | 100% | 0.0 | 0.0 | 4% |
| humanizer-indonesia | 100% | 0.2 | 0.0 | 10% |

Machine habits, lower is less. The slop score is our own tool and favours our skill:

| Arm | Our slop score, 0 to 100 |
|---|---|
| (draft) | 32 |
| avoid-ai-writing | 25 |
| stop-slop | 30 |
| humanizer-id | 30 |
| anti-slop | 33 |
| not-just-x | 27 |
| plain | 30 |
| humanizer | 32 |
| humanizer-indonesia | 26 |

Effort per text:

| Arm | Tokens read | Tokens written | List price | Seconds | Skill used | No file |
|---|---|---|---|---|---|---|
| avoid-ai-writing | 288,101 | 2,161 | $0.376 | 19 | 12 of 12 | 0 |
| stop-slop | 41,766 | 1,455 | $0.048 | 12 | 12 of 12 | 0 |
| humanizer-id | 84,125 | 1,743 | $0.113 | 14 | 12 of 12 | 0 |
| anti-slop | 112,301 | 2,145 | $0.203 | 16 | 12 of 12 | 0 |
| not-just-x | 93,887 | 2,541 | $0.100 | 20 | 12 of 12 | 0 |
| plain | 31,728 | 1,115 | $0.035 | 10 | - | 0 |
| humanizer | 47,097 | 1,306 | $0.068 | 11 | 12 of 12 | 0 |
| humanizer-indonesia | 138,388 | 1,853 | $0.228 | 14 | 12 of 12 | 0 |

Mean rank by domain. One or two tasks each, so this only shows where to look:

| Arm | academic (2) | career (2) | casual (2) | clean (1) | code (1) | content (2) | product (2) |
|---|---|---|---|---|---|---|---|
| avoid-ai-writing | 1.5 | 5.0 | 3.5 | 5.0 | 5.0 | 3.0 | 4.3 |
| stop-slop | 3.8 | 4.5 | 4.5 | 4.0 | 6.0 | 2.0 | 4.8 |
| humanizer-id | 3.8 | 4.5 | 2.8 | 2.0 | 8.0 | 5.3 | 3.3 |
| anti-slop | 3.0 | 2.3 | 7.0 | 2.0 | 2.5 | 5.0 | 6.5 |
| not-just-x | 5.0 | 3.3 | 3.8 | 7.0 | 3.0 | 7.3 | 3.0 |
| plain | 6.8 | 4.3 | 5.3 | 2.0 | 1.0 | 3.8 | 7.3 |
| humanizer | 7.0 | 5.0 | 5.3 | 8.0 | 3.5 | 3.5 | 3.5 |
| humanizer-indonesia | 5.3 | 7.3 | 4.0 | 6.0 | 7.0 | 6.3 | 3.5 |

## Where not-just-x loses

### English

- **mean rank**: behind anti-slop (may be chance), avoid-ai-writing (may be chance), stop-slop (may be chance)
- **natural**: behind stop-slop, anti-slop (may be chance), plain (may be chance), avoid-ai-writing (may be chance)
- **fits**: behind avoid-ai-writing (may be chance), anti-slop (may be chance)
- **our slop score**: behind plain (may be chance), anti-slop (may be chance)
- **style words**: behind stop-slop, plain (may be chance)
- **list price**: behind plain, stop-slop, humanizer
- **seconds**: behind plain, humanizer, stop-slop, anti-slop

Tasks where not-just-x is in the lower half, with the judge's reason:

- en/career-cover-letter, rank 6.0: "We have to serve their meals on time, and the food has to suit them" turns what Priya learned into a general rule, and splits such as "I will finish it in June 2027" make the letter choppy and no less generic.
- en/career-cv-teacher, rank 4.0: "Turning curriculum goals into structured lessons and assessments" is plain and clear, but "I have written" and "I want to use" are slightly off for a CV and the diverse learners are dropped.
- en/clean-news-gas, rank 4.5: "by 10 billion cubic metres per year, to a total supply of 48 billion cubic metres per year" fixes the faulty "of a total supply" with a one-word change, though the repeated "supply" and "per year" stay slightly stiff; the other fixes ("natural gas", "euros", "saying that" without the comma) are all needed.
- en/content-library-fines, rank 5.0: "The cost is a longer wait for popular books, up from 9 days to 12" is plain and direct and "what happened to your returns and waiting times?" suits peers, but the emoji left at the ends of paragraphs ("📚", "⏳") keep a trace of the template.
- en/product-invoice-landing, rank 4.0: "Freelancers, let Pennywick send the payment reminders" names the buyer but is a flat, stiff call-out, while "so you don't have to write that awkward message" keeps the draft's awkwardness point and every section is plain and exact.

Facts it lost, changed or added:

- en/clean-news-gas, changed: "Russia already supplies liquefied natural gas to China" to "Russia already supplies natural gas to China"

### Indonesian

- **mean rank**: behind avoid-ai-writing (may be chance), stop-slop (may be chance), humanizer-id (may be chance), anti-slop (may be chance)
- **natural**: behind stop-slop (may be chance), plain (may be chance), anti-slop (may be chance), avoid-ai-writing (may be chance)
- **clear**: behind plain (may be chance)
- **fits**: behind anti-slop (may be chance), avoid-ai-writing (may be chance), humanizer-id (may be chance), humanizer (may be chance), stop-slop (may be chance)
- **words changed in the human text**: behind humanizer (may be chance)
- **our slop score**: behind avoid-ai-writing (may be chance), humanizer-indonesia (may be chance)
- **list price**: behind plain, stop-slop, humanizer
- **seconds**: behind plain, humanizer, stop-slop, humanizer-id, humanizer-indonesia, anti-slop, avoid-ai-writing (may be chance)

Tasks where not-just-x is in the lower half, with the judge's reason:

- id/academic-abstrak-paylater, rank 5.0: "Variabel ini menjelaskan 18% variasi" has a slightly loose referent after "kecenderungan perilaku konsumtif", but "menganalisis hubungan antara keduanya melalui pendekatan kuantitatif" is compact and formal.
- id/academic-latar-bawang, rank 5.0: "dari delapan kelompok tani di Brebes, baru tiga yang menerapkan" and "mengkaji biaya tersebut" flow well, but "Irigasi tetes menjadi salah satu alternatif teknologi hemat air" and "Kesenjangan pengetahuan inilah yang melatarbelakangi" keep the draft's template feel.
- id/clean-makan-siang, rank 7.0: It fixes "baik ... maupun" but leaves "purna waktu", "pada Anda" and "namun", while spending an optional edit on "informatif dan menarik".
- id/content-antrean-bengkel, rank 8.0: "Omzet ikut naik nggak? Jujur, belum saya hitung" keeps the template question, while "nginep", "udah" and the clipped "mekaniknya 4" go too casual for a professional register.
- id/content-email-dosen, rank 6.5: "Alasannya, kuesioner yang masuk baru 87" keeps the causal link explicit, but "jadwal bimbingan kita ... bisa digeser" and "Mohon kabari saya pilihan Ibu" are slightly blunt, and "Pertemuannya bisa langsung atau daring, mana yang nyaman bagi Ibu" is a little clipped.

## The judge

- Of the pairs that both readings put in an order, 81% have the same order twice. Chance is 50%.
- Asked to name the tool behind each version, the judge was right 59 times out of 163. Guessing gives about 24.0.
- Labels or change lists were cut from 0 versions.
- 0 quotes of the fact check were not in the text and were dropped.
