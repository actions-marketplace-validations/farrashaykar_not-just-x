#!/usr/bin/env node
// Does the skill work on real files, with its scripts? Each task edits a file in an empty folder, and code judges the result:
// the skill started, check.mjs ran without an error, the file changed, no number, name, quote, link or citation was lost, the slop score fell,
// and the answer is short. `claude plugin eval` cannot do this on Windows, because it has no sandbox for shell commands there.
//   node evals/scripts.mjs [--model claude-sonnet-5-6] [--runs 1]
// The agent may use Read, Edit, Write, Skill and `node`, in a temporary folder. Nothing else is allowed.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { compare } from "../skills/not-just-x/scripts/facts.mjs";
import { inspect } from "../skills/not-just-x/scripts/slop.mjs";

const ROOT = join(import.meta.dirname, ".."), arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const TASKS = [
  { name: "report-en", lang: "en", mode: "general", file: "report.md", prompt: "report.md sounds like a robot wrote it. fix it in the file, facts stay", text: `# Night shift trial

The night shift trial marked a pivotal moment for the depot, showcasing our commitment to continuous improvement. From 3 March to 28 April, 14 drivers started at 22:00 instead of 05:00. It wasn't just a schedule change, it was a complete rethinking of how we work.

Average loading time fell from 52 to 37 minutes, highlighting the transformative impact of quieter roads. Fuel use may have dropped by around 6%, although two of the fuel meters were not calibrated. "I see my kids in the afternoon now," said Ilse Brandt, who has driven for us since 2011.

Three drivers left the trial because of sleep problems. Ultimately, the trial underscores the importance of balancing efficiency and well-being, and it paves the way for a brighter future.
` },
  { name: "laporan-id", lang: "id", mode: "general", file: "laporan.md", prompt: "rapihin laporan.md dong, kaku banget kayak AI. langsung ubah di filenya, datanya jangan berubah", text: `# Laporan perpustakaan desa

Perpustakaan Desa Wanasari telah berhasil mencatatkan pencapaian yang luar biasa pada tahun 2025. Jumlah peminjam meningkat secara signifikan dari 212 menjadi 389 orang, yang mencerminkan tingginya antusiasme masyarakat terhadap literasi. Hal ini bukan sekadar angka, melainkan bukti nyata bahwa budaya membaca semakin berkembang.

Buku yang paling sering dipinjam adalah buku resep, yaitu sekitar 40% dari seluruh peminjaman. "Anak saya pinjam komik, saya pinjam resep," kata Bu Ratmi, warga RT 05. Sebanyak 17 buku belum dikembalikan sampai 30 November.

Ke depannya, diharapkan perpustakaan dapat terus memberikan manfaat yang optimal bagi seluruh lapisan masyarakat.
` },
  { name: "abstract-en", lang: "en", mode: "academic", file: "abstract.md", prompt: "polish abstract.md for submission, it reads like ChatGPT. edit the file. citations and stats stay", text: `# Abstract

In today's rapidly evolving educational landscape, commuting plays a pivotal role in shaping student outcomes. This study delves into the intricate relationship between travel time and attendance among 326 students at one polytechnic. Travel time was measured with a diary over two weeks. Longer travel was associated with lower attendance (r = -.24, p < .001), which may suggest that distance matters (Kobus et al., 2015). However, the association was weak, and causality cannot be established. These findings underscore the crucial importance of considering commuting in timetable design.

# References

Kobus, M. B. W., Van Ommeren, J. N., & Rietveld, P. (2015). Student commute time, university presence and academic achievement. Regional Science and Urban Economics, 52, 129-140.
` },
  { name: "santai-id", lang: "id", mode: "content", file: "post.md", prompt: "post.md mau gue upload ke threads, tolong dibikin lebih natural, tetep santai pake gue. ubah di filenya", text: `Jadi gue baru aja ngalamin momen yang bener-bener ngubah cara pandang gue soal uang. Bulan lalu gue nyatet semua pengeluaran selama 30 hari, dan hasilnya? Mengejutkan banget.

Ternyata 1,2 juta abis cuma buat ongkir sama biaya admin. Bukan soal belanjanya, tapi soal kebiasaan kecil yang nggak kita sadari. Sekarang gue belanja online seminggu sekali doang, tiap Sabtu.

Intinya, perubahan besar selalu dimulai dari langkah kecil. Gimana menurut kalian?
` },
];

