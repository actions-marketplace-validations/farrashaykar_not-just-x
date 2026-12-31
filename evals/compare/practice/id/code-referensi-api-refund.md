---
domain: code
register: dokumentasi API, langsung dan tepat
request: Rapihin entri dokumentasi API untuk endpoint refund ini. Method, path, nama field, batas minimum, status, dan kode error jangan diubah.
writer: hand-authored fixture (not a model run)
facts:
- POST /v1/refunds membuat refund untuk pesanan
- amount dalam sen dengan minimum 100
- kirim order_id dan amount; idempotency_key opsional
- mengembalikan 201 dengan refund_id dan status
- error 409 REFUND_EXISTS dan 422 AMOUNT_TOO_SMALL
avoid:
- nilai bawaan, skema auth, rate limit, atau field tambahan yang dikarang
- basa-basi pemasaran
---
Di era digital yang serba cepat, API refund kami yang komprehensif memberdayakan tim untuk mengelola pengembalian dana dengan mulus. POST /v1/refunds membuat refund untuk sebuah pesanan. Nominal dalam sen dan minimal 100. Kirim order_id dan amount; idempotency_key opsional. Mengembalikan 201 dengan refund_id dan status. Error: 409 REFUND_EXISTS jika refund sudah ada, 422 AMOUNT_TOO_SMALL jika amount di bawah 100.
