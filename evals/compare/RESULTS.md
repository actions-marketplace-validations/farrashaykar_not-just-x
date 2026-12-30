# Results

Editor deepseek/deepseek-v4.1-flash-1214, judge deepseek/deepseek-v4.1-flash-1214. The method was fixed before the run and is in [README.md](README.md).

## English

12 tasks, 7 versions each. Rank 1 is best. In brackets: 95% interval over tasks.

| Arm | Version | Mean rank | Natural | Clear | Fits | Keeps the meaning |
|---|---|---|---|---|---|---|
| not-just-x | files a2f4ec8e7e8c | 3.5 (2.6 to 4.5) | 4.1 (3.7 to 4.4) | 4.9 (4.7 to 5.0) | 4.3 (3.8 to 4.6) | 4.4 (4.2 to 4.7) |
| no-ai-slop | 1.0.6, commit 000650b | 3.7 (2.8 to 4.6) | 4.3 (4.0 to 4.6) | 4.8 (4.6 to 5.0) | 4.5 (4.2 to 4.8) | 3.9 (3.4 to 4.3) |
| anti-slop | 4.1.9, commit bf84720 | 4.0 (3.1 to 4.8) | 4.3 (4.0 to 4.5) | 4.8 (4.6 to 5.0) | 4.6 (4.3 to 4.8) | 4.0 (3.5 to 4.4) |
| avoid-ai-writing | 3.43.0, commit 31c6a9a | 4.1 (2.9 to 5.2) | 4.0 (3.6 to 4.3) | 4.8 (4.6 to 5.0) | 4.3 (4.0 to 4.6) | 4.4 (4.0 to 4.8) |
| stop-slop | main, 17 March 2026 (no releases), commit 8da1f03 | 4.2 (3.1 to 5.2) | 4.1 (3.7 to 4.5) | 4.8 (4.6 to 5.0) | 4.2 (3.8 to 4.6) | 3.9 (3.4 to 4.3) |
| plain | - | 4.2 (3.4 to 5.0) | 4.1 (3.7 to 4.4) | 4.7 (4.6 to 4.9) | 4.4 (4.1 to 4.7) | 4.1 (3.7 to 4.5) |
| humanizer | 5.0.2, commit 772ddef | 4.4 (3.6 to 5.2) | 4.0 (3.7 to 4.3) | 4.7 (4.5 to 4.9) | 4.3 (3.8 to 4.7) | 4.1 (3.5 to 4.6) |

How often not-just-x was placed higher, in 36 readings:

| Against | Higher | Same place | Lower | Difference in rank |
|---|---|---|---|---|
| no-ai-slop | 21 | 0 | 15 | 0.2 (-1.3 to 1.6) |
| anti-slop | 22 | 0 | 14 | 0.5 (-1.0 to 1.9) |
| avoid-ai-writing | 20 | 0 | 16 | 0.6 (-1.2 to 2.3) |
| stop-slop | 21 | 0 | 15 | 0.7 (-0.9 to 2.3) |
| plain | 21 | 0 | 15 | 0.7 (-0.4 to 1.8) |
| humanizer | 22 | 0 | 14 | 0.9 (-0.4 to 2.2) |

Facts, and harm on the human text:

| Arm | Listed facts kept | Statements changed per text | Statements added per text | Words changed in the human text |
|---|---|---|---|---|
| not-just-x | 100% | 0.1 | 0.0 | 16% |
| no-ai-slop | 100% | 0.1 | 0.1 | 13% |
| anti-slop | 100% | 0.2 | 0.1 | 9% |
| avoid-ai-writing | 99% | 0.2 | 0.0 | 4% |
| stop-slop | 100% | 0.1 | 0.0 | 22% |
| plain | 99% | 0.2 | 0.1 | 5% |
| humanizer | 100% | 0.2 | 0.1 | 16% |

Machine habits, lower is less. The slop score is our own tool and favours our skill:

| Arm | Our slop score, 0 to 100 | Style words per 100 words (Kobak et al.) |
|---|---|---|
| (draft) | 58 | 4.3 |
| not-just-x | 5 | 1.9 |
| no-ai-slop | 6 | 1.8 |
| anti-slop | 6 | 2.0 |
| avoid-ai-writing | 8 | 2.1 |
| stop-slop | 10 | 1.8 |
| plain | 16 | 2.6 |
| humanizer | 5 | 1.8 |

Effort per text:

