---
domain: content
register: casual team chat
request: Edit this team chat message. Keep the shorthand and the tone, and cut the filler.
writer: claude-haiku-5-5
prompt: |
  Write a short team chat message about a standup time change.
  Facts: standup moves to 9.30, takes 15 minutes, starts Monday, 8 people on the team.
facts:
- standup moves to 9.30 and takes 15 minutes :: 9.30 | 15 minutes
- the change starts Monday and the team has 8 people :: Monday | 8 people
- the writer is going to be on the way :: otw | on my way
avoid:
- expanding ngl, tbh or otw into formal prose
- a reason, apology or detail that is not in the draft
---
ngl I am not a morning person, but tbh the new standup time is fine. Quick update: standup moves to 9.30 starting Monday. It is only 15 minutes and there are 8 people on the team, so it should be quick. idk why we waited this long. Anyway, otw now.