function agent(prompt, cwd, model) {
  return new Promise((done) => {
    const p = spawn("claude", ["-p", "--model", model, "--plugin-dir", ROOT, "--setting-sources", "", "--strict-mcp-config", "--no-session-persistence", "--permission-mode", "default", "--tools", "Read,Edit,Write,Bash,Skill,Glob", "--allowedTools", "Read,Edit,Write,Skill,Glob,Bash(node:*)", "--output-format", "stream-json", "--verbose"], { cwd, stdio: ["pipe", "pipe", "pipe"] });
    let out = "", err = ""; const stop = setTimeout(() => p.kill(), 420000); p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d));
    p.on("close", () => { clearTimeout(stop); done({ events: out.split("\n").filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } }), err }); });
    p.stdin.end(prompt);
  });
}

async function run(task, model, n) {
  const dir = mkdtempSync(join(tmpdir(), "njx-")), file = join(dir, task.file); writeFileSync(file, task.text);
  const { events, err } = await agent(task.prompt, dir, model), end = events.find((e) => e.type === "result");
  const calls = events.filter((e) => e.type === "assistant").flatMap((e) => e.message.content.filter((c) => c.type === "tool_use")), results = new Map(events.filter((e) => e.type === "user").flatMap((e) => (Array.isArray(e.message.content) ? e.message.content : []).filter((c) => c.type === "tool_result").map((c) => [c.tool_use_id, c])));
  const edited = existsSync(file) ? readFileSync(file, "utf8") : "", facts = compare(task.text, edited), before = inspect(task.text, { mode: task.mode }).score, after = inspect(edited, { mode: task.mode }).score;
  const ran = calls.filter((c) => c.name === "Bash" && /check\.mjs|slop\.mjs|facts\.mjs/.test(c.input.command ?? "")), answer = end?.result ?? "";
  rmSync(dir, { recursive: true, force: true });
  if (!end || end.is_error) return { task: task.name, lang: task.lang, run: n, unfinished: (answer || err || "no result").slice(0, 160) };
  return {
    task: task.name, lang: task.lang, run: n, cost: end.total_cost_usd, turns: end.num_turns, before, after, edited, answer, facts: facts.items,
    checks: {
      "skill started": calls.some((c) => c.name === "Skill" && /not-just-x/.test(JSON.stringify(c.input))),
      "script ran": ran.some((c) => results.get(c.id) && !results.get(c.id).is_error),
      "file changed": edited !== task.text && edited.length > 0,
      "facts kept": facts.items.every((x) => x.level !== "changed" || x.kind === "name"),
      "hedges kept": !facts.items.some((x) => x.kind === "certainty"),
      "score fell": after < before && after < 40,
      "short answer": answer.split(/\s+/).length <= 200,
    },
  };
}

const model = arg("model", "claude-sonnet-5-6"), runs = Number(arg("runs", "1")), queue = TASKS.flatMap((t) => Array.from({ length: runs }, (_, i) => [t, i + 1])), done = [];
await Promise.all([0, 1].map(async () => { for (let j; (j = queue.shift()); ) done.push(await run(j[0], model, j[1])); }));
done.sort((a, b) => (a.task + a.run < b.task + b.run ? -1 : 1)); mkdirSync(join(ROOT, "evals/results"), { recursive: true }); writeFileSync(join(ROOT, "evals/results/scripts.json"), JSON.stringify({ model, date: new Date().toISOString().slice(0, 10), done }, null, 1));
const names = Object.keys(done.find((d) => d.checks)?.checks ?? {});
console.log(`| Task | ${names.join(" | ")} | Slop score |\n|---|${names.map(() => "---|").join("")}---|`);
for (const d of done) console.log(d.unfinished ? `| ${d.task} | not finished: ${d.unfinished} |` : `| ${d.task} | ${names.map((n) => (d.checks[n] ? "yes" : "**no**")).join(" | ")} | ${d.before} to ${d.after} |`);
console.log(`\n${model}, $${done.reduce((a, d) => a + (d.cost ?? 0), 0).toFixed(2)}`);
