{
const $ = (s, r = document) => r.querySelector(s), KEY = "funnybook";
/* One language at a time: two at once made the lesson hard to follow (user, 2026-12-31). les 2: the lesson has 15 parts, not 8.
   v 2: the chapters got new numbers, so ticks from before it start again. Saved lines and jokes stay. */
/* How many chapters there are. Everything that counts them uses this. */
const CHAPTERS = BOOK.length - 1;
/* The course is chapters 1 to 13. What comes after them is "Go further": a second level, for readers who have told somebody a joke of their own. */
const CORE = 13;
/* v 3: "Answer an insult" came in as chapter 11 (2026-12-31), so whatever a reader had saved about 11 and 12 moves up by one. */
const moved = (o) => { if (o.v === 2) { const up = (k) => (k > 10 ? k + 1 : k); o.v = 3; o.last = up(o.last); if (Array.isArray(o.read)) o.read = o.read.map(up); } return o; };
let S = { v: 3, lang: "en", saved: [], read: [], last: 1, jokes: [], cur: "", learn: 0, les: 2, part: 0, seen: "", due: 0, did: [] };
try { const o = moved(JSON.parse(localStorage.getItem(KEY)) || {}); S = { lang: o.lang === "mr" ? "mr" : "en", saved: Array.isArray(o.saved) ? o.saved.filter((x) => typeof x === "string") : [], read: o.v === 3 && Array.isArray(o.read) ? o.read.filter((x) => BOOK[x]) : [], v: 3, last: o.v === 3 && BOOK[o.last] ? o.last : 1, jokes: BUILD.clean(o.jokes), cur: typeof o.cur === "string" ? o.cur : "", les: 2, learn: o.les !== 2 && o.learn === 8 ? LEARN.LAST : LEARN.clean(o.learn), part: Number.isInteger(o.part) && o.part > 0 ? o.part : 0, seen: typeof o.seen === "string" ? o.seen : "", due: o.due ? 1 : 0, did: Array.isArray(o.did) ? [0, 1, 2, 4].filter((i) => o.did.includes(i)) : [] }; } catch {}
let nostore = false; const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); nostore = false; } catch { nostore = true; } };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const LA = (l) => (l === "mr" ? ' lang="mr"' : "");
const fits = (l) => !l || l === "mix" || l === S.lang;
const { hit, whole: line, beat } = BUILD;
const pick = (en, mr) => (S.lang === "mr" && mr ? [mr, "mr"] : [en, "en"]);
const plain = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.textContent.replace(/\s+/g, " ").trim(); };
let toastT; const toast = (t) => { $("#toast").textContent = t; clearTimeout(toastT); toastT = setTimeout(() => ($("#toast").textContent = ""), 2600); };
const saveBtn = (t) => { const p = plain(t), on = S.saved.includes(p); return `<button class="save" data-save="${esc(p)}" aria-pressed="${on}">${on ? "Saved" : "Save"}</button>`; };

let n = 1, view = "", st = {}, timers = [];

/* One tint for each chapter (.k0 to .k12 in index.html), and then from the beginning again. The page wears its chapter's tint. */
const wear = (k) => `k${(k - 1) % 13}`;

