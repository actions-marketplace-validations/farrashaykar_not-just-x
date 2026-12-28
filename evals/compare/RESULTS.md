# Results

Editor vercel/deepseek/deepseek-v4.1-flash-1214, judge vercel/deepseek/deepseek-v4.1-flash-1214. The method was fixed before the run and is in [README.md](README.md).

## English

12 tasks, 7 versions each. Rank 1 is best. In brackets: 95% interval over tasks.

| Arm | Version | Mean rank | Natural | Clear | Fits | Keeps the meaning |
|---|---|---|---|---|---|---|
| humanizer | 5.0.2, commit 772ddef | 2.6 (1.9 to 3.4) | 4.4 (4.1 to 4.8) | 4.9 (4.8 to 5.0) | 4.8 (4.6 to 5.0) | 4.4 (4.2 to 4.7) |
| avoid-ai-writing | 3.43.0, commit 31c6a9a | 3.8 (3.0 to 4.7) | 4.0 (3.7 to 4.4) | 4.9 (4.9 to 5.0) | 4.5 (4.0 to 4.8) | 4.4 (4.0 to 4.7) |
| plain | - | 4.2 (3.4 to 4.9) | 4.2 (3.9 to 4.5) | 4.7 (4.5 to 4.9) | 4.6 (4.4 to 4.8) | 4.1 (3.7 to 4.5) |
| no-ai-slop | 1.0.6, commit 000650b | 4.2 (3.3 to 5.2) | 4.2 (3.9 to 4.4) | 4.9 (4.8 to 4.9) | 4.5 (4.1 to 4.8) | 4.1 (3.5 to 4.5) |
| anti-slop | 4.1.9, commit bf84720 | 4.2 (3.5 to 5.0) | 4.2 (4.0 to 4.3) | 4.8 (4.6 to 5.0) | 4.5 (4.0 to 4.8) | 4.2 (3.7 to 4.6) |
| not-just-x | files 8d4f5348e1f9 | 4.3 (3.2 to 5.4) | 3.9 (3.5 to 4.3) | 4.5 (4.2 to 4.8) | 4.3 (3.9 to 4.7) | 4.5 (4.2 to 4.8) |
| stop-slop | main, 17 March 2026 (no releases), commit 8da1f03 | 4.7 (3.7 to 5.6) | 3.9 (3.6 to 4.3) | 4.9 (4.7 to 5.0) | 4.4 (4.1 to 4.7) | 3.9 (3.5 to 4.2) |

How often not-just-x was placed higher, in 36 readings:

| Against | Higher | Same place | Lower | Difference in rank |
|---|---|---|---|---|
| humanizer | 10 | 0 | 26 | -1.7 (-3.3 to 0.1) |
| avoid-ai-writing | 14 | 0 | 22 | -0.4 (-1.9 to 1.1) |
| plain | 18 | 0 | 18 | -0.1 (-1.4 to 1.1) |
| no-ai-slop | 20 | 0 | 16 | -0.1 (-1.6 to 1.5) |
| anti-slop | 17 | 0 | 19 | -0.1 (-1.6 to 1.6) |
| stop-slop | 19 | 0 | 17 | 0.4 (-1.2 to 1.9) |

Facts, and harm on the human text:

| Arm | Listed facts kept | Statements changed per text | Statements added per text | Words changed in the human text |
|---|---|---|---|---|
| humanizer | 100% | 0.2 | 0.0 | 10% |
| avoid-ai-writing | 99% | 0.1 | 0.0 | 7% |
| plain | 99% | 0.1 | 0.1 | 5% |
| no-ai-slop | 100% | 0.0 | 0.0 | 13% |
| anti-slop | 99% | 0.1 | 0.0 | 8% |
| not-just-x | 100% | 0.2 | 0.0 | 13% |
| stop-slop | 99% | 0.0 | 0.0 | 18% |

Machine habits, lower is less. The slop score is our own tool and favours our skill:

| Arm | Our slop score, 0 to 100 | Style words per 100 words (Kobak et al.) |
|---|---|---|
| (draft) | 84 | 4.0 |
| humanizer | 9 | 2.5 |
| avoid-ai-writing | 13 | 2.3 |
| plain | 17 | 2.3 |
| no-ai-slop | 6 | 2.2 |
| anti-slop | 6 | 2.5 |
| not-just-x | 12 | 1.8 |
| stop-slop | 3 | 2.1 |

Effort per text:

| Arm | Tokens read | Tokens written | List price | Seconds | Skill used | No file |
|---|---|---|---|---|---|---|
| humanizer | 32,801 | 3,593 | $0.005 | 42 | 12 of 12 | 0 |
| avoid-ai-writing | 459,376 | 11,338 | $0.028 | 129 | 12 of 12 | 0 |
| plain | 12,068 | 2,585 | $0.003 | 36 | - | 0 |
| no-ai-slop | 32,849 | 3,264 | $0.005 | 39 | 12 of 12 | 0 |
| anti-slop | 105,412 | 4,143 | $0.011 | 51 | 12 of 12 | 0 |
| not-just-x | 91,731 | 8,124 | $0.011 | 79 | 12 of 12 | 0 |
| stop-slop | 41,152 | 6,946 | $0.008 | 72 | 12 of 12 | 0 |

Mean rank by domain. One or two tasks each, so this only shows where to look:

| Arm | academic (2) | career (2) | casual (2) | clean (1) | code (1) | content (2) | product (2) |
|---|---|---|---|---|---|---|---|
| humanizer | 1.2 | 2.3 | 2.5 | 1.7 | 5.3 | 3.5 | 2.7 |
| avoid-ai-writing | 2.8 | 6.0 | 2.7 | 4.3 | 5.3 | 4.2 | 2.5 |
| plain | 4.3 | 4.5 | 4.7 | 6.0 | 2.3 | 3.0 | 4.3 |
| no-ai-slop | 6.3 | 2.2 | 6.0 | 3.0 | 4.0 | 4.8 | 2.5 |
| anti-slop | 4.0 | 4.2 | 4.2 | 3.0 | 2.3 | 5.5 | 4.8 |
| not-just-x | 5.0 | 4.7 | 2.7 | 7.0 | 2.0 | 4.3 | 4.5 |
| stop-slop | 4.3 | 4.2 | 5.3 | 3.0 | 6.7 | 2.7 | 6.7 |

## Indonesian

12 tasks, 9 versions each. Rank 1 is best. In brackets: 95% interval over tasks.

| Arm | Version | Mean rank | Natural | Clear | Fits | Keeps the meaning |
|---|---|---|---|---|---|---|
| avoid-ai-writing | 3.43.0, commit 31c6a9a | 3.7 (2.9 to 4.6) | 4.4 (4.2 to 4.7) | 4.9 (4.8 to 5.0) | 4.6 (4.4 to 4.8) | 4.5 (4.2 to 4.8) |
| humanizer-id | 2.6.0, commit e4807d9 | 4.4 (3.4 to 5.3) | 4.2 (4.0 to 4.4) | 4.9 (4.7 to 5.0) | 4.4 (4.1 to 4.6) | 4.6 (4.4 to 4.8) |
| humanizer | 5.0.2, commit 772ddef | 4.4 (3.4 to 5.5) | 4.3 (3.9 to 4.6) | 4.9 (4.8 to 5.0) | 4.5 (4.3 to 4.8) | 4.2 (3.8 to 4.6) |
| not-just-x | files 8d4f5348e1f9 | 4.6 (3.1 to 6.2) | 4.1 (3.8 to 4.3) | 4.9 (4.8 to 5.0) | 4.4 (3.9 to 4.8) | 4.3 (3.8 to 4.6) |
| plain | - | 4.7 (3.6 to 5.9) | 4.2 (3.9 to 4.4) | 4.9 (4.9 to 5.0) | 4.5 (4.2 to 4.7) | 4.2 (3.7 to 4.6) |
| anti-slop | 4.1.9, commit bf84720 | 5.3 (4.1 to 6.5) | 4.1 (3.9 to 4.4) | 4.8 (4.6 to 4.9) | 4.4 (4.1 to 4.7) | 4.0 (3.4 to 4.5) |
| humanizer-indonesia | 1.7.3, commit 52bd8d3 | 5.9 (4.7 to 7.0) | 3.9 (3.6 to 4.1) | 4.6 (4.3 to 4.8) | 4.2 (3.9 to 4.5) | 4.4 (4.2 to 4.6) |
| no-ai-slop | 1.0.6, commit 000650b | 6.0 (5.1 to 7.0) | 4.4 (4.1 to 4.7) | 4.8 (4.5 to 5.0) | 4.5 (4.2 to 4.7) | 3.3 (2.8 to 3.8) |
| stop-slop | main, 17 March 2026 (no releases), commit 8da1f03 | 6.1 (4.6 to 7.5) | 4.0 (3.7 to 4.3) | 4.7 (4.6 to 4.9) | 4.4 (4.1 to 4.7) | 3.7 (3.1 to 4.2) |

