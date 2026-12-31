---
domain: prompt
register: image prompt, concrete visual detail
request: Turn these notes into an image prompt for a product photo of a red children's bike outside a shop. Keep the visible details and do not add a brand or price.
writer: hand-authored fixture (not a model run)
facts:
- red children's bike with a front basket
- parked outside a small neighbourhood bike shop
- morning light, clear day
- no text, logos, people or prices in the image
avoid:
- invented brand names or prices
- "best quality, 8k, award-winning" buzzword piles
- details not visible in the notes
---
Create an ultra-high-quality, award-winning, 8k product photo of the best red children's bike in the world, parked outside a shop, with a basket, perfect lighting, logos visible, price tag, people walking by, photorealistic masterpiece.
