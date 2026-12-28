---
domain: content
register: friendly business
request: Can you rewrite this email so it doesn't read like a template? I've worked with Marcus for a year, so it can be direct.
writer: claude-opus-5-6
prompt: |
  Write an email from Dana, who runs a two-person web studio, to Marcus, a client of one year. Facts:
  - the launch of the new website moves from 12 May to 26 May
  - the reason: the payment provider changed its API on 2 May
  - 2 of the 14 pages are affected: checkout and account
  - there is no extra cost
  - Dana needs the test card details from Marcus by Thursday 8 May
  - the other 12 pages can be reviewed now
facts:
- old launch date 12 May :: 12 May | May 12
- new launch date 26 May :: 26 May | May 26
- the payment provider changed its API on 2 May :: 2 May | May 2
- checkout and account pages are affected :: checkout
- no extra cost
- test card details needed by Thursday 8 May :: 8 May | May 8
- the other 12 pages can be reviewed now :: 12 pages | twelve pages | other 12 | other twelve | remaining 12 | remaining twelve
avoid:
- a promise that the new date is certain, unless the draft makes it
- a discount or compensation
- the name of the payment provider
---
**Subject: Website launch moving to 26 May, and one thing I need by Thursday**

Hi Marcus,

We need to move the launch of your new website from 12 May to 26 May. Your payment provider changed its API on 2 May, and we have to update the parts of the site that connect to it.

This affects 2 of the 14 pages: checkout and account. There is no extra cost to you.

**What I need from you:** please send me the test card details by Thursday 8 May, so we can test payments on the updated pages.

The other 12 pages are ready for you to review now. If you send me your comments while we work on checkout and account, we can make any changes well before the 26th.

I'm sorry about the delay. If the new date causes a problem on your side, let me know and we can talk it through.

Best,
Dana