How often not-just-x was placed higher, in 36 readings:

| Against | Higher | Same place | Lower | Difference in rank |
|---|---|---|---|---|
| avoid-ai-writing | 14 | 0 | 22 | -0.9 (-2.8 to 1.1) |
| humanizer-id | 18 | 0 | 18 | -0.2 (-2.5 to 1.9) |
| humanizer | 18 | 0 | 18 | -0.1 (-2.1 to 1.9) |
| plain | 20 | 0 | 16 | 0.1 (-1.5 to 1.7) |
| anti-slop | 21 | 0 | 15 | 0.7 (-1.2 to 2.5) |
| humanizer-indonesia | 26 | 0 | 10 | 1.3 (-1.0 to 3.4) |
| no-ai-slop | 23 | 0 | 13 | 1.5 (-1.0 to 3.7) |
| stop-slop | 20 | 0 | 16 | 1.5 (-0.9 to 4.0) |

Facts, and harm on the human text:

| Arm | Listed facts kept | Statements changed per text | Statements added per text | Words changed in the human text |
|---|---|---|---|---|
| avoid-ai-writing | 100% | 0.0 | 0.0 | 7% |
| humanizer-id | 100% | 0.1 | 0.1 | 12% |
| humanizer | 100% | 0.1 | 0.0 | 5% |
| not-just-x | 99% | 0.0 | 0.0 | 8% |
| plain | 100% | 0.1 | 0.0 | 11% |
| anti-slop | 100% | 0.1 | 0.0 | 7% |
| humanizer-indonesia | 100% | 0.1 | 0.0 | 14% |
| no-ai-slop | 99% | 0.0 | 0.0 | 11% |
| stop-slop | 100% | 0.2 | 0.0 | 13% |

Machine habits, lower is less. The slop score is our own tool and favours our skill:

| Arm | Our slop score, 0 to 100 |
|---|---|
| (draft) | 64 |
| avoid-ai-writing | 48 |
| humanizer-id | 43 |
| humanizer | 52 |
| not-just-x | 42 |
| plain | 22 |
| anti-slop | 30 |
| humanizer-indonesia | 22 |
| no-ai-slop | 17 |
| stop-slop | 32 |

Effort per text:

| Arm | Tokens read | Tokens written | List price | Seconds | Skill used | No file |
|---|---|---|---|---|---|---|
| avoid-ai-writing | 420,065 | 12,065 | $0.028 | 127 | 12 of 12 | 0 |
| humanizer-id | 121,504 | 8,279 | $0.014 | 72 | 12 of 12 | 0 |
| humanizer | 34,513 | 3,543 | $0.005 | 31 | 12 of 12 | 0 |
| not-just-x | 138,181 | 9,119 | $0.013 | 80 | 12 of 12 | 0 |
| plain | 15,430 | 4,326 | $0.005 | 43 | - | 0 |
| anti-slop | 130,091 | 8,272 | $0.016 | 69 | 12 of 12 | 0 |
| humanizer-indonesia | 332,100 | 18,742 | $0.030 | 159 | 12 of 12 | 0 |
| no-ai-slop | 34,585 | 3,822 | $0.005 | 41 | 12 of 12 | 0 |
| stop-slop | 41,932 | 6,554 | $0.008 | 58 | 12 of 12 | 0 |

