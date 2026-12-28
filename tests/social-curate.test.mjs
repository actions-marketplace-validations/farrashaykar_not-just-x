import assert from "node:assert/strict";
import { test } from "node:test";
import { classifyText, curateRows } from "../tools/social-curate.mjs";

test("classifyText accepts clean human casual text and rejects risky rows", () => {
  assert.deepEqual(classifyText("Minggu kemarin gue pindah kos dan capek banget bawa kardus", { minWords: 5, maxWords: 20 }), []);
  assert.ok(classifyText("cek https://example.com ya", { minWords: 1 }).includes("link"));
  assert.ok(classifyText("makasih @budi udah bantu", { minWords: 1 }).includes("handle"));
  assert.ok(classifyText("kirim ke budi@example.com ya", { minWords: 1 }).includes("email"));
  assert.ok(classifyText("hubungi 081234567890 sekarang", { minWords: 1 }).includes("phone"));
  assert.ok(classifyText("pilihan presiden tahun ini ramai", { minWords: 1 }).includes("sensitive"));
  assert.ok(classifyText("In today's fast-paced world, teams need a seamless experience", { minWords: 1 }).includes("ai-template"));
  assert.ok(classifyText("capek banget hari ini 😭", { minWords: 1 }).includes("emoji"));
  assert.deepEqual(classifyText("capek banget hari ini 😭", { minWords: 1, allowEmoji: true }), []);
  assert.ok(classifyText("Failure isn't the opposite of success, it's part of it. It taught me the real value of listening to your audience. Most creators skip this step.", { minWords: 1, maxSlop: 10 }).includes("slop-score"));
});

test("curateRows deduplicates, sorts deterministically, limits and writes dataset fields", () => {
  const rows = [
    { text: "Pertama kali gue masak nasi goreng buat temen-temen kantor" },
    { text: "Pertama kali gue masak nasi goreng buat temen-temen kantor" },
    { text: "Kedua kalinya gue ikut kelas jahit di Cimahi akhirnya selesai juga roknya" },
    { text: "promo murah https://spam.example beli sekarang" },
    { text: "Teks dari model", model: "some-ai" }
  ];
  const opts = { lang: "id", genre: "casual", licence: "CC-BY-4.0", credit: "test", ref: "https://example.org", minWords: 5, maxWords: 30 };
  const a = curateRows(rows, opts), b = curateRows([...rows].reverse(), opts);
  assert.equal(a.stats.read, 5);
  assert.equal(a.stats.duplicates, 1);
  assert.equal(a.stats.rejected.link, 1);
  assert.equal(a.stats.rejected["model-not-human"], 1);
  assert.equal(a.rows.length, 2);
  assert.deepEqual(a.rows.map((r) => r.text), b.rows.map((r) => r.text));
  for (const r of a.rows) {
    assert.equal(r.lang, "id"); assert.equal(r.label, "human"); assert.equal(r.genre, "casual"); assert.equal(r.model, null);
    assert.equal(r.licence, "CC-BY-4.0"); assert.equal(r.credit, "test"); assert.equal(r.ref, "https://example.org");
    assert.match(r.id, /^id-casual-social-[0-9a-f]{10}$/);
  }
  const limited = curateRows(rows, { ...opts, limit: 1 });
  assert.equal(limited.rows.length, 1); assert.equal(limited.stats.skippedByLimit, 1);
  assert.throws(() => curateRows(rows, { lang: "id", genre: "casual", minWords: 5 }), /licence is required/i);
});
