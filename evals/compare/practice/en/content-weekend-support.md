---
domain: content
register: first person, professional
request: This LinkedIn post about our weekend support change sounds like AI wrote it. Make it sound like a person. The readers are people who run other small software companies.
writer: claude-sonnet-5-6
prompt: |
  Write a LinkedIn post, about 180 words, for the owner of a small software company. Facts:
  - the company has 11 people
  - they stopped answering support tickets at weekends on 1 March
  - weekend tickets were 14% of all tickets
  - the first reply on Mondays now takes about 5 hours, it used to take 3
  - two customers complained, neither has left
  - the owner does not know yet whether this will hold in December, their busiest month
facts:
- 11 people :: 11 people | 11-person | team of 11 | eleven people | eleven-person | 11 of us | eleven of us
- weekend support stopped on 1 March :: 1 March | March 1 | March 1st
- weekend tickets were 14% of all tickets :: 14% | 14 percent
- the first Monday reply now takes about 5 hours :: 5 hours | five hours
- it used to take 3 hours :: 3 | three
- two customers complained and neither has left :: two customers complained | neither has left
- it is not known yet whether this holds in December, the busiest month :: in December | busiest month
avoid:
- a quote from a customer or a colleague
- a revenue, growth or satisfaction figure
- a claim that the change worked or will last
---
On 1 March, we stopped answering support tickets at weekends.

We're a software company of 11 people, and weekend tickets made up 14% of everything that came in. That's a minority, but not a trivial one, and closing the inbox for two days meant asking some customers to wait.

Here's what has happened since.

The first reply on a Monday now takes about 5 hours. It used to take 3. That's a real cost, and I don't want to dress it up. If you write to us over the weekend with a problem, you're waiting longer than you would have before.

Two customers complained. I understand why. Neither has left.

What I don't know yet is whether this will hold in December. It's our busiest month, and a policy that works in an ordinary week can look very different when the queue is at its fullest. I'm not ready to call this a success until we've seen how it copes.

If you run a small team and have dropped weekend support, how did it go in your busiest season? Did you keep the policy, adjust it, or reverse it? I'd like to hear what you learned.
