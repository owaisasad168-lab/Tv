/* ---------- Psychology: exam questions become the 'written' bank; notes built from the content ---------- */
const PAPER_OF = m => ("SMTC".includes(m) ? 1 : "ABR".includes(m) ? 2 : 3);
const NOTE_EMO = { S: "👥", M: "🧠", T: "👶", C: "🩺", A: "🧭", B: "⚡", R: "🔬", I: "⚖️", D: "🧩", Z: "🌀", F: "🕵️" };
window.NOTES = window.NOTES || {};
(function buildNotes() {
  const e = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  Object.keys(MODULES).forEach(m => {
    let h = `<p><strong>Paper ${PAPER_OF(m)} · ${e(MODULES[m])}</strong></p><p>AQA A-level Psychology (7182). Built from the app's questions: key terms, sequences, key facts and exam answer plans for each part of the spec.</p>`;
    Object.keys(SUBS).filter(s => s[0] === m).forEach(s => {
      h += `<h1>${e(SUBS[s])}</h1>`;
      const d = DEFS.filter(x => x[0] === s);
      if (d.length) h += `<h2>Key terms</h2><ul>` + d.map(x => `<li><strong>${e(x[1])}:</strong> ${e(x[2]).replace(/\{\{(.*?)\}\}/g, "<strong>$1</strong>")}</li>`).join("") + `</ul>`;
      PROCS.filter(x => x[0] === s).forEach(x => { h += `<h2>${e(x[1])}</h2><ol>` + x[2].map(t => `<li>${e(t)}</li>`).join("") + `</ol>` + (x[3] ? `<p><em>Tip: ${e(x[3])}</em></p>` : ""); });
      const f = MCQ.filter(x => x[0] === s && x[3] && !/^Full sequence/.test(x[3]));
      if (f.length) h += `<h2>Key facts</h2><ul>` + f.map(x => `<li>${e(x[3])}${x[4] ? ` <em>(${e(x[4])})</em>` : ""}</li>`).join("") + `</ul>`;
      const q = EXQ.filter(x => x[0] === s);
      if (q.length) h += `<h2>Exam answer plans</h2>` + q.map(x => `<p><strong>${e(x[2])} (${x[1]} marks)</strong></p><ul>` + x[3].map(p => `<li>${e(p).replace(/^(AO\d(?:\/AO\d)?):/, "<strong>$1:</strong>")}</li>`).join("") + `</ul>`).join("");
    });
    NOTES["psy-" + m] = h;
  });
})();
