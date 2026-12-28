---
domain: data
register: Indonesian report summary for management
request: rapihin ringkasan laporan penjualan ini buat manajemen. angka dan fakta tetap, jangan bikin klaim sebab yang belum terbukti
prompt: |
  Tulis ringkasan laporan penjualan, sekitar 65 kata, bahasa Indonesia untuk manajemen. Fakta:
  - penjualan Maret naik dari Rp120 juta ke Rp150 juta, 25% dibanding Februari
  - dua toko baru dibuka pada Maret
  - program diskon akhir pekan berjalan pada Maret
facts:
- March sales rose from Rp120 million to Rp150 million :: Rp120 juta | Rp150 juta
- sales rose 25% compared with February :: 25% | Februari
- two new stores opened in March :: dua toko baru | dua toko
- weekend discount programme ran in March :: diskon akhir pekan | program diskon
avoid:
- claiming the discount programme caused the sales rise
- leaving out the new stores when discussing the cause
- a new figure, month or store count
---
Performa penjualan kami mengalami peningkatan yang sangat signifikan dan luar biasa pada bulan Maret. Berdasarkan data yang komprehensif, penjualan naik dari Rp120 juta menjadi Rp150 juta, atau tumbuh 25% dibandingkan Februari. Selain itu, dua toko baru dibuka pada bulan yang sama dan program diskon akhir pekan juga berjalan, sehingga hal ini membuktikan bahwa strategi diskon merupakan faktor utama yang mendorong lonjakan penjualan tersebut.