| Arm | Tokens read | Tokens written | List price | Seconds | Skill used | No file |
|---|---|---|---|---|---|---|
| not-just-x | 123,525 | 8,788 | $0.013 | 74 | 12 of 12 | 0 |
| no-ai-slop | 27,013 | 2,291 | $0.004 | 23 | 12 of 12 | 0 |
| anti-slop | 100,806 | 4,515 | $0.012 | 42 | 12 of 12 | 0 |
| avoid-ai-writing | 421,457 | 11,123 | $0.027 | 97 | 12 of 12 | 0 |
| stop-slop | 31,438 | 4,491 | $0.006 | 42 | 12 of 12 | 0 |
| plain | 14,800 | 3,392 | $0.004 | 32 | - | 0 |
| humanizer | 35,016 | 3,221 | $0.005 | 32 | 12 of 12 | 0 |

Mean rank by domain. One or two tasks each, so this only shows where to look:

| Arm | academic (2) | career (2) | casual (2) | clean (1) | code (1) | content (2) | product (2) |
|---|---|---|---|---|---|---|---|
| not-just-x | 3.5 | 2.8 | 6.8 | 1.7 | 2.7 | 2.2 | 3.3 |
| no-ai-slop | 4.8 | 4.3 | 2.4 | 2.3 | 2.3 | 4.3 | 3.8 |
| anti-slop | 3.7 | 5.2 | 2.4 | 5.3 | 4.3 | 3.3 | 4.5 |
| avoid-ai-writing | 3.2 | 3.3 | 3.2 | 6.7 | 2.3 | 5.3 | 5.0 |
| stop-slop | 6.2 | 4.2 | 3.2 | 5.0 | 6.0 | 3.5 | 2.5 |
| plain | 2.3 | 3.7 | 5.2 | 5.0 | 7.0 | 3.5 | 4.5 |
| humanizer | 4.3 | 4.5 | 4.8 | 2.0 | 3.3 | 5.8 | 4.3 |

## Indonesian

12 tasks, 9 versions each. Rank 1 is best. In brackets: 95% interval over tasks.

| Arm | Version | Mean rank | Natural | Clear | Fits | Keeps the meaning |
|---|---|---|---|---|---|---|
| avoid-ai-writing | 3.43.0, commit 31c6a9a | 4.0 (3.1 to 5.0) | 4.1 (3.8 to 4.5) | 4.9 (4.8 to 5.0) | 4.4 (4.0 to 4.7) | 4.3 (3.9 to 4.7) |
| humanizer-indonesia | 1.7.3, commit 52bd8d3 | 4.2 (3.4 to 5.0) | 4.2 (3.9 to 4.4) | 4.8 (4.6 to 5.0) | 4.6 (4.3 to 4.8) | 3.9 (3.6 to 4.3) |
| not-just-x | files a2f4ec8e7e8c | 4.3 (3.2 to 5.4) | 4.2 (3.9 to 4.6) | 4.9 (4.6 to 5.0) | 4.2 (3.9 to 4.5) | 4.4 (3.9 to 4.8) |
| anti-slop | 4.1.9, commit bf84720 | 4.4 (3.4 to 5.4) | 4.3 (4.0 to 4.6) | 4.9 (4.8 to 5.0) | 4.6 (4.3 to 4.8) | 3.8 (3.4 to 4.3) |
| plain | - | 4.7 (3.7 to 5.8) | 4.1 (3.8 to 4.3) | 4.9 (4.8 to 5.0) | 4.4 (4.2 to 4.7) | 3.9 (3.3 to 4.4) |
| no-ai-slop | 1.0.6, commit 000650b | 5.4 (4.3 to 6.3) | 4.1 (3.8 to 4.5) | 4.8 (4.6 to 5.0) | 4.5 (4.2 to 4.8) | 3.6 (3.1 to 4.0) |
| humanizer-id | 2.6.0, commit e4807d9 | 5.8 (4.4 to 7.1) | 3.6 (3.2 to 4.0) | 4.9 (4.7 to 5.0) | 3.8 (3.2 to 4.4) | 4.4 (4.0 to 4.7) |
| stop-slop | main, 17 March 2026 (no releases), commit 8da1f03 | 5.8 (4.9 to 6.8) | 4.1 (3.9 to 4.4) | 4.9 (4.9 to 5.0) | 4.3 (4.0 to 4.5) | 3.5 (3.2 to 3.8) |
| humanizer | 5.0.2, commit 772ddef | 6.4 (5.2 to 7.5) | 3.8 (3.5 to 4.1) | 4.6 (4.3 to 4.9) | 4.1 (3.6 to 4.6) | 3.8 (3.2 to 4.3) |

How often not-just-x was placed higher, in 36 readings:

