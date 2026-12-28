---
domain: ux
register: Indonesian, cashier app interface copy
request: benerin pesan error upload buat aplikasi kasir kami. kode error sama batas ukuran jangan diubah
prompt: |
  Tulis dua pesan error upload foto untuk aplikasi kasir, sekitar 50 kata, bahasa Indonesia untuk UI. Fakta:
  - kode UPL-01, ukuran maksimal foto 5 MB
  - kode UPL-02, format foto harus JPG atau PNG
facts:
- error code UPL-01 :: UPL-01
- maximum photo size is 5 MB :: 5 MB
- error code UPL-02 :: UPL-02
- the photo must be JPG or PNG :: JPG | PNG
avoid:
- a cause or fix not in the draft
- a new number, file format or guarantee
---
Error UPL-01: Ups! Terjadi kesalahan saat mengunggah foto produk. Silakan coba lagi nanti. Ukuran maksimal foto 5 MB.

Error UPL-02: Ups! Terjadi kesalahan, format foto tidak didukung. Silakan mencoba kembali dengan format JPG atau PNG.
