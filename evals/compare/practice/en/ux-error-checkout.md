---
domain: ux
register: English, checkout interface copy
request: rewrite these three error strings for our checkout page. keep the error codes and limits
prompt: |
  Write three checkout error messages for an online shop, about 55 words total, English interface copy. Facts:
  - code CHK_413, maximum order total is $2,000
  - code CHK_422, promo code is invalid
  - code CHK_503, a problem on our side, try again in a few minutes
facts:
- error code CHK_413 :: CHK_413
- maximum order total is $2,000 :: $2,000 | 2,000
- error code CHK_422 :: CHK_422
- the promo code is invalid :: promo code
- error code CHK_503 :: CHK_503
- a problem on our side, try again in a few minutes :: our side | few minutes
avoid:
- a cause not in the draft (for example, the bank declined the card)
- a new discount, number or promise
---
Error CHK_413: Oops! Something went wrong while processing your payment. Please try again later. Maximum order total is $2,000.

Error CHK_422: Oops! Something went wrong with the promo code you entered. Please check it and try again.

Error CHK_503: Ups! Something went wrong on our side. Please try again in a few minutes.
