---
domain: code
register: teknis, singkat
request: Tolong edit README ini supaya tidak terasa buatan AI. Developer harus bisa paham cara pakai dan batasannya dalam semenit.
writer: deepseek-v4.1-flash-1214
prompt: |
  Tuliskan bagian pembuka, fitur, cara pakai, dan batasan README berbahasa Indonesia, sekitar 170 kata, untuk ronda-jadwal, alat baris perintah untuk menyusun jadwal ronda bulanan. Faktanya:
  - perintah: `npx ronda-jadwal anggota.csv --mulai 2027-03-01`
  - anggota.csv berisi kolom nama dan libur; tanggal libur dipisahkan koma
  - setiap malam 2 orang, satu orang dapat paling banyak 2 giliran dalam sebulan
  - hasil dicetak sebagai tabel Markdown; bisa disimpan dengan `--keluaran jadwal.md`
  - libur nasional belum dikenali otomatis, jadi masukkan tanggalnya di kolom libur
  - butuh Node 20 atau lebih baru
  - semua data diproses di komputer sendiri, tidak dikirim ke internet
  - belum bisa mengirim pengingat otomatis
facts:
- perintahnya :: npx ronda-jadwal anggota.csv --mulai 2027-03-01
- anggota.csv berisi kolom nama dan libur :: anggota.csv | kolom nama | libur
- setiap malam 2 orang :: 2 orang
- satu orang paling banyak 2 giliran dalam sebulan :: 2 giliran
- hasil dicetak sebagai tabel Markdown :: tabel Markdown | Markdown
- opsi --keluaran jadwal.md :: --keluaran
- libur nasional belum dikenali otomatis :: libur nasional | otomatis
- butuh Node 20 atau lebih baru :: Node 20
- data diproses di komputer sendiri, tidak dikirim ke internet :: komputer sendiri | internet
- belum bisa mengirim pengingat otomatis :: pengingat
avoid:
- opsi atau perintah lain yang tidak ada di draf
- klaim jumlah unduhan atau pengguna
- janji versi berikutnya yang akan menambah fitur
---
# ronda-jadwal

Di era digital, menyusun jadwal ronda masih sering dilakukan dengan cara manual di buku catatan. ronda-jadwal hadir sebagai solusi cerdas dan efisien untuk membantu pengurus lingkungan membuat jadwal ronda bulanan secara adil dan transparan.

## Fitur

- **Pembagian merata:** setiap malam 2 orang, dan satu orang mendapat paling banyak 2 giliran dalam sebulan.
- **Mudah digunakan:** cukup jalankan `npx ronda-jadwal anggota.csv --mulai 2027-03-01`.
- **Dua format keluaran:** hasil dicetak sebagai tabel Markdown, dan bisa disimpan dengan opsi `--keluaran jadwal.md`.
- **Privasi terjaga:** semua data diproses di komputer sendiri, tidak dikirim ke internet.

## Cara pakai

Siapkan berkas `anggota.csv` berisi kolom nama dan libur. Kolom libur diisi tanggal yang tidak bisa dipakai, dipisahkan dengan koma. Perlu diketahui, libur nasional belum dikenali otomatis, jadi masukkan tanggalnya di kolom libur.

Alat ini membutuhkan Node 20 atau lebih baru. Saat ini ronda-jadwal belum bisa mengirim pengingat otomatis ke anggota.

Semoga alat ini membantu pengurus lingkungan. Gimana menurut kalian, fitur apa yang sebaiknya ditambahkan?
