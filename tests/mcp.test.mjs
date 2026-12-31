import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { test } from "node:test";

const SERVER = join(import.meta.dirname, "../tools/mcp-server.mjs");
const run = (messages) => {
  const input = messages.map((m) => JSON.stringify(m)).join("\n") + "\n";
  const r = spawnSync(process.execPath, [SERVER], { input, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  return r.stdout.trim().split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
};

test("MCP initialize and tools/list expose the six tools", () => {
  const [init, list] = run([{ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05" } }, { jsonrpc: "2.0", id: 2, method: "tools/list" }]);
  assert.equal(init.result.protocolVersion, "2024-11-05");
  assert.match(init.result.serverInfo.name, /not-just-x/);
  assert.deepEqual(list.result.tools.map((t) => t.name).sort(), ["check_edit", "facts_diff", "paper_check", "route_text", "score_text", "voice_profile"]);
  for (const t of list.result.tools) assert.equal(t.inputSchema.type, "object");
  for (const t of list.result.tools.filter((x) => x.inputSchema.properties?.lang)) assert.match(t.inputSchema.properties.lang.description, /ja, ko or fr/);
});

test("MCP score_text and check_edit return useful structured results", () => {
  const before = "It's not just a shop, it's a movement. In today's fast-paced world, we must unlock seamless solutions for every customer. We sold 40 loaves on Monday.";
  const [score, check, forced, forcedCheck, picked] = run([
    { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "score_text", arguments: { text: before } } },
    { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "check_edit", arguments: { before, after: "We sold 40 loaves on Monday." } } },
    { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "score_text", arguments: { text: before, lang: "id" } } },
    { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "check_edit", arguments: { before, after: "We sold 40 loaves on Monday.", lang: "id" } } },
    { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "score_text", arguments: { text: before, preset: "caption", only: ["en-contrast-frame"], skip: ["en-stock-opening"] } } },
  ]);
  const scored = JSON.parse(score.result.content[0].text), edited = JSON.parse(check.result.content[0].text), selected = JSON.parse(picked.result.content[0].text);
  assert.equal(score.result.isError, false);
  assert.ok(scored.brief.score > 0);
  assert.ok(scored.brief.findings.some((f) => f.rule === "en-contrast-frame"));
  assert.ok(Array.isArray(scored.brief.ruleHits) && scored.brief.ruleHits.some((h) => h.id === "en-contrast-frame" && h.count > 0));
  assert.equal(edited.after.findings.length, 0);
  assert.equal(edited.facts.changed, 0);
  assert.equal(edited.before.score > edited.after.score, true);
  assert.ok(edited.before.ruleHits.length > 0);
  assert.equal(JSON.parse(forced.result.content[0].text).brief.language, "id");
  assert.equal(JSON.parse(forcedCheck.result.content[0].text).before.language, "id");
  assert.equal(selected.brief.mode, "content");
  assert.deepEqual(selected.brief.selection, { only: ["en-contrast-frame"], skip: ["en-stock-opening"] });
  assert.ok(selected.brief.ruleHits.every((h) => h.id === "en-contrast-frame"));
});

test("MCP route_text suggests a reference domain and sub without editing", () => {
  const [res] = run([{ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "route_text", arguments: { text: "bikinin caption instagram dari catatan ini", top: 2 } } }]);
  const out = JSON.parse(res.result.content[0].text);
  assert.equal(out.chosen.domain, "content");
  assert.equal(out.subs[0].key, "content/caption");
  assert.equal(out.subs.length, 2);
});
test("MCP reports unknown methods, unknown tools and invalid parameters as JSON-RPC errors", () => {
  const out = run([
    { jsonrpc: "2.0", id: 1, method: "nope" },
    { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "missing", arguments: {} } },
    { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "score_text", arguments: {} } },
    { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "score_text", arguments: { text: "Hello world.", mode: "wrong" } } },
    { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "score_text", arguments: { text: "Hello world.", lang: "de" } } },
    { jsonrpc: "2.0", id: 6, method: "tools/call", params: { name: "score_text", arguments: { text: "Hello world.", preset: "poem" } } },
    { jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "score_text", arguments: { text: "Hello world.", only: ["en-nope"] } } },
    { jsonrpc: "2.0", id: 8, method: "tools/call", params: { name: "score_text", arguments: { text: "Hello world.", mode: "product", preset: "caption" } } }
  ]);
  assert.equal(out[0].error.code, -32601);
  assert.equal(out[1].error.code, -32601);
  assert.equal(out[2].error.code, -32602);
  assert.equal(out[3].error.code, -32602);
  assert.equal(out[4].error.code, -32602);
  assert.equal(out[5].error.code, -32602);
  assert.equal(out[6].error.code, -32602);
  assert.match(out[6].error.message, /Unknown rule selector/);
  assert.equal(out[7].error.code, -32602);
});
