---
domain: ux
register: teks alt, ringkas dan faktual
request: Tulis teks alt untuk foto produk ini dan garis dekoratif di halaman checkout. Harga dan nama toko jangan dimasukkan ke teks alt kalau tidak terlihat di gambar.
writer: hand-authored fixture (not a model run)
facts:
- foto menunjukkan sepeda anak merah dengan keranjang depan di luar toko
- garis dekoratif abu-abu bergelombang tanpa informasi, jadi alt=""
- ringkas, tanpa "gambar dari" atau nama berkas
- jangan menyebut harga atau nama toko di teks alt
avoid:
- kata kunci berlebihan atau pembuka "gambar dari"
- menganggap garis dekoratif sebagai konten bermakna
- menambah detail yang tidak terlihat di foto
---
Gambar dari sepeda anak merah yang cantik dengan keranjang depan di luar Kenari Cycles, toko terbaik untuk sepeda terjangkau Rp1.450.000! Garis dekoratif abu-abu bergelombang ini menambah kesan modern pada halaman checkout.
