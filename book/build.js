/* Build a joke: seven steps from something that annoys you to a joke you can tell.
   Only rules and HTML live here. book.js keeps the state and handles the clicks. Tests: tests/build.test.js */
const BUILD = (() => {
  const MAX = 300, KINDS = ["word", "why", "who", "where", "when", "how"], TOLD = ["laughed", "smiled", "nothing"];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const la = (t) => (/[\u0900-\u097f]/.test(t) ? ' lang="mr"' : "");

  const STEPS = [
    { t: "What bothers you", q: "What bothers you?", m: "तुला काय खटकतं?", p: "Pick <b>something small</b> that really annoys you. Name <b>one person and one habit</b>. A friend who never pays is easier to joke about than money in general.", lab: "What annoys you",
      stuck: ["Who annoyed you this week, and what did they do?", "What do you complain about at home?", "What does somebody always promise, and never do?"] },
    { t: "Say the opposite", q: "What's the opposite, said as if it's true?", m: "याच्या उलट काय म्हणशील, अगदी खरं असल्यासारखं?", p: "This is your opening. Say it as <b>a plain fact</b>, or even as praise. Nobody should guess that a joke is coming.", lab: "Your opening",
      stuck: ["What would they say to defend themselves? Use their own words.", "What would you say about them in front of their mother?", "Is there a way to say it that's true, but sounds like a compliment?"] },
    { t: "What people assume", q: "What will people assume?", m: "ऐकणाऱ्याला काय वाटेल?", p: "Read your opening as if you'd never met this person. What do you take for granted? Put <b>the most obvious thing</b> first, because your ending will prove it wrong.", lab: ["The most obvious thing", "Something else", "One more"],
      stuck: ["What do they think happens next?", "Why do they think this person is doing it?", "Who, where and when are they picturing?"] },
    { t: "What made them think so", q: "What made them think so?", m: "त्यांना असं का वाटलं?", p: "Look at the first thing you wrote. Either <b>one word in the opening</b> made people think it, or you <b>left something out</b> and they guessed. This is the hardest step, so take your time.", lab: "What is it, exactly?",
      stuck: ["Take out one word at a time. When do people stop thinking it? That's your word.", "If it isn't a word, what did people guess: why, who, where, when or how?"] },
    { t: "What else it could be", q: "What else could it be?", m: "याचा दुसरा अर्थ काय असू शकतो?", p: "Find <b>another way to understand it</b>. Write down several, even silly ones. The first is rarely the best.", lab: ["Another way to see it", "And another", "One more, sillier"],
      stuck: ["Look again at what bothers you. Which meaning would make that true?", "What would a five-year-old think it means?", "What's the most selfish reason somebody could have?"] },
    { t: "Write the ending", q: "What's the ending?", m: "शेवटी काय म्हणशील?", p: "Give people <b>just enough to see the other meaning</b>, and then stop. Put the surprise at the very end. Read it aloud, and take out every word it can live without.", lab: "Your ending",
      stuck: ["What happened next that proves it?", "What did they say next?", "Can you show it with something they did, and not explain it?"] },
    { t: "Add one more line", q: "Can you go one step further?", m: "अजून एक पाऊल पुढे जाता येईल का?", p: "Stay on <b>the same person and the same habit</b>, and make it a little worse. You can finish without this line, but it often gets the bigger laugh.", lab: "One more line",
      stuck: ["How would they defend themselves?", "What would they do next that's even worse?", "What would somebody watching this say?"] },
  ];
  const EX = {
    mr: { name: "सम्या", a: ["सम्या कधीच बिल देत नाही.", "बिल आलं. सम्या म्हणाला, 'मी बघतो.'", "तो पैसे देणार.", "'बघतो' हा शब्द.", "नुसतं डोळ्यांनी बघणं.", "बघितलं, आणि माझ्याकडे दिलं.", "म्हणाला, 'बेरीज बरोबर आहे.'"] },
    en: { name: "my boss", a: ["My boss keeps me at work all night.", "My boss always lets me leave early.", "I go home in the afternoon.", "I didn't say what time I leave.", "Early in the morning.", "Yesterday I left at four in the morning.", "The watchman wished me good morning."] },
  };
  /* Half-built jokes: we've done steps 1 to 5, the reader writes the ending, then compares it with ours. */
  const HALF = {
    mr1: { l: "mr", bother: "दाद्या जिमच्या नुसत्या गप्पा मारतो.", opening: "दाद्याने जिममध्ये दहा किलो कमी केले.", guess: "त्याचं वजन कमी झालं.", kind: "word", hinge: "दहा किलो", other: "उचलायचं वजन दहा किलोने कमी केलं.", ours: ["आधी वीसचा डंबेल उचलायचा, आता दहाचा.", "पुढच्या महिन्यात नुसता टॉवेल."] },
    mr2: { l: "mr", bother: "पिंट्या नेहमी उशिरा येतो.", opening: "पिंट्या पार्टीला बरोबर आठ वाजता आला.", guess: "तो वेळेवर आला.", kind: "when", hinge: "पार्टी कोणत्या दिवशी होती", other: "पार्टी आज नव्हतीच.", ours: ["पार्टी काल होती.", "तरी विचारतो, 'मीच पहिला का?'"] },
    en1: { l: "en", bother: "My flatmate never washes the dishes.", opening: "My flatmate is very careful with the dishes.", guess: "He washes them gently.", kind: "how", hinge: "How he's being careful", other: "He keeps well away from them.", ours: ["In two years he hasn't touched one.", "He says that's how they break."] },
    en2: { l: "en", bother: "My cousin only talks about himself.", opening: "My cousin is a wonderful listener.", guess: "He listens to other people.", kind: "who", hinge: "Who he's listening to", other: "He's listening to himself.", ours: ["He can spend three hours listening to himself.", "At the end he thanked himself for coming."] },
  };
  const EG = { 2: [0], 3: [1], 4: [1, 2], 5: [1, 3], 6: [1, 4], 7: [1, 5] }; /* what the example shows above its answer */
  const BORROW = {
    1: { en: ["My manager calls me on Sundays.", "My brother eats whatever I've kept for myself.", "My friend is always late.", "Our neighbour borrows things and forgets."], mr: ["मित्र नेहमी उशिरा येतो.", "भाऊ माझा charger पळवतो.", "शेजारी रविवारी सकाळी drilling करतात.", "काकू सगळ्यांबद्दल बोलतात."] },
    2: { en: ["My manager respects my Sundays.", "My brother shares everything with me.", "My friend is never late.", "Our neighbour looks after my things very well."], mr: ["आमचा सम्या वेळेचा एकदम पक्का आहे.", "भाऊ माझ्या वस्तू अगदी जपून वापरतो.", "आमचे शेजारी सगळ्यांचा विचार करतात.", "काकू कधीच कोणाला नावं ठेवत नाहीत."] },
  };
  const KIND = { word: "One of the words", why: "They guessed why", who: "They guessed who", where: "They guessed where", when: "They guessed when", how: "They guessed how" };
  const CHECKS = [
    ["Will nearly everyone assume what you want them to?", "Then the opening is giving the joke away, or pointing somewhere else. Make it plainer.", 2],
    ["Does the other meaning fit the opening too?", "If it doesn't, people feel tricked. Try another meaning.", 5],
    ["Is the surprise at the very end?", "Move it there, and drop whatever comes after it.", 6],
    ["Have you cut every word you can?", "Say it aloud once more. Shorter nearly always wins.", 6],
    ["Would you say it in front of that person?", "If not, change who it's about. Yourself is always a safe choice.", 1],
  ];
  const AFTER = {
    laughed: ["Good. You built that. Tell it to somebody else this week, in exactly the same words.", []],
    smiled: ["You're close. Cut a few words, or go further in the last line.", [[6, "Work on the ending"], [7, "Work on the extra line"]]],
    nothing: ["That happens to everybody, and it doesn't mean the idea is bad. Try another meaning first. If that doesn't help, go back to what people assume and pick something else. <a href=\"#chapter-16\">Chapter 16</a> shows how to repair a joke, step by step.", [[5, "Try another meaning"], [3, "Pick another assumption"]]],
  };

  /* ---------- the rules for one joke ---------- */
  const str = (x) => (typeof x === "string" ? x.slice(0, MAX) : ""), three = (x) => [0, 1, 2].map((i) => str(Array.isArray(x) ? x[i] : ""));
  const fresh = (id) => ({ id, step: 1, bother: "", opening: "", guess: ["", "", ""], kind: "", hinge: "", others: ["", "", ""], use: 0, ending: "", tag: "", checks: {}, told: "", half: "" });
  const half = (id, k) => { const h = HALF[k]; return { ...fresh(id), step: 6, bother: h.bother, opening: h.opening, guess: [h.guess, "", ""], kind: h.kind, hinge: h.hinge, others: [h.other, "", ""], half: k }; };
  const wordsOf = (t) => [...new Set(t.split(/\s+/).map((w) => w.replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, "")).filter(Boolean))].slice(0, 24);
  const touched = (j) => [j.bother, j.opening, ...j.guess, j.hinge, ...j.others, j.ending, j.tag].some((t) => t.trim());
  function clean(raw) {
    const seen = new Set(), out = [];
    for (const x of Array.isArray(raw) ? raw : []) {
      if (!x || typeof x !== "object" || out.length >= 100) continue;
      let id = str(x.id) || "j", k = 1; const base = id; while (seen.has(id)) id = base + "-" + ++k;
      const checks = {}; for (const i in CHECKS) if (x.checks && ["y", "n"].includes(x.checks[i])) checks[i] = x.checks[i];
      const j = { id, step: Number.isInteger(x.step) && x.step >= 1 && x.step <= 8 ? x.step : 1, bother: str(x.bother), opening: str(x.opening), guess: three(x.guess), kind: KINDS.includes(x.kind) ? x.kind : "", hinge: str(x.hinge), others: three(x.others), use: [0, 1, 2].includes(x.use) ? x.use : 0, ending: str(x.ending), tag: str(x.tag), checks, told: TOLD.includes(x.told) ? x.told : "", half: Object.keys(HALF).includes(x.half) ? x.half : "" };
      if (touched(j)) { seen.add(id); out.push(j); }
    }
    return out;
  }
  /* The punchline gets its own colour. hit: this text is an ending, so colour its last sentence, or all of it.
     whole: this text is a whole joke, so colour the last sentence only if there are several. Text with its own mark is left alone. */
  const cut = (t) => { const m = [...t.matchAll(/[.?!…]["'”’)]*\s+(?=\S)/g)].pop(); return m ? m.index + m[0].length : 0; };
  const wrap = (t, k) => `${t.slice(0, k)}<span class="end">${t.slice(k)}</span>`, marked = (t) => /class="?end\b/.test(t);
  /* The pause. When the punchline starts a new sentence it goes on a line of its own, so nobody reads it together with the opening. When it finishes a sentence, it stays on the line. Quote marks move with it. */
  const beat = (t) => t.replace(/<\/span>(["'”’]+)/g, "$1</span>").replace(/((?:["'“‘]|&quot;)?)<span class="?end"?>/g, (m, q, i) => (/[.?!…]["'”’)]*\s*$/.test(t.replace(/<\/span>(["'”’]+)/g, "$1</span>").slice(0, i).replace(/<[^>]+>/g, "").replace(/&quot;|&#39;/g, '"')) ? `<span class="end beat">${q}` : m));
  const end = (t) => (marked(t) ? t : wrap(t, cut(t)));
  const hit = (t) => beat(end(t)), whole = (t) => beat(marked(t) || !cut(t) ? t : wrap(t, cut(t)));
  /* An opening, then one ending or more. */
  const tell = (a, ...b) => beat([a, ...b.map(end)].join(" "));
  const filled = (j, s) => !![, j.bother, j.opening, j.guess.join(""), j.hinge, j.others.join(""), j.ending, j.tag][s]?.trim();
  const text = (j) => [j.opening, j.ending, j.tag].map((t) => t.trim()).filter(Boolean).join(" ");
  const shown = (j) => beat(`${esc(j.opening.trim())} <span class="end">${esc([j.ending, j.tag].map((t) => t.trim()).filter(Boolean).join(" "))}</span>`);
  const missing = (j) => [2, 6].filter((s) => !filled(j, s));
  /* Words from the Make a pun lists: known double meanings, then words that sound alike. */
  function help(q) {
    const W = String(q).toLowerCase().match(/[a-z\u0900-\u097f]+/g) || [], two = TWOS.filter((t) => W.includes(t[2])).map((t) => ({ w: t[2], g: [t[3], t[4]] }));
    const r = W.length === 1 ? SOUND.find(W[0]) : null;
    return { two, like: r ? r.like.slice(0, 6).map((x) => ({ w: x.w, g: x.g || "" })) : [] };
  }

  /* ---------- the page ---------- */
  const box = (f, v, lab, big) => `<label class="fld"><span>${lab}</span>${big ? `<textarea data-f="${f}" rows="2" maxlength="${MAX}"${la(v)}>${esc(v)}</textarea>` : `<input type="text" data-f="${f}" value="${esc(v)}" maxlength="${MAX}" autocomplete="off"${la(v)}>`}</label>`;
  const line = (lab, v) => (v.trim() ? `<div><small>${lab}</small><p class="joke"${la(v)}>${esc(v)}</p></div>` : "");
  const sofar = (j, ui) => {
    const g = j.guess.find((x) => x.trim()) || "", L = { 2: [["What bothers you", j.bother]], 3: [["Your opening", j.opening]], 4: [["Your opening", j.opening], ["They'll assume", g]], 5: [["Your opening", j.opening], ["What made them think so", j.hinge], ["What bothers you", j.bother]], 6: [["They'll assume", g]], 7: [["Your joke so far", text({ ...j, tag: "" })]] }[j.step] || [];
    return `<div class="side">${ui.pic ? ui.pic(0) : ""}${L.some((x) => x[1].trim()) ? `<div class="sofar">${L.map((x) => line(...x)).join("")}</div>` : ""}</div>`;
  };
  const fields = (j, lang) => {
    const s = j.step, d = STEPS[s - 1];
    if (s === 1) return box("bother", j.bother, d.lab, 1) + `<div class="halves"><p class="fldh">Or start with half a joke</p><p class="note2">We've written the start. <b>You write the ending</b>, then compare it with ours.</p>${Object.keys(HALF).filter((k) => HALF[k].l === lang).map((k) => `<button data-half="${k}"${la(HALF[k].opening)}>${HALF[k].opening}</button>`).join("")}</div>`;
    if (s === 2) return box("opening", j.opening, d.lab, 1);
    if (s === 3) return j.guess.map((v, i) => box("guess." + i, v, d.lab[i])).join("");
    if (s === 4) return `<div class="pick" role="group" aria-label="What kind of thing is it?">${KINDS.map((k) => `<button data-kind="${k}" aria-pressed="${j.kind === k}">${KIND[k]}</button>`).join("")}</div>${j.kind === "word" && wordsOf(j.opening).length ? `<p class="fldh">Tap the word, or type it below</p><div class="pick taps">${wordsOf(j.opening).map((w) => `<button data-word="${esc(w)}" aria-pressed="${j.hinge === w}"${la(w)}>${esc(w)}</button>`).join("")}</div>` : ""}${box("hinge", j.hinge, j.kind === "word" ? "The word" : j.kind ? "What did they guess?" : d.lab)}`;
    if (s === 5) return j.others.map((v, i) => box("others." + i, v, d.lab[i])).join("");
    if (s === 6) {
      const O = j.others.map((v, i) => [v, i]).filter(([v]) => v.trim()), use = O.some(([, i]) => i === j.use) ? j.use : O[0]?.[1];
      return (O.length ? `<p class="fldh">Which one will you use?</p><div class="pick" role="group" aria-label="Which one will you use?">${O.map(([v, i]) => `<button data-use="${i}" aria-pressed="${use === i}"${la(v)}>${esc(v)}</button>`).join("")}</div>` : "") + box("opening", j.opening, "Your opening", 1) + box("ending", j.ending, d.lab, 1);
    }
    return box("tag", j.tag, d.lab, 1);
  };
  const words = (j) => {
    if (j.kind !== "word" || !j.hinge.trim()) return "";
    const h = help(j.hinge), b = (w) => `<b${la(w)}>${esc(w)}</b>`;
    return `<div class="wordhelp">${h.two.length ? `<p><b>We know two meanings of this word.</b></p><ul class="list2">${h.two.map((t) => `<li>${b(t.w)}: ${t.g.map((g) => `<span${la(g)}>${esc(g)}</span>`).join(", or ")}</li>`).join("")}</ul>` : `<p>Our list of words with two meanings is small, and this one isn't on it. It may still have two, so ask yourself.</p>`}${h.like.length ? `<p>These sound a bit like it: ${h.like.map((x) => b(x.w) + (x.g ? ` (${esc(x.g)})` : "")).join(", ")}.</p>` : ""}</div>`;
  };
  const panel = (j, open, lang) => {
    const s = j.step, d = STEPS[s - 1];
    if (open === "eg" && j.half && s > 5) return `<div class="panel"><p class="soft">How we did it</p><p class="joke"${la(HALF[j.half].opening)}>${tell(HALF[j.half].opening, ...HALF[j.half].ours.slice(0, s === 7 ? 2 : 1))}</p></div>`;
    if (open === "eg") return `<div class="panel">${[lang].map((l) => `<div class="eg"${l === "mr" ? ' lang="mr"' : ""}>${(EG[s] || []).map((i) => `<p class="soft">${EX[l].a[i]}</p>`).join("")}<p class="joke">${s > 5 ? hit(EX[l].a[s - 1]) : EX[l].a[s - 1]}</p></div>`).join("")}</div>`;
    if (open !== "stuck") return "";
    return `<div class="panel"><ul class="list2">${d.stuck.map((q) => `<li>${q}</li>`).join("")}</ul><p>See more jokes for this step: <a href="#chapter-${CH[s - 1]}">chapter ${CH[s - 1]}</a>. What you've written will still be here when you come back.</p>${BORROW[s] ? `<p class="fldh">Or borrow one of these</p><div class="pick">${[lang].flatMap((l) => BORROW[s][l]).map((t) => `<button data-fill="${esc(t)}"${la(t)}>${t}</button>`).join("")}</div>` : ""}</div>`;
  };
  const nextName = (j) => (j.step === 7 ? (filled(j, 7) ? "See my joke" : "Finish without one") : filled(j, j.step) ? "Next step" : "Skip this step");
  const rail = (j) => `<ol class="steps" aria-label="The seven steps">${STEPS.map((d, i) => `<li><button data-go="${i + 1}" class="${filled(j, i + 1) ? "full" : ""}"${j.step === i + 1 ? ' aria-current="step"' : ""} aria-label="Step ${i + 1}: ${d.t}${filled(j, i + 1) ? ", written" : ""}" title="${d.t}">${i + 1}<span>${d.t}</span></button></li>`).join("")}</ol>`;
  /* The chapter that has more jokes for each step. */
  const CH = [2, 4, 5, 6, 6, 7, 8];
  const goBtns = (L) => L.map(([s, t]) => `<button data-go="${s}">${t}</button>`).join("");
  function done(j, ui) {
    const M = missing(j);
    if (M.length) return `<div class="stage"><h2 tabindex="-1">Not quite a joke yet</h2><p>It still needs ${M.length === 2 ? "an opening and an ending" : M[0] === 2 ? "an opening" : "an ending"}.</p><div class="row">${goBtns(M.map((s) => [s, s === 2 ? "Write the opening" : "Write the ending"]))}</div></div>`;
    const A = AFTER[j.told];
    return `<div class="stage"><h2 tabindex="-1">Your joke</h2><p class="joke mine-big"${la(text(j))}>${shown(j)}</p>
      <div class="row"><button class="go" data-cp="${esc(j.id)}">Copy it</button><button data-go="6">Change it</button><button data-new>Build another</button></div>
      <h3>Before you tell it</h3><ul class="checks">${CHECKS.map((c, i) => `<li><span>${c[0]}</span><span class="yn" role="group" aria-label="${c[0]}"><button data-check="${i}" data-v="y" aria-pressed="${j.checks[i] === "y"}">Yes</button><button data-check="${i}" data-v="n" aria-pressed="${j.checks[i] === "n"}">Not yet</button></span>${j.checks[i] === "n" ? `<p>${c[1]} <button data-go="${c[2]}">Go to step ${c[2]}</button></p>` : ""}</li>`).join("")}</ul>
      <div class="went"><div><h3>Tell one person. How did it go?</h3><div class="row" role="group" aria-label="How did it go?">${[["laughed", "They laughed"], ["smiled", "They smiled"], ["nothing", "Nothing"]].map(([k, t]) => `<button data-told="${k}" aria-pressed="${j.told === k}">${t}</button>`).join("")}</div>
      <div aria-live="polite">${A ? `<p class="after">${A[0]}</p>${A[1].length ? `<div class="row">${goBtns(A[1])}</div>` : ""}` : `<p class="after">Only a real person can tell you if it's funny, so the crowd is waiting for your answer.</p>`}</div></div>${ui.pic ? ui.pic({ laughed: 4, smiled: 5, nothing: 1 }[j.told] || 0) : ""}</div></div>`;
  }
  function bench(j, ui, lang) {
    if (j.step === 8) return rail(j) + done(j, ui);
    const d = STEPS[j.step - 1], tog = (k, t) => `<button data-panel="${k}" aria-expanded="${ui.open === k}">${t}</button>`;
    return rail(j) + `<div class="stage"><p class="soft">Step ${j.step} of 7</p><h2 tabindex="-1">${d.q}</h2>${lang === "en" ? "" : `<p class="mq" lang="mr">${d.m}</p>`}<p>${d.p}</p>${sofar(j, ui)}<div class="flds">${fields(j, lang)}</div>${j.step === 5 ? words(j) : ""}
      <div class="row">${tog("stuck", "I'm stuck")}${tog("eg", j.half && j.step > 5 ? "See how we did it" : "See the example")}</div>${panel(j, ui.open, lang)}
      <div class="row nav2">${j.step > 1 ? `<button data-go="${j.step - 1}">Back</button>` : ""}<button class="go" id="nextstep" data-go="${j.step + 1}">${nextName(j)}</button>${j.step < 6 ? `<button class="quiet" data-go="6">I've got the joke already</button>` : ""}</div></div>`;
  }
  /* On the Build page: one line that says where the jokes are kept. The jokes themselves are on My jokes. */
  const tail = (L) => `<h2>Where your jokes go</h2><p>${L.length ? `Everything you write is saved as you type. You have ${L.length === 1 ? "one joke" : `${L.length} jokes`} in <a href="#my-jokes">My jokes</a>, finished or not.` : `Everything you write is saved as you type, and you'll find it in <a href="#my-jokes">My jokes</a>.`} It stays in this browser and isn't sent anywhere.</p>`;
  const list = (L, ui) => (L.length ? `<h2>Jokes you built</h2><ul class="say3">${L.map((j) => {
    const ok = !missing(j).length, t = ok ? text(j) : j.opening.trim() || j.bother.trim() || "Just started";
    return `<li><div><p class="joke"${la(t)}>${ok ? shown(j) : esc(t)}</p><small>${ok ? { laughed: "Finished. They laughed.", smiled: "Finished. They smiled.", nothing: "Finished. No laugh yet." }[j.told] || "Finished. Not told yet." : j.step === 8 ? "Not finished" : `Step ${j.step} of 7`}</small></div><div class="row"><button data-open="${esc(j.id)}">${ok ? "Open" : "Go on"}</button><button data-del="${esc(j.id)}">${ui.del === j.id ? "Yes, delete it" : "Delete"}</button></div></li>`;
  }).join("")}</ul><button data-new>Build another joke</button><p class="note2" style="margin-top:14px">Your jokes stay in this browser and aren't sent anywhere. Clearing your browser's data deletes them, so copy any you want to keep.</p>` : `<h2>Jokes you built</h2><p>Nothing yet. When you build a joke, it's saved here as you write.</p><button data-new>Build a joke</button>`);
  const page = (j, ui, lang, L, top = "") => `<div class="open low"><div class="wrap" style="padding-block:0">${top}<h1 tabindex="-1">Build a joke</h1><p class="lead">Bring something that annoys you, and leave with a joke. Write in English, Marathi or a mix. New to this? <a href="#learn">Take the lesson first.</a></p>${ui.nostore ? `<p class="lead"><b>This browser won't save what you write.</b> You can still build a joke. Copy it before you close the page.</p>` : ""}</div></div>
    <main class="wrap"><section id="bench">${bench(j, ui, lang)}</section><section class="topic" id="jokes">${tail(L)}</section></main>`;
  return { STEPS, CH, EX, HALF, MAX, half, wordsOf, fresh, clean, touched, filled, text, missing, help, page, bench, list, tail, nextName, la, esc, hit, whole, tell, beat };
})();
