/* The starting page: a short story, one tap at a time, like a WhatsApp status. It teaches nothing. It makes people want the reply, and then the skill.
   An aunty asks a question at a wedding. You have no reply. It comes at 11:04, in bed. The clock turns back, and this time you're ready.
   Then the aunty's question is asked again, about an empty microphone. The clock is the thread: it turns as the story moves, and Back turns it back.
   FILM.html(lang, button) draws it, FILM.start() runs it, FILM.road(...) is the little road used on the lesson pages.
   Story time (q) runs from 0 to 9.5. STORY says where each tap stops. Tests: tests/film.test.js */
const FILM = (() => {
  /* ---------- the words ---------- */
  const SAY = {
    en: { ask: ["So, when's", "your turn?"], soon: ["Soon, aunty."], how: ["How soon?"], think: ["\"Soon\"? Was that", "really my best?"], line: ["Almost everything", "is decided, aunty."], end: ["Except who", "I'm marrying."], tag: ["Please hurry.", "The band is booked", "for Sunday."] },
    mr: { ask: ["काय मग,", "तुझा नंबर कधी?"], soon: ["लवकरच, काकू."], how: ["लवकर म्हणजे कधी?"], think: ["‘लवकरच’? दुसरं", "काहीच सुचलं नाही?"], line: ["जवळजवळ सगळं", "ठरलंय, काकू."], end: ["फक्त कोणाशी,", "ते ठरायचंय."], tag: ["जरा लवकर शोधा.", "रविवारचा बँड", "बुक झालाय."] },
  };
  /* Captions: [from, to, words, more words, when those appear]. A joke gets its pause this way: the second part arrives after the first has been read. The first and the last are written in html(), because they hold the title and the button. */
  const CAPS = [
    [0.95, 1.6, "At your cousin's wedding, an aunty has a question."],
    [1.8, 2.75, "It was the best you could do."],
    [3.1, 4.05, "All the way home, you think about it."],
    [4.45, 4.95, "Then, in bed, it comes to you."],
    [5.3, 6.1, "It was perfect.", "The only one listening was the ceiling fan.", 5.58],
    [6.35, 6.85, "But what if you'd had it ready?"],
    [7, 7.85, "Same aunty. Same question.", "This time, everybody laughs.", 7.32],
    [7.98, 8.5, "And you still have one more line."],
  ];
  /* Where each tap stops. Two numbers: the second arrives by itself after a pause, so the punchline comes at the right moment. */
  const STORY = [[0], [1.35], [1.95, 2.5], [3.6], [4.85, 5.42], [5.8], [6.6], [7.13, 7.55], [8.06, 8.34], [9.5]], END = 9.5, PAUSE = 1700;
  /* What each part of the story shows: [from, to] in q. */
  const SCENES = { wed: [[-1, 2.95], [6.85, 8.7]], street: [[2.95, 4.3], [6.25, 6.85]], bed: [[4.3, 6.25]], stage: [[8.7, 99]] };
  const SKY = [[0, "#ffd3bf", "#ffeede"], [2.5, "#ffd0c4", "#ffe9e2"], [3.2, "#c7c2ee", "#f6d9e4"], [4.1, "#bfc3ef", "#dcd9f7"], [4.5, "#c5cdf5", "#e6e7fc"], [6.1, "#c5cdf5", "#e6e7fc"], [6.5, "#cbc4ee", "#f6d9e4"], [7, "#ffd894", "#fff0d6"], [8.4, "#ffd894", "#fff0d6"], [8.9, "#aee0da", "#e9f8f5"]];
  const TIME = [[0, 484], [2.9, 485], [4.3, 652], [4.6, 664], [6.2, 664], [6.95, 484], [9, 484]]; /* minutes after noon */
  const PLACE = [[0, "at the wedding"], [2.95, "on the way home"], [4.3, "in bed"], [6.25, "going back"], [6.95, "at the wedding, again"]];

  /* ---------- drawing ---------- */
  const el = (x, y, rx, ry, f, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const bx = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const ln = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const sh = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const at = (x, y, s, b, more = "") => `<g transform="translate(${x} ${y}) scale(${s})"${more}>${b}</g>`;
  const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const INK = "#3a2530";

  /* People from the waist up. 0,0 is the middle of the face. data-mood on the outer group picks the eyes, brows and mouth. */
  const face = (skin) => {
    const dark = "#3a2530", eyes = [-26, 26].map((x) => el(x, 2, 6.5, 8, dark) + el(x + 2, -1, 2, 2.4, "#fff")).join("");
    return el(-36, 30, 13, 8, "#e0654f", .28) + el(36, 30, 13, 8, "#e0654f", .28)
      + `<g class="eo"><g class="look">${eyes}</g></g><g class="ew">${[-26, 26].map((x) => el(x, 1, 13, 14, "#fff") + el(x, 1, 5.5, 6.5, dark)).join("")}</g><g class="es">${ln("M-37 6C-33-7-19-7-15 6M15 6C19-7 33-7 37 6", dark, 5)}</g><g class="eu">${[-26, 26].map((x) => el(x, 1, 12, 13, "#fff") + el(x + 2, -5, 5.5, 6.5, dark)).join("")}</g>`
      + `<g class="brow">${ln("M-38-20C-32-26-20-26-14-21M14-21C20-26 32-26 38-20", dark, 4.5)}</g>` + ln("M0 10C5 16 5 22-3 23", "#00000038", 4)
      + `<g class="ms">${ln("M-16 42C-7 51 7 51 16 42", dark, 5)}</g><g class="mf">${ln("M-13 45H13", dark, 5)}</g><g class="mo">${ln("M-20 47C-13 39-7 53 0 46S13 40 20 47", dark, 5)}</g><g class="mt">${el(0, 46, 12, 11, "#7a2b35")}${el(0, 52, 7, 4, "#e58088")}</g><g class="ml">${sh("M-27 34C-14 38 14 38 27 34C26 64 11 72 0 72S-26 64-27 34Z", "#7a2b35")}${sh("M-24 36C-12 39 12 39 24 36L22 44C10 47-10 47-22 44Z", "#fff")}${el(0, 64, 12, 7, "#e58088")}</g>`;
  };
  const body = (f, w = 128) => sh(`M${-w} 360C${-w - 4} 210 ${-w + 6} 138-44 118H44C${w - 6} 138 ${w + 4} 210 ${w} 360Z`, f);
  const sit = (f, w) => sh(`M${-w} 175C${-w} 145 ${-w + 30} 130 -44 118H44C${w - 30} 130 ${w} 145 ${w} 175Z`, f);
  const head = (skin, shade) => bx(-20, 60, 40, 66, shade, 18) + el(-63, 6, 11, 16, skin) + el(63, 6, 11, 16, skin) + sh("M-63-8C-66-96 66-96 63-8C63 50 32 84 0 84S-63 50-63-8Z", skin);
  const who = (id, x, y, s, cloth, hd, mood = "calm") => `<g transform="translate(${x} ${y}) scale(${s})"><g class="who" id="${id}" data-mood="${mood}">${cloth}<g class="head">${hd}</g></g></g>`;
  const P = {
    you: (id, x, y, s, mood, shirt = "#1f7f86") => who(id, x, y, s,
      body(shirt) + sh("M-34 118C-22 146-6 154 0 156C6 154 22 146 34 118L22 112H-22Z", "#166068") + ln("M0 156V260", "#166068", 6) + el(0, 186, 5, 5, "#ffd98a") + el(0, 218, 5, 5, "#ffd98a"),
      sh("M-70 6C-84-90-46-118 0-112S84-90 70 6C74 26 62 34 60 10H-60C-62 34-74 26-70 6Z", "#33222b") + head("#c98a5f", "#b27549") + N(7, (i) => el([-62, -48, -26, 0, 26, 48, 62][i], [-42, -72, -88, -94, -88, -72, -42][i], 24, 24, "#33222b")) + sh("M-62-26C-50-62-22-56 0-66C24-56 50-62 62-26C54-92-54-92-62-26Z", "#33222b") + face(), mood),
    aunty: (x, y, s) => who("aunty", x, y, s,
      body("#b52a6b", 136) + sh("M-60 124C10 160 70 260 84 360H140C140 210 128 142 44 118Z", "#ee8f2f") + ln("M-60 124C10 160 70 260 84 360", "#ffd66e", 9) + ln("M-40 134C-20 162 20 162 40 134", "#ffd66e", 7) + el(0, 162, 9, 9, "#ffd66e"),
      el(0, -62, 82, 54, "#4a3038") + el(58, -78, 40, 38, "#4a3038") + N(8, (i) => el(58 + 41 * Math.cos(i * .62 - 2.4), -78 + 39 * Math.sin(i * .62 - 2.4), 11, 11, i % 2 ? "#fff" : "#fff3dc")) + head("#d79a6d", "#bf8255") + sh("M-66 0C-74-98 74-98 66 0C62-46 30-66 0-68C-30-66-62-46-66 0Z", "#4a3038") + ln("M-6-72C-20-66-38-56-50-38", "#b9a7ab", 5) + el(0, -30, 6, 6, "#b52a6b") + el(-64, 28, 7, 10, "#ffc94d") + el(64, 28, 7, 10, "#ffc94d") + face()
      + `<g fill="none" stroke="#8a3b2a" stroke-width="4"><circle cx="-26" cy="3" r="21"/><circle cx="26" cy="3" r="21"/><path d="M-5 1C-2-3 2-3 5 1"/></g>`),
    uncle: (x, y, s) => who("uncle", x, y, s,
      body("#fff4e2", 140) + sh("M-26 116L0 150 26 116 34 122V360H-34V122Z", "#f3dfc0") + ln("M0 156V330", "#d5b98e", 4) + N(3, (i) => el(12, 190 + i * 44, 5, 5, "#c98a2e")),
      head("#b77a50", "#a0683f") + sh("M-74-22C-86-112-30-138 6-134C64-132 92-84 74-22C40-44-40-44-74-22Z", "#ee7d2b") + ln("M-68-44C-30-74 34-74 68-40M-60-74C-20-104 40-100 66-66M-40-104C-8-124 34-120 52-96", "#c75c14", 6) + sh("M52-96C92-134 112-96 86-54C82-72 70-86 52-96Z", "#ee7d2b") + face() + sh("M-34 36C-22 24-6 26 0 31C6 26 22 24 34 36C22 40 8 38 0 36C-8 38-22 40-34 36Z", "#33222b")),
    girl: (x, y, s) => who("girl", x, y, s,
      body("#5b9a5f", 116) + ln("M-44 120C-30 168 30 168 44 120", "#ffd66e", 7),
      sh("M-76 150C-92-40-70-110 0-108S92-40 76 150C60 160 50 120 54 40H-54C-50 120-60 160-76 150Z", "#4a2c26") + head("#e0a87c", "#c98f62") + sh("M-64-6C-66-94 66-94 64-6C54-44 26-60-10-68C-24-50-54-40-64-6Z", "#4a2c26") + el(0, -34, 4, 4, "#b52a6b") + face()),
    ajoba: (x, y, s) => who("ajoba", x, y, s,
      body("#f7f1ea", 124) + ln("M0 124V300", "#d9cdbf", 5) + sh("M-124 220C-124 150-90 130-50 120L-20 360H-128Z", "#c9b6e4"),
      sh("M-70 10C-76-40-66-60-56-60H56C66-60 76-40 70 10L56-6H-56Z", "#e9e4e6") + head("#c28d66", "#ab774f") + sh("M-66-34C-62-60-30-112 40-108C58-106 66-60 66-34C30-46-30-46-66-34Z", "#fffdf9") + ln("M-64-38C-30-50 30-50 64-38", "#ddd3cb", 5) + face() + sh("M-30 36C-18 27-6 28 0 32C6 28 18 27 30 36C18 42-18 42-30 36Z", "#f3eef0")),
  };

  const marigold = (x, y, r, i) => el(x, y, r, r, i % 3 ? "#f3a328" : "#ee7d2b") + el(x, y, r * .5, r * .5, i % 3 ? "#e58a17" : "#d9621a");
  const swag = (x1, x2, y, drop, n = 13, r = 11) => N(n, (i) => { const t = i / (n - 1), x = x1 + (x2 - x1) * t; return marigold(x.toFixed(1), (y + drop * 4 * t * (1 - t)).toFixed(1), r, i); });
  const hang = (x, y, n, r = 10) => ln(`M${x} ${y}V${y + n * r * 1.7}`, "#6d9a5a", 3) + N(n, (i) => marigold(x, y + i * r * 1.7, r, i));

  const wedding = () => {
    const plate = (x, food) => at(x, 772, 1, el(0, 8, 78, 17, "#c98f62", .35) + el(0, 0, 76, 17, "#fffaf3") + el(0, -2, 56, 11, "#f2e2cd") + food);
    const sweets = N(3, (i) => el(-24 + i * 24, -12, 15, 11, "#ee8f2f") + el(-28 + i * 24, -15, 4, 3, "#ffd08a")), jalebi = ln("M-20-10C-30-30 0-32-4-14C-8 0-26-2-14-18M14-8C4-28 36-30 32-12C28 2 8-2 18-18", "#ee7d2b", 6);
    return `<g id="s-wed"><g id="mandap">`
      + sh("M780 760V330C780 190 930 150 1060 150S1340 190 1340 330V760H1290V350C1290 240 1170 205 1060 205S830 240 830 350V760Z", "#f2a98f") + sh("M830 760V350C830 240 950 205 1060 205S1290 240 1290 350V760Z", "#fff6ea", .75)
      + sh("M830 330C860 420 900 420 930 330C960 420 1000 420 1030 330C1050 400 1070 400 1090 330C1120 420 1160 420 1190 330C1220 420 1260 420 1290 330C1290 240 1170 205 1060 205S830 240 830 330Z", "#ef8a86") + sh("M830 330C860 380 900 380 930 330C960 380 1000 380 1030 330C1050 372 1070 372 1090 330C1120 380 1160 380 1190 330C1220 380 1260 380 1290 330C1290 240 1170 205 1060 205S830 240 830 330Z", "#f7b3a6")
      + `</g><g class="sway">` + swag(760, 1060, 112, 70, 17, 12) + swag(1060, 1360, 112, 70, 17, 12) + swag(1360, 1700, 100, 80, 19, 12) + hang(760, 110, 14) + hang(1060, 112, 8) + hang(1360, 108, 14) + `</g>`
      + at(210, 560, .62, `<g opacity=".5">${body("#eda58f")}${el(0, 0, 63, 82, "#eda58f")}</g>`) + at(420, 570, .58, `<g opacity=".5">${body("#eda58f")}${el(0, 0, 63, 82, "#eda58f")}${el(40, -80, 34, 32, "#eda58f")}</g>`)
      + P.ajoba(585, 560, .86) + P.girl(748, 545, .84) + P.uncle(1398, 545, .92) + P.you("you", 935, 528, .98, "calm") + P.aunty(1172, 512, 1.04)
      + bx(-300, 744, 2300, 420, "#fffaf2") + sh("M-300 744H2000V770H-300Z", "#f8dfc4") + N(27, (i) => sh(`M${-300 + i * 86} 812q43 46 86 0Z`, i % 2 ? "#f5b85e" : "#ef8a86", .75)) + ln("M-300 812H2000", "#e9a06a", 4)
      + plate(700, sweets) + plate(940, jalebi) + plate(1190, sweets) + plate(1440, jalebi)
      + at(1066, 748, 1, bx(-16, -44, 32, 50, "#8fc4c8", 9) + N(5, (i) => ln(`M${-8 + i * 4}-44L${-30 + i * 15}-88`, "#6d9a5a", 4) + marigold(-30 + i * 15, -92 - (i % 2) * 14, 13, i)))
      + `<g id="petals">` + N(26, (i) => `<g class="petal" style="left:0;animation-delay:${-(i * .37).toFixed(2)}s;animation-duration:${(3.4 + (i % 5) * .45).toFixed(2)}s"><ellipse cx="${520 + (i * 137) % 1040}" cy="-20" rx="11" ry="6" fill="${["#f3a328", "#ee7d2b", "#ef6f8b"][i % 3]}" transform="rotate(${(i * 47) % 180} ${520 + (i * 137) % 1040} -20)"/></g>`) + `</g></g>`;
  };

  const street = () => {
    const row = (seed, n, w, base, min, max, wall, win, lit) => N(n, (i) => {
      const h = min + ((i * seed) % 7) / 6 * (max - min), x = i * w, ww = w - 14, c = Math.floor((ww - 26) / 46), r = Math.floor((h - 60) / 62);
      return bx(x, base - h, ww, h + 60, wall[i % wall.length], 8) + ((i * seed) % 3 ? "" : bx(x + ww * .3, base - h - 26, 40, 28, wall[(i + 1) % wall.length], 5)) + N(c * r, (k) => bx(x + 20 + (k % c) * 46, base - h + 26 + Math.floor(k / c) * 62, 26, 34, (k * 5 + i * seed) % 4 ? win : lit, 5));
    });
    const lamp = (x) => ln(`M${x} 812V470C${x} 440 ${x + 40} 432 ${x + 62} 440`, "#7a6da6", 9) + el(x + 66, 450, 20, 10, "#ffe2a0") + sh(`M${x + 46} 456H${x + 86}L${x + 150} 812H${x - 20}Z`, "#fff0c4", .32);
    const wheel = (x, r, id) => at(x, -r, 1, `<g class="wheel" id="${id}">${el(0, 0, r, r, "#3a3148")}${el(0, 0, r * .52, r * .52, "#e8e3f2")}${N(3, (i) => `<path d="M0 ${-r * .5}V${r * .5}" stroke="#8d84a8" stroke-width="5" transform="rotate(${i * 60})"/>`)}</g>`);
    const auto = `<g class="jolt">` + sh("M-176-120V-300H40V-120Z", "#5c4f7d") + at(-72, -214, .74, `<g class="who" id="rider" data-mood="think">${sit("#1f7f86", 128)}<g class="head">${sh("M-70 6C-84-90-46-118 0-112S84-90 70 6Z", "#33222b") + head("#c98a5f", "#b27549") + N(7, (i) => el([-62, -48, -26, 0, 26, 48, 62][i], [-42, -72, -88, -94, -88, -72, -42][i], 24, 24, "#33222b")) + sh("M-62-26C-50-62-22-56 0-66C24-56 50-62 62-26C54-92-54-92-62-26Z", "#33222b") + face()}</g></g>`)
      + at(104, -204, .6, sit("#cfc0a4", 112) + head("#a96f47", "#935d38") + sh("M-66-10C-74-104 74-104 66-10C40-44-40-44-66-10Z", "#2f2430") + ln("M34 2H46M30 40C40 46 48 44 54 38", INK, 5) + ln("M40 150C90 190 120 200 150 176", "#cfc0a4", 34))
      + sh("M-232-92V-150C-160-160-60-156 34-152V-96H92L128-168H214C240-150 250-110 250-66H-226C-230-74-232-82-232-92Z", "#3f3560") + sh("M-232-124H34V-108H-232Z", "#f3a328") + sh("M-232-150C-236-300-204-346-150-350H70C132-350 160-322 180-270L214-168H188L152-262C142-292 122-308 80-308H-150C-184-306-196-280-194-150Z", "#f3b431") + sh("M-150-350H70C100-350 122-343 138-331H-190C-180-343-166-349-150-350Z", "#ffd170")
      + ln("M34-152V-308", "#3f3560", 9) + sh("M160-262L188-172H206L172-268Z", "#d8ecf2", .8) + el(240, -122, 13, 17, "#fff3c4") + sh("M250-134L620-190V-20L250-108Z", "#fff3c4", .38) + bx(-248, -72, 40, 12, "#3f3560", 5) + `</g>` + wheel(-146, 46, "w1") + wheel(186, 44, "w2");
    return `<g id="s-street">${el(1330, 190, 64, 64, "#fffaf0")}${el(1330, 190, 96, 96, "#fffaf0", .3)}${el(1308, 176, 12, 12, "#efe6e0")}${el(1346, 208, 17, 17, "#efe6e0")}
      <g id="far">${at(-400, 0, 1, row(5, 44, 150, 760, 190, 400, ["#b3abe0", "#bcb2e2", "#aea9de"], "#c9c3ec", "#ffe9b6"))}</g><g id="near">${at(-400, 0, 1, row(3, 44, 236, 800, 230, 470, ["#9a8ecf", "#a893cc", "#8f8bcb"], "#b6acdf", "#ffd98a"))}</g>
      ${bx(-300, 792, 2300, 500, "#8a80b8")}${bx(-300, 792, 2300, 12, "#a79dcf")}<g id="lamps">${N(26, (i) => lamp(-500 + i * 520) + bx(-560 + i * 260, 868, 120, 9, "#c3bbe2", 4))}</g>${at(1020, 850, 1.02, el(0, 2, 250, 15, "#5f5590", .5) + auto)}</g>`;
  };

  const bedroom = () => `<g id="s-bed">${bx(1240, 190, 230, 270, "#fff", 20)}${bx(1254, 204, 202, 242, "#8f9be0", 12)}${el(1390, 280, 40, 40, "#fff8e2")}${N(6, (i) => el(1276 + (i * 61) % 160, 232 + (i * 83) % 190, 3, 3, "#fff"))}${bx(1350, 204, 10, 242, "#fff")}${bx(1254, 320, 202, 10, "#fff")}
      ${sh("M1226 176C1244 300 1236 400 1216 490H1262C1282 400 1284 270 1274 176ZM1486 176C1468 300 1476 400 1496 490H1450C1430 400 1428 270 1438 176Z", "#f2a7ba")}
      <g id="fan">${bx(1052, -40, 16, 150, "#8a7fb4", 6)}<g transform="translate(1060 128) scale(1 .24)"><g class="blades">${N(3, (i) => `<path d="M0-22C60-34 240-60 268-30C284 0 268 30 240 34C160 40 60 24 0 22Z" fill="${["#a99bd2", "#b7aadb", "#9d90ca"][i]}" transform="rotate(${i * 120})"/>`)}</g></g>${el(1060, 122, 44, 20, "#7567a3")}${el(1060, 134, 26, 14, "#ffe9b6")}</g>
      ${sh("M740 760V470C740 400 900 372 1060 372S1380 400 1380 470V760Z", "#b9795a")}${sh("M772 760V486C772 430 920 406 1060 406S1348 430 1348 486V760Z", "#cf8f6c")}
      ${sh("M846 640C830 540 860 486 930 488H1190C1260 486 1290 540 1274 640Z", "#fff")}${ln("M880 520C900 506 920 508 940 514M1240 522C1224 508 1204 508 1186 514", "#d9d5ee", 6)}
      ${P.you("sleeper", 1060, 520, .98, "think", "#f0b35c")}
      ${sh("M640 1000V760C650 690 760 672 860 664C980 652 1140 652 1260 664C1360 672 1470 690 1480 760V1000Z", "#7c8bd6")}${sh("M640 1000V772C700 716 860 700 1060 698S1420 716 1480 772V740C1460 688 1360 672 1260 664C1140 652 980 652 860 664C760 672 650 690 640 760Z", "#fff6ec")}
      ${N(18, (i) => { const x = 700 + (i % 9) * 92 + (i > 8 ? 46 : 0), y = i > 8 ? 868 : 790; return el(x, y, 11, 11, "#f7c6d2") + el(x, y, 5, 5, "#fff"); })}
      ${bx(500, 700, 170, 300, "#b9795a", 10)}${bx(516, 730, 138, 60, "#cf8f6c", 8)}${el(585, 760, 7, 7, "#ffd98a")}${sh("M545 610L560 540H612L627 610Z", "#ffe0a0")}${bx(580, 610, 12, 74, "#8a7fb4")}${el(586, 692, 34, 9, "#8a7fb4")}${el(586, 600, 130, 110, "#fff0c4", .28)}</g>`;

  const stage = () => {
    const back = (x, y, s, f, extra) => at(x, y, s, sh("M-140 300C-140 160-90 120 0 116S140 160 140 300Z", f) + el(0, 20, 70, 84, "#33222b") + extra), cx = 1060;
    return `<g id="s-stage">${bx(-300, 640, 2300, 600, "#e3a97c")}${bx(-300, 640, 2300, 16, "#f2c79f")}${N(12, (i) => ln(`M${cx + (i - 5.5) * 90} 656L${cx + (i - 5.5) * 260} 1000`, "#d2946a", 4))}
      ${sh(`M${cx - 60}-60H${cx + 60}L${cx + 270} 716H${cx - 270}Z`, "#fffbe8", .62)}${el(cx, 716, 270, 40, "#fffbe8", .8)}
      ${sh("M1330-20H2000V680C1900 660 1800 700 1700 676C1600 700 1500 660 1420 684C1390 480 1360 240 1330-20Z", "#d8537f")}${N(5, (i) => sh(`M${1400 + i * 100}-20C${1420 + i * 100} 240 ${1440 + i * 100} 470 ${1450 + i * 90} 680H${1490 + i * 90}C${1490 + i * 100} 470 ${1470 + i * 100} 240 ${1450 + i * 100}-20Z`, "#c03f6b"))}
      <g class="pelmet">${sh("M700-60H2000V46H700Z", "#d8537f")}${N(27, (i) => sh(`M${702 + i * 48} 40H${738 + i * 48}V${84}a18 18 0 0 1-36 0Z`, "#d8537f"))}</g>
      <g id="mic">${el(cx, 716, 74, 15, "#4a3a52")}${ln(`M${cx} 712V420`, "#4a3a52", 11)}${ln(`M${cx} 424L${cx - 26} 372`, "#4a3a52", 11)}${at(cx - 30, 360, 1, `<g transform="rotate(-26)">${bx(-15, -8, 30, 74, "#5b4a66", 10)}${el(0, -26, 31, 34, "#8d8298")}${ln("M-28-34H28M-30-20H30M-14-54V0M14-54V0", "#5b4a66", 3)}${bx(-31, -8, 62, 12, "#ffc94d", 5)}</g>`)}</g>
      ${back(690, 770, .8, "#c9b6e4", sh("M-72 0C-70-70-30-88 20-86C62-82 74-40 72 0C30-14-30-14-72 0Z", "#fffdf9"))}${back(900, 784, .86, "#5b9a5f", sh("M-80 140C-90-10-66-70 0-70S90-10 80 140Z", "#4a2c26"))}
      ${back(1190, 776, .96, "#b52a6b", el(0, 20, 72, 86, "#4a3038") + el(0, -46, 46, 42, "#4a3038") + N(9, (i) => el(48 * Math.cos(i * .7), -46 + 44 * Math.sin(i * .7), 12, 12, i % 2 ? "#fff" : "#fff3dc")))}${back(1430, 772, .92, "#fff4e2", sh("M-82 10C-92-86-30-112 6-108C64-106 94-58 80 10C40-8-40-8-82 10Z", "#ee7d2b") + ln("M-72-20C-30-50 34-50 72-16M-60-54C-20-82 40-78 66-46", "#c75c14", 6))}</g>`;
  };

  /* A speech bubble. fit() sizes the box to its words once the fonts are in. tail: which person it points to. */
  const bubble = (id, lines, tail, bottom, from) => `<g class="bub" id="b-${id}" data-x="${tail}" data-y="${bottom}"><path fill="#fff"/><text text-anchor="middle" x="1060" font-size="46">${lines.map((t, i) => `<tspan x="1060" y="${bottom - 34 - (lines.length - 1 - i) * 56}"${from !== undefined && i >= from ? ' class="end"' : ""}>${t}</tspan>`).join("")}</text></g>`;
  const BUBS = (l) => { const T = SAY[l]; return [
    ["ask", T.ask, 1160, 396, 1.05, 1.65], ["soon", T.soon, 945, 410, 1.72, 2.12], ["how", T.how, 1160, 396, 2.18, 2.85], ["think", T.think, 980, 474, 3.25, 4.15],
    ["line", T.line, 1060, 404, 4.75, 5.12], ["full", [...T.line, ...T.end], 1060, 404, 5.12, 6.2, 2], ["line2", T.line, 945, 378, 6.98, 7.22], ["full2", [...T.line, ...T.end], 945, 378, 7.22, 7.88, 2], ["tag1", T.tag.slice(0, 1), 945, 378, 7.94, 8.16], ["tag", T.tag, 945, 378, 8.16, 8.6, 1]]; };

  const cap = (a, b, body, cls = "") => `<div class="cap ${cls}" data-a="${a}" data-b="${b}">${body}</div>`;
  /* to and go: where the one button leads, and what it says. on: for somebody who has already started, [link, words] of their place. */
  const html = (lang, to, go, on = null) => { const resume = on ? `<p class="resume">Been here before? <a href="${on[0]}">${on[1]}</a></p>` : ""; return `<div class="film" id="film"><div class="reel" id="reel">
      <svg class="scene" id="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A drawn story: a wedding, a ride home, a bedroom at night, the wedding again, and an empty stage with a microphone">${wedding()}${street()}${bedroom()}${stage()}<g${lang === "mr" ? ' lang="mr"' : ""}>${BUBS(lang).map((b) => bubble(b[0], b[1], b[2], b[3], b[6])).join("")}</g></svg>
      ${cap(-1, 0.72, `<h1 tabindex="-1">You had the perfect reply. <span class="end beat">It came three hours late.</span></h1><button class="cue" data-scene="next">See how it happened</button>${on ? `<p class="resume"><a href="${on[0]}">${on[1]}</a></p>` : ""}`, "first")}
      ${CAPS.map(([a, b, t, more, when]) => cap(a, b, `<p>${t}${more ? ` <span class="beat" data-when="${when}">${more}</span>` : ""}</p>`)).join("")}
      ${cap(9, 99, `<h2>You can learn to do that</h2><p>That reply wasn't luck. There's <b>a technique</b> behind it: <b>seven small questions</b>.</p><p>Answer them about anything that annoys you, and you can build a joke of your own.</p><a class="btn go" href="${to}">${go}</a><p class="fine">It's free, and you don't need an account.</p>${resume}`, "last")}
      <div class="clock" id="clock" aria-hidden="true"><svg viewBox="-30 -30 60 60"><circle r="27" fill="#fff" stroke="#3a2530" stroke-width="4"/><path id="hh" d="M0 3V-13" stroke="#3a2530" stroke-width="5" stroke-linecap="round"/><path id="mm" d="M0 4V-20" stroke="#b0245c" stroke-width="3.5" stroke-linecap="round"/></svg><div><b id="digits">8:04 pm</b><small id="place">at the wedding</small></div></div>
      <div class="acts" id="acts"><button class="skip" data-scene="end">Skip</button><button data-scene="back">Back</button><button class="next" data-scene="next">Next</button></div>
      <div class="bars" id="bars" aria-hidden="true">${STORY.slice(1, -1).map(() => "<i></i>").join("")}</div><p class="hear" id="hear" role="status"></p>
    </div></div>`; };

  /* ---------- running it ---------- */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (K, q) => { if (q <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (q < K[i][0]) { const [a, x] = K[i - 1], [b, y] = K[i]; return x + (y - x) * (q - a) / (b - a); } return K[K.length - 1][1]; };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const tint = (q, k) => { let i = SKY.findIndex((s) => q < s[0]); if (i === 0) return SKY[0][k]; if (i < 0) return SKY[SKY.length - 1][k]; const A = hex(SKY[i - 1][k]), B = hex(SKY[i][k]), t = (q - SKY[i - 1][0]) / (SKY[i][0] - SKY[i - 1][0]); return `rgb(${A.map((x, j) => Math.round(x + (B[j] - x) * t))})`; };
  const inside = (q, a, b, f = .12) => clamp((q - a) / f + .5) * clamp((b - q) / f + .5);
  const clock = (m) => { const t = Math.round(m); return `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, "0")} pm`; };
  /* Everyone's face at each moment. */
  const moods = (q) => {
    const M = { you: "calm", aunty: "calm", uncle: "calm", girl: "calm", ajoba: "calm", rider: "think", sleeper: q > 5.12 ? "laugh" : q > 4.7 ? "calm" : "think" };
    if (q > 1 && q < 1.7) Object.assign(M, { you: "oops", aunty: "ask", uncle: "watch", girl: "watch", ajoba: "watch" });
    else if (q >= 1.7 && q < 3) Object.assign(M, { you: q > 2.15 ? "oops" : "ask", aunty: q > 2.15 ? "ask" : "flat", uncle: "flat", girl: "flat", ajoba: "flat" });
    else if (q > 6.8 && q <= 7.22) Object.assign(M, { you: "ask", aunty: "watch", uncle: "watch", girl: "watch", ajoba: "watch" });
    else if (q > 7.22 && q < 8.9) Object.assign(M, { you: q > 7.9 && q < 8.15 ? "ask" : "calm", aunty: "laugh", uncle: "laugh", girl: "laugh", ajoba: "laugh" });
    return M;
  };

  let stop = () => {}, part = 0, beat = 0;
  /* keep: stay at the same moment (the language changed). */
  function start(keep) {
    stop(); const $ = (s) => document.getElementById(s), film = $("film"), reel = $("reel"), svg = $("scene"); if (!film) return;
    let q = 0, raf = 0, hold = 0, finish = null, settled = -1e9; const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, B = BUBS("en"), caps = [...film.querySelectorAll(".cap")], groups = Object.keys(SCENES).map((k) => [$("s-" + k), SCENES[k]]);
    const fit = () => film.isConnected && B.forEach(([id]) => { const g = $("b-" + id), t = g.lastElementChild.getBBox(), x = +g.dataset.x, y = +g.dataset.y, l = Math.min(t.x - 40, x - 70), r = Math.max(t.x + t.width + 40, x + 70), T = t.y - 22; g.firstElementChild.setAttribute("d", `M${l + 34} ${T}H${r - 34}Q${r} ${T} ${r} ${T + 34}V${y - 34}Q${r} ${y} ${r - 34} ${y}H${x + 24}L${x} ${y + 40} ${x - 24} ${y}H${l + 34}Q${l} ${y} ${l} ${y - 34}V${T + 34}Q${l} ${T} ${l + 34} ${T}Z`); });
    const show = (e, o) => { e.style.opacity = o; e.style.visibility = o > .01 ? "visible" : "hidden"; };
    const paint = () => {
      reel.style.background = `linear-gradient(${tint(q, 1)},${tint(q, 2)})`;
      groups.forEach(([g, R]) => { const o = Math.max(...R.map(([a, b]) => clamp((q - a) / .13) * clamp((b - q) / .13))); g.style.opacity = o; g.style.display = o > .01 ? "" : "none"; });
      B.forEach((b) => show($("b-" + b[0]), inside(q, b[4], b[5], .06)));
      film.querySelectorAll("[data-when]").forEach((e) => { e.style.opacity = clamp((q - e.dataset.when) / .08 + .5); });
      caps.forEach((c) => { const a = +c.dataset.a, b = +c.dataset.b, o = inside(q, a, b, .14); show(c, o); c.style.pointerEvents = o > .9 ? "auto" : "none"; c.style.transform = calm ? "" : `translateY(${(1 - o) * (q < (a + Math.min(b, 20)) / 2 ? 26 : -26)}px)`; });
      const m = mix(TIME, q), far = Math.max(0, m - 480);
      $("digits").textContent = clock(m); $("place").textContent = PLACE.filter((p) => q >= p[0]).pop()?.[1] || PLACE[0][1]; $("hh").setAttribute("transform", `rotate(${m / 2})`); $("mm").setAttribute("transform", `rotate(${m * 6})`);
      show($("clock"), inside(q, .8, 8.65)); show($("acts"), inside(q, .8, 8.8)); show($("bars"), inside(q, .8, 8.8));
      $("far").setAttribute("transform", `translate(${-far * 6} 0)`); $("near").setAttribute("transform", `translate(${-far * 17} 0)`); $("lamps").setAttribute("transform", `translate(${-far * 30} 0)`);
      ["w1", "w2"].forEach((w) => $(w).setAttribute("transform", `rotate(${far * 38 % 360})`));
      const M = moods(q); for (const k in M) if ($(k).dataset.mood !== M[k]) $(k).dataset.mood = M[k];
      reel.classList.toggle("party", q > 7.22 && q < 8.8); reel.classList.toggle("fun", q > 5.12 && q < 6.3);
    };
    /* Move to a moment. A longer way takes longer; a very long one (Skip) jumps. */
    const run = (to, then) => {
      cancelAnimationFrame(raf); const from = q, d = Math.abs(to - from), ms = clamp(d * 800, 380, 1100); let t0 = 0;
      finish = () => { cancelAnimationFrame(raf); finish = null; q = to; paint(); settled = to ? performance.now() : -1e9; then?.(); };
      if (calm || d > 3 || d < .001) return finish();
      const tick = (t) => { if (!film.isConnected) return stop(); t0 ||= t; const k = clamp((t - t0) / ms); q = from + (to - from) * (k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k)); paint(); if (k < 1) raf = requestAnimationFrame(tick); else finish(); };
      raf = requestAnimationFrame(tick);
    };
    const last = STORY.length - 1;
    const tell = (i, j = 0) => {
      clearTimeout(hold); part = i; beat = j; const at = STORY[i][j], held = $("acts").contains(document.activeElement) || document.activeElement?.classList.contains("cue");
      document.body.classList.toggle("telling", i < last); [...$("bars").children].forEach((b, k) => b.classList.toggle("on", k < i));
      const B2 = BUBS(document.querySelector("#scene [lang=mr]") ? "mr" : "en").find((b) => at > b[4] && at < b[5]), C = CAPS.find((c) => at > c[0] && at < c[1]);
      $("hear").textContent = i && i < last ? [B2 && B2[1].join(" "), C && (C[4] < at ? C[2] + " " + C[3] : C[2])].filter(Boolean).join(" ") : "";
      run(at, () => { if (j < STORY[i].length - 1) hold = setTimeout(() => tell(i, j + 1), PAUSE); else if (held) film.querySelector(i === last ? ".last .btn" : i ? ".next" : ".cue").focus({ preventScroll: true }); });
    };
    /* Nothing is ever skipped. A tap while a moment is still arriving brings it at once, and a moment stays a little before the next one can start.
       A tap during the pause brings the punchline at once. */
    const go = (to, stay = 350) => {
      if (typeof to === "number") { clearTimeout(hold); cancelAnimationFrame(raf); finish = null; q = to; return paint(); } /* for the tests */
      if (to === "end") return tell(last);
      if (to === "back") return part && tell(part - 1, STORY[part - 1].length - 1);
      if (finish) return stay > 350 ? undefined : finish();
      if (performance.now() - settled < stay) return;
      if (part < last) beat < STORY[part].length - 1 ? tell(part, beat + 1) : tell(part + 1);
    };
    /* On a phone the words sit above the picture, so the picture shows only the middle of the scene, as wide as the screen allows. */
    const size = () => { const r = svg.getBoundingClientRect(); if (!r.height) return; const t = innerWidth / innerHeight < 1.18, w = clamp(860 * r.width / r.height, 676, 1600); svg.setAttribute("viewBox", t ? `${Math.min(1060 - w / 2, 1600 - w)} 40 ${w} 860` : "0 0 1600 900"); svg.setAttribute("preserveAspectRatio", !t && innerWidth / innerHeight > 16 / 9 ? "xMidYMax meet" : "xMidYMax slice"); };
    let x0 = 0, y0 = 0, two = false, wheel = -1e9, sum = 0, used = false;
    const down = (e) => { two = e.touches.length > 1; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; };
    const up = (e) => { if (two) return; const x = e.changedTouches[0].clientX - x0, y = e.changedTouches[0].clientY - y0; if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) go(x < 0 ? "next" : "back"); else if (Math.abs(y) > 45 && part < last) go(y < 0 ? "next" : "back"); };
    /* One roll of the wheel, or one push on a touchpad, moves one moment, however long it glides on. Rolling without a stop moves on every two seconds. */
    const roll = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || (part === last && (e.deltaY > 0 || scrollY > 0))) return;
      const t = performance.now(); if (t - wheel > 320 || (used && !finish && t - settled > 2000 && Math.abs(e.deltaY) >= 30)) { sum = 0; used = false; } wheel = t;
      if (used) return; sum += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1); if (Math.abs(sum) < 24) return;
      used = true; go(sum > 0 ? "next" : "back", 700);
    };
    const tap = (e) => { if (part < last && !e.target.closest("button,a")) go(part && e.clientX < innerWidth * .3 ? "back" : "next"); };
    const key = (e) => { if (document.querySelector("dialog[open]") || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.(".menu,input,textarea")) return; const k = { ArrowRight: "next", ArrowLeft: "back", ...(part < last && { ArrowDown: "next", PageDown: "next", ArrowUp: "back", PageUp: "back" }) }[e.key]; if (k) { e.preventDefault(); if (!e.repeat) go(k); } };
    /* One switch turns every listener off, so starting again never makes one swipe count twice. */
    const off = new AbortController(), signal = off.signal;
    reel.addEventListener("touchstart", down, { passive: true, signal }); reel.addEventListener("touchend", up, { signal }); reel.addEventListener("wheel", roll, { passive: true, signal }); reel.addEventListener("click", tap, { signal });
    addEventListener("keydown", key, { signal }); addEventListener("resize", size, { signal });
    stop = () => { off.abort(); clearTimeout(hold); cancelAnimationFrame(raf); stop = () => {}; FILM.go = () => {}; };
    if (!keep) part = beat = 0; q = STORY[part][beat]; FILM.go = go; size(); paint(); tell(part, beat); fit(); document.fonts?.load('46px Kalam', "aअ").then(fit, () => {}); document.fonts?.ready.then(fit);
  }

  /* The aunty at the end of each chapter: she starts unimpressed and ends up laughing. [face, what happened] for chapters 1 to 17. */
  const WON = [, ["flat", "Aunty isn't impressed yet."], ["watch", "Aunty is now looking at you."], ["watch", "Aunty raised one eyebrow."], ["watch", "Aunty has stopped eating to listen."], ["calm", "Aunty nearly smiled."], ["calm", "That was a smile. She says it wasn't."],
    ["calm", "Aunty has moved one chair closer."], ["ask", "Aunty has told uncle to be quiet."], ["laugh", "Aunty laughed, and blamed her tea."], ["laugh", "Aunty is laughing before you finish."], ["laugh", "Aunty teased you, and you made her laugh."], ["laugh", "Aunty has called her sister over to listen."], ["laugh", "Aunty has no more questions."],
    ["laugh", "Aunty says you're just like her at your age."], ["laugh", "Aunty is doing an impression of you."], ["laugh", "Aunty has suggested a better ending."], ["laugh", "Aunty wants you at the next wedding too."]];
  const won = (n) => `<figure class="won"><svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="196" fill="#ffd9c4"/><clipPath id="wonclip"><path d="M4 200V-40H396V200A196 196 0 0 1 4 200Z"/></clipPath><g clip-path="url(#wonclip)">${P.aunty(200, 190, 1.02).replace('data-mood="calm"', `data-mood="${WON[n][0]}"`)}</g></svg><figcaption><b>Chapter ${n} done.</b> ${WON[n][1]}</figcaption></figure>`;

  return { WON, won, SAY, CAPS, SCENES, TIME, END, BUBS, moods, clock, mix, html, start, leave: () => stop(), STORY, go: () => {} };
})();
