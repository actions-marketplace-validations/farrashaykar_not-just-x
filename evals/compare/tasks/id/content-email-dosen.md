---
domain: content
register: sopan, resmi secukupnya
request: Tolong perbaiki email ke dosen pembimbing saya ini. Kedengarannya kaku dan seperti template, padahal saya cuma mau minta geser jadwal. Tetap sopan ya.
writer: claude-haiku-5-5
prompt: |
  Tuliskan email mahasiswa bernama Dimas ke dosen pembimbing skripsinya, Bu Ratna, sekitar 150 kata. Faktanya:
  - minta bimbingan digeser dari Selasa 14 Oktober ke Jumat 17 Oktober pukul 10.00
  - alasannya: kuesioner yang masuk baru 87 dari target 120
  - Bab 3 sudah direvisi sesuai catatan Bu Ratna tanggal 2 Oktober, dan dilampirkan
  - bisa bertemu langsung atau daring
facts:
- penerimanya Bu Ratna :: Ratna
- jadwal lama Selasa 14 Oktober :: 14 Oktober
- jadwal baru Jumat 17 Oktober :: 17 Oktober
- pukul 10.00 :: 10.00 | 10:00 | pukul 10 | jam 10
- kuesioner yang masuk 87 :: 87
- dari target 120 :: 120
- Bab 3 sudah direvisi dan dilampirkan :: Bab 3 | Bab III
- catatan tanggal 2 Oktober :: 2 Oktober
- bisa langsung atau daring :: daring | online | Zoom
avoid:
- alasan lain untuk menggeser jadwal
- janji kapan kuesioner selesai
- jurusan, NIM, atau judul skripsi, kecuali sudah ada di draf
---
**Subjek:** Permohonan Pergeseran Jadwal Bimbingan Skripsi

Yth. Ibu Ratna,

Selamat siang, Bu. Saya Dimas, mahasiswa bimbingan Ibu. Dengan hormat, saya ingin memohon pergeseran jadwal bimbingan yang semula direncanakan pada Selasa, 14 Oktober, menjadi Jumat, 17 Oktober, pukul 10.00.

Hal ini disebabkan jumlah kuesioner yang masuk baru 87 dari target 120 responden. Saya sedang berupaya melengkapi kekurangan tersebut agar data dapat segera diolah.

Sebagai bahan diskusi, saya telah merevisi Bab 3 sesuai catatan Ibu tanggal 2 Oktober. Berkas revisinya saya lampirkan pada email ini.

Saya dapat menyesuaikan dengan kenyamanan Ibu, baik bertemu langsung maupun secara daring. Mohon kiranya Ibu berkenan memberitahukan pilihan tersebut.

Atas perhatian dan waktu Ibu, saya ucapkan terima kasih.

Hormat saya,

Dimas
