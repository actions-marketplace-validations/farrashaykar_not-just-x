---
domain: product
register: pengumuman aplikasi, sopan
request: Ini pengumuman fitur baru di aplikasi kasir kami. Tolong edit supaya tidak terasa seperti template. Yang baca pemilik warung dan toko kecil.
writer: claude-opus-5-6
prompt: |
  Tuliskan pengumuman di dalam aplikasi kasir bernama Lapakku, sekitar 150 kata, tentang fitur pembayaran QRIS. Faktanya:
  - bisa dipakai mulai 3 November
  - hanya untuk paket Usaha, Rp99.000 per bulan
  - uang masuk ke rekening pada hari kerja berikutnya
  - aktivasinya 1 sampai 2 hari kerja, perlu foto KTP dan buku tabungan
  - perlu Android 10 ke atas
  - pengembalian uang ke pembeli belum bisa lewat aplikasi
facts:
- nama aplikasinya Lapakku :: Lapakku
- mulai 3 November :: 3 November
- hanya paket Usaha :: paket Usaha
- Rp99.000 per bulan :: Rp99.000 | Rp 99.000 | 99 ribu | 99rb
- uang masuk pada hari kerja berikutnya :: hari kerja berikutnya | H+1
- aktivasi 1 sampai 2 hari kerja :: 1 sampai 2 | 1-2 | 1–2 | satu sampai dua | 1 hingga 2
- perlu foto KTP :: KTP
- perlu buku tabungan :: buku tabungan
- Android 10 ke atas :: Android 10
- pengembalian uang belum bisa lewat aplikasi
avoid:
- biaya atau persentase potongan per transaksi
- janji kapan pengembalian uang tersedia
- jumlah pengguna atau testimoni
---
**Terima pembayaran QRIS langsung di Lapakku**

Mulai 3 November, pembeli bisa membayar dengan memindai kode QRIS di kasir Lapakku Anda. Uangnya masuk ke rekening Anda pada hari kerja berikutnya.

Fitur ini hanya tersedia untuk paket Usaha, Rp99.000 per bulan, dan memerlukan ponsel atau tablet dengan Android 10 ke atas.

**Cara mengaktifkan**
1. Pastikan toko Anda memakai paket Usaha.
2. Siapkan foto KTP dan foto buku tabungan.
3. Kirim keduanya saat mengajukan aktivasi QRIS.

Aktivasi memakan waktu 1 sampai 2 hari kerja. Jika QRIS akan dipakai pada tanggal tertentu, misalnya untuk bazar akhir pekan, ajukan beberapa hari sebelumnya.

**Pengembalian uang belum bisa lewat aplikasi**
Jika pembeli membatalkan pesanan atau salah bayar, Anda perlu mengembalikan uangnya sendiri di luar Lapakku, misalnya secara tunai atau transfer. Beri tahu juga karyawan yang menjaga kasir, dan periksa kembali jumlah tagihan sebelum pembeli memindai kode.

[Aktifkan QRIS]
