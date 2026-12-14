import re, sys, os
D = os.path.dirname(os.path.abspath(__file__))
src = open("/home/user/Tv/biology-quiz.html", encoding="utf-8").read()
rd = lambda n: open(os.path.join(D, n), encoding="utf-8").read()

def rep(s, old, new, count=1, must=True):
    n = s.count(old)
    if must and n == 0: sys.exit("MISSING: " + old[:80])
    return s.replace(old, new) if count == 0 else s.replace(old, new, count)

# 1. data region
a = src.index("const MODULES = {"); b = src.index("/* ---------- Your own items")
data = rd("d1_meta.js") + "\n" + rd("d2_mcq1.js") + "\n" + rd("d3_mcq2.js") + "\n" + rd("d4_mcq3.js") + "\n" + rd("d5_defs.js") + "\n" + rd("d6_procs.js") + "\n" + rd("d7_exq.js") + "\n"
src = src[:a] + data + src[b:]

# 2. written bank from EXQ, plus notes
a = src.index("const WQ = ["); b = src.index("\n", a)
src = src[:a] + 'const WQ = EXQ.map((x, i) => ["psyx", "Practice Paper " + ("SMTC".includes(x[0][0]) ? 1 : "ABR".includes(x[0][0]) ? 2 : 3), i + 1, x[1], x[0]]);' + src[b:]
a = src.index("/* ---------- Written past-paper questions")
src = src[:a] + rd("x_notes.js") + "\n" + src[a:]

# 3. extras: equations, calc, keyword, rare find
ex = rd("x_extras.js"); parts = dict(re.findall(r"//@@(\w+)\n(.*?)(?=//@@|\Z)", ex, re.S))
a = src.index("const EQ_BIO = ["); b = src.index("const eqHTML")
src = src[:a] + parts["EQ"] + src[b:]
a = src.index("const CALC = {"); b = src.index("\n};\n", a) + 4
src = src[:a] + parts["CALC"] + src[b:]
a = src.index("const KW_A = ["); b = src.index("\n", a)
src = src[:a] + parts["KW"].strip() + src[b:]
a = src.index("const RF_P = ["); b = src.index("\n", a)
src = src[:a] + parts["RF"].strip() + src[b:]

# 4. bio-specific data blanked
for k in ["const PPANS = {", "const PPX = {"]:
    a = src.index(k); b = src.index("\n", a)
    src = src[:a] + k[:-1] + "{};" + src[b:]

# 5. notes list
a = src.index("const NOTE_LIST = ["); b = src.index("\n", a)
src = src[:a] + 'const NOTE_LIST = Object.keys(MODULES).map(m => ["psy-" + m, "Paper " + PAPER_OF(m) + ": " + MODULES[m], NOTE_EMO[m]]);' + src[b:]
a = src.index("const NOTE_FOR = {"); b = src.index("\n", a)
src = src[:a] + 'const NOTE_FOR = Object.fromEntries(Object.keys(MODULES).map(m => [m, "psy-" + m]));' + src[b:]

# 6. text replacements
R = [
 ("<title>OCR A Biology Revision</title>", "<title>AQA Psychology Revision</title>"),
 ('<h1 id="appTitle">Biology revision</h1>', '<h1 id="appTitle">Psychology revision</h1>'),
 ('href="https://www.ocr.org.uk/qualifications/as-and-a-level/biology-a-h020-h420-from-2015/"', 'href="https://www.aqa.org.uk/subjects/psychology/a-level/psychology-7182"'),
 ("OCR A Level Biology A · H420 · Specification ↗", "AQA A-level Psychology · 7182 · Specification ↗"),
 ('look.title || "Biology revision"', 'look.title || "Psychology revision"'),
 ("Guess the daily Biology word in 6 tries.", "Guess the daily Psychology word in 6 tries."),
 ('["data", "📐", "Equations", "Every equation you need for OCR Biology, from magnification to the t-test."]', '["data", "📐", "Stats sheet", "Choosing tests, significance rules and descriptive statistics."]'),
 ("<b>📐 Equations</b>", "<b>📐 Stats sheet</b>"),
 ('Equations to recall and use for OCR A Level Biology A (H420). There is no data sheet in the Biology exam, so learn these.', 'Research methods and maths skills for AQA A-level Psychology. At least 10% of marks need maths skills, so learn these.'),
 ("practice\"} Biology word", "practice\"} Psychology word"),
 ("`Keyword · Biology${", "`Keyword · Psychology${"),
 ('subj = "Biology"', 'subj = "Psychology"'),
 ('${"Biology".toLowerCase()} app', '${"Psychology".toLowerCase()} app'),
 ("Questions are shown as images of the paper; tap one to start.", "Exam-style questions with mark guidance, written by Claude. Real AQA papers can be added later. Tap one to start."),
 ('<span class="label">OCR mark scheme</span>', '<span class="label">Mark guidance</span>'),
 ("Tap the page to zoom in or out. ", ""),
 ('${AIIMG ? "Image 1 is the question"', '${w.key === "psyx" ? "The question and mark guidance are given here: " + EXQ[w.n - 1][2] + (ms ? " Guidance: " + EXQ[w.n - 1][3].join("; ") : "") + "." : AIIMG ? "Image 1 is the question"'),
 ('Answer from the OCR mark scheme.', 'Answer from the AQA mark scheme.'),
 ("the OCR spec expects", "the AQA spec expects"),
 ('EMOJIS = ["🧬", "🔬", "🧪", "🧠",', 'EMOJIS = ["🧠", "💭", "🔬", "🧬",'),
 ('aria-label="Open equations">📐 Equations</button>', 'aria-label="Open stats sheet">📐 Stats</button>'),
 ('Timed · real past-paper questions', 'Timed · exam-style questions'),
 ('"Written questions from real OCR papers. Read the question, write your answer, then mark it yourself against the official mark scheme."', '"Exam-style questions, including 16-mark essays. Write your answer, then compare it with the mark guidance or get AI marking."'),
 ('>Past papers<', '>Exam questions<'),
]
for o, n in R: src = rep(src, o, n, 0)
src = rep(src, "OCR A Level Biology A (H420)", "AQA A-level Psychology (7182)", 0, False)
src = rep(src, "OCR A Level Biology", "AQA A-level Psychology", 0, False)
src = rep(src, "OCR Biology", "AQA Psychology", 0, False)
src = src.replace("look.emoji || \"🧬\"", "look.emoji || \"🧠\"").replace("Use OCR exam wording", "Use AQA exam wording").replace("Biology equations (OCR H420)", "Psychology stats sheet")
src = src.replace('"bioa', '"psya').replace("'bioa", "'psya").replace("bioa-", "psya-")
src = src.replace('["psya"]', '["psya"]')
src = rep(src, 'physa:"https://claude.ai/artifact/QqLdMiStXXXJpsxB6Ep12t"}', 'physa:"https://claude.ai/artifact/QqLdMiStXXXJpsxB6Ep12t",psya:"PSYURL"}')
psyurl = sys.argv[1] if len(sys.argv) > 1 else "https://raw.githack.com/owaisasad168-lab/Tv/claude/funny-wozniak-gphmps/psychology-quiz.html"
src = src.replace("PSYURL", psyurl)

# 7. overrides at end of app script
a = src.index('id="appjs"'); b = src.index("</script>", a)
src = src[:b] + rd("x_over.js") + src[b:]
open("/home/user/Tv/psychology-quiz.html", "w", encoding="utf-8").write(src)
print("ok", len(src))
