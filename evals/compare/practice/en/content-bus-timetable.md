---
domain: content
register: first person plural, direct email to passengers
request: This email about our new bus timetable sounds like a marketing newsletter. Make it sound like a person. It goes to passengers who use the route every week.
writer: deepseek-v4.1-flash-1214
prompt: |
  Write an email to passengers, about 180 words, from a regional bus company about a new timetable. Facts:
  - the company is called Larkfield Coaches
  - the new timetable starts on Monday 16 February
  - the 7:20 from Halcombe will leave at 7:12
  - the last Friday and Saturday bus from Fenlow will leave at 22:40 instead of 22:10
  - the weekday 10:40 from Fenlow will be withdrawn
  - over the past three months it carried an average of three passengers a journey
  - the Sunday timetable does not change
  - season tickets bought before 16 February remain valid until their expiry date
  - printed timetables will be on the buses from 9 February
facts:
- the company is Larkfield Coaches :: Larkfield Coaches
- the new timetable starts on Monday 16 February :: 16 February
- the 7:20 from Halcombe will leave at 7:12 :: 7:20 | 7:12
- the last Friday and Saturday bus from Fenlow leaves at 22:40 instead of 22:10 :: 22:40 | 22:10
- the weekday 10:40 from Fenlow will be withdrawn :: 10:40
- it carried an average of three passengers a journey :: three passengers | 3 passengers
- the Sunday timetable does not change :: Sunday timetable
- season tickets bought before 16 February stay valid until their expiry date :: expiry date
- printed timetables are on the buses from 9 February :: 9 February
avoid:
- a reason for the timetable change that the draft does not give
- a promise of new buses or a new route
- an apology or a quote from a driver that is not in the draft
---
Dear passengers,

We are excited to announce that Larkfield Coaches will introduce a new timetable on Monday 16 February. This isn't just a timetable change; it is a testament to our ongoing commitment to reliable, comfortable and connected journeys across the valley.

Here is what is changing. The 7:20 from Halcombe will leave at 7:12. On Fridays and Saturdays, the last bus from Fenlow will leave at 22:40 instead of 22:10, so you can stay out a little longer. At the same time, we have made the difficult decision to withdraw the weekday 10:40 from Fenlow. Over the past three months it has carried an average of just three passengers a journey, underscoring the need to focus resources where they matter most.

Our Sunday timetable does not change. Season tickets bought before 16 February remain valid until their expiry date, and printed timetables will be on the buses from 9 February.

We understand that change can be challenging, and we are committed to keeping Halcombe and Fenlow moving. For full details, please visit our website or speak to our friendly team. We look forward to welcoming you on board soon!
