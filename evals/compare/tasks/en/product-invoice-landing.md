---
domain: product
register: plain product copy
request: This is the top half of our landing page. It sounds like every other SaaS page. Fix the copy, keep the sections. Buyers are freelancers.
writer: claude-haiku-5-5
prompt: |
  Write landing page copy (headline, subheadline, three short feature blocks, a line about price, a button label), about 160 words in total, for Pennywick, a tool that reminds clients about unpaid invoices. Facts:
  - it sends reminder emails 3, 10 and 21 days after the due date, and the user can change those days
  - it works with Xero and QuickBooks
  - it stops as soon as the invoice is marked as paid
  - $12 a month, free for up to 5 invoices a month
  - setting it up takes about 10 minutes
  - it does not send text messages
facts:
- the name Pennywick :: Pennywick
- reminders after 3, 10 and 21 days :: 3, 10 and 21 | 3, 10, and 21 | 3, 10 & 21 | days 3, 10 | 3 days, 10 days
- works with Xero :: Xero
- works with QuickBooks :: QuickBooks
- stops when the invoice is paid
- $12 a month :: $12
- free for up to 5 invoices a month :: 5 invoices | five invoices
- setup takes about 10 minutes :: 10 minutes | ten minutes | 10-minute | ten-minute
avoid:
- a number of users or customers, or a customer quote
- a claim about how much faster people get paid
- a security or compliance claim
---
# Pennywick

**Headline:** Get paid on time, without the awkward emails.

**Subheadline:** Pennywick sends polite payment reminders for you, so you can focus on your work.

**Reminders that run on schedule**
Emails go out 3, 10, and 21 days after the due date. You can change those timings to suit your clients.

**Works with your accounting software**
Connects with Xero and QuickBooks in about 10 minutes.

**Stops when you're paid**
The moment an invoice is marked paid, reminders stop.

**Price:** $12 a month, or free for up to 5 invoices a month.

**Button:** Start free
