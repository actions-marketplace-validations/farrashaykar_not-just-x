// Every rule carries its own examples. They are checked here each time a rule changes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { MODES, RULES, inspect } from "../skills/not-just-x/scripts/slop.mjs";

const FILLER = {
  en: " The shop on the corner has been closed since the owner moved to the coast with her sister.",
  id: " Toko di pojok itu sudah tutup sejak pemiliknya pindah ke pesisir dengan adiknya.",
  zh: " 街角的小店从上个月起一直关着门，因为老板和妹妹搬去了海边。",
  ja: " 街角の店は先月から閉まったままで、店主は妹と海の近くへ引っ越した。",
  ko: " 길 모퉁이 가게는 지난달부터 문을 닫았고 주인은 여동생과 바닷가 근처로 이사했다.",
  fr: " La boutique du coin est fermée depuis le mois dernier, parce que la patronne est partie à la mer avec sa sœur.",
};
const fires = (rule, text) => {
  const mode = rule.onlyIn?.[0] ?? MODES.find((m) => !rule.notIn?.includes(m)), code = mode === "code";
  // Short examples do not always reveal their language, so a neutral sentence is added for the rules that need one
  const full = rule.lang && !code ? `${FILLER[rule.lang].trim()}\n\n${text}` : code && rule.lang === "id" ? `${text}\n// yang ini dan itu tidak untuk di sini` : text;
  return inspect(full, { mode, file: code ? "x.js" : "" }).findings.some((f) => f.rule === rule.id);
};

test("rule ids are unique and every rule is complete", () => {
  assert.equal(new Set(RULES.map((r) => r.id)).size, RULES.length);
  for (const r of RULES) { assert.ok(r.why && r.fix && r.examples?.length && [1, 2, 3].includes(r.strength), r.id); assert.ok(Boolean(r.find) !== Boolean(r.measure), r.id); if (r.find) assert.ok(r.find.global, r.id); }
});
for (const rule of RULES) test(rule.id, () => {
  for (const [before, after] of rule.examples) { assert.ok(fires(rule, before), `should fire: ${before}`); assert.ok(!fires(rule, after), `should stay silent: ${after}`); }
  for (const text of rule.fine ?? []) assert.ok(!fires(rule, text), `should stay silent: ${text}`);
});

test("quoted words are not findings, unless the whole text is a quote", () => {
  assert.deepEqual(inspect('Every model loves the sentence "It is not just a tool, it is a mindset." We cut it, because it says nothing about the tool itself.').findings, []);
  assert.ok(inspect('"It is not just a tool, it is a mindset."').findings.length);
});

test("boundary rules find consecutive matches and stay fast on long whitespace", () => {
  const id = inspect("Akhirnya gue stop langganan. Malu? Dikit. Capek? Banget. Tapi lega.", { lang: "id", mode: "general" });
  assert.equal(id.findings.filter((f) => f.rule === "id-quick-question").length, 2);
  const en = inspect("We shipped it. Would I go back? Absolutely. Would I recommend it? Never.", { lang: "en", mode: "general" });
  assert.equal(en.findings.filter((f) => f.rule === "en-quick-question").length, 2);
  const source = ("> **bold** [link](https://example.com/a?b=1&c=2) — " + "`code` ".repeat(20) + "\n").repeat(209);
  const t = performance.now();
  inspect(source, { mode: "general" });
  assert.ok(performance.now() - t < 8000, "long markdown whitespace should not stall matching");
});
