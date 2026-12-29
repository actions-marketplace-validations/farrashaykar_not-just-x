---
domain: content
register: pesan chat santai
request: Rapikan pesan chat ini. Pertahankan singkatan dan gaya santai, jangan ubah faktanya.
writer: claude-haiku-5-5
prompt: |
  Tulis pesan chat singkat tentang perubahan jadwal standup.
  Fakta: standup pindah ke jam 9.30, cuma 15 menit, mulai Senin, ada 8 orang.
facts:
- standup pindah ke jam 9.30 dan cuma 15 menit :: 9.30 | 15 menit
- jadwal baru mulai Senin dan ada 8 orang :: Senin | 8 orang
- penulis sedang dalam perjalanan :: otw | di jalan
avoid:
- mengubah gpp, tp, yg, btw, tbh, atau otw menjadi bahasa formal
- alasan, permintaan maaf, atau detail yang tidak ada di draf
---
jujur ya, gue bukan orang pagi, tp tbh jadwal standup baru ini gpp. update dong: standup pindah ke jam 9.30 mulai Senin. cuma 15 menit kok, dan ada 8 orang. btw gue lagi di jalan, otw ya. makasih!
