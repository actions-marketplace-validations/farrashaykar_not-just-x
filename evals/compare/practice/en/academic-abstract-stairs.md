---
domain: academic
register: formal academic
request: Please edit this abstract for a public health journal. A reviewer said it is wordy and reads as if it was generated.
writer: deepseek-v4.1-flash-1214
prompt: |
  Write a journal abstract, about 190 words, about signs encouraging stair use in office buildings. Facts:
  - journeys were observed at lunchtime in three office buildings in Cairnport
  - the study ran over 8 weeks in March and April 2026
  - the first 4 weeks were a baseline, followed by 4 weeks with signs placed beside the lifts
  - observers recorded 1,860 journeys
  - stair use rose from 18.4% to 24.1%, an absolute difference of 5.7 percentage points
  - the study had no control group
  - stair use was not measured after the signs were removed
facts:
- journeys were observed in three office buildings in Cairnport :: three office buildings | Cairnport
- journeys were observed at lunchtime :: lunchtime
- the study ran over 8 weeks in March and April 2026 :: 8 weeks | March and April 2026
- the first 4 weeks were a baseline :: first 4 weeks | baseline
- signs were placed beside the lifts :: beside the lifts
- observers recorded 1,860 journeys :: 1,860
- stair use rose from 18.4% to 24.1% :: 18.4% | 24.1%
- an absolute difference of 5.7 percentage points :: 5.7 percentage points | 5.7
- the study had no control group :: no control group
- stair use was not measured after the signs were removed :: not measured | signs were removed
avoid:
- a causal claim or a policy recommendation that the draft does not make
- a figure for stair use after the signs were removed
- a citation
---
**Point-of-choice stair prompts and stair use in office buildings: an uncontrolled before-and-after study**

**Background:** Climbing stairs is not merely a form of everyday physical activity; it represents a pivotal opportunity to improve population health. Office buildings offer a promising setting for low-cost prompts, yet evidence from smaller towns remains limited. This study aimed to shed light on whether simple signs could encourage stair use.

**Methods:** We observed journeys at lunchtime in three office buildings in Cairnport over 8 weeks in March and April 2026. The first 4 weeks served as a baseline, followed by 4 weeks in which signs were placed beside the lifts. Trained observers recorded whether each journey used the stairs or the lift, yielding 1,860 observed journeys.

**Results:** Stair use rose from 18.4% to 24.1%, an absolute difference of 5.7 percentage points.

**Conclusions:** These findings underscore the potential of simple environmental prompts to support active living at work. However, the study had no control group, and stair use was not measured after the signs were removed. The results therefore offer a useful starting point for future research rather than definitive proof of effect, highlighting the multifaceted nature of behaviour change.