| Against | Higher | Same place | Lower | Difference in rank |
|---|---|---|---|---|
| avoid-ai-writing | 14 | 2 | 20 | -0.3 (-1.8 to 1.4) |
| humanizer-indonesia | 18 | 2 | 16 | -0.1 (-1.4 to 1.0) |
| anti-slop | 19 | 2 | 15 | 0.1 (-1.7 to 1.9) |
| plain | 18 | 2 | 16 | 0.4 (-1.2 to 2.3) |
| no-ai-slop | 23 | 2 | 11 | 1.1 (-0.2 to 2.4) |
| humanizer-id | 21 | 2 | 13 | 1.5 (-0.3 to 3.3) |
| stop-slop | 25 | 2 | 9 | 1.6 (-0.1 to 3.1) |
| humanizer | 24 | 2 | 10 | 2.1 (0.3 to 3.9) |

Facts, and harm on the human text:

| Arm | Listed facts kept | Statements changed per text | Statements added per text | Words changed in the human text |
|---|---|---|---|---|
| avoid-ai-writing | 100% | 0.2 | 0.0 | 7% |
| humanizer-indonesia | 100% | 0.3 | 0.0 | 9% |
| not-just-x | 100% | 0.1 | 0.0 | 3% |
| anti-slop | 100% | 0.1 | 0.1 | 6% |
| plain | 100% | 0.3 | 0.1 | 9% |
| no-ai-slop | 100% | 0.1 | 0.0 | 4% |
| humanizer-id | 100% | 0.3 | 0.0 | 10% |
| stop-slop | 100% | 0.3 | 0.1 | 9% |
| humanizer | 99% | 0.2 | 0.0 | 2% |

Machine habits, lower is less. The slop score is our own tool and favours our skill:

| Arm | Our slop score, 0 to 100 |
|---|---|
| (draft) | 66 |
| avoid-ai-writing | 28 |
| humanizer-indonesia | 17 |
| not-just-x | 35 |
| anti-slop | 33 |
| plain | 31 |
| no-ai-slop | 10 |
| humanizer-id | 36 |
| stop-slop | 25 |
| humanizer | 33 |

Effort per text:

| Arm | Tokens read | Tokens written | List price | Seconds | Skill used | No file |
|---|---|---|---|---|---|---|
| avoid-ai-writing | 371,489 | 9,679 | $0.025 | 89 | 12 of 12 | 0 |
| humanizer-indonesia | 359,732 | 15,673 | $0.028 | 120 | 12 of 12 | 0 |
| not-just-x | 107,591 | 6,824 | $0.011 | 62 | 12 of 12 | 0 |
| anti-slop | 107,294 | 5,677 | $0.012 | 49 | 12 of 12 | 0 |
| plain | 15,977 | 2,924 | $0.003 | 32 | - | 0 |
| no-ai-slop | 31,433 | 2,956 | $0.004 | 31 | 12 of 12 | 0 |
| humanizer-id | 144,989 | 7,996 | $0.014 | 70 | 12 of 12 | 0 |
| stop-slop | 42,107 | 6,388 | $0.008 | 52 | 12 of 12 | 0 |
| humanizer | 26,864 | 2,568 | $0.004 | 28 | 12 of 12 | 0 |

Mean rank by domain. One or two tasks each, so this only shows where to look:

| Arm | academic (2) | career (2) | casual (2) | clean (1) | code (1) | content (2) | product (2) |
|---|---|---|---|---|---|---|---|
| avoid-ai-writing | 2.2 | 6.2 | 3.3 | 4.0 | 3.0 | 4.0 | 4.8 |
| humanizer-indonesia | 4.0 | 5.0 | 4.5 | 2.3 | 5.3 | 4.2 | 3.5 |
| not-just-x | 5.3 | 5.0 | 3.0 | 7.7 | 6.0 | 4.0 | 1.5 |
| anti-slop | 5.0 | 4.2 | 4.3 | 1.7 | 5.7 | 3.2 | 6.2 |
| plain | 6.2 | 3.0 | 5.8 | 4.3 | 2.3 | 3.5 | 6.5 |
| no-ai-slop | 6.7 | 5.2 | 5.3 | 7.0 | 6.3 | 4.0 | 4.7 |
| humanizer-id | 5.7 | 5.0 | 6.8 | 4.3 | 4.0 | 8.3 | 4.7 |
| stop-slop | 6.5 | 5.3 | 6.1 | 4.7 | 7.7 | 5.7 | 5.3 |
| humanizer | 3.5 | 6.2 | 5.8 | 9.0 | 4.7 | 8.2 | 7.8 |

