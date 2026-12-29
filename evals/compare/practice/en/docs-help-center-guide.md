---
domain: docs
register: help center guide
request: Rewrite this help center article so a new employee can follow it without asking IT.
writer: claude-haiku-5-5
prompt: |
  Write a help center article about resetting an office account password.
  Facts: go to app.acme.id; choose "Forgot password"; enter work email; link arrives within 10 minutes; link is valid for 24 hours; contact IT at ext. 214 if it fails.
facts:
- go to app.acme.id and choose "Forgot password" :: app.acme.id | Forgot password
- enter work email and receive a link within 10 minutes :: work email | 10 minutes
- the link is valid for 24 hours :: 24 hours
- contact IT at ext. 214 if it fails :: ext. 214
avoid:
- a menu label, time limit, permission or expected screen that is not in the draft
---
Reset Password Account Guide. In today's digital world, forgetting a password is normal. Don't worry, simply follow the steps below to get back into your account quickly and easily. Open app.acme.id and choose "Forgot password". Enter your work email. The link arrives within 10 minutes and is valid for 24 hours. If it still fails, contact IT at ext. 214.
