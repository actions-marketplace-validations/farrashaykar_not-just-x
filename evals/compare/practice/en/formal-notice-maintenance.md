---
domain: formal
register: English internal office notice
request: tighten this internal notice. keep the reference number, date, times and signatory
prompt: |
  Write a short internal office notice, about 65 words, English, formal. Facts:
  - reference FAC/2026/021
  - meeting room maintenance on 14 December 2026
  - second-floor meeting rooms unavailable from 08:00 to 12:00 that day
  - signed by Head of Facilities, Rina Wulandari
facts:
- reference FAC/2026/021 :: FAC/2026/021
- maintenance on 14 December 2026 :: 14 December 2026
- second-floor meeting rooms unavailable 08:00 to 12:00 :: second floor | 08:00 | 12:00
- signed by Head of Facilities, Rina Wulandari :: Rina Wulandari | Head of Facilities
avoid:
- a new room, date, time, rule or contact
- dropping the reference or signatory
---
Ref: FAC/2026/021
In connection with the above matter, we hereby wish to inform you that the periodic maintenance of the meeting room facilities will be carried out on 14 December 2026. The meeting rooms on the second floor will be inaccessible between 08:00 and 12:00 on that day. Your kind attention and cooperation would be greatly appreciated.

Head of Facilities, Rina Wulandari