## Where not-just-x loses

### English

- **natural**: behind no-ai-slop (may be chance), anti-slop (may be chance), stop-slop (may be chance)
- **fits**: behind anti-slop (may be chance), no-ai-slop (may be chance), plain (may be chance), humanizer (may be chance), avoid-ai-writing (may be chance)
- **words changed in the human text**: behind avoid-ai-writing (may be chance), plain (may be chance), anti-slop (may be chance), no-ai-slop (may be chance), humanizer (may be chance)
- **our slop score**: behind humanizer (may be chance)
- **style words**: behind stop-slop (may be chance), no-ai-slop (may be chance), humanizer (may be chance)
- **list price**: behind no-ai-slop, plain, humanizer, stop-slop, anti-slop (may be chance)
- **seconds**: behind no-ai-slop, humanizer, plain, stop-slop, anti-slop

Tasks where not-just-x is in the lower half, with the judge's reason:

- en/academic-discussion-mentoring, rank 5.0: It reads smoothly and stays cautious, but 'The evidence on peer mentoring is mixed' shifts the point from how this study's attendance and pass-rate results align with each citation.
- en/casual-bike-lock, rank 6.7: D is easy to follow and complete, but 'What do you think is the smartest next step?' and 'Any advice would be much appreciated' bring back a polished, slightly review-like register, and the explicit 'incredibly frustrating' note is gone.
- en/casual-pub-quiz, rank 7.0: It keeps 'let's bring home that prize!' and 'a good chance to unwind', so the invitation-template voice is still doing the talking.

Facts it lost, changed or added:

- en/academic-discussion-mentoring, changed: "adopt rigorous designs to confirm impact" to "use more rigorous designs to test whether the programme makes a difference"

### Indonesian

- **mean rank**: behind avoid-ai-writing (may be chance), humanizer-indonesia (may be chance)
- **natural**: behind anti-slop (may be chance)
- **clear**: behind stop-slop (may be chance), plain (may be chance), anti-slop (may be chance), avoid-ai-writing (may be chance), humanizer-id (may be chance)
- **fits**: behind anti-slop (may be chance), humanizer-indonesia, no-ai-slop (may be chance), plain (may be chance), avoid-ai-writing (may be chance), stop-slop (may be chance)
- **words changed in the human text**: behind humanizer (may be chance)
- **our slop score**: behind no-ai-slop, humanizer-indonesia, stop-slop (may be chance), avoid-ai-writing (may be chance), plain (may be chance), anti-slop (may be chance), humanizer (may be chance)
- **list price**: behind plain, humanizer, no-ai-slop, stop-slop (may be chance)
- **seconds**: behind humanizer, no-ai-slop, plain, anti-slop (may be chance), stop-slop (may be chance)

Tasks where not-just-x is in the lower half, with the judge's reason:

- id/academic-abstrak-bank-sampah, rank 5.7: It is clear, but 'Pengelolaan sampah berkelanjutan ... bergantung pada partisipasi' adds a dependency claim, and 'Hasilnya' / 'Meski begitu' lower the formal register while the inclusive and responsive implications are dropped.
- id/career-teknisi-surya-about, rank 6.3: “Saya orangnya teliti, komunikatif, dan suka mencari jalan keluar” is human, but “cara kerja profesional selalu saya pegang” and the “pengalaman, keterampilan teknis, dan semangat belajar perlu jalan bersama” sentence still read like a mission statement.
- id/clean-khalid-latif, rank 7.7: It repairs several small points ("imam di", "Kredit foto", "pada 2007") but keeps "Seorang Muslimin", "perasaannya untuk menjadi penganut" and the comma splice "NYU, halaman Facebooknya".
- id/code-readme-laporanku, rank 6.0: G is natural and compact, but 'Tampilannya bersih, jadi hasilnya mudah dibaca tim' is leftover marketing that slows a one-minute read.

Facts it lost, changed or added:

- id/academic-abstrak-bank-sampah, changed: "Partisipasi rumah tangga dalam bank sampah di Kelurahan Sukamaju menjadi kunci" to "Pengelolaan sampah berkelanjutan di Kelurahan Sukamaju bergantung pada partisipasi rumah tangga"

## The judge

- Across the three readings, 73% of reading pairs put two versions in the same order. Chance is 50%. All three readings agree on 60% of the pairs they all ranked.
- Asked to name the tool behind each version, the judge was right 44 times out of 192. Guessing gives about 24.0.
- Labels or change lists were cut from 1 versions (humanizer 1).
- 6 quotes of the fact check were not in the text and were dropped.
