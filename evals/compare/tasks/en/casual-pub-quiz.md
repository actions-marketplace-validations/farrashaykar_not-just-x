---
domain: casual
register: casual, group chat message to friends
request: Make this message to the group chat sound like me, not like an invitation template. We need a sixth person for Thursday.
writer: deepseek-v4.1-flash-1214
prompt: |
  Write a group chat message to friends, about 130 words, about a pub quiz. Facts:
  - the quiz is on Thursday 12 March at 19:30
  - the pub is The Fox and Ferret
  - the team name is The Loose Ends
  - the team needs one more person
  - a team can have up to 6 players
  - entry is £2 per person
  - there are 6 rounds, including a music round
  - the winner gets a £30 bar tab
  
  Write only the draft text. Do not add a note or wrap the whole answer in a code fence. Write a typical AI assistant first draft: polished, enthusiastic and generic, with obvious AI habits such as stock transitions, rule-of-three lists, inflated claims and a summary or call to action, but include every fact.
facts:
- quiz on Thursday 12 March at 19:30 :: 12 March | 19:30
- pub is The Fox and Ferret :: Fox and Ferret
- team name is The Loose Ends :: The Loose Ends
- team needs one more person :: one more
- team can have up to 6 players :: 6 players
- entry is £2 per person :: £2
- 6 rounds, including a music round :: 6 rounds | music round
- winner gets a £30 bar tab :: £30
avoid:
- a prize or round that the draft does not list
- a different date or time
- a promise that the team will win
---
Hey team! 🎉 I’ve got some exciting news: we’re officially taking part in a pub quiz, and it’s going to be an absolute blast! The quiz takes place on Thursday 12 March at 19:30 at The Fox and Ferret, and our brilliant team name is The Loose Ends. Right now, we need just one more person to complete the lineup, as a team can have up to 6 players. It would be amazing to have you join us! Entry is only £2 per person, and there are 6 rounds, including a music round, so there’s something for everyone. Even better, the winner gets a £30 bar tab! This is the perfect chance to unwind, connect, and show off our trivia skills. Let me know if you’re in, and let’s bring home that prize!
