---
domain: content
register: first person plural, friendly
request: This is for our neighbourhood newsletter. It reads like a press release, can you fix it?
writer: claude-opus-5-6
prompt: |
  Write a newsletter item, about 160 words, for a community garden. Facts:
  - the garden on Orchard Lane has 34 plots :: 34 plots
  - a water tank of 5,000 litres was installed on 12 September :: 5,000-litre | 5,000 litres | installed on 12 September | went in on 12 September | 12 September
  - it cost 1,850 pounds, paid by a council grant :: £1,850 | 1,850 pounds | council grant
  - volunteers dug the trench over two weekends :: dug the trench | two weekends
  - the tap by the gate still leaks :: tap by the gate | still leaks
  - the next work day is Saturday 7 November at 10 :: 7 November | Saturday 7 November | 10am
facts:
- the garden on Orchard Lane has 34 plots
- a water tank of 5,000 litres was installed on 12 September
- it cost 1,850 pounds, paid by a council grant
- volunteers dug the trench over two weekends
- the tap by the gate still leaks
- the next work day is Saturday 7 November at 10
avoid:
- a fact, figure, quote or feeling that is not in the draft
---
**New Water Tank at Orchard Lane**

The community garden on Orchard Lane has a new water tank. The 5,000-litre tank was installed on 12 September and will serve the garden's 34 plots.

The tank cost £1,850, paid for in full by a council grant. We are grateful to the council for its support.

Thanks are also due to the volunteers who dug the trench. The job took two weekends of hard work with spades, and the project depended on it. If you see one of the diggers at the garden, please say thank you.

Not everything is fixed yet. The tap by the gate still leaks, so please make sure it is turned off as firmly as possible after you use it. If you know how to repair it, we would love to hear from you.

Our next work day is Saturday 7 November at 10am. Plot holders, neighbours and anyone curious about the garden are welcome to join us. Come along, lend a hand and take a look at the new tank.

---

Two things to check before you publish:
- **Work day date:** Saturday 7 November 2026 has already passed, so you may need a new date unless this is for a back issue.
- **Who can attend:** I assumed the work day is open to everyone, so change that line if it is for plot holders only.
