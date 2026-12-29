---
domain: docs
register: panduan help center
request: Rapikan artikel bantuan ini supaya karyawan baru bisa mengikuti langkahnya tanpa bertanya ke IT.
writer: claude-haiku-5-5
prompt: |
  Tulis artikel bantuan untuk mereset kata sandi akun kantor.
  Fakta: buka app.acme.id; pilih "Lupa kata sandi"; masukkan email kantor; tautan dikirim dalam 10 menit; berlaku 24 jam; hubungi IT di ext. 214 kalau gagal.
facts:
- buka app.acme.id dan pilih "Lupa kata sandi" :: app.acme.id | Lupa kata sandi
- masukkan email kantor dan tautan dikirim dalam 10 menit :: email kantor | 10 menit
- tautan berlaku 24 jam :: 24 jam
- hubungi IT di ext. 214 kalau gagal :: ext. 214
avoid:
- label menu, batas waktu, izin, atau tampilan yang tidak ada di draf
---
Panduan Lengkap Reset Password Akun Anda! Di era digital ini, lupa password adalah hal yang wajar. Jangan khawatir, Anda cukup mengikuti langkah-langkah sederhana berikut untuk kembali mengakses akun dengan mudah dan cepat. Buka app.acme.id lalu pilih "Lupa kata sandi". Masukkan email kantor Anda. Tautan dikirim dalam 10 menit dan berlaku 24 jam. Jika masih gagal, hubungi IT di ext. 214.
