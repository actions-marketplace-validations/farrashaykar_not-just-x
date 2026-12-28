---
tags: [behaviour, id, code]
max_turns: 14
allowed_tools: [Read, Glob, Grep, Skill]
---

tulisin pesan commit bahasa Indonesia buat perubahan ini, singkat aja

```diff
-  const batas = 10;
+  const batas = 25; // API gudang menolak lebih dari 25 baris
   const halaman = Math.ceil(barang.length / batas);
```
