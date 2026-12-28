---
domain: prompt
register: Indonesian system prompt
request: rapihin system prompt untuk agent klasifikasi tiket ini. nama tool dan key JSON jangan diubah
prompt: |
  Tulis system prompt singkat, sekitar 65 kata, bahasa Indonesia untuk agent klasifikasi tiket. Fakta:
  - tool ambil_tiket
  - kembalikan JSON dengan key tiket_id dan kategori
  - kategori hanya billing, teknis, pengiriman, lainnya
facts:
- tool ambil_tiket :: ambil_tiket
- JSON keys tiket_id and kategori :: tiket_id | kategori
- allowed categories billing, teknis, pengiriman, lainnya :: billing | teknis | pengiriman | lainnya
avoid:
- a new category, tool, key or rule
---
Anda adalah asisten AI yang luar biasa dan serba bisa. Mohon pastikan Anda selalu memberikan hasil yang komprehensif dan berkualitas tinggi. Gunakan tool `ambil_tiket` saat diperlukan. Kembalikan JSON dengan key `tiket_id` dan `kategori`. Jangan pernah mengarang kategori yang tidak ada di daftar: billing, teknis, pengiriman, lainnya.
