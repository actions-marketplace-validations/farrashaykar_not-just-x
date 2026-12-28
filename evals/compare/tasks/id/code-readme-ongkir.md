---
domain: code
register: teknis, singkat
request: Tolong edit bagian README ini supaya tidak terasa buatan AI. Developer harus bisa tahu dalam semenit alat ini cocok atau tidak.
writer: claude-opus-5-6
prompt: |
  Tuliskan bagian pembuka, fitur, dan cara pakai README berbahasa Indonesia, sekitar 180 kata, untuk cek-ongkir, alat baris perintah untuk membandingkan ongkos kirim. Faktanya:
  - cara pakai: `npx cek-ongkir Bandung Surabaya 2kg`
  - kurir yang didukung: JNE, J&T, SiCepat
  - hasilnya disimpan di cache selama 6 jam
  - perlu kunci API di variabel `ONGKIR_API_KEY`
  - belum bisa untuk kiriman ke luar negeri
  - lisensi MIT
facts:
- perintahnya :: npx cek-ongkir Bandung Surabaya 2kg
- JNE :: JNE
- J&T :: J&T
- SiCepat :: SiCepat
- cache 6 jam :: 6 jam | enam jam
- ONGKIR_API_KEY :: ONGKIR_API_KEY
- belum bisa untuk kiriman ke luar negeri :: luar negeri | internasional
- MIT :: MIT
avoid:
- opsi atau perintah yang tidak ada di draf
- klaim kecepatan atau jumlah pengguna
- kurir lain
---
# cek-ongkir

Bandingkan ongkos kirim antarkota dari beberapa kurir langsung di terminal. Cukup tulis kota asal, kota tujuan, dan berat paket, tanpa perlu membuka situs tiap kurir satu per satu.

## Fitur

- **Tiga kurir sekaligus:** mendukung JNE, J&T, dan SiCepat.
- **Cache 6 jam:** hasil pencarian disimpan selama 6 jam, sehingga pengecekan rute yang sama tidak perlu mengambil data ulang.
- **Tanpa instalasi:** bisa langsung dijalankan lewat `npx`.

> **Batasan:** cek-ongkir belum mendukung kiriman ke luar negeri.

## Cara pakai

1. Simpan kunci API di variabel lingkungan `ONGKIR_API_KEY`.

   Bash (Linux/macOS):

   ```bash
   export ONGKIR_API_KEY="kunci-api-anda"
   ```

   PowerShell (Windows):

   ```powershell
   $env:ONGKIR_API_KEY = "kunci-api-anda"
   ```

2. Jalankan perintah dengan urutan kota asal, kota tujuan, lalu berat paket:

   ```bash
   npx cek-ongkir Bandung Surabaya 2kg
   ```

   Contoh di atas membandingkan ongkos kirim paket seberat 2 kg dari Bandung ke Surabaya.

Karena hasil disimpan di cache, tarif yang tampil bisa berasal dari pengecekan hingga 6 jam sebelumnya.

## Lisensi

MIT
