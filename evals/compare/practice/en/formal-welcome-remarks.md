---
domain: formal
register: welcome remarks at a school library opening
request: Edit these opening remarks for the school library. Keep the greeting and every fact, and cut the padding.
writer: claude-sonnet-5-6
prompt: |
  Write opening remarks for a school library opening.
  Facts: library opens Monday 7 April; new section has 1,200 books and 24 seats; the alumni association donated the shelves; borrowing limit is 3 books for 14 days.
facts:
- the library opens Monday 7 April :: Monday 7 April
- the new section has 1,200 books and 24 seats :: 1,200 books | 24 seats
- the alumni association donated the shelves :: alumni association
- the borrowing limit is 3 books for 14 days :: 3 books | 14 days
avoid:
- a guest, thank-you, memory, number or promise that is not in the draft
---
Good morning, students and teachers. Today we open the new library section. It has 1,200 books and 24 seats. The shelves were donated by the alumni association. Shering is simple: you can borrow 3 books for 14 days. The library opens Monday 7 April. We hope this space will become a place where every student finds something worth reading.
