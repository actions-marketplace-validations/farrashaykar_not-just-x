---
domain: content
register: short video script
request: Tighten this short video script for our bike repair shop. Keep it spoken and use only what is in the draft.
writer: claude-haiku-5-5
prompt: |
  Write a 30-second short video script for a bike repair shop.
  Facts: shop at 14 Jalan Kenari, open 9 to 6 Monday to Saturday; flat tyre repair Rp35,000 in 20 minutes; mechanic Rudi has repaired bikes for 12 years.
facts:
- shop is at 14 Jalan Kenari and opens 9 to 6 Monday to Saturday :: 14 Jalan Kenari | 9 to 6 | Monday to Saturday
- flat tyre repair costs Rp35,000 and takes 20 minutes :: Rp35,000 | 20 minutes
- mechanic Rudi has repaired bikes for 12 years :: Rudi | 12 years
avoid:
- a fact, price, guarantee or visual that is not in the draft
---
Have you ever wondered why your bike always lets you down at the worst possible time? [visual: a flat tyre on the pavement] At our shop on 14 Jalan Kenari, we fix flat tyres for Rp35,000 and you are back on the road in 20 minutes. We are open 9 to 6 Monday to Saturday. [cut to: Rudi fixing a wheel] Rudi has repaired bikes for 12 years. [fill in: what should the viewer do next?]
