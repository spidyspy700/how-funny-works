/* A chapter told one idea at a time. PAGES.list() turns a chapter into short screens in three stages: Learn, Try, Remember.
   PAGES.extra() makes the optional practice. Both return plain data; book.js draws it. Chapters with paged:1 use this. */
const PAGES = (() => {
  const STAGES = ["Learn", "Try", "Remember"], SHOW = "Show the ending";
  const only = (L, l, f = (x) => x.l) => { const a = L.filter((x) => !f(x) || f(x) === l); return a.length ? a : L; };
  const say = (c, l) => ((l === "mr" && c.mr) || c.en);
  /* chapter 9 mixes both languages in every joke, so its screens are neither English nor Marathi */
  const tongue = (c, l) => (c.mix ? "mix" : l), mr = (t) => `<span lang="mr">${t}</span>`;
  const heroOf = (c, l) => (l === "mr" && c.heroMr) || c.hero;
  const line = (H, i, l) => say(typeof i === "number" ? H.c[i] : i, l);

  /* The screens of one part, for these examples. fig is a drawing under the words. Few screens have one: the user found a drawing on every screen cluttered (2026-12-31). */
  function part(b, k, l, X, c, more) {
    const id = b.k + k + (more ? "x" : ""), put = (f) => X.map((x, i) => ({ id: `${id}-${i}`, h: b.h, ...f(x, i) }));
    /* a rule that points at one of the chapter's own lines gets that line's drawing */
    const own = b.k === "text" && b.cards && b.cards.find(([i, , ok]) => ok && typeof i === "number");
    if (b.k === "text") return [{ id, h: b.h, ...(own && !c.mix && { fig: [heroOf(c, l).pic, own[0]] }), words: b.p[0], cards: b.cards && b.cards.map(([i, w, ok, own]) => ({ t: line(heroOf(c, l), i, l), l: tongue(c, l), w, ok, own: own ?? -2 })) }];
    if (b.k === "guess") return put((x) => ({ words: b.q || "", quiz: { l: x.l, q: x.s, o: x.o, laugh: b.laugh } }));
    if (b.k === "spoil") return put((x) => ({ words: b.p, quiz: { l: x.l, q: x.t, o: x.o, plain: 1 } }));
    if (b.k === "sort") return put((x) => { const C = x.l === "mr" ? b.catsMr : b.cats; return { words: b.p, quiz: { l: x.l, q: x.t, plain: 1, o: C.map((t, i) => (i === x.c ? [t, x.why, 1] : [t, x.why])) } }; });
    if (b.k === "tap") return put((x) => ({ words: x.ask ? `<b>${x.l === "mr" ? mr(x.ask) : x.ask}</b>` : b.p, tap: { l: x.l, t: x.t, parts: x.parts, laugh: b.laugh, hit: x.hit, why: x.why, no: x.no } }));
    if (b.k === "cut") return put((x) => ({ words: b.p, cut: { l: x.l, t: x.t, drop: x.drop, why: x.why } }));
    if (b.k === "crash") return b.a.flatMap((x, i) => b.b.map((y, j) => ({ id: `${id}-${i}${j}`, h: b.h, fig: ["worlds", [i, j]], words: "Keep the first place. <b>Borrow the voice of the second.</b> What would it say?", show: { label: "Show the line", l, a: `${say(x, l)} + ${say(y, l)}`, b: say(b, l)[i][j], nl: 1 } })));
    if (b.k === "set") return put((x, i) => ({ words: x.w || (i && b.q ? b.q : b.p), show: { label: b.show || SHOW, l: x.l, a: x.a, b: x.b, n: x.n, was: x.p, is: x.q, lab: b.lab && b.lab[x.l], nl: b.nl, no: x.no } }));
    /* everybody says one line themselves before the chapter ends: choosing isn't the skill, saying it is */
    if (b.k === "turn") return put((x) => ({ h: "Now say one yourself", words: x.say || b.say, show: { label: "I've said mine", l: x.l, a: x.s, no: x.no, stuck: x.stuck, three: x.a, after: "Here are three. Yours can be <b>different, not better</b>." } }));
    /* a joke or a reply taken apart, one row for each step: the examples belong to Learn, the questions to Try */
    if (b.k === "show") return [...only(b.ex, l).map((x, i) => ({ id: `${id}-${i}`, st: 0, h: b.h, words: x.l === "mr" ? mr(b.mr) : b.keep, grow: { l: x.l, title: x.name, rows: b.lab.map((t, j) => [t, x.a[j]]) } })), ...only(b.q, l).map((x, i) => ({ id: `${id}-q${i}`, st: 1, h: "Now you choose", words: "", quiz: { tip: 1, l: x.l, q: x.q, o: x.o } }))];
    if (b.k === "take") return put((x) => ({ words: "Borrow a line, wait for the right moment, and <b>say it as if it were plain fact</b>.", show: { label: "Show the line", l: x.l, a: x.w, b: x.t, n: x.h, nl: 1 } }));
    if (b.k === "comb") return [{ id, h: "Why is there a comb?", fig: ["comb", 0], fig2: ["comb", 1], words: "Read the name of this book <b>with a Marathi ear</b>. What does it say?", show: { label: "Show what it says", l: "mix", a: "How funny works.", b: "It goes through your head, finds the knot, and pulls.", n: `"Funny" sounds like ${mr("फणी")}, the Marathi word for a comb. The line is true of a joke too. <a href="#puns">Make a pun</a> helps you find more.` } }];
    return [];
  }
  const examples = (b, l) => only(b.x || [1], l, (x) => x.l);

  function list(c, n, l) {
    const L = [], add = (st, id, o) => L.push({ st, id, ...o }), H = heroOf(c, l), main = c.parts.filter((b) => !b.more && !b.last && (!b.only || b.only === l));
    if (c.first) add(0, "try0", { h: "Try this first", words: n === 1 ? "Nobody's keeping score yet. Pick the one you like." : "Pick the one you like.", fig: c.first.fig || [H.pic, 0], quiz: { free: 1, l: tongue(c, l), q: say(c.first, l), o: c.first.o.map(([w, en, mr, way]) => [line(H, w, l), l === "mr" && !c.mix ? mr : en, 0, typeof w === "number" ? w : way ?? -1]) } });
    add(0, "open", { h: c.t, top: 1, words: `<b>This chapter is about ${c.about}.</b> ${c.say}`, pic: H.open || [H.pic, 0, H.alt] });
    H.c.forEach((x, i) => add(x.at ?? 0, "way" + i, { way: i, h: x.b, ...(H.k === "play" ? { play: { l, a: H[l][0], b: H[l][1], ms: x.ms, w: x.w }, pic: [H.pic, 0, H.alt] }
      : x.chat ? { words: "Pick a reply, and see <b>what your friend says</b>.", quiz: { l, ends: 1, q: x.chat[l].q, o: x.chat[l].o.map(([t, r, w, ok]) => [t, `<b>${l === "mr" ? "मित्र" : "Friend"}:</b> ${r}<br>${w}`, ok]) } }
      : { joke: say(x, l), l: tongue(c, l), words: (l === "mr" && x.wMr) || x.w, pic: [H.pic, i, H.alt] }) }));
    main.forEach((b, k) => {
      if (b.k === "step") {
        const s = b.n[0], g = LEARN.AGAIN[s - 1][l];
        add(b.at ?? 0, "ours" + s, { fig: ["duo", [l, LEARN.DUO[l][s - 1]]], h: b.h, keep: l === "mr" ? LEARN.STEPS[s - 1].mr : LEARN.STEPS[s - 1].keep, from: l === "mr" ? '<span lang="mr">सम्या</span>' : "my boss", ask: { l, title: "Our joke so far", rows: LEARN.rows(BUILD.EX[l].a, s - 1, l === "mr").slice(0, s) } });
        add(b.at ?? 1, "again" + s, { h: "Now you choose", words: "", quiz: { tip: 1, l, q: g.q, o: g.o } });
      } else if (b.k !== "turn") part(b, k, l, examples(b, l).filter((x) => !x.more), c).forEach((p) => L.push({ st: b.k === "text" ? 0 : 1, ...p, ...(c.steps && { st: b.at + (p.st && b.next ? 1 : 0) }) }));
    });
    main.filter((b) => b.k === "turn").forEach((b, k) => part(b, k, l, examples(b, l), c).forEach((p) => L.push({ st: b.at ?? 1, ...p })));
    const fin = c.steps ? c.steps.length - 1 : 2;
    add(fin, "sum", { h: "Three things to remember", ol: c.sum });
    c.parts.filter((b) => b.last).forEach((b, k) => part(b, "last", l, [1], c).forEach((p) => add(fin, p.id, p)));
    add(fin, "end", { h: `Chapter ${n} done`, end: 1 });
    return L.sort((a, b) => a.st - b.st); /* chapter 6 teaches two steps: both are shown before the choosing starts */
  }

  /* What's there after the chapter, for whoever wants more: [key, button text] */
  const spare = (b, l) => (b.only && b.only !== l ? [] : b.more ? examples(b, l) : examples(b, l).filter((x) => x.more));
  function menu(c, n, l) {
    let M = c.parts.map((b, i) => [b, i]).filter(([b]) => b.k !== "turn" && spare(b, l).length).map(([b, i]) => ["part" + i, b.moreh || b.h]);
    /* a long row of buttons is hard to choose from: put the spare questions behind one */
    const Q = M.filter(([k]) => !c.parts[+k.slice(4)].more); if (M.length > 3 && Q.length > 2) M = [["mixed", "More questions like these"], ...M.filter((x) => !Q.includes(x))];
    M.push(["deck", `Guess ${only(MORE[n], l, (x) => x[0]).length} more endings`]);
    if (n > 1) M.push(["recall", "Test yourself on earlier chapters"]);
    return M;
  }
  function extra(key, c, n, l) {
    if (key === "mixed") return c.parts.flatMap((b, k) => (b.more || b.last || b.k === "turn" || !spare(b, l).length ? [] : part(b, k, l, spare(b, l), c, 1)));
    if (key === "deck") return only(MORE[n], l, (x) => x[0]).map((x, i) => ({ id: "deck" + i, h: "Guess the ending", words: i ? "Look, then <b>say the whole thing aloud</b>." : "Look, then <b>say the whole thing aloud</b>. Save the ones that sound like you.", show: { label: SHOW, l: x[0], a: x[1], b: x[2], n: x[3] } }));
    if (key === "recall") return [n - 1, n - 4].filter((x) => x > 0).map((x) => ({ id: "recall" + x, h: `What do you remember from chapter ${x}?`, words: `It was called <b>"${BOOK[x].t}"</b>. Say what you remember, then check. Trying to remember helps more than reading it again.`, show: { label: "Check", sum: BOOK[x].sum } }));
    const k = +key.slice(4), b = c.parts[k]; return part(b, k, l, spare(b, l), c, 1);
  }
  /* One question from a finished chapter, for the first chapter opened on another day. */
  const back = (c, n, l) => ({ id: "back", back: n, h: "Welcome back", words: `One quick question from <b>chapter ${n}: ${c.t}</b>. ${c.back.ask || "Which line would you open with?"}`, quiz: { l, ...say(c.back, l) } });
  return { STAGES, list, menu, extra, back };
})();