/* Where to go after the practice in the last chapters. */
const ONWARD = {
  9: '<a href="#puns">Make a pun</a> finds more words that sound alike.',
  10: '<a href="#lines">Ready replies</a> has more, sorted by situation.',
  11: '<a href="#lines">Ready replies</a> has more, sorted by situation.',
  12: '<a href="#build">Build a joke</a> helps you make a first one.',
  13: '<a href="#lines">Ready replies</a> has more, sorted by situation.',
  14: '<a href="#build">Build a joke</a>, and try a comparison as its ending.',
  15: '<a href="#lines">Ready replies</a> has lines for both voices.',
  16: '<a href="#my-jokes">My jokes</a> keeps the ones that need a repair.',
  17: '<a href="#my-jokes">My jokes</a> is where you can look for your own three.',
};
/* Shared drawings and the chapter 1 slider. */
const svg = (inner, id = "") => `<svg ${id} viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
const frame = (inner, alt, wide) => `<div class="pic${wide ? " wide" : ""}" role="img" aria-label="${esc(alt)}">${inner}</div>`;
const slide = () => `<div class="pic wide" id="pic" role="img" aria-label="Two pictures of the same person: resting in a hammock on a beach, and working at a desk in a car park">${PIC.desk}<i></i></div><input type="range" id="slide" min="0" max="100" value="55" aria-label="Slide between what you pictured and what happened">`;
addEventListener("input", (e) => { if (e.target.id === "slide") $("#pic").style.setProperty("--x", e.target.value + "%"); });

/* ---------- make a pun ---------- */
const P = { q: "", res: null, pair: null, show: false, subj: 0, open: new Set(), draft: "" };
const word = (x) => `<b${LA(x.l)}>${x.w}</b>`;
/* A pun can need both languages, so mixed pairs always show. Puns inside one language follow the button. */
const inFit = (p, two) => !two || fits(p[0]);
const twoOf = (t) => ({ two: 1, l: t[0], w: t[2], g: [t[3], t[4]], a: t[5], b: t[6] });
const pairOf = (p) => ({ x: { l: "en", w: p[1], g: "" }, y: { l: "mr", w: p[3], g: p[4] }, a: p[5], b: p[6] });
const made = (x, y) => { const p = PAIRS.find((p) => (p[1] === x.w && p[3] === y.w) || (p[1] === y.w && p[3] === x.w)); return p ? pairOf(p) : { x, y }; };
function look(q) {
  P.q = q; P.pair = null; P.show = false; const r = (P.res = SOUND.find(q)); if (!r) return;
  r.twos = TWOS.filter((t) => t[2] === r.q && fits(t[0]));
  const known = PAIRS.filter((p) => p[1] === r.q || p[3] === r.q).map((p) => (p[1] === r.q ? { l: "mr", w: p[3], g: p[4] } : { l: "en", w: p[1], g: "" }));
  const seen = new Set(known.map((x) => x.w)), all = [...known, ...r.like.filter((x) => !seen.has(x.w))];
  r.mr = all.filter((x) => x.l === "mr").slice(0, 8); r.en = all.filter((x) => x.l === "en").slice(0, 8); r.in = r.inside.slice(0, 6);
  r.far = r.mr.length + r.en.length + r.in.length < 3 ? r.loose.slice(0, 5) : []; r.all = [...r.mr, ...r.en, ...r.in, ...r.far];
}
const recipe = () => {
  const p = P.pair; if (!p) return "";
  const ways = p.two ? [["Start with the everyday meaning", `Say something ordinary where ${word(p)} means <i>${p.g[0]}</i>. Nobody should notice the word.`], ["End on the other one", `Finish with something that only makes sense if it means <i>${p.g[1]}</i>.`], ["Then stop", "Don't explain it. Let them go back and find the word themselves."]]
    : [["Mishear it", `One person says ${word(p.x)}. The other hears ${word(p.y)}${p.y.g ? ` (${p.y.g})` : ""} and answers that, quite seriously.`], ["Swap it", `Take a title, a sign or a saying with ${word(p.x)} in it. Put ${word(p.y)} there instead, and picture it. That's how this book got its comb.`], ["Make it true of both", `Find one thing you can say about ${word(p.x)} and also about ${word(p.y)}${p.y.g ? ` (${p.y.g})` : ""}. These are the best puns, and the hardest.`]];
  return `<div class="stage" id="recipe" tabindex="-1"><p class="joke" style="margin-bottom:16px">${p.two ? `<span${LA(p.l)}>${p.w}</span>` : `<span${LA(p.x.l)}>${p.x.w}</span> <span class="soft">and</span> <span${LA(p.y.l)}>${p.y.w}</span>`}</p>
    ${p.two ? `<div class="pair"${LA(p.l)}><div><small>${p.l === "mr" ? "पहिला अर्थ" : "First meaning"}</small>${p.g[0]}</div><div><small>${p.l === "mr" ? "दुसरा अर्थ" : "Second meaning"}</small>${p.g[1]}</div></div>` : p.x.g || p.y.g ? `<p>${[p.x, p.y].filter((x) => x.g).map((x) => `${word(x)} in Marathi: ${x.g}.`).join(" ")}</p>` : ""}
    <ol class="ways">${ways.map(([h, t]) => `<li><b>${h}.</b> ${t}</li>`).join("")}</ol>
    ${p.a ? (P.show ? `<p class="joke">${beat(`${p.a} <span class="end">${p.b}</span>`)}</p><div class="row">${saveBtn(p.a + " " + p.b)}</div>` : `<button data-show>Show me one we made</button>`) : ""}
    <label class="mine" for="mine">Your pun</label><textarea id="mine" rows="2" placeholder="Write it the way you'd say it">${esc(P.draft)}</textarea>
    <div class="row"><button class="go" data-mine>Save it</button><button data-surprise>Give me another pair</button></div>
    <p class="note2" style="margin:14px 0 0">Before you use it, check that <b>both meanings make sense</b>. If only the sound matches, try the next word.</p></div>`;
};
const drawFound = () => {
  const r = P.res, group = (h, L) => (L.length ? `<h3>${h}</h3><div class="hits">${L.map((x) => `<button data-use="${r.all.indexOf(x)}" aria-pressed="${!!P.pair && !P.pair.two && (P.pair.x.w === x.w || P.pair.y.w === x.w)}"><b${LA(x.l)}>${x.w}</b>${x.g ? `<small>${x.g}</small>` : ""}</button>`).join("")}</div>` : "");
  $("#found").innerHTML = (r || P.pair ? `<p class="aim">Practise turning two words into a pun.</p>` : "") + (r ? `<h2>${r.all.length + r.twos.length ? `Words for "<span${LA(r.l)}>${esc(r.q)}</span>"` : `Nothing close to "${esc(r.q)}"`}</h2>${r.all.length + r.twos.length ? `<p>Choose a word to see how to turn the two into a pun.</p>` : `<p>Try a shorter word, or one part of it. <b>Words of one or two syllables</b> work best.</p>`}
    ${r.twos.length ? `<h3>Already has two meanings</h3><div class="hits">${r.twos.map((t) => `<button data-two="${TWOS.indexOf(t)}" aria-pressed="${!!P.pair && !!P.pair.two}"><b${LA(t[0])}>${t[2]}</b><small${LA(t[0])}>${t[3]} / ${t[4]}</small></button>`).join("")}</div>` : ""}${group("Sounds like, in Marathi", r.mr)}${group("Sounds like, in English", r.en)}${group("Hiding inside it", r.in)}${group("A bit further away", r.far)}`
    : P.pair ? `<h2>Try this pair</h2>` : P.q ? `<h2>That isn't a word I can read</h2><p>Type one word, in English letters or in Marathi.</p>` : "") + recipe();
  $("#found").hidden = !P.q && !P.pair;
};
const drawSubj = () => {
  const L = [...PAIRS.filter((p) => p[0] === P.subj && inFit(p)).map(pairOf), ...TWOS.filter((t) => t[1] === P.subj && inFit(t, 1)).map(twoOf)];
  $("#subj").innerHTML = `<p class="aim">Learn from finished puns, one subject at a time.</p><h2>Start from a subject</h2><p>What's everyone talking about? Pick it, choose a pair, and <b>guess the pun before you look</b>.</p><div class="pick" role="group" aria-label="Subject">${SUBJECTS.map((t, i) => `<button data-subj="${i}" aria-pressed="${i === P.subj}">${t}</button>`).join("")}</div><div class="set">${L.map((p, i) => `<div class="ex"${p.two ? LA(p.l) : ""}><p class="two-w">${p.two ? `<b>${p.w}</b> <span class="soft">${p.g[0]} / ${p.g[1]}</span>` : `<b>${p.x.w}</b> <span class="soft">and</span> <b lang="mr">${p.y.w}</b> <span class="soft">${p.y.g}</span>`}</p>${P.open.has(i) ? `<p class="joke">${beat(`${p.a} <span class="end">${p.b}</span>`)}</p><div class="row">${saveBtn(p.a + " " + p.b)}</div>` : `<button data-pun="${i}">${p.l === "mr" ? "कोटी दाखव" : "Show the pun"}</button>`}</div>`).join("")}</div>`;
};
function puns() {
  view = "puns"; timers.forEach(clearTimeout); document.title = "Make a pun | How funny works"; P.open.clear();
  const tries = S.lang === "mr" ? ["पान", "वार", "पाल", "दूध"] : ["funny", "manager", "money", "key"];
  $("#page").innerHTML = `<div class="open"><div class="wrap" style="padding-block:0">${tabs("#puns")}<h1 tabindex="-1">Make a pun</h1><p class="lead"><b>A pun uses one sound or word with two meanings.</b> Type a word in English or Marathi. You'll get words that sound like it in either language, and three ways to turn them into a pun.</p>
    <form class="ask" id="ask"><label for="q">Your word</label><div><input id="q" type="text" value="${esc(P.q)}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="30" placeholder="funny, or फणी"><button class="go">Find words</button></div></form>
    <div class="pick" style="margin-bottom:0"><span class="soft">Try</span>${tries.map((w) => `<button data-try="${w}"${/[a-z]/.test(w) ? "" : ' lang="mr"'}>${w}</button>`).join("")}<button data-surprise>Surprise me</button></div></div></div>
    <main class="wrap"><section id="found" aria-live="polite"></section><section id="subj"></section><section class="topic"><h2>Learn how puns work</h2><p><a href="#chapter-6">Chapter 6</a> shows you how to find a word's other meaning. <a href="#chapter-9">Chapter 9</a> does the same with two languages at once.</p></section></main>`;
  if (P.pair && P.pair.two && !fits(P.pair.l)) P.pair = null;
  if (P.q) { const kept = P.pair; look(P.q); P.pair = kept; }
  drawFound(); drawSubj();
}
const search = (q) => { P.draft = $("#mine")?.value || P.draft; look(q); $("#q").value = q; drawFound(); $("#found").scrollIntoView({ block: "start" }); };
function punClick(d) {
  if ($("#mine")) P.draft = $("#mine").value;
  const go = () => { drawFound(); const e = $("#recipe"); e.scrollIntoView({ block: "nearest" }); e.focus({ preventScroll: true }); };
  if (d.try) return search(d.try);
  if (d.use) { const x = P.res.all[+d.use]; P.pair = made({ l: P.res.l || "en", w: P.res.q, g: P.res.l === "mr" ? P.res.g : "" }, { l: x.l, w: x.w, g: x.g }); P.show = false; return go(); }
  if (d.two) { P.pair = twoOf(TWOS[+d.two]); P.show = false; return go(); }
  if (d.surprise !== undefined) { const L = [...PAIRS.filter((p) => inFit(p)).map(pairOf), ...TWOS.filter((t) => inFit(t, 1)).map(twoOf)].filter((p) => !P.pair || p.a !== P.pair.a); P.pair = L[Math.floor(Math.random() * L.length)]; P.q = ""; P.res = null; P.show = false; $("#q").value = ""; return go(); }
  if (d.show !== undefined) { P.show = true; drawFound(); return refocus($("#recipe"), [".save"]); }
  if (d.mine !== undefined) { const t = P.draft.replace(/\s+/g, " ").trim(); if (!t) { toast("Write your pun first."); return $("#mine").focus(); } if (!S.saved.includes(t)) S.saved.push(t); keep(); P.draft = ""; $("#mine").value = ""; return toast("Saved. Find it in My jokes."); }
  if (d.subj) { P.subj = +d.subj; P.open.clear(); drawSubj(); return refocus($("#subj"), [`[data-subj="${d.subj}"]`]); }
  if (d.pun) { P.open.add(+d.pun); drawSubj(); return refocus($("#subj"), [`[data-pun="${+d.pun + 1}"]`, ".save"]); }
}
document.addEventListener("submit", (e) => { if (e.target.id !== "ask") return; e.preventDefault(); search($("#q").value.trim()); });

/* ---------- pages ---------- */
/* ---------- the path ----------
   The skill this course teaches: take something that annoys you, build a joke from it, and say it to somebody.
   Four stops in one order, and a fifth for whoever wants more. Each says what you can do after it: [link, name, short note, what you'll be able to do].
   Ready replies stays outside the path, because borrowing a line isn't the skill. nextStop() is the one button that says where to go next. */
