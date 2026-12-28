---
domain: academic
register: formal academic
request: Please edit this abstract for a building science journal. A reviewer said it is wordy and reads as if it was generated.
writer: claude-opus-5-6
prompt: |
  Write a journal abstract, about 180 words, about street trees and indoor temperature in summer. Facts:
  - 48 flats without air conditioning in two streets of one city
  - temperature loggers ran for 30 days in July
  - flats facing trees were 1.4 °C cooler in the afternoon (95% CI 0.6 to 2.2)
  - at night there was no clear difference, 0.2 °C, p = 0.48
  - the flats were not randomised and may differ in insulation
facts:
- 48 flats :: 48
- without air conditioning
- two streets :: two streets
- 30 days in July :: 30 days | 30-day
- July :: July
- 1.4 °C cooler in the afternoon :: 1.4
- 95% CI 0.6 to 2.2 :: 0.6 to 2.2 | 0.6-2.2 | 0.6–2.2 | 0.6, 2.2
- 0.2 °C at night :: 0.2
- p = 0.48 :: 0.48
- not randomised, and the flats may differ in insulation :: insulation
avoid:
- a causal claim that the draft does not make
- a recommendation or policy advice that the draft does not have
- a citation
---
**Street trees and summer indoor temperature in flats without air conditioning: an observational study**

**Background:** Street trees can cool outdoor spaces in summer, but their effect on temperatures inside nearby homes is less certain. This matters most for residents without air conditioning. We examined whether flats facing street trees were cooler indoors than flats not facing trees.

**Methods:** We conducted an observational study of 48 flats without air conditioning in two streets of one city. Temperature loggers recorded indoor temperature for 30 days in July. We compared afternoon and night-time temperatures between flats that faced trees and those that did not.

**Results:** In the afternoon, flats facing trees were 1.4 °C cooler than the comparison flats (95% CI 0.6 to 2.2). At night, there was no clear difference between the groups (0.2 °C, p = 0.48).

**Conclusions:** Facing street trees was associated with lower indoor temperatures on summer afternoons, but not clearly at night. Because flats were not randomised and may have differed in insulation, the afternoon difference cannot be attributed to trees alone. The findings come from two streets in one city over a single month and may not apply elsewhere. Studies that measure insulation and include more streets are needed to test whether the association is causal.