Mean rank by domain. One or two tasks each, so this only shows where to look:

| Arm | academic (2) | career (2) | casual (2) | clean (1) | code (1) | content (2) | product (2) |
|---|---|---|---|---|---|---|---|
| avoid-ai-writing | 2.2 | 4.2 | 5.0 | 4.3 | 4.0 | 2.5 | 4.2 |
| humanizer-id | 2.0 | 5.8 | 4.8 | 3.3 | 4.7 | 3.7 | 5.8 |
| humanizer | 4.2 | 5.0 | 2.8 | 7.0 | 3.0 | 4.3 | 5.3 |
| not-just-x | 6.7 | 2.0 | 4.2 | 1.3 | 9.0 | 5.8 | 3.5 |
| plain | 5.5 | 4.5 | 3.3 | 4.7 | 4.0 | 7.0 | 3.5 |
| anti-slop | 7.0 | 5.2 | 8.7 | 2.7 | 4.3 | 3.0 | 4.3 |
| humanizer-indonesia | 4.3 | 6.0 | 6.3 | 4.7 | 5.0 | 5.2 | 8.5 |
| no-ai-slop | 6.8 | 6.0 | 5.3 | 8.3 | 3.7 | 6.3 | 5.7 |
| stop-slop | 6.3 | 6.3 | 4.5 | 8.7 | 7.3 | 7.2 | 4.2 |

## Where not-just-x loses

### English

- **mean rank**: behind humanizer (may be chance), avoid-ai-writing (may be chance), plain (may be chance), no-ai-slop (may be chance), anti-slop (may be chance)
- **natural**: behind humanizer (may be chance), plain (may be chance), no-ai-slop (may be chance), anti-slop (may be chance), avoid-ai-writing (may be chance), stop-slop (may be chance)
- **clear**: behind avoid-ai-writing, humanizer, stop-slop, no-ai-slop, anti-slop (may be chance), plain (may be chance)
- **fits**: behind humanizer (may be chance), plain (may be chance), avoid-ai-writing (may be chance), anti-slop (may be chance), no-ai-slop (may be chance), stop-slop (may be chance)
- **statements changed**: behind no-ai-slop (may be chance), stop-slop (may be chance), plain (may be chance), anti-slop (may be chance), avoid-ai-writing (may be chance)
- **words changed in the human text**: behind plain (may be chance), avoid-ai-writing (may be chance), anti-slop (may be chance), humanizer (may be chance), no-ai-slop (may be chance)
- **our slop score**: behind stop-slop (may be chance), anti-slop (may be chance), no-ai-slop (may be chance), humanizer (may be chance)
- **list price**: behind plain, no-ai-slop, humanizer, stop-slop (may be chance)
- **seconds**: behind plain, no-ai-slop, humanizer, anti-slop, stop-slop (may be chance)

Tasks where not-just-x is in the lower half, with the judge's reason:

- en/academic-abstract-stairs, rank 5.7: The results sentence "from 18.4% at baseline to 24.1% while the signs were in place" is a genuine improvement in clarity, but "But the study had no control group" is informal for a journal and the closing "behaviour change is multifaceted" is exactly the generated-sounding tail the reviewer flagged.
- en/academic-discussion-maths, rank 4.3: The sentence 'The programme also points to the potential of student leadership, since Year 12 students led...' is a non sequitur that turns a design feature into a finding, although most of the data survive.
- en/career-lab-tech-cover-letter, rank 6.7: The middle is strong, yet “detail-oriented, methodical and dependable” and especially “skills and passion could contribute to Brackwater’s continued success” keep the generic language the request was meant to remove.
- en/clean-hurricane-fiona, rank 7.0: B has strong fixes in 'a Category 4 storm' and 'a move supported by Governor Pedro Pierluisi', but 'caused large-scale damage to critical water and power infrastructure, with winds as high as 130 miles (209 km) per hour and later reports of heavy rainfall and flash flooding' still wrongly attaches the reports to the damage.
- en/content-bus-timetable, rank 7.0: “We know change can be hard, and we are committed to keeping Halcombe and Fenlow moving” and “friendly team” keep the marketing-newsletter voice, while “have also withdrawn” makes the withdrawal sound already done.
- en/product-desk-lamp-listing, rank 5.7: The detail bullets work, but 'Each lamp is packed by hand' sits as an unlabelled bullet and 'Order yours today' leaves the ad-copy habit in place.

