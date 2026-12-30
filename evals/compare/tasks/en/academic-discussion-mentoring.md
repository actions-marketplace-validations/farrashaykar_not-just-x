---
domain: academic
register: formal academic
request: Edit this discussion paragraph from my education paper. My supervisor says it sounds stiff and overstates the findings. Keep the citations and numbers.
writer: deepseek-v4.1-flash-1214
prompt: |
  Write a discussion paragraph for an education paper, about 190 words, about a near-peer mentoring programme for first-year engineering students. Facts:
  - 140 students took part, 70 in the mentoring group and 70 in a comparison group
  - groups were matched on prior mathematics marks
  - tutorial attendance was 78% in the mentoring group and 64% in the comparison group
  - pass rate was 84% in the mentoring group and 79% in the comparison group
  - the difference in pass rates was not statistically significant (p = 0.21)
  - one university and one cohort in 2025
  - assignment was not randomised
  - Aldridge (2022) found higher retention with peer mentoring
  - Novak and Teo (2024) found no effect on pass rates
  - the study did not measure how often mentors met students
  
  Write only the draft text. Do not add a note or wrap the whole answer in a code fence. Write a typical AI assistant first draft: polished, enthusiastic and generic, with obvious AI habits such as stock transitions, rule-of-three lists, inflated claims and a summary or call to action, but include every fact.
facts:
- 140 students took part, 70 in the mentoring group and 70 in a comparison group :: 140 | 70
- matched on prior mathematics marks :: mathematics marks
- tutorial attendance was 78% in the mentoring group and 64% in the comparison group :: 78% | 64%
- pass rate was 84% in the mentoring group and 79% in the comparison group :: 84% | 79%
- difference in pass rates was not statistically significant (p = 0.21) :: p = 0.21 | 0.21
- one university and one cohort in 2025 :: 2025
- assignment was not randomised :: randomised
- Aldridge (2022) found higher retention :: Aldridge
- Novak and Teo (2024) found no effect on pass rates :: Novak
- study did not measure how often mentors met students :: mentors met students | how often mentors met
avoid:
- an invented citation or year
- a claim that mentoring caused the higher attendance
- a recommendation that the university must adopt the programme
---
These findings offer an encouraging and nuanced picture of near-peer mentoring for first-year engineering students. In this study, 140 students participated: 70 in the mentoring group and 70 in the comparison group, with the groups matched on prior mathematics marks. Notably, tutorial attendance was 78% in the mentoring group and 64% in the comparison group, and pass rates were 84% and 79%, respectively. However, the five-percentage-point difference in pass rates was not statistically significant (p = 0.21), so the programme cannot yet be credited with improving academic outcomes. Furthermore, the study was conducted at one university with one cohort in 2025, and assignment was not randomised, which limits generalisability and causal inference. These results resonate with Aldridge (2022), who found higher retention with peer mentoring, but align with Novak and Teo (2024), who found no effect on pass rates. Moreover, the study did not measure how often mentors met students, leaving dosage and implementation intensity unexplored. Taken together, these findings underscore the transformative potential of near-peer mentoring to strengthen attendance, engagement, and persistence; future research should therefore track contact frequency and adopt rigorous designs to confirm impact.
