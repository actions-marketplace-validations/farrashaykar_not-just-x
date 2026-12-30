---
domain: code
register: teknis, singkat
request: Tolong edit README ini supaya tidak terasa buatan AI. Developer harus bisa paham cara pakai dan batasannya dalam satu menit.
writer: deepseek-v4.1-flash-1214
prompt: |
  Tulis bagian pengantar, penggunaan, dan batasan README, sekitar 160 kata, untuk laporanku, alat command line yang mengubah CSV penjualan harian menjadi laporan Markdown. Fakta:
  - perintahnya laporanku jual.csv
  - membaca CSV dengan pemisah titik koma
  - kolomnya tanggal, barang, jumlah, harga
  - baris pertama harus berisi nama kolom
  - opsi --bulan 2026-03 untuk satu bulan
  - hasil ditulis ke report.md
  - baris kosong diabaikan
  - keluar dengan kode 1 kalau ada angka yang tidak valid
  - butuh Node 20 atau lebih baru
  - tidak membuat grafik
  
  Write only the draft text. Do not add a note or wrap the whole answer in a code fence. Write a typical AI assistant first draft: polished, enthusiastic and generic, with obvious AI habits such as stock transitions, rule-of-three lists, inflated claims and a summary or call to action, but include every fact.
facts:
- nama alatnya laporanku :: laporanku
- perintahnya laporanku jual.csv :: laporanku jual.csv
- membaca CSV dengan pemisah titik koma :: titik koma
- kolomnya tanggal, barang, jumlah, harga :: tanggal | barang | jumlah | harga
- baris pertama harus berisi nama kolom :: baris pertama
- opsi --bulan 2026-03 untuk satu bulan :: --bulan | 2026-03
- hasil ditulis ke report.md :: report.md
- baris kosong diabaikan :: baris kosong
- keluar dengan kode 1 kalau ada angka yang tidak valid :: kode 1
- butuh Node 20 atau lebih baru :: Node 20
- tidak membuat grafik :: grafik
avoid:
- opsi atau format keluaran yang tidak ada di draf
- perbandingan kecepatan dengan alat lain
- perintah instalasi
---
## Pengantar

Di era data yang bergerak cepat, laporanku hadir sebagai solusi cerdas untuk mengubah CSV penjualan harian menjadi laporan Markdown yang rapi, cepat, dan siap dibagikan. Alat command line ini dirancang sederhana namun kuat, sehingga Anda dapat fokus pada insight, bukan sekadar format. Dengan pendekatan yang elegan dan efisien, laporanku membuka jalan baru menuju pelaporan yang lebih produktif. Tak hanya itu, tampilan keluaran yang bersih membuat hasilnya mudah dibaca oleh seluruh tim.

## Penggunaan

Jalankan perintah `laporanku jual.csv`. Pastikan baris pertama CSV berisi nama kolom tanggal, barang, jumlah, dan harga, serta gunakan pemisah titik koma (`;`). Untuk satu bulan, tambahkan opsi `--bulan 2026-03`. Hasilnya ditulis ke `report.md`. Baris kosong diabaikan. Jika ada angka yang tidak valid, alat keluar dengan kode 1. Dengan begitu, proses pelaporan menjadi lebih praktis.

## Batasan

laporanku membutuhkan Node 20 atau lebih baru. Saat ini, alat tidak membuat grafik.

Dengan demikian, laporanku menghadirkan alur kerja yang efisien, andal, dan transparan. Segera coba dan tingkatkan produktivitas pelaporan Anda!
