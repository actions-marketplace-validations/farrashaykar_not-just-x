import { test } from "node:test";
import assert from "node:assert/strict";
import { differences, language, profile, sentences } from "../skills/not-just-x/scripts/voice.mjs";

const casual = "Gue tadi ke kantor pagi banget. Ternyata listriknya mati, jadi nggak bisa ngapa-ngapain sampai siang. Ya udah, gue pulang. Lo pernah ngalamin juga nggak sih?";
const formal = "Saya datang ke kantor pada pagi hari. Listrik di kantor tersebut padam sehingga pekerjaan tidak dapat dilakukan. Saya kemudian kembali ke rumah melalui jalan yang sama.";

test("tells Indonesian from English", () => {
  assert.equal(language(casual), "id");
  assert.equal(language("The meeting was moved to Friday and nobody told us."), "en");
});
test("recognises Mandarin and splits its sentences", () => {
  const zh = "今天下午三点开会。请大家提前十分钟到，记得带上上周的报表！";
  assert.equal(language(zh), "zh");
  assert.equal(sentences(zh).length, 2);
  const zhProfile = profile([zh]);
  assert.equal(zhProfile.language, "zh");
  assert.ok(zhProfile.words >= 25, JSON.stringify(zhProfile));
  assert.ok(zhProfile.sentenceLength > 5, JSON.stringify(zhProfile));
  assert.ok(zhProfile.pronouns.includes("大家"), JSON.stringify(zhProfile));
  const jaProfile = profile(["今日はとても楽しかったです。友達と一緒に昼ご飯を食べました。"]);
  assert.equal(jaProfile.language, "ja");
  assert.ok(jaProfile.words > 15 && jaProfile.sentenceLength > 2, JSON.stringify(jaProfile));
});
test("splits sentences without breaking on abbreviations inside numbers", () => assert.equal(sentences("Biayanya Rp1.250.000 per bulan. Itu mahal!").length, 2));
test("notices a change of register and pronouns", () => {
  const d = differences(profile([casual]), profile([formal])).map((x) => x.habit);
  assert.ok(d.includes("casual words per 100 words") && d.includes("pronouns the person does not use"), d.join());
});
test("finds no difference between a text and itself", () => assert.deepEqual(differences(profile([casual]), profile([casual])), []));
test("a light edit that keeps casual particles stays close to the writer's voice", () => {
  const edited = "Gue tadi ke kantor pagi banget. Ternyata listriknya mati, jadi nggak bisa ngapa-ngapain sampai siang. Ya udah, gue pulang. Lo pernah ngalamin juga, nggak sih?";
  const d = differences(profile([casual]), profile([edited])).map((x) => x.habit);
  assert.ok(!d.includes("casual words per 100 words") && !d.includes("pronouns the person does not use"), d.join());
});
test("does not compare habits across languages", () => assert.equal(differences(profile([casual]), profile(["The meeting was moved to Friday and nobody told us."]))[0].habit, "language"));
