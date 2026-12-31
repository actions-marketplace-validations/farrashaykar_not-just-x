import assert from "node:assert/strict";
import { test } from "node:test";
import { check, lookup, pValue } from "../skills/not-just-x/scripts/paper.mjs";

const near = (a, b, d = 0.0005) => assert.ok(Math.abs(a - b) < d, `${a} is not ${b}`), of = (text, kind) => check(text).items.filter((x) => x.kind === kind);

test("p-values match published tables", () => {
  near(pValue.t(2.086, 20), 0.05); near(pValue.t(1.96, 1e6), 0.05); near(pValue.f(4.351, 1, 20), 0.05); near(pValue.f(3.098, 3, 20), 0.05);
  near(pValue.chi(3.841, 1), 0.05); near(pValue.chi(18.307, 10), 0.05); near(pValue.z(2.576), 0.01); near(pValue.r(0.444, 18), 0.05);
});
test("an impossible p-value is reported, in both number styles", () => {
  assert.equal(of("The groups differed, t(37) = 4.93, p = .20.", "p-value")[0].level, "important");
  assert.equal(of("Kedua kelompok berbeda, t(37) = 4,93; p = 0,20.", "p-value").length, 1);
});
test("a correct result, a rounded one and an inequality pass", () => {
  for (const t of ["t(20) = 2.09, p = .05", "t(28) = 2,20; p = 0,036", "F(2, 57) = 5.12, p = .009", "χ2(1, N = 90) = 3.84, p = .05", "z = 2.58, p < .01", "r(118) = -.42, p < .001"]) assert.deepEqual(of(t, "p-value"), [], t);
});
test("a one-tailed test is named as a possible reason", () => assert.match(of("t(20) = 1.72, p = .05", "p-value")[0].message, /one-tailed/));
test("a percentage that does not fit its count", () => {
  assert.match(of("Of these, 42 of 80 students (55.0%) agreed.", "percentage")[0].message, /52\.5%/);
  assert.deepEqual(of("Sebanyak 42 dari 80 responden (52,5%) setuju.", "percentage"), []);
});

const paper = (body, list, title = "References") => `${body}\n\n## ${title}\n\n${list}\n`;
test("author-year citations and the list are compared both ways", () => {
  const r = of(paper("Sleep matters (Walker, 2017). Memory suffers (Diekelmann & Born, 2010). Smith (2019) disagrees.", "Walker, M. (2017). Why we sleep. Scribner.\n\nDiekelmann, S., & Born, J. (2011). The memory function of sleep. Nature Reviews.\n\nPratama, A. (2020). Tidur dan belajar. Jurnal Psikologi."), "references").map((x) => x.message).join("\n");
  assert.match(r, /Smith 2019 is cited but is not/); assert.match(r, /Diekelmann 2010 is cited, but the list gives 2011/); assert.match(r, /never cited in the text: Pratama/); assert.doesNotMatch(r, /Walker/);
});
test("numbered citations, with ranges", () => {
  const r = of(paper("Two reviews agree [1, 2]. Others differ [3-5].", "[1] A. Satu. Judul yang pertama. 2019.\n[2] B. Dua. Judul yang kedua. 2020.\n[3] C. Tiga. Judul yang ketiga. 2021.\n[4] D. Empat. Judul keempat. 2022.", "Daftar Pustaka"), "references");
  assert.equal(r.length, 1); assert.match(r[0].message, /\[5\] is cited/);
});
test("Indonesian citations with dkk.", () => assert.deepEqual(of(paper("Menurut Pratama dkk. (2020), tidur berpengaruh.", "Pratama, A., Sari, B., & Putra, C. (2020). Tidur dan belajar. Jurnal Psikologi, 4(1), 1-9.", "Daftar Pustaka"), "references"), []));
test("a list of authors instead of a synthesis", () => {
  assert.equal(of("Pratama (2020) menemukan pengaruh positif. Sari (2021) menemukan hal serupa. Putra dkk. (2022) menemukan pengaruh lemah.", "synthesis").length, 1);
  assert.deepEqual(of("Three studies found an effect (Pratama, 2020; Sari, 2021). Putra (2022) did not.", "synthesis"), []);
});
test("open gaps are listed", () => assert.equal(of("Angkanya naik [perlu sumber].", "gap").length, 1));
test("a DOI with brackets survives", () => assert.deepEqual(check("See https://doi.org/10.1016/S0140-6736(97)11096-0.").dois, ["10.1016/S0140-6736(97)11096-0"]));

