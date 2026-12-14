
/* ---------- Psychology: text exam questions in place of paper images ---------- */
(function () {
  const BANDS = {
    16: [["13–16", "Level 4: knowledge accurate and generally well detailed; discussion thorough and effective; well focused, clear and coherent, with specialist terms used well"], ["9–12", "Level 3: knowledge evident, occasional inaccuracies; discussion mostly effective; mostly clear and organised"], ["5–8", "Level 2: limited knowledge; discussion partly effective; lacks clarity in places"], ["1–4", "Level 1: very limited knowledge; discussion limited, poorly focused or absent"]],
    12: [["10–12", "Level 4: accurate, detailed and well-focused"], ["7–9", "Level 3: evident knowledge, mostly effective"], ["4–6", "Level 2: limited"], ["1–3", "Level 1: very limited"]],
    8: [["7–8", "Level 4: knowledge accurate and detailed; evaluation thorough and effective; clear, coherent, good use of terms"], ["5–6", "Level 3: evident, occasional inaccuracies; evaluation apparent and mostly effective"], ["3–4", "Level 2: limited; evaluation partly effective"], ["1–2", "Level 1: very limited"]],
    6: [["5–6", "Level 3: clear, accurate and detailed"], ["3–4", "Level 2: some accurate detail, lacks clarity in places"], ["1–2", "Level 1: limited or muddled"]]
  };
  const qOf = w => EXQ[w.n - 1];
  window.PSYQHTML = (w, part) => {
    const x = qOf(w); if (!x) return "<p>Question not found.</p>";
    if (part === "q") return `<div class="psyq"><p class="psyq-t">${esc(x[2])}</p><p class="hint">[${x[1]} marks]${x[1] >= 16 ? " · Aim for about 400–500 words in roughly 20 minutes." : x[1] >= 8 ? " · About 200–250 words." : ""}</p></div>`;
    const pts = x[3].map(p => { const m = p.match(/^(AO\d(?:\/AO\d)?):\s*/); return `<li>${m ? `<b>${m[1]}</b> ` : ""}${esc(m ? p.slice(m[0].length) : p)}</li>`; }).join("");
    const b = BANDS[x[1]];
    return `<div class="psyq"><p class="hint">Written by Claude in the style of AQA mark schemes. Credit any other valid, relevant points.</p><span class="label">What gets marks</span><ul class="psyq-l">${pts}</ul>` +
      (b ? `<span class="label">Levels</span><ul class="psyq-l">${b.map(([r, t]) => `<li><b>${r}</b> ${esc(t)}</li>`).join("")}</ul>` : `<p class="hint">Point-based: about one mark per accurate, explained point.</p>`) + `</div>`;
  };
  const _putImg = putImg;
  putImg = function (el, key, id) {
    if (key !== "psyx") return _putImg.apply(this, arguments);
    el.classList.remove("zoom");
    const w = WRITTEN.find(z => z.n === Number(String(id).slice(1)));
    el.innerHTML = w ? PSYQHTML(w, id[0]) : "<p>Question not found.</p>";
  };
  const _wcImgs = wcImgs;
  wcImgs = async function () { if (wCur && wCur.key === "psyx") return undefined; return _wcImgs.apply(this, arguments); };
  document.addEventListener("click", async e => {
    const btn = e.target.closest && e.target.closest("#aiMarkBtn");
    if (!btn || !wCur || wCur.key !== "psyx") return;
    e.stopPropagation(); e.preventDefault();
    const w = wCur, x = qOf(w), ans = $("wInput").value.trim(), out = $("aiMarkOut");
    if (!ans) { out.textContent = "Type your answer in the box above first, then ask for AI marking."; return; }
    if (!SAMPLE) { out.textContent = "AI marking only works when this app is opened inside Claude."; return; }
    btn.disabled = true; out.textContent = "Marking… this can take up to a minute.";
    try {
      const bands = BANDS[x[1]] ? " Use these AQA levels: " + BANDS[x[1]].map(([r, t]) => r + " = " + t).join("; ") + "." : " Award about one mark per accurate, relevant, explained point.";
      const r = await SAMPLE.json(`You are a fair but strict AQA A-level Psychology (7182) examiner. Question (${x[1]} marks): "${x[2]}". Indicative content (credit other valid points too): ${x[3].join(" | ")}.${bands} AO1 = knowledge, AO2 = application to the scenario, AO3 = evaluation. The student's answer:\n"""${ans.slice(0, 8000)}"""\nMark it. Reply with JSON only: {"mark": integer, "outOf": ${x[1]}, "awarded": ["each creditworthy point, short"], "missed": ["key points or skills missing, short"], "feedback": "2-3 sentences on how to reach the next level"}`, { modelTier: "complex" });
      const m = Math.max(0, Math.min(x[1], Math.round(Number(r.mark) || 0)));
      const li = (a, c, t) => (Array.isArray(a) ? a : []).map(v => `<li class="${c}"><span class="tick">${t}</span><span>${esc(String(v))}</span></li>`).join("");
      out.innerHTML = `<div class="feedback ${m / x[1] >= 0.6 ? "good" : "bad"}"><strong>AI suggests ${m}/${x[1]}</strong><ul class="checklist">${li(r.awarded, "hit", "✓")}${li(r.missed, "miss", "✗")}</ul>${r.feedback ? `<span>${esc(String(r.feedback))}</span>` : ""}</div><div class="row"><button type="button" class="btn small" id="aiUse">Use ${m}/${x[1]}</button></div>`;
      $("aiUse").onclick = () => { const b = $("wScore").querySelector(`[data-score="${m}"]`); if (b) b.click(); };
    } catch (err) { out.textContent = err && err.code === "invalid_json" ? "The AI's answer couldn't be read. Try again." : aiErr(err); }
    btn.disabled = false;
  }, true);
  const st = document.createElement("style");
  st.textContent = ".psyq{display:grid;gap:8px;text-align:left}.psyq-t{font-size:1.08em;font-weight:600;line-height:1.45;margin:0}.psyq-l{margin:0;padding-left:1.1em;display:grid;gap:6px}.psyq-l b{color:var(--accent)}#wQ .psyq,#wMS .psyq{padding:4px 2px}";
  document.head.appendChild(st);
})();