const WAY = [
  ["#learn", "Short lesson", "seven questions", "You'll know <b>the seven questions</b> that turn something annoying into a joke. We build one joke together, then you try a second one."],
  ["#chapter-1", "Build it", "chapters 1 to 9", "You'll be able to <b>answer each question yourself</b>, because you'll have practised it on many jokes."],
  ["#chapter-10", "Say it", "chapters 10 to 13", "You'll be able to <b>reply to people, answer an insult, tell a story</b>, and carry on if nobody laughs."],
  ["#build", "Make your own", "a joke or a pun", "You'll <b>build a joke from your own day and tell it to one person</b>. That's the skill."],
  ["#chapter-14", "Go further", "chapters 14 to 17", "Come here once you've told somebody a joke of your own. You'll learn to <b>compare, play the people, and repair a joke that failed</b>. Then you'll join three jokes into one minute."],
];
/* One small thing to do with a real person after each stop. Nothing to write: a joke is learnt by saying it. */
const GOALS = ["Tell one person the joke from the lesson.", "This week, note down three small things that annoy you. You'll build a joke from one.", "Answer one real message with a line that you've saved.", "", "Say your three jokes together, to people you know, at a meal or on a call."];
const goal = (i) => `<div class="real"><p><b>For real life:</b> ${GOALS[i]}</p><button data-goal="${i}" aria-pressed="${S.did.includes(i)}">${S.did.includes(i) ? "Done" : "I did it"}</button></div>`;
const told = () => S.jokes.some((j) => j.told);
const SAYIT = 10, stopOf = (k) => (k < SAYIT ? 1 : k <= CORE ? 2 : 4), finished = () => S.read.filter((k) => k <= CORE).length;
const passed = (i) => (i === 0 ? S.learn === LEARN.LAST : i === 3 ? told() : BOOK.every((_, k) => stopOf(k) !== i || S.read.includes(k)));
const started = () => S.learn > 0 || S.last > 1 || S.read.length > 0;
function nextStop() {
  if (!started()) return ["#learn", "Start the lesson"];
  if (S.learn > 0 && S.learn < LEARN.LAST) return ["#learn", S.learn < LEARN.AGAIN_AT ? `Go on with step ${S.learn} of the lesson` : `Go on with your joke, step ${S.learn - LEARN.AGAIN_AT + 1}`];
  const all = BOOK.map((_, k) => k).filter((k) => !S.read.includes(k)), left = all.filter((k) => k <= CORE), k = left.find((k) => k >= S.last) || left[0], more = told() && all[0];
  if (!k && more) return [`#chapter-${more}`, `Go further: chapter ${more}`];
  return k ? [`#chapter-${k}`, `Go ${k === 1 ? "to" : "on with"} chapter ${k}`] : ["#build", told() ? "Build another joke" : "Build your own joke"];
}
/* The two ways to make something, shown on both pages. */
const tabs = (at) => `<nav class="tabs" aria-label="Make your own">${[["#build", "Build a joke"], ["#puns", "Make a pun"]].map(([h, t]) => `<a href="${h}"${h === at ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
/* The starting page tells a story, and its button always leads to the first part of the lesson. Somebody who has already started also gets a link to go on from their place, if they want it. */
function home(same) {
  view = "home"; st = {}; timers.forEach(clearTimeout); document.title = "How funny works"; 
  $("#page").innerHTML = FILM.html(S.lang, "#learn-0", "See the first question", started() ? nextStop() : null); FILM.start(same);
}
/* ---------- the road ----------
   Fifteen stops: the lesson, thirteen chapters, and a joke of your own. "Go further" comes after the road ends. The rickshaw from the story shows how far you've come. */
const STOPS = CORE + 2, RICK = `<svg class="rick" viewBox="0 0 130 100" aria-hidden="true"><path d="M8 78V40C8 14 20 6 36 6H88C104 6 110 20 116 42L124 50V78Z" fill="#f3b431"/><path d="M22 46V28C22 20 28 17 36 17H54V46ZM64 46V17H86C95 17 99 28 104 46Z" fill="#fff"/><path d="M4 48H104L124 54V80H6Z" fill="#3f3560"/><circle cx="40" cy="36" r="9" fill="#c98a5f"/><path d="M29 36C28 22 52 22 51 36 46 29 34 29 29 36Z" fill="#33222b"/><g fill="#2f2b34" stroke="#fff" stroke-width="4"><circle cx="32" cy="82" r="13"/><circle cx="100" cy="82" r="13"/></g></svg>`,
  MIC = `<svg class="goal" viewBox="0 0 34 56" aria-hidden="true"><rect x="9" y="2" width="16" height="22" rx="8" fill="var(--punch)"/><path d="M4 18C4 36 30 36 30 18M17 32V52M8 53H26" fill="none" stroke="var(--turn)" stroke-width="3.5" stroke-linecap="round"/></svg>`;
const where = () => { const L = S.learn, k = S.last; return L > 0 && L < LEARN.LAST ? "You're in the short lesson" : S.learn === LEARN.LAST && !S.read.length && k === 1 && !S.part ? "You've finished the short lesson" : finished() === CORE ? "You've finished all 13 chapters of the course" : finished() ? `You've finished ${finished()} of the ${CORE} chapters` : `You're on chapter ${k}`; };
/* The lesson's path: the seven questions by name, twice. First we answer them, then the reader does. */
function path7(p) {
  if (!p.ask && !p.st) { $("#ch").textContent = "Short lesson"; $("#road").innerHTML = `<div class="path7"><p><b>First, see how a joke works</b></p></div>`; return; }
  const mine = p.st > 0, at = p.ask ? p.ask.i : p.st > 1 ? 7 : -1; $("#ch").textContent = "Short lesson";
  $("#road").innerHTML = `<div class="path7${mine ? " mine7" : ""}"><p><b>${mine ? "Part 2: you build a joke" : "Part 1: we build a joke"}</b></p><div class="jobs7">${LEARN.JOBS.map(([t, c], j, J) => { const a = J.slice(0, j).reduce((x, y) => x + y[1], 0); return `<span style="flex:${c}"${at >= a && at < a + c ? ' class="on"' : ""}>${t}</span>`; }).join("")}</div><ol aria-label="The seven questions">${LEARN.SHORT.map((t, i) => `<li class="${i < at ? "done" : ""}"><button data-part="${(mine ? LEARN.AGAIN_AT : 1) + i}"${i === at ? ' aria-current="step"' : ""} aria-label="Question ${i + 1}: ${t}"><i>${i + 1}</i><span>${t}</span></button></li>`).join("")}</ol></div>`;
}
function drawRoad() {
  const R = $("#road"); R.hidden = ["home", "room", "workshops"].includes(view); if (R.hidden) return;
  if (inChapter()) {
    if (PG.back) { $("#ch").textContent = "A quick look back"; R.innerHTML = `<div class="stages"><p>Chapter ${n} is next</p></div>`; return; }
    const p = shown(), X = PG.X, k = X ? 1 : PG.L.filter((x) => x.st === p.st).indexOf(p) + 1, all = X ? 1 : PG.L.filter((x) => x.st === p.st).length;
    const name = PG.shop ? "Workshop" : n ? `${n}. ${BOOK[n].t}` : "Short lesson"; if (!n && !X && !PG.shop) return path7(p);
    $("#ch").textContent = PG.shop ? name : n ? `${n}. ${BOOK[n].bar || BOOK[n].t}` : name;
    R.innerHTML = `<div class="stages"><b class="ch4">${name}</b>${X ? `<p>${PG.name}: ${PG.k + 1} of ${X.length}</p>` : `<ol${BOOK[n].steps ? ' class="path5"' : ""}>${(BOOK[n].steps || PAGES.STAGES).map((t, i) => `<li${i === p.st ? ' aria-current="step"' : ""} style="--w:${i < p.st ? 100 : i > p.st ? 0 : k / all * 100}%"><span>${t}</span><i></i></li>`).join("")}</ol>`}</div>`; return;
  }
  const done = finished() ? 1 + finished() : S.learn / LEARN.LAST, x = Math.min(1, done / STOPS) * 100;
  const text = started() ? `<span>${where()}.</span>` : `<span>New here? Start with the short lesson.</span>`;
  const [to, go] = nextStop(), link = view === "contents" || (view === "build" && to === "#build") ? "" : `<a href="${to}">${go}</a>`;
  if (!$(".road", R)) R.innerHTML = `<div class="road wrap"><div class="top"></div>${TRACK}</div>`;
  $(".top", R).innerHTML = text + link; drive(R, x);
}
const TRACK = `<div class="track" aria-hidden="true"><div class="gone"></div>${Array.from({ length: STOPS }, (_, i) => `<i style="left:${(i + 1) / STOPS * 100}%"></i>`).join("")}${RICK}${MIC}</div>`;
const drive = (R, x) => { $(".gone", R).style.width = x + "%"; $(".rick", R).style.left = x + "%"; R.querySelectorAll(".track i").forEach((e, i) => e.classList.toggle("on", (i + 1) / STOPS * 100 <= x + .01)); };

/* ---------- the lesson and the chapters: one idea per screen ---------- 
   Both come as a list of screens: PAGES.list for a chapter, LEARN.list for the lesson, which counts as chapter 0 (n = 0). */
const PG = { L: [], i: 0, X: null, k: 0, name: "", back: null, shop: 0 }; /* shop: the workshop that is open */
const inChapter = () => view === "chapter" || view === "learn", screens = () => (n ? PAGES.list(BOOK[n], n, S.lang) : LEARN.list(S.lang)), shown = () => (PG.back ? PG.back : PG.X ? PG.X[PG.k] : PG.L[PG.i]);
const START = () => ({ pick: -1, first: -1, open: false, cut: new Set() });
const pst = () => (st[shown().id] ||= START());
const FRAME = `<main class="sheet"><section class="scr" id="scr"></section></main><div class="strip"><div class="row" id="strip"></div></div>`;
/* A reader who finished a chapter and comes back on another day gets one question from it before the next chapter. */
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function newDay() { const t = today(); if (S.seen === t) return; if (S.seen && S.read.some((k) => BOOK[k].back)) S.due = 1; S.seen = t; keep(); }
const lookBack = (k) => (S.due ? S.read.filter((x) => BOOK[x].back && x !== k).pop() : 0);
function welcome(k, from) { n = k; view = "chapter"; st = {}; timers.forEach(clearTimeout); PG.back = PAGES.back(BOOK[from], from, S.lang); document.title = "Welcome back | How funny works"; $("#page").innerHTML = FRAME; drawPage(); }
const quiz = (p, s) => {
  const g = p.quiz, m = g.l === "mr", done = s.pick >= 0, best = g.o.findIndex((o) => o[2]), o = g.o[s.pick];
  if (g.free) return `<div class="stage"${LA(g.l)}><div class="opts" role="group" aria-label="Three lines">${g.o.map(([t], i) => `<button data-choose="${i}" class="${i === s.pick ? "at" : ""}">${t}</button>`).join("")}</div><div class="fb" aria-live="polite">${done ? `<p>${o[1]}</p>` : ""}</div></div>`;
  return `<div class="stage"><div${LA(g.l)}><div class="opts${g.o.length > 3 ? " two4" : ""}" role="group" aria-label="Answers"${g.plain ? ' data-plain' : ""}>${g.o.map(([t], i) => `<button data-choose="${i}" class="${!done ? "" : i === best ? "yes" : i === s.first ? "no" : ""}${i === s.pick ? " at" : ""}">${done && i === best && (g.laugh || g.ends) ? hit(t) : t}</button>`).join("")}</div></div>
    <div class="fb" aria-live="polite">${!done ? "" : `<p${LA(g.l)}><b>${o[2] ? (m ? "बरोबर." : s.first === best ? "Yes." : "This is the best one.") : m ? "हे चालणार नाही." : "Not this one."}</b> ${o[1]}</p>${!g.tip ? "" : o[2] ? `<p class="hint">Tap the others to see why they don't work.</p>` : s.pick === s.first ? `<p class="hint">Tap the marked one to see why it works.</p>` : ""}`}</div></div>`;
};
/* Tap the word, or the whole sentence, that the question is about. */
const wordsOf = (t, f) => `<div class="words" role="group" aria-label="The words of the joke">${t.split(" ").map(f).join("")}</div>`;
const tapped = (p, s) => {
  const x = p.tap, m = x.l === "mr", ok = x.hit.includes(s.pick), cls = (i) => (ok && x.hit.includes(i) ? (x.laugh ? "hit laugh" : "hit") : i === s.pick ? "miss" : ""), btn = (w, i) => `<button data-choose="${i}" class="${cls(i)}">${w}</button>`;
  return `<div class="stage"${LA(x.l)}>${x.parts ? `<div class="lines" role="group" aria-label="The parts of the joke">${x.parts.map(btn).join("")}</div>` : wordsOf(x.t, btn)}<div class="fb" aria-live="polite">${s.pick < 0 ? "" : `<p>${ok ? `<b>${m ? "बरोबर." : "Yes."}</b> ${x.why}` : x.no}</p>${ok ? "" : `<div class="row"><button data-choose="${x.hit[0]}">${m ? "उत्तर दाखव" : "Show me"}</button></div>`}`}</div></div>`;
};
/* Tap away every word the joke doesn't need. */
const allCut = (p, s) => p.cut.drop.every((i) => s.cut.has(i));
const cutting = (p, s) => {
  const x = p.cut, m = x.l === "mr", all = allCut(p, s); let left = x.t.split(" ").filter((_, i) => !x.drop.includes(i)).join(" "); left = left[0].toUpperCase() + left.slice(1);
  return `<div class="stage"${LA(x.l)}>${all ? `<p class="joke ask4">${line(left)}</p>` : wordsOf(x.t, (w, i) => `<button data-cut="${i}" class="${i === s.pick ? "miss" : ""}">${s.cut.has(i) ? `<s>${w}</s>` : w}</button>`)}<div class="fb" aria-live="polite">${all ? `<p>${x.why}</p>` : `${s.pick >= 0 ? `<p>${m ? "हा शब्द हवा. तो विनोदाला आधार देतोय." : "Keep that one. The joke needs it."}</p>` : ""}<div class="row"><button data-cutall>${m ? "तूच काढ" : "Cut them for me"}</button><span>${m ? `${x.drop.length} पैकी ${s.cut.size} शब्द काढले` : `${s.cut.size} of ${x.drop.length} words cut`}</span></div>`}</div></div>`;
};
/* A drawing under the words, only where it does a job: the scene of the first question, the audience's reaction to the ending you chose,
   and the audience you say your own line to. index.html hides it when there's no room. */
const figOf = (p, s) => {
  const g = p.quiz, t = p.tap, done = s.pick >= 0, react = (ok) => ["crowd", ok ? 4 : 1];
  const f = (s.open && p.fig2) || p.fig || (g && g.laugh && done ? react(g.o[s.pick][2]) : t && t.laugh && done ? react(t.hit.includes(s.pick)) : g && p.ask ? ["crowd", !done ? 0 : g.o[s.pick][2] ? 5 : 1] : p.show && p.show.three ? ["crowd", s.open ? 4 : 0] : null);
  return f;
};
const figure = (p, s) => {
  const f = figOf(p, s);
  return f ? `<div class="fill4" aria-hidden="true"><div class="pic">${svg(PIC[f[0]](f[1]))}</div></div>` : "";
};
const reveal = (p, s) => {
  const w = p.show; if (w.sum) return `<div class="stage" aria-live="polite">${s.open ? `<ol class="big3">${w.sum.map((x) => `<li>${x}</li>`).join("")}</ol>` : `<p class="hint">Say it first.</p>`}</div>`;
  const praise = w.nl;
  return `<div class="stage"${LA(w.l)}><p class="joke${praise ? " was" : " ask4"}">${w.a}${!s.open || w.three || praise ? "" : `<br>${hit(w.b)}`}</p><div aria-live="polite">${!s.open ? (w.stuck ? `<p class="hint">${w.l === "mr" ? "सुचत नाही? अशी सुरुवात कर" : "Stuck? Begin with"}: <b>${w.stuck}</b></p>` : w.duo ? `${frame(svg(PIC.duo([w.duo, 0])), w.was, 1)}<p class="plain7">Is this what you pictured?</p>` : "") : w.three ? `<ul class="list2 three">${w.three.map((t) => `<li class="joke">${w.no ? t : hit(t)}</li>`).join("")}</ul>` : `${praise ? `<p class="joke ask4">${w.no ? w.b : hit(w.b)}</p>` : ""}${w.n ? `<p class="note2">${w.n}</p>` : ""}${w.duo ? `<div class="duo4">${[w.was, w.is].map((t, i) => `<figure>${frame(svg(PIC.duo([w.duo, i])), t, 1)}<figcaption><b>${i ? "It was:" : "You pictured:"}</b> <span${LA(w.l)}>${t}</span></figcaption></figure>`).join("")}</div>` : w.was ? `<p class="note2"><b>${w.lab ? w.lab[0] : w.l === "mr" ? "डोळ्यांसमोर आलं" : "You pictured"}:</b> ${w.was}<br><b>${w.lab ? w.lab[1] : w.l === "mr" ? "निघालं भलतंच" : "It was"}:</b> ${w.is}</p>` : ""}${w.why ? `<p>${w.why}</p>` : ""}${w.duo ? "" : `<div class="row">${saveBtn(w.a + " " + w.b)}</div>`}`}</div></div>`;
};
/* Chapter 13: the same joke spoken with a longer and longer pause. Opening the screen plays it, one word at a time. */
function talk(p) {
  const x = p.play, box = $("#speech"), note = $("#after4"), pic = $("#scr .pic"), later = (f, ms) => timers.push(setTimeout(f, ms)), face = (k) => { pic.innerHTML = svg(PIC.stage(k)); };
  timers.forEach(clearTimeout); timers = []; box.innerHTML = ""; note.style.visibility = "hidden"; let t = 250;
  const speak = (text, to) => text.split(" ").forEach((w) => { later(() => to().append(w + " "), t); t += 210; });
  later(() => face(1), t); speak(x.a, () => box); later(() => face(2), t); t += x.ms;
  later(() => { face(1); box.insertAdjacentHTML("beforeend", '<br><span class="end"></span>'); }, t); speak(x.b, () => $(".end", box)); t += 500; later(() => { face(3); note.style.visibility = ""; }, t);
}
const spoken = (p, s) => (s.open ? `<p class="joke lead4" id="speech"${LA(p.play.l)}>${p.play.a}<br><span class="end">${p.play.b}</span></p><div id="after4"><p>${p.play.w}</p><div class="row"><button data-again>Play it again</button></div></div>` : `<p>Press the button, and <b>watch the gap</b> before the ending.</p>`);
const ending = () => `<div class="more"><h3>More practice, if you like</h3>${PAGES.menu(BOOK[n], n, S.lang).map(([k, t]) => `<button data-extra="${k}">${t}</button>`).join("")}${ONWARD[n] ? `<p>${ONWARD[n]}</p>` : ""}</div>`;
/* The reader's answer to the first question: which option it was, and which way screen it belongs to. */
const chose = () => (st.try0 ? st.try0.pick : -1), choseWay = () => { const i = chose(), q = i >= 0 && PG.L[0].quiz; return q ? q.o[i][3] : -1; };
const mineWas = (p) => p.way !== undefined && p.way === choseWay(), OWN = `<p class="mine4">Your choice</p>`;
/* A question of the lesson, read from top to bottom: which question it is, why it matters, then the answer under it.
   The joke so far has a box of its own at the side. It only keeps the record, so nobody has to look there to go on. */
const answer = (x, r, k) => `<p class="${r.say ? "joke ask4" : "plain7"}"${LA(x.l)}>${k > 4 ? hit(r.a) : r.a}</p>`;
const asking = (p, s) => {
  const x = p.ask, k = x.i, q = p.quiz, seen = s.open || (q && s.pick >= 0);
  return `<h2 tabindex="-1"${LA(x.l)}>${x.rows[k].q}</h2>${p.words ? `<div class="why7${seen ? " seen" : ""}"><p>${p.words}</p></div>` : ""}${q ? `<p class="plain7"${LA(x.l)}>${q.q}</p>${quiz(p, s)}${p.hint && s.pick < 0 ? `<details class="again"><summary>Remind me</summary><p${LA(x.l)}>${p.hint}</p></details>` : ""}`
    : `<div class="ans7" aria-live="polite">${s.open ? `<div class="stage"><p class="fldh">${LEARN.NAMES[k]}</p>${answer(x, x.rows[k], k)}<p class="note2">${x.how}</p></div>` : ""}</div>`}`;
};
/* Only the answers from before this question. A new answer appears under its question, and moves here on the next screen. */
const sofar = (x) => {
  const R = x.rows.map((r, k) => ({ ...r, k })).filter((r) => r.at < 0);
  return R.length ? `<div class="so7"><h3>${x.title}</h3><ol>${R.map((r) => `<li class="${r.say || r.at === -1 ? "" : "old"}"><i>${r.k + 1}</i><div><small>${r.n}</small><p class="${r.say ? "joke" : ""}"${LA(x.l)}>${r.k > 4 ? hit(r.a) : r.a}</p></div></li>`).join("")}</ol>${x.i === 2 && x.title[0] === "O" ? `<p class="key7">You only say the lines in <span class="joke">handwriting</span>.</p>` : ""}</div>` : "";
};
/* After chapter 13 comes a joke of the reader's own, and after the last one too. */
const goesOn = () => n !== CORE && n < CHAPTERS;
function drawPage(moved) {
  timers.forEach(clearTimeout); timers = []; const p = shown(), s = pst(), h = p.top ? "h1" : "h2", E = $("#scr"), nx = goesOn() ? n + 1 : 0;
  if (p.end && !S.read.includes(n)) S.read.push(n); if (!PG.X && !PG.back) { if (n) S.part = PG.i; else { S.learn = Math.max(S.learn, p.p); history.replaceState(null, "", "#learn-" + p.p); /* looking back never loses the place */ } } keep();
  const words = p.ask ? (p.ask.i !== undefined ? asking(p, s) : `<h2 tabindex="-1">${p.h}</h2><p>In our joke about ${p.from}, the answer was:</p><div class="stage">${answer(p.ask, p.ask.rows.at(-1), p.ask.rows.length - 1)}</div><div class="keep"><small>Remember</small><p${LA(p.ask.l)}>${p.keep}</p></div>`) : p.end ? `<h2 tabindex="-1">${p.h}</h2><p>${FILM.WON[n][1]} ${nx ? `Next comes <b>chapter ${nx}: ${BOOK[nx].t}</b>.` : n > CORE ? "That was the last chapter." : "Now build a joke from your own day, and tell it to one person. Want more after that? <a href=\"#chapter-14\">Go further</a> has four more chapters."}</p>${n === SAYIT - 1 ? "<p>That's the last chapter about building a joke. The next four are about saying it to people.</p>" : ""}${n === SAYIT - 1 || n === CORE || n === CHAPTERS ? goal(stopOf(n)) : ""}${n > CORE ? "" : `<div class="road">${TRACK}</div>`}`
    : `${p.step ? `<p class="step4">${p.step}</p>` : ""}<${h} tabindex="-1">${p.h}</${h}>${mineWas(p) ? OWN : ""}${p.play ? spoken(p, s) : ""}${p.joke ? `<p class="joke lead4"${LA(p.l)}>${beat(p.joke)}</p>` : ""}${p.words ? `<p>${s.open && p.show?.after ? p.show.after : p.words}</p>` : ""}${p.quiz ? `<p class="joke lead4"${LA(p.quiz.l)}>${p.quiz.q}</p>` : ""}${p.hint && s.pick < 0 ? `<details class="again"><summary>Remind me of this step</summary><p${LA(p.quiz.l)}>${p.hint}</p></details>` : ""}${p.ol ? `<ol class="big3${p.ol.length > 3 ? " seven4" : ""}">${p.ol.map((x) => `<li>${x}</li>`).join("")}</ol>` : ""}`;
  const side = p.ask ? (p.quiz ? `<div class="aud7">${frame(svg(PIC.crowd(...figOf(p, s).slice(1))), "The audience", 1)}</div>` : "") + sofar(p.ask) : p.fin ? goal(0) : p.pic && p.pic[0] === "space" && p.pic[1] === 2 ? slide() : p.tap ? tapped(p, s) : p.cut ? cutting(p, s) : p.pic ? frame(svg(PIC[p.pic[0]](p.pic[1])), p.pic[2], 1) : p.quiz ? quiz(p, s) : p.show ? reveal(p, s) : p.end ? FILM.won(n) + ending()
    : p.cards ? `<div class="cards">${p.cards.map((c) => `<div class="${c.ok ? "ok" : ""}">${c.own === chose() ? OWN : ""}<p class="joke"${LA(c.l)}>${c.t}</p><p>${c.w}</p></div>`).join("")}</div>`
    : p.grow ? `<div class="grow tight"><p class="fldh">${p.grow.title}</p><dl>${p.grow.rows.map(([a, b], i) => `<div class="${i === p.grow.rows.length - 1 ? "now" : ""}"><dt>${a}</dt><dd class="joke"${LA(p.grow.l)}>${b}</dd></div>`).join("")}</dl></div>${p.keep ? `<div class="keep"><small>Remember</small><p${LA(p.grow.l)}>${p.keep}</p></div>` : ""}` : p.keep ? `<div class="keep"><small>Remember</small><p${LA(p.l)}>${p.keep}</p></div>` : "";
  E.className = `scr${p.pic ? " s-pic" : p.end ? " s-end" : p.ask ? " s-ask" : p.fin ? " s-talk" : p.quiz || p.show || p.tap || p.cut ? " flow" : ""}${side ? "" : " alone"}`; E.innerHTML = `<div class="say4">${words}</div>${side ? `<div class="side4">${side}</div>` : ""}${p.pic || p.end || (p.ask && p.ask.i === undefined && !p.fig) ? "" : figure(p, s)}`;
  if (p.end && n <= CORE) drive($(".road", E), (n + 1) / STOPS * 100);
  drawStrip(); drawRoad();
  if (moved) { E.classList.remove("in"); void E.offsetWidth; E.classList.add("in"); scrollTo(0, 0); $("h1,h2", E).focus({ preventScroll: true }); }
}
/* In the lesson the button says what comes next. */
const onward = (p) => (p.ask ? (p.ask.i < 6 ? "Next question" : p.quiz ? "See both jokes" : "Now build your own") : p.st ? "Next" : p.pic ? "Start with question 1" : "Next");
function drawStrip() {
  const p = shown(), s = pst(), wait = (p.show || p.play) && !s.open, skip = (p.quiz && s.pick < 0) || (p.tap && !p.tap.hit.includes(s.pick)) || (p.cut && !allCut(p, s)), last = PG.X && PG.k === PG.X.length - 1;
  const go = wait ? (p.play ? "Play it" : p.show.label) : skip ? "Skip this one" : PG.back ? `Go on to chapter ${n}` : last && PG.shop ? "All workshops" : last ? `Back to the end of chapter ${n}` : p.fin ? "Go to chapter 1" : p.end ? (goesOn() ? `Go to chapter ${n + 1}` : "Build your own joke") : !n && !PG.X ? onward(p) : "Next";
  $("#strip").innerHTML = `${!PG.back && (PG.X || PG.i) ? `<button data-pg="back">Back</button>` : ""}<button class="${skip ? "skip4" : "go"}" data-pg="next">${go}</button>`;
}
/* Back and Next, also used by the arrow keys and by swiping. */
function turnPage(d) {
  const p = shown(), s = pst();
  if (d > 0 && p.play && !s.open) { s.open = true; drawPage(); talk(p); return $('[data-pg="next"]').focus({ preventScroll: true }); }
  if (d > 0 && p.show && !s.open) { s.open = true; drawPage(); $('[data-pg="next"]').focus({ preventScroll: true }); const c = $("#scr .stage"), over = c.getBoundingClientRect().bottom - $(".strip").getBoundingClientRect().top; if (over > 0) scrollBy(0, over + 12); return; }
  if (PG.back) { if (d < 0) return; PG.back = null; S.due = 0; keep(); chapter(n); drawNav(); scrollTo(0, 0); return ([...document.querySelectorAll("#page h1,#page h2")].find((e) => e.offsetParent)).focus({ preventScroll: true }); }
  if (PG.shop && (PG.k + d < 0 || PG.k + d >= PG.X.length)) { location.hash = "#workshops"; return; }
  if (PG.X) { if (PG.k + d < 0 || PG.k + d >= PG.X.length) PG.X = null; else PG.k += d; return drawPage(true); }
  if (d > 0 && (p.end || p.fin)) { location.hash = goesOn() ? "#chapter-" + (n + 1) : "#build"; return; }
  if (PG.i + d < 0) return; PG.i += d; drawPage(true);
}
function pageClick(d) {
  if (d.pg) return turnPage(d.pg === "next" ? 1 : -1);
  if (d.cut) { const s = pst(), i = +d.cut; if (shown().cut.drop.includes(i)) { s.cut.add(i); s.pick = -1; } else s.pick = i; drawPage(); return ($(`[data-cut="${i}"]`) || $('[data-pg="next"]')).focus({ preventScroll: true }); }
  if (d.cutall !== undefined) { const s = pst(); shown().cut.drop.forEach((i) => s.cut.add(i)); drawPage(); return $('[data-pg="next"]').focus({ preventScroll: true }); }
  if (d.again !== undefined) return talk(shown());
  if (d.part) { const to = PG.L.findIndex((x) => x.p === +d.part); if (to < PG.i && PG.L[to].show) (st[PG.L[to].id] ||= START()).open = true; PG.i = to; return drawPage(true); }
  if (d.extra) { PG.X = PAGES.extra(d.extra, BOOK[n], n, S.lang); PG.k = 0; PG.name = PAGES.menu(BOOK[n], n, S.lang).find((x) => x[0] === d.extra)[1]; PG.X.forEach((x) => { delete st[x.id]; }); return drawPage(true); }
  if (d.choose) { const s = pst(); s.pick = +d.choose; if (s.first < 0) s.first = s.pick; drawPage(); $(`[data-choose="${d.choose}"]`).focus({ preventScroll: true }); const c = $("#scr .fb"), over = c.getBoundingClientRect().bottom - $(".strip").getBoundingClientRect().top; if (over > 0) scrollBy({ top: over + 12, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }
}
function relang() { if (PG.shop) { st = {}; PG.X = WORKSHOPS.screens(PG.shop, S.lang); return drawPage(); }
  if (PG.back) { st = {}; PG.back = PAGES.back(BOOK[PG.back.back], PG.back.back, S.lang); return drawPage(); }
  const id = shown().id, i = PG.i; st = st.try0 ? { try0: st.try0 } : {}; PG.L = screens(); PG.X = null; const k = PG.L.findIndex((x) => x.id === id); PG.i = k >= 0 ? k : Math.min(i, PG.L.length - 1); drawPage(); }
addEventListener("keydown", (e) => { if (!inChapter() || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || $("#menu").open || $("dialog[open]") || !["ArrowRight", "ArrowLeft"].includes(e.key) || e.target.id === "slide") return; e.preventDefault(); turnPage(e.key === "ArrowRight" ? 1 : -1); });
let from4 = null;
addEventListener("touchstart", (e) => { from4 = inChapter() && e.touches.length === 1 && e.target.closest("#page") && e.target.id !== "slide" && e.touches[0].clientX > 24 && e.touches[0].clientX < innerWidth - 24 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
addEventListener("touchend", (e) => { if (!from4) return; const x = e.changedTouches[0].clientX - from4[0], y = e.changedTouches[0].clientY - from4[1]; from4 = null; if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) turnPage(x < 0 ? 1 : -1); }, { passive: true });

/* The lesson. at: the part to open, 0 to 15. A reader in the middle goes on from there; one who has finished it starts again. */
function learn(at = S.learn < LEARN.LAST ? S.learn : 0) {
  n = 0; view = "learn"; st = {}; timers.forEach(clearTimeout); document.title = "How to build a joke | How funny works";
  const L = screens(); Object.assign(PG, { L, i: Math.max(0, L.findIndex((x) => x.p === at)), X: null, k: 0 }); $("#page").innerHTML = FRAME; drawPage();
}

/* ---------- build a joke ---------- */
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
let J = S.jokes.find((j) => j.id === S.cur) || BUILD.fresh(newId()); const ui = { open: "", del: "", nostore: false, pic: (m) => frame(svg(PIC.crowd(m)), ["Five people waiting to hear your joke", "Five people who aren't laughing", "", "", "Five people laughing hard", "Five people smiling"][m], 1) };
const drawBench = () => { if (view === "build") $("#bench").innerHTML = BUILD.bench(J, ui, S.lang); }, drawJokes = () => { const e = $("#jokes"); if (e) e.innerHTML = view === "build" ? BUILD.tail(S.jokes) : BUILD.list(S.jokes, ui); };
const keepJoke = () => { if (BUILD.touched(J) && !S.jokes.includes(J)) S.jokes.unshift(J); S.cur = J.id; keep(); };
function build() {
  view = "build"; timers.forEach(clearTimeout); document.title = "Build a joke | How funny works"; keep();
  Object.assign(ui, { open: "", del: "", nostore }); $("#page").innerHTML = BUILD.page(J, ui, S.lang, S.jokes, tabs("#build"));
}
const toBench = () => { const h = $("#bench h2"), y = $("#bench").getBoundingClientRect().top; if (y < 0 || y > innerHeight / 2) $("#bench").scrollIntoView(); h.focus({ preventScroll: true }); };
function buildClick(d) {
  const redo = (...sel) => { drawBench(); refocus($("#bench"), sel); };
  if (!d.del && ui.del) { ui.del = ""; drawJokes(); }
  if (d.go) { J.step = +d.go; ui.open = ""; keepJoke(); drawBench(); drawJokes(); return toBench(); }
  if (d.panel) { ui.open = ui.open === d.panel ? "" : d.panel; return redo(`[data-panel="${d.panel}"]`); }
  if (d.fill) { const f = $("#bench textarea"); if (f.value.trim()) return toast("Clear your own words first."); f.value = d.fill; typed(f); return f.focus(); }
  if (d.half) { if (BUILD.touched(J)) keepJoke(); J = BUILD.half(newId(), d.half); ui.open = ""; keepJoke(); drawBench(); drawJokes(); return toBench(); }
  if (d.word) { J.hinge = d.word; keepJoke(); return redo(`[data-word="${CSS.escape(d.word)}"]`); }
  if (d.kind) { J.kind = J.kind === d.kind ? "" : d.kind; keepJoke(); return redo(`[data-kind="${d.kind}"]`); }
  if (d.use) { J.use = +d.use; keepJoke(); return redo(`[data-use="${d.use}"]`); }
  if (d.check) { J.checks[d.check] = d.v; keepJoke(); return redo(`[data-check="${d.check}"][data-v="${d.v}"]`); }
  if (d.told) { J.told = d.told; keepJoke(); drawJokes(); return redo(`[data-told="${d.told}"]`); }
  if (d.cp) { navigator.clipboard ? navigator.clipboard.writeText(BUILD.text(J)).then(() => toast("Copied."), () => toast("Copying isn't allowed here. Select the text to copy it.")) : toast("Copying isn't allowed here. Select the text to copy it."); return; }
  if (d.new !== undefined || d.open) { J = d.open ? S.jokes.find((j) => j.id === d.open) : BUILD.fresh(newId()); ui.open = ""; keepJoke(); if (view === "mine") { location.hash = "#build"; return; } drawBench(); drawJokes(); return toBench(); }
  if (d.del) {
    if (ui.del !== d.del) { ui.del = d.del; drawJokes(); return refocus($("#jokes"), [`[data-del="${d.del}"]`]); }
    S.jokes = S.jokes.filter((j) => j.id !== d.del); ui.del = ""; if (J.id === d.del) { J = BUILD.fresh(newId()); ui.open = ""; drawBench(); }
    keepJoke(); drawJokes(); toast("Deleted."); return refocus(document, ["#jokes button", "#bench textarea,#bench input"]);
  }
}
/* Save as they type, and never redraw the box they're typing in. */
function typed(f) {
  const [k, i] = f.dataset.f.split("."); if (i === undefined) J[k] = f.value; else J[k][+i] = f.value;
  if (["opening", "ending", "tag"].includes(k)) { J.checks = {}; J.told = ""; }
  f.lang = BUILD.la(f.value) ? "mr" : ""; keepJoke(); drawJokes();
  $("#nextstep").textContent = BUILD.nextName(J); document.querySelectorAll("#bench .steps button").forEach((b, x) => b.classList.toggle("full", BUILD.filled(J, x + 1)));
}
document.addEventListener("input", (e) => { if (e.target.dataset.f) typed(e.target); });
document.addEventListener("keydown", (e) => { if (e.key !== "Enter" || e.isComposing || e.target.tagName !== "INPUT" || !e.target.dataset.f) return; e.preventDefault(); const A = [...document.querySelectorAll("#bench [data-f]")], to = A[A.indexOf(e.target) + 1]; to ? to.focus() : $("#nextstep").click(); });
/* The book is open in another tab: take what it saved, but keep the joke being written here. */
addEventListener("storage", (e) => {
  if (e.key !== KEY || !e.newValue) return; let o; try { o = JSON.parse(e.newValue) || {}; } catch { return; }
  const L = BUILD.clean(o.jokes), same = L.find((j) => j.id === J.id);
  if (Array.isArray(o.saved)) S.saved = o.saved.filter((x) => typeof x === "string"); if (Array.isArray(o.read)) S.read = o.read;
  if (same && !document.hasFocus()) J = same;
  S.jokes = same ? L.map((j) => (j.id === J.id ? J : j)) : BUILD.touched(J) && document.hasFocus() ? [J, ...L] : L; if (!S.jokes.includes(J) && BUILD.touched(J)) J = BUILD.fresh(newId());
  if (view === "build" && !document.hasFocus()) drawBench(); drawJokes(); drawSaved();
});

function chapter(k) {
  const from = S.last === k && !S.read.includes(k) ? S.part : 0;
  n = k;
  view = "chapter";
  st = {};
  timers.forEach(clearTimeout);
  document.title = BOOK[n].t + " | How funny works";
  S.last = n;
  const L = screens();
  Object.assign(PG, { L, i: Math.min(from, L.length - 1), X: null, k: 0 });
  $("#page").innerHTML = FRAME;
  drawPage();
}
/* ---------- practice: six moments to answer aloud, and four workshops ---------- */
const spotOf = () => location.hash.slice(6);
function room(tone = -1) { const k = spotOf(), c = ROOM.scenes[k]; view = "room"; timers.forEach(clearTimeout); document.title = (c ? c[0] : "Practice room") + " | How funny works"; $("#page").innerHTML = ROOM.render(k, S.lang, tone, tone >= 0); }
function roomClick(d) { if (d.tones === undefined && !d.tone) return; room(+(d.tone || 0)); d.tone ? $(`[data-tone="${d.tone}"]`).focus({ preventScroll: true }) : $(".tone h2").focus(); }
function workshop(k) { n = k; view = "chapter"; st = {}; timers.forEach(clearTimeout); document.title = WORKSHOPS.lessons[k].title + " | How funny works"; Object.assign(PG, { shop: k, L: [], i: 0, X: WORKSHOPS.screens(k, S.lang), k: 0, name: "Workshop" }); $("#page").innerHTML = FRAME; drawPage(); }
function workshops() {
  view = "workshops"; timers.forEach(clearTimeout); document.title = "Advanced workshops | How funny works";
  $("#page").innerHTML = `<div class="open"><div class="wrap" style="padding-block:0"><h1 tabindex="-1">Advanced workshops</h1><p class="lead"><b>Four short workshops, each on one skill.</b> See an example, choose a line, then say your own aloud.</p></div></div><main class="wrap"><ul class="shops">${Object.entries(WORKSHOPS.lessons).map(([k, w]) => `<li class="${wear(+k)}"><a href="#workshop-${k}"><small>Best after chapter ${k}</small><b>${w.title}</b>${w.goal}</a></li>`).join("")}</ul></main>`;
}
let moment = 0; /* one moment at a time, chosen with the buttons at the top */
function lines() {
  view = "lines"; timers.forEach(clearTimeout); document.title = "Ready replies | How funny works";
  $("#page").innerHTML = `<div class="open"><div class="wrap" style="padding-block:0"><h1 tabindex="-1">Ready replies</h1><p class="lead"><b>Someone's asking, and you have nothing ready? Borrow one of these.</b> Choose the moment you're in. Pick one or two lines that sound like you, and change the words until they do.</p><div class="pick">${SAY.map((x, i) => `<button data-topic="${i}" aria-pressed="${i === moment}"${LA(pick(x[0], x[1])[1])}>${pick(x[0], x[1])[0]}</button>`).join("")}</div></div></div>
    <main class="wrap">${SAY.map((x, i) => i !== moment ? "" : `<section class="topic ${wear(i + 1)}" id="topic-${i}" tabindex="-1"><h2${LA(pick(x[0], x[1])[1])}>${pick(x[0], x[1])[0]}</h2><ul class="say3">${x.slice(2).filter((y) => fits(y[0])).map((y) => `<li><p class="joke"${LA(y[0])}>${line(y[1])}</p>${saveBtn(y[1])}</li>`).join("")}</ul></section>`).join("")}<section class="topic"><h2>Want to practise aloud?</h2><div><p>In the practice room, somebody says a line and <b>you answer it aloud</b>. Then you compare five ways to reply.</p><div class="ways2"><a class="btn" href="#room">Open the practice room</a></div></div></section><section class="topic"><h2>Want to make your own?</h2><div><p>Chapter 10 shows you how to build a reply from <b>what somebody has just said</b>. If you're new here, <a href="#learn">the short lesson</a> comes first.</p><div class="ways2"><a class="btn go" href="#chapter-10">Learn to make replies</a></div></div></section></main>`;
}
function contents() {
  view = "contents"; timers.forEach(clearTimeout); document.title = "Learn | How funny works"; const [to, go] = nextStop();
  const toc = (i) => `<ol class="toc">${BOOK.map((c, k) => (stopOf(k) !== i ? "" : `<li value="${k}" class="${wear(k)} ${S.read.includes(k) ? "done" : ""}"><span class="n">${k}</span><div><b><a href="#chapter-${k}">${c.t}</a></b><small>${c.s}</small></div></li>`)).join("")}</ol>`;
  $("#page").innerHTML = `<div class="open"><div class="wrap" style="padding-block:0"><h1 tabindex="-1">Learn to be funny</h1><p class="lead"><b>By the end, you'll be able to build a joke from your own day and say it to somebody.</b> Go from top to bottom. Each part gets you ready for the next.</p><div class="ways2"><a class="btn go" href="${to}">${go}</a></div></div></div>
    <main class="wrap"><section class="topic"><h2>Short lesson</h2><div><p>${WAY[0][3]} <a href="#learn">${S.learn === LEARN.LAST ? "Look at the lesson again" : "Open the lesson"}</a></p>${goal(0)}</div></section>
    <section class="topic"><h2>Build it</h2><div><p>${WAY[1][3]}</p>${toc(1)}${goal(1)}</div></section><section class="topic"><h2>Say it</h2><div><p>${WAY[2][3]}</p>${toc(2)}<p>Then use the <a href="#room">practice room</a>: somebody says a line, and you answer it aloud.</p>${goal(2)}</div></section>
    <section class="topic"><h2>Make your own</h2><p>${WAY[3][3]} <a href="#build">Build a joke</a> or <a href="#puns">make a pun</a>, with help at every step.</p></section>
    <section class="topic"><h2>Go further</h2><div><p>${WAY[4][3]}</p>${toc(4)}<p>There are also <a href="#workshops">four short workshops</a>, each on one skill.</p>${goal(4)}</div></section></main>`;
}
function mine() {
  view = "mine"; timers.forEach(clearTimeout); ui.del = ""; document.title = "My jokes | How funny works";
  $("#page").innerHTML = `<div class="open"><div class="wrap" style="padding-block:0"><h1 tabindex="-1">My jokes</h1><p class="lead"><b>Every joke you build and every line you save is kept here.</b> Before you meet people, choose one to say.</p></div></div><main class="wrap"><section class="topic" id="jokes"></section><section class="topic" id="saved"></section></main>`;
  drawSaved(); drawJokes();
}
const drawSaved = () => { const e = $("#saved"); if (e) e.innerHTML = `<h2>Lines you saved</h2>` + (S.saved.length ? `<ul class="say3">${S.saved.map((t, i) => `<li><p class="joke">${line(t.replace(/&/g, "&amp;").replace(/</g, "&lt;"))}</p><button class="save" data-drop="${i}">Remove</button></li>`).join("")}</ul><button data-copy>Copy them all</button>` : `<p>Nothing yet. Press Save beside any line you like, and it will wait for you here. <a href="#lines">Ready replies</a> is a good place to find your first one.</p>`); };
const GROUP = { contents: 0, learn: 0, chapter: 0, build: 1, puns: 1, lines: 2, mine: 3, room: 4, workshops: 5 }, TINT = { room: 6, workshops: 8, contents: 2, learn: 4, build: 3, puns: 5, lines: 9, mine: 7, home: 1 };
const drawNav = () => {
  document.body.className = wear(TINT[view] || n) + (view === "home" ? " at-home" : inChapter() ? " paged" : ""); $("#menu").open = false; drawRoad();
  document.querySelectorAll("#pages a").forEach((a, i) => ((PG.shop ? 5 : GROUP[view]) === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
};
const drawLang = () => { document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === S.lang)); $("#ear").innerHTML = S.lang === "en" ? "funny" : '<span lang="mr">फणी</span>'; };

function route(first) {
  const h = location.hash.slice(1), m = /^chapter-(\d+)$/.exec(h), k = m && BOOK[+m[1]] ? +m[1] : 0;
  newDay(); PG.back = null; PG.shop = 0; const shop = /^workshop-(\d+)$/.exec(h);
  const step = /^learn-(\d|1[0-5])$/.exec(h);
  if (h === "room" || (h.startsWith("room-") && ROOM.keys.includes(h.slice(5)))) room(); else if (h === "workshops") workshops(); else if (shop && WORKSHOPS.lessons[shop[1]]) workshop(+shop[1]); else if (h === "learn") learn(); else if (step) learn(+step[1]); else if (h === "build") build(); else if (h === "contents") contents(); else if (h === "my-jokes") mine(); else if (h === "lines") lines(); else if (h === "puns") puns(); else if (k) { const q = lookBack(k); if (q) welcome(k, q); else chapter(k); } else home();
  drawNav(); if (view === "home") FILM.start(); else FILM.leave(); if (first !== true) { scrollTo(0, 0); ([...document.querySelectorAll("#page h1,#page h2")].find((e) => e.offsetParent) || $("h1")).focus({ preventScroll: true }); }
}
addEventListener("hashchange", route);

const refocus = (root, sels) => { for (const q of sels) { const e = $(q, root); if (e) return e.focus({ preventScroll: true }); } };
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) $("#menu").open = false;
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.lang) { S.lang = d.lang; keep(); drawLang(); const y = scrollY; if (view === "build") { drawBench(); drawJokes(); } else if (view === "home") home(true); else if (view === "room") room(+($(".tone [aria-pressed=true]")?.dataset.tone ?? -1)); else if (view === "workshops") { /* titles are in English */ } else if (view === "lines") lines(); else if (view === "contents" || view === "mine") { /* nothing here depends on the language */ } else if (view === "puns") { P.draft = $("#mine")?.value || P.draft; puns(); } else if (inChapter()) relang(); scrollTo(0, y); return; }
  if (d.goal) { const i = +d.goal, k = S.did.indexOf(i); if (k < 0) S.did.push(i); else S.did.splice(k, 1); keep(); b.setAttribute("aria-pressed", k < 0); b.textContent = k < 0 ? "Done" : "I did it"; return toast(k < 0 ? "Well done. That's how it's learnt." : "Not done yet."); }
  if (view === "room" && b.closest("#page")) return roomClick(d);
  if (view === "home" && d.scene) return FILM.go(isNaN(d.scene) ? d.scene : +d.scene);
  if (inChapter() && (d.pg || d.extra || d.choose || d.cut || d.cutall !== undefined || d.again !== undefined || d.part)) return pageClick(d);
  if (b.closest("#page") && (view === "build" || (view === "mine" && (d.open || d.del || d.new !== undefined)))) return buildClick(d);
  if (d.save !== undefined) {
    const i = S.saved.indexOf(d.save); if (i < 0) S.saved.push(d.save); else S.saved.splice(i, 1);
    keep(); b.setAttribute("aria-pressed", i < 0); b.textContent = i < 0 ? "Saved" : "Save"; toast(i < 0 ? "Saved. Find it in My jokes." : "Removed."); return drawSaved();
  }
  if (d.drop) { const [t] = S.saved.splice(+d.drop, 1); keep(); drawSaved(); document.querySelectorAll("#page [data-save]").forEach((x) => { if (x.dataset.save === t) { x.setAttribute("aria-pressed", false); x.textContent = "Save"; } }); return refocus($("#saved"), ["button"]); }
  if (d.copy !== undefined) { navigator.clipboard?.writeText(S.saved.join("\n\n")).then(() => toast("Copied."), () => toast("Copying isn't allowed here.")); return; }
  if (view === "puns" && b.closest("#page")) return punClick(d);
  if (d.topic) { moment = +d.topic; const y = scrollY; lines(); scrollTo(0, y); $("#topic-" + moment).scrollIntoView({ block: "nearest" }); return refocus($("#page"), [`[data-topic="${moment}"]`]); }
});

$("#defs").innerHTML = DEFS; drawLang(); route(true);
}