const fake = (routes) => async (url) => { const hit = Object.entries(routes).find(([k]) => url.includes(k)); return { ok: !!hit, status: hit ? 200 : 404, json: async () => hit[1] }; };
const work = { message: { title: ["Generalization bias in large language model summarization"], issued: { "date-parts": [[2025]] }, author: [{ family: "Peters" }] } };
test("a DOI that belongs to another paper", async () => {
  const get = fake({ doiRA: [{ RA: "Crossref" }], "api.crossref": work });
  assert.equal((await lookup("10.1098/rsos.241776", "Peters, U. (2025). Generalization bias in large language model summarization.", get)).level, "ok");
  assert.match((await lookup("10.1098/rsos.241776", "Hidayat, R. (2018). Sampah plastik di kampus.", get)).message, /title and author and year differ/);
});
test("a retracted paper, and a DOI nobody registered", async () => {
  assert.match((await lookup("10.1/x", "", fake({ doiRA: [{ RA: "Crossref" }], "api.crossref": { message: { ...work.message, "updated-by": [{ type: "retraction" }] } } }))).message, /^RETRACTED/);
  assert.match((await lookup("10.1/x", "", fake({ doiRA: [{ status: "DOI does not exist" }] }))).message, /not registered. Check it by hand/);
});
test("DOI lookup rejects non-DOI input before making any request", async () => {
  let calls = 0;
  const get = async () => { calls++; throw new Error("must not fetch"); };
  for (const bad of ["https://example.com/not-a-doi", "not a doi", "", "10.1098"]) await assert.rejects(lookup(bad, "", get), /not a DOI/);
  assert.equal(calls, 0);
});

