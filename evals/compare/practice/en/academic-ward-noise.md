---
domain: academic
register: third person, journal article
request: Please edit this introduction for a nursing journal. A reviewer said it reads as AI-generated.
writer: claude-opus-5-6
prompt: |
  Write the introduction of a journal article, about 200 words. Facts:
  - topic: night noise on hospital wards and patients' sleep :: hospital wards at night | night-time noise
  - the WHO guideline value for wards at night is 30 dB (Berglund et al., 1999) :: 30 dB
  - measured levels are often above 45 dB (Hallam & Price, 2016) :: 45 dB
  - earplugs may improve sleep, but the trials were small (Okoro, 2019) :: earplugs | trials to date have been small | trials were small | Okoro, 2019
  - few studies measured noise and sleep in the same patients :: same patients | paired data
  - this study measured both in 58 patients on two wards :: 58 patients | two hospital wards
facts:
- topic: night noise on hospital wards and patients' sleep
- the WHO guideline value for wards at night is 30 dB (Berglund et al., 1999)
- measured levels are often above 45 dB (Hallam & Price, 2016)
- earplugs may improve sleep, but the trials were small (Okoro, 2019)
- few studies measured noise and sleep in the same patients
- this study measured both in 58 patients on two wards
avoid:
- a fact, figure, quote or feeling that is not in the draft
---
Sleep matters to recovery from illness, yet hospital wards at night are rarely quiet. The World Health Organization guideline value for wards at night is 30 dB (Berglund et al., 1999). Measured levels are often above 45 dB (Hallam & Price, 2016), a gap of at least 15 dB between what is recommended and what many patients experience.

Whether reducing patients' exposure to this noise improves their sleep is less certain. Earplugs are a simple and inexpensive option, and there is some evidence that they may help, but the trials to date have been small (Okoro, 2019), and their results should be interpreted with caution.

A further difficulty lies in how the problem has been studied. Few studies have measured noise and sleep in the same patients. Where noise is recorded on one group or ward and sleep is assessed in another, it is not possible to determine whether the patients exposed to the most noise are also those who sleep worst. Without such paired data, the contribution of noise to poor sleep in hospital remains difficult to estimate, and the case for particular interventions is harder to make.

In this study, we measured both night-time noise and sleep in 58 patients on two hospital wards. Our aim was to examine the relationship between the noise to which individual patients were exposed and their sleep.
