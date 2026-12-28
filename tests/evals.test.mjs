import assert from "node:assert/strict";
import { test } from "node:test";
import { rates, steady, summary, worse } from "../evals/summary.mjs";
import { folders } from "../evals/run.mjs";
import behaviour from "../evals/cases/behaviour.mjs";
import trigger from "../evals/cases/trigger.mjs";

const run = (graders, error = null) => ({ graders, error }), ok = { name: "drop", passed: true }, name = behaviour[0].name;
test("a run that broke off is never counted as passed", () => {
  for (const r of [run([], "You've hit your 5-hour limit"), run([]), run([{ name: "judge-1", passed: false, explanation: "grader threw: judge call failed" }])]) {
    const s = summary([{ name, arms: { with: [r, run([ok])] } }]);
    assert.equal(s.broken, 1); assert.match(s.table, /100% \(1\/1\)/); assert.match(s.table, /Incomplete: 1/);
  }
});
test("a trigger case may stop at its turn limit", () => {
  const s = summary([{ name: `trigger-yes-${trigger.find((c) => c.fires).name}`, arms: { with: [run([{ name: "skill", passed: true }], "exit 1: Reached maximum number of turns (3)")] } }]);
  assert.equal(s.broken, 0); assert.match(s.table, /100% \(1\/1\)/);
});
test("a failed check fails the run", () => assert.match(summary([{ name, arms: { with: [run([ok, { name: "judge-1", passed: false }])] } }]).table, /0% \(0\/1\)/));
test("ten prompts start the skill and ten do not", () => assert.deepEqual([trigger.filter((c) => c.fires).length, trigger.filter((c) => !c.fires).length], [10, 10]));
test("both languages have cases for every purpose", () => {
  for (const about of new Set(behaviour.map((c) => c.about))) for (const lang of ["en", "id"]) assert.ok(behaviour.some((c) => c.about === about && c.lang === lang), `${about} ${lang}`);
  assert.equal(new Set(behaviour.map((c) => c.name)).size, behaviour.length);
});
test("every pattern in the cases is valid and every case has a check", () => {
  for (const c of behaviour) { for (const p of [...(c.keep ?? []), ...(c.drop ?? [])]) new RegExp(p); assert.ok((c.judge ?? []).length + (c.keep ?? []).length, c.name); }
  assert.equal(Object.keys(folders()).length, behaviour.length + trigger.length);
});
test("a check that got worse is found, one unlucky run is not", () => {
  const cases = (...passed) => [{ name, arms: { with: passed.map((p) => run([{ name: "judge-1", passed: p }])) } }], good = rates(cases(true, true, true));
  assert.equal(worse(good, rates(cases(true, true, false))).length, 0); assert.equal(worse(good, rates(cases(true, false, false))).length, 1);
  assert.deepEqual(steady(cases(true, true, false)), { same: 0, of: 1 }); assert.deepEqual(steady(cases(true, true, true)), { same: 1, of: 1 });
});
