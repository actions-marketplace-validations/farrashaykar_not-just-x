import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { inspectRegister } from "../skills/not-just-x/scripts/register.mjs";

const ROOT = join(import.meta.dirname, "..");
const SCRIPT = join(ROOT, "skills/not-just-x/scripts/register.mjs");
const BIN = join(ROOT, "bin/not-just-x.mjs");

test("casual Indonesian edits that keep particles stay quiet and formal rewrites are flagged", () => {
  const casual = "Gue tadi ke kantor pagi banget.\n\nTernyata listriknya mati, jadi nggak bisa ngapa-ngapain sampai siang. Ya udah, gue pulang.";
  const light = "Gue tadi ke kantor pagi banget.\n\nTernyata listriknya mati, jadi nggak bisa ngapa-ngapain sampai siang. Ya udah, gue pulang, deh.";
  assert.deepEqual(inspectRegister(casual, light).findings, []);
  const flat = "Saya datang ke kantor pada pagi hari. Listrik di kantor tersebut padam sehingga pekerjaan tidak dapat dilakukan, dan saya kembali ke rumah melalui jalan yang sama.";
  const r = inspectRegister(casual, flat);
  const rules = r.findings.map((f) => f.rule);
  for (const rule of ["register-casual-dropped", "register-formal-added", "register-pronoun-shift", "register-linebreaks-collapsed"]) assert.ok(rules.includes(rule), `${rule} in ${rules.join(", ")}`);
  const pronoun = r.findings.find((f) => f.rule === "register-pronoun-shift");
  assert.deepEqual(pronoun.from, ["gue"]);
  assert.deepEqual(pronoun.to, ["saya"]);
  assert.equal(r.before.register, "casual");
  assert.equal(r.after.register, "formal");
});

test("English contractions and slang replaced by officialese are flagged", () => {
  const before = "ngl the bus was late again, don't ask. Gonna grab a coffee, wanna come?";
  const after = "Please be advised that public transport was delayed. Furthermore, do not hesitate to contact us regarding refreshments.";
  const r = inspectRegister(before, after);
  const rules = r.findings.map((f) => f.rule);
  assert.ok(rules.includes("register-casual-dropped") && rules.includes("register-formal-added"), rules.join(", "));
  assert.ok(r.findings.find((f) => f.rule === "register-casual-dropped").terms.includes("don't"));
  assert.ok(r.findings.find((f) => f.rule === "register-formal-added").terms.includes("please be advised"));
  assert.deepEqual(inspectRegister(before, "Ngl the bus was late again, don't ask. Gonna grab a coffee, wanna come?").findings, []);
});

test("neutral and unchanged text stays quiet, and other languages are reported as out of scope", () => {
  const formal = "The meeting is at 10:00. Please bring the invoice.";
  assert.deepEqual(inspectRegister(formal, formal).findings, []);
  const ja = "昨日の会議で、来月の棚卸しを17日と18日に分ける案が出ました。";
  const out = inspectRegister(ja, ja);
  assert.equal(out.supported, false);
  assert.match(out.note, /English and Indonesian/);
  const mixed = inspectRegister("Gue tadi ke kantor pagi banget dan nggak bisa masuk.", "The office was closed all morning because the power was out.");
  assert.equal(mixed.supported, false);
  assert.match(mixed.note, /compare register by eye/);
});

test("register CLI, npm bin wrapper, JSON and --fail exit code work", () => {
  const dir = mkdtempSync(join(tmpdir(), "njx-register-"));
  try {
    const before = join(dir, "before.md"), after = join(dir, "after.md"), kept = join(dir, "kept.md");
    writeFileSync(before, "Gue tadi ke kantor pagi banget. Nggak bisa ngapa-ngapain.\n\nYa udah, gue pulang.");
    writeFileSync(after, "Saya datang ke kantor pada pagi hari. Tidak dapat melakukan pekerjaan apa pun. Saya kemudian kembali ke rumah.");
    writeFileSync(kept, "Gue tadi ke kantor pagi banget. Nggak bisa ngapa-ngapain.\n\nYa udah, gue pulang.");
    const json = spawnSync(process.execPath, [SCRIPT, before, after, "--json"], { encoding: "utf8" });
    assert.equal(json.status, 0, json.stderr);
    assert.ok(JSON.parse(json.stdout).findings.some((f) => f.rule === "register-pronoun-shift"));
    const failed = spawnSync(process.execPath, [SCRIPT, before, after, "--fail"], { encoding: "utf8" });
    assert.equal(failed.status, 2);
    const clean = spawnSync(process.execPath, [SCRIPT, before, kept], { encoding: "utf8" });
    assert.equal(clean.status, 0, clean.stderr);
    assert.match(clean.stdout, /register kept/);
    const wrapped = spawnSync(process.execPath, [BIN, "register", before, after], { encoding: "utf8" });
    assert.equal(wrapped.status, 0, wrapped.stderr);
    assert.match(wrapped.stdout, /register finding/);
    const help = spawnSync(process.execPath, [BIN, "--help"], { encoding: "utf8" });
    assert.match(help.stdout, /register\s+compare a draft and edit for lost casual register or added officialese/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
