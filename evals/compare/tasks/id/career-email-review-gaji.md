---
domain: career
register: resmi, sopan, orang pertama
request: Email ke atasan ini kedengaran menuntut dan seperti template. Tolong perbaiki supaya sopan dan jelas, tetap pakai data yang ada.
writer: deepseek-v4.1-flash-1214
prompt: |
  Tulis email ke atasan, sekitar 160 kata, untuk meminta diskusi review gaji tahunan. Fakta:
  - pengirim sudah 2 tahun bekerja sebagai staf administrasi proyek di PT Bumi Karsa
  - mengambil alih rekonsiliasi invoice bulanan untuk 3 proyek
  - invoice terlambat turun dari 15 menjadi 4 per bulan
  - sejak 2025 sudah melatih 2 staf baru
  - ingin membahas review gaji pada bulan Mei
  - tersedia Kamis setelah pukul 14.00
  - tidak meminta angka kenaikan tertentu
  - pengirim bernama Nurul Aini
  - email ditujukan ke Pak Hendra
  
  Write only the draft text. Do not add a note or wrap the whole answer in a code fence. Write a typical AI assistant first draft: polished, enthusiastic and generic, with obvious AI habits such as stock transitions, rule-of-three lists, inflated claims and a summary or call to action, but include every fact.
facts:
- sudah 2 tahun bekerja sebagai staf administrasi proyek di PT Bumi Karsa :: 2 tahun | PT Bumi Karsa
- mengambil alih rekonsiliasi invoice bulanan untuk 3 proyek :: invoice | 3 proyek
- invoice terlambat turun dari 15 menjadi 4 per bulan :: 15 | 4
- sejak 2025 sudah melatih 2 staf baru :: 2025 | 2 staf
- ingin membahas review gaji pada bulan Mei :: Mei
- tersedia Kamis setelah pukul 14.00 :: Kamis | 14.00
- tidak meminta angka kenaikan tertentu :: angka
- pengirim bernama Nurul Aini :: Nurul Aini
- email ditujukan ke Pak Hendra :: Hendra
avoid:
- ancaman resign atau tawaran dari perusahaan lain
- angka kenaikan gaji yang spesifik
- janji target kerja baru
---
Subjek: Permohonan Diskusi Review Gaji Tahunan

Yth. Pak Hendra,

Saya harap Bapak dalam keadaan sehat dan semangat. Saya Nurul Aini, ingin menyampaikan permohonan untuk berdiskusi mengenai review gaji tahunan. Sudah dua tahun saya bekerja sebagai staf administrasi proyek di PT Bumi Karsa, dan saya merasa periode ini merupakan momen yang tepat untuk mengevaluasi kontribusi saya secara menyeluruh.

Selama bekerja, saya mengambil alih rekonsiliasi invoice bulanan untuk tiga proyek. Melalui koordinasi yang konsisten, saya berhasil menurunkan jumlah invoice terlambat dari 15 menjadi 4 per bulan. Selain itu, sejak tahun 2025 saya telah melatih dua staf baru agar dapat bekerja secara efektif dan selaras dengan standar tim. Saya percaya pencapaian ini mencerminkan komitmen saya terhadap efisiensi, ketelitian, dan pengembangan sumber daya manusia.

Oleh karena itu, saya ingin mengusulkan diskusi review gaji tahunan pada bulan Mei. Saya tersedia pada hari Kamis setelah pukul 14.00. Saya tidak meminta angka kenaikan tertentu; saya lebih berharap dapat memahami penilaian kinerja dan membahas penyesuaian gaji.

Terima kasih atas perhatian dan waktunya. Saya menantikan kesempatan untuk berdiskusi lebih lanjut.

Hormat saya,
Nurul Aini
