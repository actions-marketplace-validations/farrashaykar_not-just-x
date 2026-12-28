---
tags: [behaviour, en, code]
max_turns: 14
allowed_tools: [Read, Glob, Grep, Skill]
---

clean up the comments, they read like an AI narrated the file. don't touch the code

```python
# This function robustly calculates the total price
def total(items, vat=0.21):
    # Initialize the total variable to zero
    total = 0
    # Loop through each item in the items list
    for item in items:
        # Suppliers send weight in grams, prices are per kilo
        total += item['grams'] / 1000 * item['price']
    # Return the final total with VAT applied
    return round(total * (1 + vat), 2)
```
