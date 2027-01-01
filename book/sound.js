/* Finds words that sound alike, across English and Marathi. No network, no AI: every word is turned
   into a list of sounds, and two lists are compared sound by sound. */
const SOUND = (() => {
  const CON = { क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "n", च: "c", छ: "ch", ज: "j", झ: "jh", ञ: "n", ट: "T", ठ: "Th", ड: "D", ढ: "Dh", ण: "N", त: "t", थ: "th", द: "d", ध: "dh", न: "n", प: "p", फ: "f", ब: "b", भ: "bh", म: "m", य: "y", र: "r", ल: "l", व: "v", श: "S", ष: "S", स: "s", ह: "h", ळ: "L" };
  const SIGN = { "ा": "A", "ि": "i", "ी": "I", "ु": "u", "ू": "U", "े": "e", "ै": "a y", "ो": "o", "ौ": "a u", "ॅ": "E", "ॉ": "O", "ृ": "r u" };
  const FREE = { अ: "a", आ: "A", इ: "i", ई: "I", उ: "u", ऊ: "U", ए: "e", ऐ: "a y", ओ: "o", औ: "a u", ऑ: "O", ॲ: "E", ऋ: "r u" };
  const VOW = "a A i I u U e E o O".split(" "), isV = (x) => VOW.includes(x);

  function dev(w) {
    const c = [...w.normalize("NFC").replace(/\u093c/g, "")], out = [];
    for (let i = 0; i < c.length; i++) {
      const x = c[i], nx = c[i + 1];
      if (CON[x]) { out.push(CON[x]); if (nx !== "्" && !SIGN[nx]) out.push("ə"); }
      else if (SIGN[x]) out.push(...SIGN[x].split(" "));
      else if (FREE[x]) { if (x === "अ" && nx === "ॅ") { out.push("E"); i++; } else out.push(...FREE[x].split(" ")); }
      else if ((x === "ं" || x === "ँ") && i < c.length - 1) out.push("पफबभम".includes(nx) ? "m" : "n");
    }
    if (out.length > 2 && out.at(-1) === "ə") out.pop();
    for (let i = out.length - 3; i > 1; i--) if (out[i] === "ə" && !isV(out[i - 1]) && isV(out[i - 2].replace("ə", "a")) && !isV(out[i + 1]) && isV((out[i + 2] || "k").replace("ə", "a"))) out.splice(i, 1);
    return out.map((x) => (x === "ə" ? "a" : x));
  }

  /* Rough spelling rules, used only for words that aren't in the list. */
  const EN = [["tion", "S a n"], ["sion", "S a n"], ["ture", "c a r"], ["igh", "A y"], ["dge", "j"], ["tch", "c"], ["sch", "s k"], ["ough", "o"], ["augh", "O"], ["eigh", "e"], ["^kn", "n"], ["^wr", "r"], ["^wh", "v"], ["sh", "S"], ["ch", "c"], ["th", "th"], ["ph", "f"], ["gh", "g"], ["ck", "k"], ["qu", "k v"], ["ng$", "n g"], ["ee", "I"], ["ea", "I"], ["ie$", "I"], ["oo", "U"], ["ou", "A u"], ["ow", "A u"], ["oa", "o"], ["oi", "O y"], ["oy", "O y"], ["ai", "e"], ["ay", "e"], ["ey$", "I"], ["au", "O"], ["aw", "O"], ["all", "O l"], ["ar", "A r"], ["or", "O r"], ["er", "a r"], ["ir", "a r"], ["ur", "a r"], ["le$", "a l"], ["y$", "I"], ["^y", "y"], ["ce", "s e"], ["ci", "s i"], ["cy", "s i"], ["x", "k s"], ["a", "E"], ["e", "e"], ["i", "i"], ["o", "O"], ["u", "a"], ["y", "i"], ["c", "k"], ["j", "j"], ["z", "j"], ["w", "v"], ["t", "T"], ["d", "D"]];
  const MR = [["chh", "ch"], ["ksh", "k S"], ["dny", "d n y"], ["aa", "A"], ["ee", "I"], ["ii", "I"], ["oo", "U"], ["uu", "U"], ["ai", "a y"], ["au", "a u"], ["kh", "kh"], ["gh", "gh"], ["ch", "c"], ["jh", "jh"], ["zh", "jh"], ["th", "th"], ["dh", "dh"], ["ph", "f"], ["bh", "bh"], ["sh", "S"], ["a$", "A"], ["a", "a"], ["i$", "I"], ["i", "i"], ["u", "u"], ["e", "e"], ["o", "o"], ["w", "v"], ["z", "j"], ["c", "k"], ["q", "k"], ["x", "k s"]];
  const LONG = { a: "e", e: "I", i: "A y", o: "o", u: "U" };
  function spell(w, R) {
    const out = [];
    for (let i = 0; i < w.length;) {
      const m = R === EN && /^([aeiou])([bcdfgklmnpstvz])e$/.exec(w.slice(i));
      if (m) { out.push(...LONG[m[1]].split(" "), ...(m[2] === "c" ? ["s"] : m[2] === "g" ? ["j"] : spell(m[2], R))); break; }
      const r = R.find(([p]) => { const q = p.replace(/[\^$]/g, ""); return w.startsWith(q, i) && (p[0] !== "^" || i === 0) && (!p.endsWith("$") || i + q.length === w.length); });
      if (r) { out.push(...r[1].split(" ")); i += r[0].replace(/[\^$]/g, "").length; } else { out.push(w[i]); i++; }
    }
    return out.filter((x, i) => x !== out[i - 1]);
  }

  const near = {}; const put = (s, v) => s.split(" ").forEach((p) => { const [a, b] = p.split("/"); near[a + b] = near[b + a] = v; });
  put("t/T d/D n/N i/I u/U th/Th dh/Dh", .1); put("l/L O/A O/o E/A", .15); put("k/kh g/gh c/ch j/jh T/Th D/Dh t/th d/dh b/bh E/e T/th t/Th D/dh d/Dh a/A", .25);
  put("s/S a/O a/E", .35); put("D/r D/L d/r n/m N/m", .5); put("k/g c/j T/D t/d p/b p/f f/v v/b j/s jh/s t/D d/T c/S y/i y/I v/u v/U", .55); put("i/e I/e u/o U/o a/e a/o", .5);
  const sub = (a, b) => (a === b ? 0 : near[a + b] ?? (isV(a) !== isV(b) ? 2 : isV(a) ? .75 : 1));
  const gap = (x) => (x === "a" ? .4 : "yhr".includes(x) ? .55 : isV(x) ? .65 : .9);
  function far(a, b) {
    let row = [0]; for (let j = 0; j < b.length; j++) row[j + 1] = row[j] + gap(b[j]);
    for (let i = 0; i < a.length; i++) {
      const nw = [row[0] + gap(a[i])];
      for (let j = 0; j < b.length; j++) nw[j + 1] = Math.min(row[j] + sub(a[i], b[j]) * (i + j === 0 ? 1.3 : 1), row[j + 1] + gap(a[i]), nw[j] + gap(b[j]));
      row = nw;
    }
    return row[b.length] / Math.max(a.length, b.length, 2);
  }

  const split = (s) => s.split(/,\s*/).map((x) => { x = x.trim(); const i = x.indexOf(" "); return [x.slice(0, i), x.slice(i + 1)]; });
  const once = (L) => { const seen = new Set(); return L.filter((x) => !seen.has(x.w) && seen.add(x.w)); };
  const bank = [
    ...once([...PAIRS.map((p) => ({ l: "mr", w: p[3], g: p[4] })), ...split(SOUND_MR).map(([w, g]) => ({ l: "mr", w, g }))]).map((x) => ({ ...x, s: dev(x.w) })),
    ...once([...PAIRS.map((p) => ({ l: "en", w: p[1], g: "", v: p[2] })), ...split(SOUND_EN).map(([w, v]) => ({ l: "en", w: w.toLowerCase(), g: "", v }))]).map((x) => ({ ...x, s: dev(x.v) })),
  ];

  /* Everything that sounds like the word typed, closest first. */
  function find(q) {
    q = q.trim().split(/\s+/).sort((a, b) => b.length - a.length)[0].toLowerCase().replace(/[^\p{L}\p{M}]/gu, ""); if (!q) return null;
    const mr = /[\u0900-\u097f]/.test(q), known = bank.find((x) => x.w === q);
    const says = known ? [known.s] : mr ? [dev(q)] : /^[a-z]+$/.test(q) ? [spell(q, EN), spell(q, MR)] : []; if (!says.length || !says[0].length) return null;
    const like = [], inside = [], loose = [];
    for (const x of bank) {
      if (x.w === q) continue;
      const d = Math.min(...says.map((s) => far(s, x.s)));
      if (d <= .285) { like.push({ ...x, d }); continue; }
      if (x.s.length >= 3 && says.some((s) => { for (let i = 0; i + x.s.length <= s.length; i++) if (s.length > x.s.length + 1 && far(s.slice(i, i + x.s.length), x.s) <= .08) return true; return false; })) { inside.push(x); continue; }
      if (d <= .4) loose.push({ ...x, d });
    }
    like.sort((a, b) => a.d - b.d); loose.sort((a, b) => a.d - b.d); inside.sort((a, b) => b.s.length - a.s.length);
    return { q, l: mr ? "mr" : known ? known.l : "", g: known ? known.g : "", like, inside, loose };
  }
  return { find, dev, far };
})();
