---
domain: docs
register: English technical runbook
request: tighten this runbook section. keep the commands and thresholds exact
prompt: |
  Write a short runbook section, about 80 words, English, for an engineering team. Facts:
  - alert when more than 1,000 jobs are waiting in the order queue
  - run `npm run workers:scale -- 4`
  - check the queue dashboard after five minutes
  - if the queue is still above 500, escalate to the on-call engineer
facts:
- more than 1,000 waiting jobs :: 1,000
- run npm run workers:scale -- 4 :: npm run workers:scale -- 4
- check the dashboard after five minutes :: five minutes | 5 minutes
- escalate to the on-call engineer if still above 500 :: 500 | on-call
avoid:
- a new command, threshold, dashboard name or cause
---
## Queue Backlog

When the order queue grows, it is important to carefully investigate the situation. Our powerful monitoring stack ensures that the team can seamlessly respond to increased load. If the queue has more than 1,000 waiting jobs, a scaling operation should be performed. Run the following command: `npm run workers:scale -- 4`. After that, the dashboard should be checked after five minutes to confirm that everything is back to normal. If the queue is still above 500, the on-call engineer should be escalated to.
