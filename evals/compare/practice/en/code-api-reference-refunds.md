---
domain: code
register: API reference entry, direct and precise
request: Edit this API reference entry for the refunds endpoint. Keep the method, path, field names, minimum, status codes and error codes exact.
writer: hand-authored fixture (not a model run)
facts:
- POST /v1/refunds creates a refund for an order
- amount is in cents with minimum 100
- send order_id and amount; idempotency_key is optional
- returns 201 with refund_id and status
- errors 409 REFUND_EXISTS and 422 AMOUNT_TOO_SMALL
avoid:
- invented defaults, auth scheme, rate limits or extra fields
- marketing filler
---
In today's fast-paced commerce landscape, our comprehensive refunds API empowers teams to seamlessly manage returns. POST /v1/refunds creates a refund for an order. The amount is in cents and must be at least 100. Send order_id and amount; idempotency_key is optional. Returns 201 with refund_id and status. Errors: 409 REFUND_EXISTS when a refund already exists, 422 AMOUNT_TOO_SMALL when amount is below 100.
