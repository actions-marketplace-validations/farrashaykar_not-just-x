---
domain: code
register: temuan kualitas kode, bukti dulu
request: Rapihin temuan kualitas kode ini untuk review tim. Nama berkas, baris, simbol, dan ID standar jangan diubah; buang klaim kabur.
writer: hand-authored fixture (not a model run)
facts:
- billing/parse.mjs baris 42-51, parseInvoice memanggil JSON.parse pada body unggahan tanpa batas ukuran atau try/catch
- unggahan rusak melempar SyntaxError dan mengembalikan 500
- CWE-20 validasi input adalah pemetaan terdekat
- perbaikan: cek ukuran dan respons 400, plus tes input rusak
avoid:
- menyalahkan penulis
- mengklaim pemindaian keamanan atau tes sudah dijalankan
- skor severity atau klaim kepatuhan yang dikarang
---
Di billing/parse.mjs baris 42-51, parseInvoice memanggil JSON.parse pada body unggahan tanpa batas ukuran atau try/catch. Unggahan rusak seperti "{bad" melempar SyntaxError dan mengembalikan 500. Ini CWE-20 (validasi input). Modulnya berantakan dan tidak mengikuti best practice. Tambahkan cek ukuran dan respons 400, lalu tambah tes untuk input rusak.
