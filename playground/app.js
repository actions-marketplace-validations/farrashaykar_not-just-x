(function () {
  "use strict";
  const NJ = globalThis.NotJustX;
  const $ = (id) => document.getElementById(id);
  if (!NJ) {
    document.querySelector("main").textContent = "The playground engine did not load.";
    return;
  }
  const draftEl = $("draft"), editedEl = $("edited"), modeEl = $("mode"), langEl = $("lang");
  const resultEl = $("result"), summaryEl = $("summary"), factsEl = $("facts"), findingsEl = $("findings"), hitsEl = $("hits"), jsonEl = $("json"), copiedEl = $("copied");

  const SAMPLES = {
    en: {
      draft: "In today's fast-paced world, our new returns desk is not just a layout change, it is a game-changer. Refund time fell from 9 minutes to 4, highlighting the power of small, thoughtful decisions. Let's delve into the vibrant tapestry of customer service.",
      edited: "We moved the returns desk to the front of the shop. Refund time fell from 9 minutes to 4.",
    },
    id: {
      draft: "Di era digital ini, layanan pelanggan bukan sekadar tempat, tapi langkah nyata menuju pelayanan yang lebih baik. Waktu refund turun dari 9 menit menjadi 4 menit. Mari kita jelajahi dunia layanan yang penuh inovasi dan semoga dapat terus memberikan yang terbaik.",
      edited: "Meja pengembalian dana pindah ke depan toko. Waktu refund turun dari 9 menit jadi 4 menit.",
    },
    zh: {
      draft: "在当今快速发展的时代，我们的退货台不只是位置调整，而是全方位的体验革新。退款时间从 9 分钟降到 4 分钟，彰显了细节的力量。让我们深入探讨一下这个问题。",
      edited: "我们把退货台搬到了店门口。退款时间从 9 分钟降到 4 分钟。",
    },
  };

  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props) for (const [key, value] of Object.entries(props)) {
      if (value == null || value === false) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.startsWith("data-")) node.setAttribute(key, value);
      else node[key] = value;
    }
    for (const child of children) {
      if (child == null || child === false) continue;
      node.append(child.nodeType ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  for (const mode of NJ.MODES) modeEl.append(el("option", { value: mode, text: mode }));
  langEl.append(el("option", { value: "", text: "Auto" }));
  for (const lang of NJ.LANGUAGES) langEl.append(el("option", { value: lang, text: lang }));

  function shortWarning(result) {
    if (result.score == null || result.words >= 80) return "";
    return `Short text: the score is unreliable below about 80 ${["zh", "ja"].includes(result.language) ? "characters" : "words"}, so look at the findings instead.`;
  }

  function scoreCard(before, after) {
    const box = el("div", { class: "score" });
    box.append(el("div", { class: "num", text: before.score == null ? "n/a" : String(before.score) }));
    const meta = el("div", { class: "meta" }, before.score == null
      ? `No score in code mode (${before.findings.length} finding${before.findings.length === 1 ? "" : "s"}, ${before.words} words)`
      : `of 100, ${NJ.verdict(before)} signs (${before.words} words, ${before.language}, ${before.mode} mode)`);
    box.append(meta);
    if (after) box.append(el("div", { class: "meta" }, after.score == null
      ? `Edited version: no score in code mode (${after.findings.length} finding${after.findings.length === 1 ? "" : "s"}, ${after.words} words)`
      : `Edited version: ${after.score} of 100 (${after.score - before.score >= 0 ? "+" : ""}${after.score - before.score}), ${after.words} words`));
    const wrap = el("div", null, box);
    if (before.score != null && before.words < 80) wrap.append(el("div", { class: "note warn", text: shortWarning(before) }));
    if (before.score == null) wrap.append(el("div", { class: "note", text: "Code comments get no score: human and machine comments are too much alike. Read the findings instead." }));
    return wrap;
  }

  function renderFacts(facts) {
    if (!facts) return [];
    const nodes = [el("h3", { text: "Fact guard" })];
    if (!facts.items.length) {
      nodes.push(el("p", { class: "muted", text: "No fact changed between the draft and the edited version." }));
      return nodes;
    }
    nodes.push(el("p", { class: "muted", text: `${facts.changed} changed, ${facts.check} to check. Changed means a value was altered or invented; check means a wording signal needs a person to confirm.` }));
    const list = el("ul", { class: "facts" });
    for (const item of facts.items) {
      const li = el("li", null, el("span", { class: `badge ${item.level}`, text: item.level }), " ", item.message);
      if (item.from !== undefined || item.to !== undefined) {
        li.append(": ", el("code", { text: [item.from, item.to].filter((v) => v !== undefined).map((v) => (v.length > 120 ? `${v.slice(0, 117)}...` : v)).join(" -> ") }));
      }
      list.append(li);
    }
    nodes.push(list);
    return nodes;
  }

  function renderFindings(before) {
    const nodes = [el("h3", { text: `Findings (${before.findings.length})` })];
    if (!before.findings.length) {
      nodes.push(el("p", { class: "muted", text: "No known patterns found in this mode and language. A low score does not prove the text is good." }));
      return nodes;
    }
    for (const f of before.findings) {
      const head = el("div", { class: "head" },
        el("code", { text: f.rule }),
        el("span", { class: "muted", text: f.line ? `line ${f.line}` : "whole text" }),
        el("span", { class: "badge", text: f.scored ? "in score" : "not scored" }));
      nodes.push(el("div", { class: "finding" },
        head,
        el("blockquote", { text: f.quote }),
        el("p", { text: f.why }),
        el("p", { class: "muted", text: `Fix: ${f.fix}` })));
    }
    return nodes;
  }

  function renderHits(before) {
    if (!before.ruleHits.length) return [];
    const rows = before.ruleHits.map((h) => el("tr", null,
      el("td", null, el("code", { text: h.id })),
      el("td", { text: String(h.count) }),
      el("td", { text: String(h.strength) }),
      el("td", { text: h.scored ? "yes" : "no" })));
    return [
      el("h3", { text: "Rule hits" }),
      el("table", null,
        el("thead", null, el("tr", null, el("th", { text: "Rule" }), el("th", { text: "Hits" }), el("th", { text: "Strength" }), el("th", { text: "In score" }))),
        el("tbody", null, ...rows)),
    ];
  }

  function showError(error) {
    resultEl.classList.remove("hidden");
    summaryEl.replaceChildren(el("div", { class: "note warn", text: `Could not check this input: ${error.message}` }));
    factsEl.replaceChildren(); findingsEl.replaceChildren(); hitsEl.replaceChildren(); jsonEl.textContent = "";
  }

  function runCheck() {
    const text = draftEl.value;
    if (!text.trim()) { resultEl.classList.add("hidden"); return; }
    try {
      const mode = modeEl.value, lang = langEl.value || undefined;
      const before = NJ.inspect(text, { mode, lang });
      const edited = editedEl.value;
      const after = edited.trim() ? NJ.inspect(edited, { mode, lang }) : null;
      const facts = edited.trim() ? NJ.compare(text, edited) : null;
      resultEl.classList.remove("hidden");
      summaryEl.replaceChildren(scoreCard(before, after));
      factsEl.replaceChildren(...renderFacts(facts));
      findingsEl.replaceChildren(...renderFindings(before));
      hitsEl.replaceChildren(...renderHits(before));
      jsonEl.textContent = JSON.stringify(after ? { before, after, facts } : { before }, null, 2);
      copiedEl.textContent = "";
    } catch (error) {
      showError(error);
    }
  }

  $("check").addEventListener("click", runCheck);
  $("clear").addEventListener("click", () => {
    draftEl.value = ""; editedEl.value = ""; resultEl.classList.add("hidden"); draftEl.focus();
  });
  for (const button of $("samples").querySelectorAll("button[data-sample]")) {
    button.addEventListener("click", () => {
      const sample = SAMPLES[button.dataset.sample];
      draftEl.value = sample.draft; editedEl.value = sample.edited;
      langEl.value = button.dataset.sample; modeEl.value = "general";
      runCheck();
    });
  }
  for (const area of [draftEl, editedEl]) {
    area.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") { event.preventDefault(); runCheck(); }
    });
  }
  $("copy").addEventListener("click", async () => {
    const text = jsonEl.textContent;
    try {
      await navigator.clipboard.writeText(text);
      copiedEl.textContent = "Copied.";
    } catch {
      const range = document.createRange(); range.selectNodeContents(jsonEl);
      const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      copiedEl.textContent = "Selected; copy with Ctrl+C.";
    }
  });
})();