Facts it lost, changed or added:

- en/academic-discussion-maths, changed: "highlights the transformative potential of student leadership" to "points to the potential of student leadership"
- en/content-bus-timetable, changed: "we have made the difficult decision to withdraw the weekday 10:40 from Fenlow" to "We have also withdrawn the weekday 10:40 from Fenlow"

### Indonesian

- **mean rank**: behind avoid-ai-writing (may be chance), humanizer-id (may be chance), humanizer (may be chance)
- **natural**: behind avoid-ai-writing, no-ai-slop (may be chance), humanizer (may be chance), humanizer-id (may be chance), plain (may be chance), anti-slop (may be chance)
- **clear**: behind plain (may be chance), avoid-ai-writing (may be chance), humanizer (may be chance)
- **fits**: behind avoid-ai-writing (may be chance), humanizer (may be chance), no-ai-slop (may be chance), plain (may be chance), anti-slop (may be chance), stop-slop (may be chance)
- **keeps the meaning**: behind humanizer-id (may be chance), avoid-ai-writing (may be chance), humanizer-indonesia (may be chance)
- **listed facts kept**: behind plain (may be chance), humanizer (may be chance), stop-slop (may be chance), anti-slop (may be chance), avoid-ai-writing (may be chance), humanizer-indonesia (may be chance), humanizer-id (may be chance)
- **words changed in the human text**: behind humanizer (may be chance), anti-slop (may be chance), avoid-ai-writing (may be chance)
- **our slop score**: behind no-ai-slop, humanizer-indonesia, plain (may be chance), anti-slop (may be chance), stop-slop (may be chance)
- **list price**: behind plain, no-ai-slop, humanizer, stop-slop
- **seconds**: behind humanizer, no-ai-slop, plain, stop-slop (may be chance), anti-slop (may be chance), humanizer-id (may be chance)

Tasks where not-just-x is in the lower half, with the judge's reason:

- id/academic-diskusi-gizi-sekolah, rank 9.0: The data are easy to follow, but 'siswa yang jarang sarapan mendapat 6,4' drops the explicit 'rata-rata', 'mendapat' is less formal, and the opening topic sentence is gone.
- id/casual-bolu-pandan, rank 7.0: Opening with 'dan lupa kasih baking powder' spoils the later reveal, and 'ingatan gue juga harus ikut kerja' feels a bit forced.
- id/code-readme-jadwal-ronda, rank 9.0: The body is clear and keeps the holiday warning, but the retained "Semoga alat ini membantu pengurus lingkungan. Gimana menurut kalian..." is exactly the chatty, template-like ending a developer README should drop.
- id/content-relawan-rumah-baca, rank 7.7: The colloquial opening works, but the ending 'Gimana menurut kalian? Yuk, bagikan postingan ini dan ajak teman-temanmu!' still reads like engagement bait, and both 'kami percaya setiap anak...' and 'ikut menumbuhkan budaya literasi' are gone.

Facts it lost, changed or added:

- id/content-relawan-rumah-baca, lost: buka setiap Sabtu pukul 09.00-12.00

## The judge

- Across the three readings, 74% of reading pairs put two versions in the same order. Chance is 50%. All three readings agree on 61% of the pairs they all ranked.
- Labels or change lists were cut from 1 versions (anti-slop 1).
- 2 quotes of the fact check were not in the text and were dropped.