// Found by trying the script on drafts with planted mistakes, 27 December 2026
const LIST = "\n\n## References\n\n", found = (t, kind) => check(t).items.filter((x) => !kind || x.kind === kind).map((x) => x.message);
const OKANO = "Okano, K., & Dave, N. (2019). Clinical sleep quality and grades. npj Science of Learning, 4, 16.";
test("a short surname is not found inside another word", () => assert.match(found(`Sleep matters (Li, 2019). It does (Okano, 2019).${LIST}${OKANO}`).join(), /Li 2019 is cited but is not/));
test("a reference list without blank lines is split into entries", () => {
  const r = check(`Sleep matters (Okano, 2019; Walker, 2010; Santoso, 2020).${LIST}${OKANO}\nSantoso, B. (2020). Tidur dan belajar. Jurnal Pendidikan, 3(1), 1-9.\nWalker, M. P. (2010). Sleep, memory and emotion. Progress in\nBrain Research, 185, 49-68.\nZulu, T. (2018). Never used in this text. Journal of Nothing, 1, 2-3.`);
  assert.equal(r.references.length, 4); assert.deepEqual(r.items.map((x) => x.message.slice(0, 29)), ["never cited in the text: Zulu"]);
});
test("percentages are checked in the usual order too", () => {
  for (const bad of ["Of 142 respondents, 58 (45.0%) agreed.", "Dari 142 responden, 58 (45,0%) setuju.", "In all, 30% (69 of 142) agreed.", "Sebanyak 30% (69 dari 142) setuju."]) assert.equal(found(bad, "percentage").length, 1, bad);
  for (const good of ["Of 142 respondents, 58 (40.8%) agreed.", "Dari 142 responden, 58 (40,8%) setuju.", "In all, 48.6% (69 of 142) agreed."]) assert.equal(found(good, "percentage").length, 0, good);
});
test("Sig. is read as a p-value", () => assert.equal(found("Hasil uji t(140) = 1,20; Sig. = 0,010 menunjukkan pengaruh.", "p-value").length, 1));
test("numbers, dates, surveys and software in brackets are not citations", () => {
  for (const x of ["(No. 112/2024)", "(March to June 2024)", "(Maret-Juni 2024)", "(PISA 2022)", "(IBM Corp., Armonk, 2019)", "(n = 40, Spring 2021)"]) assert.deepEqual(found(`Data were taken ${x} and sleep matters (Okano, 2019).${LIST}${OKANO}`), [], x);
});
test("laws and institutions match their full names", () => {
  assert.deepEqual(found(`Wajib belajar diatur (UU No. 20 Tahun 2003).${LIST}Undang-Undang Republik Indonesia Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional.`), []);
  assert.deepEqual(found(`Angkanya naik (Kemenkes RI, 2022).${LIST}Kementerian Kesehatan Republik Indonesia. (2022). Profil kesehatan Indonesia.`), []);
  assert.deepEqual(found(`Angkanya naik (BPS, 2022; WHO, 2021).${LIST}Badan Pusat Statistik. (2022). Statistik pemuda.\n\nWorld Health Organization. (2021). World health statistics.`), []);
});
test("two years for one author count as two citations", () => assert.deepEqual(found(`Sleep matters (Okano, 2019a, 2019b).${LIST}Okano, K. (2019a). Sleep and grades. Learning, 4, 16.\n\nOkano, K. (2019b). Sleep and mood. Learning, 5, 17.`), []));
test("a source quoted in another source is not missing", () => {
  for (const x of ["(Walker dalam Okano, 2019)", "(Walker, 2010, as cited in Okano, 2019)"]) assert.deepEqual(found(`Sleep matters ${x}.${LIST}${OKANO}`), [], x);
  assert.deepEqual(found(`Menurut Walker (2010) dalam Okano (2019), tidur itu penting.${LIST}${OKANO}`), []);
});
test("the reference heading may be bold or numbered as a chapter", () => { for (const h of ["**References**", "# BAB VI DAFTAR PUSTAKA", "BAB VI\nDAFTAR PUSTAKA", "7. References", "VI. DAFTAR PUSTAKA"]) assert.equal(check(`Sleep matters (Okano, 2019).\n\n${h}\n\n${OKANO}`).references.length, 1, h); });
test("a pasted paragraph is not asked for a reference list", () => assert.deepEqual(found("Sleep matters for grades (Okano, 2019)."), []));
test("the level of an interval is not a result", () => assert.deepEqual(found(`# Abstract\n\nThe odds were higher (95% CI 1.2 to 2.8).\n\nKeywords: sleep\n\n# Body\n\nThe interval ran from 1.2 to 2.8. ${"Sleep was measured with a diary every day. ".repeat(50)}`, "abstract"), []));
test("a sentence opener is not an author", () => { for (const x of ["Similarly, Okano (2019) saw this.", "Likewise, Okano and Dave (2019) saw this.", "Namun, Okano dan Dave (2019) menemukan hal lain."]) assert.deepEqual(found(`${x}${LIST}${OKANO}`), [], x); });
test("short year lists, an abbreviation in brackets and the asterisk of a meta-analysis", () => {
  assert.deepEqual(found(`Sleep matters (Okano, 2019a,b). So says the American Sleep Board [ASB] (2010).${LIST}Okano, K. (2019a). Sleep and grades. Learning, 4, 16.\n\nOkano, K. (2019b). Sleep and mood. Learning, 5, 17.\n\nAmerican Sleep Board. (2010). Rules for sleep studies.\n\n*Zulu, T. (2018). A study that was counted. Journal, 1, 2-3.`), []);
});
