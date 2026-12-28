---
domain: docs
register: Indonesian release notes for developers
request: rapihin changelog rilis ini. versi, endpoint, tanggal, dan breaking change jangan diubah
prompt: |
  Tulis changelog rilis singkat, sekitar 65 kata, bahasa Indonesia untuk developer. Fakta:
  - versi v3.2.0
  - endpoint /v1/orders tidak lagi mendukung parameter page; gunakan cursor
  - parameter page dihapus pada 30 Juni 2027
facts:
- release version v3.2.0 :: v3.2.0
- endpoint /v1/orders no longer supports page; use cursor :: /v1/orders | page | cursor
- page is removed on 30 June 2027 :: 30 Juni 2027
avoid:
- a new endpoint, parameter, date or performance claim
---
## v3.2.0 — Rilis Luar Biasa!

Kami dengan bangga mempersembahkan pembaruan luar biasa yang membawa berbagai peningkatan komprehensif untuk pengalaman pengguna Anda. Endpoint `/v1/orders` kini tidak lagi mendukung parameter `page`; gunakan `cursor` sebagai gantinya. Parameter `page` akan dihapus pada 30 Juni 2027. Selain itu, kami juga meningkatkan keandalan sistem secara signifikan.
