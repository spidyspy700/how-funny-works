/* The drawings, by name. PIC.name(step) returns the inside of an 800 x 400 drawing. */
const PIC = {};
{
const el = (x, y, rx, ry, f, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" opacity="${o}"/>`;
const bx = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const ln = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const sh = (d, f, o = 1) => `<path d="${d}" fill="${f}" opacity="${o}"/>`;
const at = (x, y, s, b, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${b}</g>`;
const tx = (x, y, t, size, f, more = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" text-anchor="middle" font-family="Anek Latin,Anek Devanagari,sans-serif" font-weight="700" ${more}>${t}</text>`;
const HAIR = { short: "M-23-164C-29-207 29-207 23-164 14-179-14-179-23-164Z", bun: "M-23-160C-30-208 30-208 23-160 15-181-15-181-23-160Z", bald: "M-23-160C-25-170-22-176-18-178-19-170-19-164-20-158ZM23-160C25-170 22-176 18-178 19-170 19-164 20-158Z" };
const MOUTH = { smile: "M-9-151C-5-144 5-144 9-151", flat: "M-8-149H8", sad: "M-8-146C-4-152 4-152 8-146", open: "", big: "M-10-153H10C8-139-8-139-10-153Z" };
/* feet at 0,0; about 190 tall */
function man(o) {
  const skin = o.skin || "#bd7c53", shirt = o.shirt || "#e0692b", pants = o.pants || "#3f5468", hc = o.hc || "#2a2220", m = o.mood || "smile", shoe = o.shoe || "#2b2b2e";
  const pose = {
    stand: [ln("M-11-62-12-8", pants, 19) + ln("M11-62 12-8", pants, 19), ln("M-27-122-36-72", skin, 12), ln("M27-122 36-72", skin, 12)],
    one: [ln("M-11-62-12-8", pants, 19) + ln("M11-62 12-8", pants, 19), ln("M-27-122-36-72", skin, 12), ""],
    run: [ln("M-6-62-20-34-50-38", pants, 18) + ln("M6-62 30-40 22-8", pants, 18), ln("M-22-120-46-96-34-74", skin, 12), ln("M22-120 44-96 62-114", skin, 12)],
    up: [ln("M-11-62-12-8", pants, 19) + ln("M11-62 12-8", pants, 19), ln("M-27-122-48-160-40-200", skin, 12), ln("M27-122 48-160 40-200", skin, 12)],
    point: [ln("M-11-62-12-8", pants, 19) + ln("M11-62 12-8", pants, 19), ln("M-27-122-36-72", skin, 12), ln("M27-122 74-116", skin, 12)],
    talk: [ln("M-11-62-12-8", pants, 19) + ln("M11-62 12-8", pants, 19), ln("M-27-122-34-92-14-108", skin, 12), ln("M27-122 58-118 72-142", skin, 12)],
  }[o.pose || "stand"];
  const feet = o.pose === "run" ? el(-56, -42, 8, 13, shoe) + el(29, -4, 14, 7, shoe) : el(-15, -4, 14, 7, shoe) + el(15, -4, 14, 7, shoe);
  const eye = m === "bored" ? ln("M-13-164H-5M5-164H13", "#2a2220", 3) : el(-9, -164, m === "open" ? 4 : 3, m === "open" ? 4.5 : 3, "#2a2220") + el(9, -164, m === "open" ? 4 : 3, m === "open" ? 4.5 : 3, "#2a2220");
  return pose[0] + feet + pose[1] + sh("M-27-118C-27-134-14-136 0-136S27-134 27-118V-54H-27Z", shirt) + sh("M4-136C16-136 27-134 27-118V-54H10C16-86 14-116 4-136Z", "#000", .13) + pose[2]
    + bx(-8, -146, 16, 14, skin) + el(0, -166, 23, 26, skin) + sh(HAIR[o.hair || "short"], hc) + (o.hair === "bun" ? el(-4, -196, 11, 10, hc) : "") + eye
    + (m === "angry" ? ln("M-16-174-5-169M16-174 5-169", "#2a2220", 3) : "") + (m === "open" ? el(0, -149, 6, 7, "#5a2620") : m === "big" ? sh(MOUTH.big, "#5a2620") : ln(MOUTH[m === "bored" ? "flat" : m === "angry" ? "sad" : m] || MOUTH.flat, "#2a2220", 3))
    + (o.tash ? ln("M-10-155C-5-159 5-159 10-155", hc, 5) : "") + (o.extra || "");
}
const sun = el(640, 80, 34, 34, "#fff3cf");
const tree = (x, y, s) => at(x, y, s, bx(-7, -70, 14, 70, "#7a5636") + el(0, -100, 52, 46, "#4f8a56") + el(16, -88, 34, 32, "#3c7146"));

/* the comb: 0 on stage, used as a microphone; 1 in the hair */
const comb = (word) => bx(-46, -16, 92, 17, "#c9521a", 6) + Array.from({ length: 10 }, (_, i) => bx(-44 + i * 9.2, -2, 5, 25, "#c9521a", 2.5)).join("") + tx(0, -3, word, 13, "#fff");
PIC.comb = (s) => {
  const head = (mood, extra) => at(400, 500, 2.05, man({ mood, shirt: "#3f7f8a", extra, pose: "one" }));
  if (!s) return bx(0, 0, 800, 400, "#6b2432") + Array.from({ length: 10 }, (_, i) => bx(i * 80, 0, 40, 400, "#7c2c3c")).join("") + sh("M400-40 640 400H160Z", "#fff3cf", .16) + el(400, 420, 330, 60, "#3a141c", .55)
    + head("big", ln("M27-116 60-104 46-134", "#bd7c53", 12) + `<g transform="translate(37 -144) rotate(-62) scale(.62)">${comb("funny")}</g>` + el(46, -134, 8, 8, "#bd7c53"));
  return bx(0, 0, 800, 400, "#cfe3df") + bx(238, 26, 324, 330, "#a87a48", 18) + bx(254, 42, 292, 298, "#eaf3f1", 10) + sh("M280 330 470 50H520L330 330Z", "#fff", .5)
    + head("open", sh("M-24-162C-44-168-38-190-46-200-30-198-34-216-22-222-14-212-8-230 2-226 8-216 20-230 26-220 26-210 42-212 40-200 34-188 44-176 24-162 14-180-14-180-24-162Z", "#2a2220") + ln("M-32-196C-22-206-16-190-24-188M-8-214C2-220 8-204-2-202M16-208C28-212 30-196 20-196M-14-198C-4-206 4-192-6-188", "#6a5a52", 2.5)
      + ln("M27-116 64-150 44-206", "#bd7c53", 12) + `<g transform="translate(14 -219) rotate(9) scale(.74)">${comb("फणी")}</g>` + el(43, -210, 8, 8, "#bd7c53"));
};

/* asking the manager for some space */
PIC.boss = () => bx(0, 0, 800, 400, "#cfdedd") + bx(0, 316, 800, 84, "#a9b9b6") + bx(70, 56, 170, 112, "#9fd0d6", 6) + bx(151, 56, 8, 112, "#fff") + bx(70, 108, 170, 6, "#fff")
  + bx(612, 70, 120, 78, "#fff8e6", 4) + ln("M630 128 656 106 680 116 716 88", "#b5473c", 5)
  + at(590, 372, 1.3, man({ shirt: "#4d86a8", hc: "#6a5a52", mood: "flat", tash: 1 })) + bx(470, 268, 250, 16, "#9a5f3a", 5) + bx(484, 284, 222, 92, "#b27748") + bx(500, 246, 62, 22, "#fff", 2) + bx(504, 240, 62, 22, "#e9f3f4", 2) + ln("M682 268V240M676 240H692", "#33302f", 4)
  + at(300, 380, 1.3, man({ shirt: "#e0692b", mood: "open", pose: "talk" }));

/* हवा: a man the whole village admires, and then the air he sells */
PIC.hawa = (s) => {
  const hero = (mood, pose) => man({ shirt: "#f4f1ea", pants: "#f4f1ea", mood, tash: 1, pose, extra: el(-9, -166, 8, 6, "#2a2220") + el(9, -166, 8, 6, "#2a2220") + ln("M-2-166H2", "#2a2220", 3) });
  const tyre = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#33302f" stroke-width="${r * .36}"/><circle cx="${x}" cy="${y}" r="${r * .66}" fill="none" stroke="#b9bdc0" stroke-width="4"/>`;
  if (!s) return bx(0, 0, 800, 400, "#cfe5df") + sun + tree(90, 330, 1.25) + tree(730, 330, 1) + bx(0, 326, 800, 74, "#dcb77f")
    + at(180, 366, 1.05, man({ shirt: "#4d86a8", mood: "big", pose: "up" })) + at(285, 380, 1.05, man({ shirt: "#c9a23c", hair: "bun", skin: "#a86a45", mood: "smile" })) + at(520, 380, 1.05, man({ shirt: "#5f8a4a", mood: "smile", skin: "#a86a45" })) + at(630, 366, 1.05, man({ shirt: "#8a5a83", hair: "bun", mood: "big", pose: "up" })) + at(402, 384, 1.35, hero("smile", "stand"));
  return bx(0, 0, 800, 400, "#cfe5df") + tree(735, 330, 1) + bx(0, 326, 800, 74, "#dcb77f") + bx(90, 78, 400, 250, "#b98a55") + bx(110, 130, 360, 198, "#5b4a3f") + bx(74, 62, 432, 58, "#b5473c", 6) + tx(290, 102, "पंक्चर", 34, "#fff8e6")
    + tyre(170, 190, 34) + tyre(250, 190, 34) + tyre(170, 284, 38) + tyre(612, 322, 46) + at(400, 384, 1.35, hero("flat", "point")) + bx(508, 238, 14, 128, "#c8452f", 4) + bx(486, 226, 58, 12, "#33302f", 5) + bx(494, 362, 42, 10, "#33302f", 4) + ln("M520 352C548 376 560 344 578 352", "#33302f", 5);
};

/* two friends sending each other messages */
PIC.chat = (s) => {
  const says = (x, y, w, c, left) => bx(x, y, w, 62, c, 16) + `<path d="M${left ? x + 22 : x + w - 22} ${y + 58}l${left ? -14 : 14} 24 ${left ? 34 : -34} -24z" fill="${c}"/>` + bx(x + 20, y + 18, w - 40, 8, "#8aa0ad", 4) + bx(x + 20, y + 36, (w - 40) * .6, 8, "#8aa0ad", 4), phone = (x, y) => bx(x, y, 20, 34, "#2f3a44", 4);
  return bx(0, 0, 800, 400, "#d6e4e8") + bx(0, 330, 800, 70, "#c3b299") + says(250, 112, 180, "#fff", 1) + says(376, 206, 170, "#e6f0d8", 0)
    + at(170, 388, 1.35, man({ shirt: "#c4703f", mood: s ? "big" : "smile", pose: "point" })) + phone(236, 206) + at(640, 388, 1.35, man({ shirt: "#4d86a8", hair: "bun", skin: "#a86a45", mood: "smile" }));
};

/* chapter 14: a phone that says it's fine, and an uncle who says the same */
PIC.alike = () => bx(0, 0, 800, 400, "#dcebe3") + bx(0, 330, 800, 70, "#b9d3c4")
  + bx(170, 74, 150, 262, "#3f3560", 24) + bx(182, 96, 126, 214, "#f4f0ff", 12) + bx(207, 176, 70, 38, "#fff", 8) + bx(277, 187, 8, 16, "#b5473c", 3) + bx(212, 181, 15, 28, "#b5473c", 4) + ln("M222 250Q232 257 242 250M250 250Q260 257 270 250", "#3f3560", 5)
  + ln("M384 196H426M384 220H426", "#4d7c66", 9)
  + bx(486, 216, 18, 170, "#9a5f3a", 6) + bx(486, 306, 140, 16, "#9a5f3a", 6) + bx(606, 310, 14, 76, "#9a5f3a", 5)
  + at(560, 388, 1.3, man({ shirt: "#f3a328", hc: "#6a5a52", mood: "bored", tash: 1 }))
  + `<g fill="#4d7c66" font-weight="700" font-family="sans-serif"><text x="618" y="150" font-size="30">z</text><text x="642" y="122" font-size="38">z</text><text x="672" y="88" font-size="48">z</text></g>`;
/* chapter 15: one person telling it, in two places: first the father, then the son */
PIC.act = (s) => bx(0, 0, 800, 400, "#e3e4f6") + bx(0, 330, 800, 70, "#bfc1e2")
  + (s ? `<g opacity="${s === 3 ? .45 : 1}">` + at(250, 388, 1.35, man({ shirt: "#e0692b", mood: "open", pose: s === 1 ? "stand" : "talk" })) + (s > 1 ? bx(330, 176, 24, 46, "#3f3560", 6) : "") + "</g>" : "")
  + (s === 0 || s === 3 ? at(s ? 560 : 400, 388, 1.35, man({ shirt: "#e0692b", mood: s ? "smile" : "flat" })) : "")
  + (s === 3 ? ln("M372 366Q405 344 440 366M440 366l-17-2M440 366l-7-15", "#6163a8", 6) : "");
/* chapter 16: the same joke, crossed out until one version works */
PIC.fix = (s) => bx(0, 0, 800, 400, "#efe2ea") + `<g transform="rotate(-3 400 210)">` + bx(214, 46, 372, 330, "#fff", 10)
  + [0, 1, 2].map((i) => (i > s && s < 3 ? "" : bx(252, 100 + i * 84, i === 2 ? 170 : 250 - i * 30, 12, i === 2 && s === 3 ? "#4c7d4a" : "#a79aa6", 6) + (i < 2 && s > i ? ln(`M244 ${113 + i * 84}L${512 - i * 30} ${99 + i * 84}`, "#b5473c", 6) : ""))).join("")
  + (s === 3 ? ln("M470 268l20 22 42-52", "#4c7d4a", 13) : "") + "</g>"
  + `<g transform="translate(628 250) rotate(28)">` + bx(-13, -112, 26, 146, "#f3a328", 4) + bx(-13, -124, 26, 18, "#e58088", 5) + sh("M-13 34H13L0 66Z", "#e9c9a0") + sh("M-5 54H5L0 66Z", "#33222b") + "</g>";
/* chapter 17: three jokes, and the thread that joins the last one to the middle one */
PIC.minute = (s) => bx(0, 0, 800, 400, "#f7ead2") + bx(0, 340, 800, 60, "#e2cb9f")
  + [0, 1, 2].map((i) => `<g opacity="${i > s ? .35 : 1}">` + bx(96 + i * 214, 150, 180, 170, "#fff", 14) + "</g>").join("")
  + sh("M186 188L228 270H144Z", "#d98a2e") + ln("M170 246l8 8M190 226l8 8", "#a8621b", 5)
  + (s > 0 ? ln("M378 268C360 262 366 240 362 224C358 184 420 176 424 214C426 240 402 240 402 258C402 280 384 284 376 274M382 222C384 204 404 204 404 220", "#c07a4c", 9) : "")
  + (s > 1 ? bx(574, 194, 80, 82, "#3f3560", 10) + el(614, 234, 22, 26, "#e9b98d") + ln("M614 140C600 70 430 70 404 138M404 138l2-24M404 138l22-10", "#b0245c", 7) : "");
/* a rude remark, and somebody who stays calm */
PIC.taunt = (s) => bx(0, 0, 800, 400, "#f0ddd2") + bx(0, 330, 800, 70, "#cfa88f")
  + `<path d="M262 96H452L446 116 460 134 446 150 452 172H318L276 204 284 172H262L268 150 254 134 268 116Z" fill="#fff"/>` + bx(288, 118, 136, 9, "#b5473c", 4) + bx(288, 140, 84, 9, "#b5473c", 4)
  + (s ? bx(372, 214, 170, 58, "#e6f0d8", 16) + `<path d="M512 266l24 24-40-20z" fill="#e6f0d8"/>` + bx(392, 230, 128, 8, "#6d8a5a", 4) + bx(392, 246, 76, 8, "#6d8a5a", 4) : "")
  + at(180, 388, 1.35, man({ shirt: "#8a5a83", hc: "#6a5a52", tash: 1, mood: s ? "open" : "flat", pose: "point" })) + at(628, 388, 1.35, man({ shirt: "#e0692b", mood: !s || s === 4 ? "flat" : "smile" }));

/* friends at a restaurant: all well, a crowd, someone going to wash his hands, his clean hands */
PIC.bother = (s) => {
  const room = bx(0, 0, 800, 400, "#f3dcc0") + bx(0, 316, 800, 84, "#c99a72") + bx(60, 50, 150, 96, "#9fd0d6", 6) + bx(131, 50, 8, 96, "#fff");
  if (s === 1) return bx(0, 0, 800, 400, "#cdd8d6") + Array.from({ length: 9 }, (_, i) => at(60 + i * 85, 330 + (i % 2) * 40, 1.15, `<g opacity=".55">${man({ skin: "#93a3a1", shirt: "#7f918f", pants: "#6f8180", hc: "#74868a", shoe: "#66777a", mood: "flat" })}</g>`)).join("");
  const table = bx(150, 262, 330, 16, "#9a5f3a", 6) + bx(170, 278, 14, 90, "#7a4a2c") + bx(446, 278, 14, 90, "#7a4a2c") + el(225, 256, 34, 8, "#fff") + el(390, 256, 34, 8, "#fff") + el(225, 252, 20, 6, "#e0a13c") + el(390, 252, 20, 6, "#b5543a");
  const left = man({ hair: "bun", shirt: "#4d86a8", mood: s ? "bored" : "big" }), mid = man({ shirt: "#5f8a4a", skin: "#a86a45", mood: s ? "flat" : "smile" });
  const bill = s ? `<g transform="rotate(-5 308 236)">${bx(288, 206, 42, 56, "#fff", 2) + ln("M296 220H322M296 232H322M296 244H312", "#8d8a84", 3)}</g>` : "";
  const sink = bx(676, 208, 90, 16, "#e9f3f4", 6) + sh("M686 222H756L742 256H700Z", "#d3e3e6") + ln("M744 208V176H716V188", "#8d9a9e", 8) + bx(690, 72, 66, 76, "#cfeaf0", 6);
  return room + at(215, 366, 1.05, left) + at(400, 366, 1.05, mid) + table + bill
    + (s ? sink + (s === 3 ? ln("M716 190V212", "#7fc0d4", 5) + el(694, 200, 6, 6, "#fff") + el(728, 196, 8, 8, "#fff") + el(742, 202, 5, 5, "#fff") : "") : "")
    + (s === 3 ? at(622, 372, 1.05, man({ shirt: "#e0692b", mood: "big", pose: "talk" })) : s === 2 ? at(570, 372, 1.05, man({ shirt: "#e0692b", mood: "smile", pose: "run" })) : at(600, 372, 1.05, man({ shirt: "#e0692b", mood: "smile", pose: "talk" })))
    + (s === 3 ? ln("M700 140 706 126M714 142 722 130M688 146 680 134", "#e8a33c", 4) : "");
};

/* talking about a neighbour: angry, lying, innocent, and then the music */
PIC.opposite = (s) => {
  const win = (x, y, on) => bx(x, y, 74, 58, on ? "#ffe6a3" : "#b9d3d2", 4) + bx(x + 34, y, 6, 58, "#fff");
  const note = (x, y, k) => at(x, y, k, el(0, 0, 9, 7, "#7d5a9a") + ln("M8-2V-34L26-28V-16", "#7d5a9a", 4));
  return bx(0, 0, 800, 400, "#cfe3df") + bx(420, 20, 340, 330, "#e3ad83") + bx(420, 20, 340, 14, "#c98d62") + [0, 1, 2].map((c) => win(450 + c * 102, 58, 1) + win(450 + c * 102, 150, 1)).join("") + bx(0, 346, 800, 54, "#a9b7ab")
    + (s === 3 ? bx(556, 164, 64, 40, "#33302f", 5) + el(573, 184, 12, 12, "#8d989c") + el(603, 184, 12, 12, "#8d989c") + note(532, 140, 1.1) + note(640, 146, 1.1) + note(500, 60, 1.3) + note(690, 70, 1.3) + note(430, 120, 1.2) : "")
    + el(150, 378, 50, 8, "#000", .16) + el(310, 378, 50, 8, "#000", .16)
    + at(150, 378, 1.35, man({ shirt: "#e0692b", mood: ["angry", "big", "smile", "smile"][s], pose: s === 0 ? "up" : "talk" }))
    + at(310, 378, 1.35, man({ shirt: "#4d86a8", hair: "bun", mood: ["bored", "flat", "smile", "big"][s] }), 1);
};

/* a station: goodbye, making sure, the missed train, everyone aboard */
PIC.station = (s) => {
  const win = (x, who) => bx(x, 122, 92, 74, "#e4f3f4", 8) + (who ? `<svg x="${x}" y="122" width="92" height="74" viewBox="0 0 92 74">${at(46, 158, .82, man(who))}</svg>` : "");
  const Mum = { hair: "bun", shirt: "#8a5a83" }, Dad = { shirt: "#5f8a4a", tash: 1, hc: "#8d8a84" }, Gran = { hair: "bun", hc: "#f0ece6", shirt: "#4d86a8" }, Me = { shirt: "#e0692b" };
  const inside = s === 3, train = s === 2 ? "" : bx(250, 76, 570, 210, "#3f7f8a", 14) + bx(250, 210, 570, 16, "#f3d58c") + win(384, inside && { ...Mum, mood: "big" }) + win(500, inside && { ...Dad, mood: "smile" }) + win(616, inside && { ...Gran, mood: "big" }) + bx(278, 112, 78, 174, "#2c626b", 6) + [330, 460, 600, 740].map((x) => el(x, 296, 20, 20, "#33302f")).join("");
  const fam = s === 3 ? "" : [[Mum, 90], [Dad, 178], [Gran, 266]].map(([p, x], i) => at(s === 2 ? x - 20 : x, 382, 1.05, man({ ...p, mood: s === 1 ? "flat" : s === 2 ? "open" : ["sad", "smile", "sad"][i], pose: s === 0 ? (i === 1 ? "talk" : "stand") : s === 1 && i === 1 ? "point" : "stand" }))).join("");
  const bag = (x) => bx(x, 326, 54, 54, "#b5473c", 6) + ln(`M${x + 16} 326V314H${x + 38}V326`, "#7a2f28", 5);
  const stall = bx(560, 230, 190, 150, "#c9935a", 6) + bx(550, 196, 210, 40, "#e8a33c", 6) + tx(655, 224, "वडापाव", 26, "#5a2620") + el(600, 256, 18, 10, "#e0b070") + el(640, 256, 18, 10, "#e0b070") + el(680, 256, 18, 10, "#e0b070");
  return bx(0, 0, 800, 400, "#d5e6ea") + bx(0, 24, 800, 22, "#8a9ba0") + bx(120, 40, 12, 260, "#8a9ba0") + bx(0, 288, 800, 18, "#8d8378") + train + bx(0, 312, 800, 88, "#d8c7ac") + bx(0, 312, 800, 8, "#f3d58c")
    + (s === 2 ? ln("M0 296H800", "#6d655c", 6) + stall : "") + fam
    + (s === 2 ? at(500, 384, 1.05, man({ ...Me, mood: "open", pose: "point" })) + bag(400) : s === 3 ? at(200, 384, 1.05, man({ ...Me, mood: "open", pose: "up" })) + bag(110) : at(440, 384, 1.05, man({ ...Me, mood: s ? "flat" : "smile", pose: s ? "stand" : "talk" })) + bag(480));
};

/* the biscuit */
PIC.plate = (s) => {
  const dots = [[-50, -24], [0, -24], [50, -24], [-50, 22], [0, 22], [50, 22]];
  const whole = bx(-88, -56, 176, 112, "#b97a38", 14) + bx(-84, -58, 168, 108, "#e0ab63", 12) + `<rect x="-70" y="-45" width="140" height="82" rx="8" fill="none" stroke="#c48a45" stroke-width="4"/>` + dots.map(([x, y]) => el(x, y, 5, 5, "#b97a38")).join("");
  const half = sh("M-88-44C-88-52-82-58-74-58H4L14-36-2-14 16 8 2 30 10 56H-74C-82 56-88 50-88 44Z", "#b97a38") + sh("M-84-46C-84-54-80-58-72-58H2L11-36-5-14 13 8-1 30 6 50H-72C-80 50-84 46-84 38Z", "#e0ab63") + ln("M-6-45H-70V37H-4", "#c48a45", 4) + el(-50, -24, 5, 5, "#b97a38") + el(-50, 22, 5, 5, "#b97a38") + el(-18, 22, 5, 5, "#b97a38");
  const crumbs = [[40, 10], [56, 34], [30, 44], [72, 8], [50, -20]].map(([x, y], i) => el(x, y, 5 - i % 3, 4, "#c48a45")).join("");
  const table = bx(0, 0, 800, 400, "#8fb7b0") + bx(0, 0, 800, 150, "#7ba59e") + bx(0, 150, 800, 250, "#b77f50") + ln("M0 220H800M0 300H800", "#a56f43", 4);
  const plate = el(0, 18, 190, 74, "#000", .16) + el(0, 0, 186, 74, "#f4f1ea") + el(0, -2, 140, 52, "#e2ddd2");
  if (s < 3) return table + at(400, 262, 1.15, plate) + `<g ${s ? "" : `filter="url(#blur)"`}>${at(s === 2 ? 428 : 400, 234, 1, s === 2 ? half + crumbs : whole)}</g>`;
  return table + at(250, 268, .92, plate) + at(270, 244, .85, half + crumbs)
    + el(570, 334, 120, 16, "#000", .2) + bx(480, 120, 180, 210, "#c8452f", 14) + bx(630, 120, 30, 210, "#a43523", 10) + bx(480, 190, 180, 64, "#f6e2b0") + tx(566, 233, "Biscuits", 34, "#a43523") + sh("M480 128 500 92H640L660 128Z", "#dd6a50")
    + at(566, 96, .8, `<g transform="rotate(90) scale(1 -1)">${half}</g>`) + sh("M480 128 500 100H640L660 128Z", "#dd6a50") + ln("M476 142H664", "#6fb35f", 9);
};

/* the train */
PIC.train = (s) => {
  const wag = (x, body, hot) => el(x, 336, 78, 7, "#000", .2) + bx(x - 74, 232, 148, 84, hot ? "#e0692b" : "#5c7d92", 8) + bx(x - 74, 296, 148, 20, hot ? "#b94f1a" : "#456275") + bx(x - 92, 300, 20, 8, "#33302f") + el(x - 42, 322, 18, 18, "#2b2b2e") + el(x - 42, 322, 7, 7, "#b9bdc0") + el(x + 42, 322, 18, 18, "#2b2b2e") + el(x + 42, 322, 7, 7, "#b9bdc0") + at(x, 234, 1, body);
  const suit = sh("M-44 0V-70C-44-84-26-90-14-94L0-60 14-94C26-90 44-84 44-70V0Z", "#3f4d63") + sh("M-14-94 0-40 14-94Z", "#fff") + sh("M-5-82H5L8-46 0-36-8-46Z", "#b5473c") + ln("M-14-94-20-56 0-26 20-56 14-94", "#2e394b", 4);
  const gift = bx(-42, -62, 84, 62, "#8a5a83") + bx(-48, -76, 96, 20, "#a26d9a", 3) + bx(-8, -76, 16, 76, "#f3d58c") + ln("M0-78C-30-112-46-86 0-78 46-86 30-112 0-78", "#f3d58c", 7);
  const tin = (x, h) => Array.from({ length: h }, (_, i) => bx(x - 17, -26 * (i + 1), 34, 24, i % 2 ? "#cfd6d8" : "#e3e8e9", 5)).join("") + ln(`M${x - 18}-4V${-26 * h - 4}H${x + 18}V-4`, "#8d989c", 4) + ln(`M${x - 8} ${-26 * h - 6}C${x - 8} ${-26 * h - 22} ${x + 8} ${-26 * h - 22} ${x + 8} ${-26 * h - 6}`, "#8d989c", 5);
  const tins = tin(-51, 3) + tin(-17, 4) + tin(17, 3) + tin(51, 4), W = [[tins, 1], [suit], [gift]], order = [[0, 1, 2], [1, 0, 2], [1, 2, 0]][s];
  return bx(0, 0, 800, 400, "#f3d9ae") + el(690, 90, 38, 38, "#fff3cf") + sh("M0 250 130 130 230 220 360 110 500 236 620 150 800 262V340H0Z", "#d9a878") + sh("M0 280C200 240 420 290 800 250V400H0Z", "#9bb37c") + bx(0, 338, 800, 62, "#7f9565") + bx(0, 340, 800, 6, "#6d6660") + Array.from({ length: 20 }, (_, i) => bx(i * 42, 346, 22, 8, "#7a5636")).join("")
    + el(108, 336, 92, 7, "#000", .2) + bx(40, 236, 96, 66, "#b5473c", 26) + bx(118, 190, 66, 126, "#b5473c", 6) + bx(110, 178, 82, 16, "#8e3329", 6) + bx(130, 206, 40, 38, "#cfeaf0", 4) + bx(58, 188, 24, 50, "#33302f") + bx(52, 180, 36, 12, "#33302f", 3) + bx(30, 300, 160, 16, "#8e3329") + sh("M34 300 8 330H40Z", "#33302f") + el(66, 320, 20, 20, "#2b2b2e") + el(66, 320, 7, 7, "#b9bdc0") + el(112, 320, 20, 20, "#2b2b2e") + el(112, 320, 7, 7, "#b9bdc0") + el(158, 320, 20, 20, "#2b2b2e") + el(158, 320, 7, 7, "#b9bdc0") + el(44, 262, 8, 8, "#ffe9a8") + el(84, 156, 20, 16, "#fff", .8) + el(116, 130, 28, 20, "#fff", .7) + el(164, 104, 36, 24, "#fff", .55)
    + order.map((w, i) => wag(296 + i * 186, W[w][0], W[w][1])).join("");
};

/* the pothole */
PIC.pothole = (s) => {
  const big = s === 1 ? 1.5 : 1;
  return bx(0, 0, 800, 400, "#cfe3e4") + bx(0, 40, 800, 190, "#b9d3d2") + bx(90, 20, 280, 214, "#d98f62") + bx(330, 20, 40, 214, "#bd7449") + [0, 1, 2].map((r) => [0, 1, 2].map((c) => bx(114 + c * 72, 42 + r * 62, 44, 38, "#f6e8cf", 3) + bx(110 + c * 72, 80 + r * 62, 52, 6, "#a8623a")).join("")).join("") + bx(470, 70, 240, 164, "#8fa9a0") + [0, 1, 2].map((c) => bx(496 + c * 70, 96, 46, 40, "#dfeceb", 3) + bx(496 + c * 70, 160, 46, 40, "#dfeceb", 3)).join("") + bx(0, 228, 800, 22, "#d8d2c5") + bx(0, 246, 800, 154, "#757b7b") + ln("M30 384H150M650 384H780", "#eef0ee", 7)
    + at(400, 324, big, sh("M-150 0C-140-34-60-46 10-42S150-28 152 4 80 44 0 42-156 34-150 0Z", "#4e5454") + sh("M-134 4C-120-22-54-32 8-30S130-18 134 8 70 36 2 34-140 30-134 4Z", s === 1 ? "#4a94a3" : "#7f6a50") + ln("M-80 6C-50-2-20 10 10 4M30 18C56 12 78 22 100 14", "#fff", 3))
    + (s === 1 ? at(148, 316, .92, man({ shirt: "#4d86a8", hair: "bun", hc: "#e8d7a2", extra: ln("M34-76 150-190", "#7a5636", 6) + ln("M150-190V-12", "#fff", 2) })) + at(676, 322, .92, man({ shirt: "#c9a23c", pants: "#6b5a48", extra: ln("M34-76 150-190", "#7a5636", 6) + ln("M150-190V-12", "#fff", 2) }), 1) + at(400, 300, 1, sh("M-34 0C-16-26 20-24 34-4L54-18V16L34 2C20 20-16 20-34 0Z", "#e0692b") + el(-18, -5, 3, 3, "#2a2220")) : "")
    + (s === 2 ? at(346, 328, 1.45, ln("M-26 0-14-52M-34-54 10-48", "#33302f", 8) + el(-10, -40, 9, 9, "#ffe9a8") + bx(-30, -4, 60, 14, "#7f6a50", 7)) + at(470, 330, 1.45, ln("M10 0 2-34M-20-36 24-32", "#b5473c", 8) + el(4, -26, 8, 8, "#ffe9a8") + bx(-24, -4, 56, 14, "#7f6a50", 7)) : "")
    + (s === 3 ? [-190, -70, 70, 190].map((x) => bx(396 + x, 250, 9, 86, "#c9a23c", 4) + el(400 + x, 248, 9, 9, "#e8c45c")).join("") + ln("M210 262C250 300 296 300 330 262M330 262C370 300 430 300 470 262M470 262C510 300 556 300 590 262", "#a83246", 9) + bx(300, 150, 200, 80, "#7a1f2c", 6) + `<rect x="308" y="158" width="184" height="64" rx="3" fill="none" stroke="#e8c45c" stroke-width="3"/>` + tx(400, 186, "Our pothole", 25, "#f6e2b0") + tx(400, 210, "Since 2009", 19, "#f6e2b0") + bx(394, 230, 12, 32, "#7a5636") : "");
};

/* the fan */
PIC.fan = (s) => s === 0
  ? bx(0, 0, 800, 400, "#3f4d63") + sh("M400-60 120 400H680Z", "#fff", .08) + Array.from({ length: 12 }, (_, i) => el(30 + i * 68, 372 - (i % 2) * 14, 44, 50, i % 2 ? "#2f3a4c" : "#35425a")).join("") + at(400, 384, 1.3, man({ pose: "up", shirt: "#e0692b", mood: "big", extra: "" })) + bx(292, 62, 216, 76, "#fff8e6", 6) + bx(292, 124, 216, 14, "#e8d9b4", 4) + tx(400, 112, "NO. 1 FAN", 38, "#b94f1a") + [[180, 120], [240, 60], [600, 90], [650, 160], [150, 210], [560, 40]].map(([x, y], i) => bx(x, y, 13, 13, ["#f3d58c", "#6fb3a8", "#e0692b"][i % 3], 2)).join("")
  : bx(0, 0, 800, 400, "#b9d3cf") + bx(0, 0, 800, 56, "#e6efec") + bx(0, 52, 800, 6, "#94b3ae") + el(400, 180, 250, 26, "#000", .07) + bx(393, 40, 14, 84, "#8a8f93") + el(400, 46, 26, 12, "#a9aeb2") + sh("M392 140C300 104 190 112 150 134 190 160 300 164 392 152Z", "#a8703f") + sh("M408 140C500 104 610 112 650 134 610 160 500 164 408 152Z", "#a8703f") + sh("M392 150C350 190 330 206 356 218 396 220 414 190 410 150Z", "#8a5a30") + el(400, 144, 44, 22, "#d8dcde") + el(400, 152, 30, 13, "#a9aeb2") + ln("M196 176C230 196 270 200 306 196M494 196C540 200 580 192 612 174", "#fff", 5)
    + bx(330, 262, 140, 92, "#f6f3ec", 10) + bx(330, 340, 140, 14, "#d9d4c8", 6) + el(400, 306, 32, 32, "#33302f") + ln("M400 306 418 284", "#e0692b", 7) + tx(352, 330, "1", 20, "#33302f") + tx(400, 268 + 4, "", 1, "#000") + tx(352, 294, "2", 20, "#33302f") + tx(448, 294, "3", 20, "#e0692b");

/* the shop */
PIC.shop = (s) => bx(0, 0, 800, 400, "#f0d3a8") + bx(0, 330, 800, 70, "#b9a58c") + bx(0, 326, 800, 8, "#9a886f") + bx(130, 40, 540, 290, "#2f7f86") + bx(640, 40, 30, 290, "#24666c") + bx(160, 140, 340, 176, "#e9f3ee", 4) + bx(520, 140, 110, 190, "#1f565b", 4) + bx(532, 152, 86, 120, "#a9d3d2", 3) + el(530, 244, 5, 5, "#e8c45c") + bx(150, 54, 490, 70, "#fff8e6", 6) + tx(395, 106, "सूट ५०%", 52, "#b5342a")
  + (s === 0
    ? at(250, 312, .98, man({ shirt: "#3f4d63", pants: "#3f4d63", skin: "#d9c7ae", hc: "#d9c7ae", mood: "flat", extra: sh("M-9-136 0-100 9-136Z", "#fff") + sh("M-3-130H3L5-106 0-100-5-106Z", "#b5342a") })) + bx(330, 170, 150, 100, "#b5342a", 8) + tx(405, 208, "₹4,000", 28, "#f3c9b8", `text-decoration="line-through"`) + tx(405, 250, "₹2,000", 38, "#fff") + bx(396, 270, 10, 46, "#7a5636")
    : at(250, 312, .98, ln("M-11-62-12-8M11-62 12-8", "#3f4d63", 21) + bx(-26, -72, 52, 22, "#3f4d63", 5) + bx(-26, -74, 52, 8, "#7a5636") + el(-15, -4, 14, 7, "#2b2b2e") + el(15, -4, 14, 7, "#2b2b2e") + `<path d="M-27-118C-27-134-14-136 0-136S27-134 27-118V-76H-27Z M-23-166a23 26 0 1 0 46 0a23 26 0 1 0-46 0" fill="none" stroke="#9aa9a5" stroke-width="3" stroke-dasharray="7 7"/>`) + at(410, 318, .98, man({ shirt: "#e0692b", mood: "open", pose: "talk" })))
  + el(250, 316, 50, 6, "#000", .15);

/* two worlds */
const ICON = [
  bx(-70, 40, 140, 12, "#c9935a") + ln("M-60 44V-46M60 44V-46", "#c9935a", 10) + sh("M-76-40C-40-84 40-84 76-40 50-52 30-34 0-50-30-34-50-52-76-40Z", "#b5342a") + ln("M-56-38C-40-4 40-4 56-38", "#e8a33c", 10) + el(-18, 14, 14, 16, "#bd7c53") + el(18, 14, 14, 16, "#a86a45") + sh("M-36 42C-34 24-2 24 0 42Z", "#fff") + sh("M0 42C2 24 34 24 36 42Z", "#b5342a"),
  ln("M-46 0H46", "#8d989c", 14) + bx(-70, -44, 24, 88, "#33302f", 8) + bx(46, -44, 24, 88, "#33302f", 8) + bx(-86, -28, 18, 56, "#e0692b", 7) + bx(68, -28, 18, 56, "#e0692b", 7),
  bx(-66, 6, 132, 14, "#c9935a", 4) + ln("M-50 20V52M50 20V52", "#a87442", 9) + el(-40, -34, 15, 17, "#bd7c53") + el(0, -40, 15, 17, "#a86a45") + el(40, -34, 15, 17, "#c98d66") + sh("M-62 6C-60-20-20-20-18 6Z", "#4d86a8") + sh("M-22 6C-20-26 20-26 22 6Z", "#5f8a4a") + sh("M18 6C20-20 60-20 62 6Z", "#8a5a83") + ln("M-54-62-46-52M54-62 46-52M0-72V-62", "#e0692b", 6),
  sh("M-84 8-6-12-30-64-14-66 28-20 66-28C82-30 88-14 70-8L30 4 4 56-12 58-6 10-50 22-66 34-76 32-70 16Z", "#4d86a8") + sh("M-6 10 70-8 30 4 4 56-12 58Z", "#386880"),
  at(0, 0, 1, `<g transform="rotate(40)">${bx(-13, -50, 26, 96, "#e0b070", 6) + bx(4, -50, 9, 96, "#c48a45", 4) + bx(-6, -84, 12, 38, "#33302f", 4)}</g>`) + el(48, 34, 18, 18, "#b5342a") + ln("M38 22C48 30 52 40 50 50", "#fff", 3),
  bx(-68, -52, 136, 90, "#33302f", 8) + bx(-59, -44, 118, 74, "#e9f3ee", 3) + bx(-40, -2, 80, 13, "#b9cfca", 6) + bx(-40, -2, 32, 13, "#e0692b", 6) + tx(0, -14, "23%", 22, "#33302f") + sh("M-82 38H82L70 54H-70Z", "#8d989c"),
];
PIC.worlds = (s) => {
  const [a, b] = s;
  return bx(0, 0, 400, 400, "#6fb3a8") + bx(400, 0, 400, 400, "#e8a33c") + sh("M400 0V400H0V0Z", "#000", .04) + el(228, 200, 126, 126, "#fff8e6") + el(572, 200, 126, 126, "#fff8e6") + at(228, 204, 1.12, ICON[a]) + at(572, 204, 1.12, ICON[3 + b])
    + sh("M400 96 418 158 468 118 444 176 512 176 450 202 500 246 440 232 446 298 404 246 366 304 368 236 302 252 352 206 290 180 356 174 334 120 384 158Z", "#b5342a") + sh("M400 138 411 178 444 158 428 192 466 200 428 210 446 236 412 224 404 262 392 226 362 244 376 210 336 200 374 190 358 160 390 178Z", "#fff8e6");
};

/* the stairs */
PIC.stairs = (s) => {
  const X = (i) => 76 + i * 148, Y = (i) => 366 - i * 38, who = { shirt: "#3f4d63", pants: "#3f4d63" };
  const pink = el(-15, -4, 15, 8, "#ef6fa2") + el(15, -4, 15, 8, "#ef6fa2") + el(-26, -4, 5, 5, "#fff2a8") + el(26, -4, 5, 5, "#fff2a8");
  const stairs = [0, 1, 2, 3, 4].map((i) => bx(i * 148 + (i ? 4 : 0), Y(i), 800 - i * 148, 400 - Y(i), ["#d8b58c", "#d3a374", "#cc8d5c", "#c37345", "#b5552f"][i]) + bx(i * 148 + (i ? 4 : 0), Y(i), 800 - i * 148, 7, "#fff", 0).replace("/>", ` opacity=".28"/>`)).join("");
  const x = s === 4 ? X(4) - 30 : s === 3 ? X(3) - 32 : X(s);
  return bx(0, 0, 800, 400, "#f6e3c6") + ln("M0 34C100 74 200 74 300 34 400 74 500 74 600 34 680 70 740 70 800 40", "#5f8a4a", 5) + Array.from({ length: 16 }, (_, i) => el(25 + i * 50, 42 + 24 * Math.abs(Math.sin((i * 50 + 25) / 300 * Math.PI)), 10, 10, i % 2 ? "#e8a33c" : "#d9622b")).join("") + stairs
    + (s === 1 ? [0, 1, 2].map((i) => el(X(1) - 58 + i * 16, Y(1) - 5, 7, 5, "#8d7a66")).join("") : "")
    + at(x, Y(s), .92, man({ ...who, shoe: s === 0 ? "#1f1c1b" : "#bd7c53", mood: ["big", "open", "sad", "open", "flat"][s], pose: s === 0 ? "talk" : "stand", extra: (s > 1 ? pink : "") + sh("M-9-136 0-104 9-136Z", "#fff") + sh("M-3-130H3L5-110 0-104-5-110Z", "#b5342a") }))
    + (s === 3 ? at(X(3) + 42, Y(3), .92, man({ hair: "bun", shirt: "#5f8a4a", pants: "#4a5b68", mood: "big" }), 1) : "")
    + (s === 4 ? at(X(4) + 62, Y(4), .92, man({ shirt: "#8a8f93", pants: "#5a6166", hc: "#c9c5bf", mood: "flat", tash: 1 }), 1) + at(X(4) + 20, Y(4), .5, man({ hair: "bun", shirt: "#ef6fa2", pants: "#ef6fa2", shoe: "#bd7c53", mood: "sad" })) : "");
};

/* the stage. 0 ready, 1 speaking, 2 waiting, 3 done */
PIC.stage = (s) => bx(0, 0, 800, 400, "#6b2432") + Array.from({ length: 10 }, (_, i) => bx(i * 80, 0, 40, 330, "#7c2c3b")).join("") + bx(0, 318, 800, 82, "#8a5a36") + bx(0, 318, 800, 8, "#a8734a") + sh("M330-10H470L620 372H180Z", "#ffe9b8", s === 2 ? .3 : .2) + el(400, 372, 220, 24, "#ffe9b8", .28) + el(400, 374, 60, 8, "#000", .3)
  + at(400, 374, 1.36, man({ shirt: "#e0692b", pants: "#33405a", mood: ["flat", "open", "flat", "smile"][s], pose: s === 1 ? "talk" : "stand" })) + ln("M470 374V196", "#c9ced1", 6) + ln("M448 376H492", "#c9ced1", 8) + ln("M470 196 446 180", "#c9ced1", 6) + el(440, 175, 13, 10, "#2b2b2e")
  + (s === 2 ? [0, 1, 2].map((i) => el(560 + i * 34, 150, 11, 11, "#fff8e6")).join("") : "");

/* The lesson's two jokes, each as two pictures. 0: what people assume, 1: what it turns out to be. */
PIC.duo = ([l, s]) => {
  const stick = (c) => ln("M68-168 84-10", "#a9743f", 6) + sh("M62-14H104L112 4H56Z", c);
  if (l === "mr") {
    const wall = bx(0, 0, 800, 400, "#f3dcc0") + bx(0, 316, 800, 84, "#c99a72") + bx(60, 50, 150, 96, "#9fd0d6", 6) + bx(131, 50, 8, 96, "#fff") + bx(330, 262, 150, 14, "#9a5f3a", 6) + bx(396, 276, 16, 96, "#7a4a2c");
    const paper = `<g transform="rotate(6 74 -120)">${bx(56, -150, 42, 58, "#fff", 2) + ln("M64-136H90M64-124H90M64-112H80", "#8d8a84", 3)}</g>`, cash = bx(56, -136, 50, 26, "#7fb08a", 3) + el(81, -123, 8, 8, "#cfe6d2");
    return wall + at(270, 376, 1.45, man({ shirt: "#e0692b", mood: s ? "smile" : "big", pose: "point", extra: s ? paper : cash })) + at(560, 376, 1.45, man({ shirt: "#4d86a8", skin: "#a86a45", mood: s ? "sad" : "big" }));
  }
  /* 0 the afternoon, 1 four in the morning, 2 at the desk all night, 3 with the watchman */
  const night = s > 0, me = (o) => man({ shirt: "#e0692b", ...o }), boss = (o) => man({ shirt: "#4f5f78", hair: "bald", hc: "#8d8a84", tash: 1, ...o });
  const bag = bx(-58, -78, 34, 26, "#7a4a2c", 4) + ln("M-48-78V-86H-34V-78", "#5a3620", 4);
  const clock = (x, y, h) => el(x, y, 34, 34, "#fff") + `<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#33404f" stroke-width="5"/>` + ln(`M${x} ${y - 24}V${y}L${h}`, "#33404f", 5);
  if (s === 2) return bx(0, 0, 800, 400, "#8fa0b5") + bx(0, 318, 800, 82, "#6f7d90") + bx(70, 50, 190, 120, "#27324a", 6) + el(210, 88, 17, 17, "#f6e7b0") + el(110, 80, 2.5, 2.5, "#fff") + el(150, 120, 2.5, 2.5, "#fff") + clock(400, 90, "417 100")
    + at(300, 384, 1.4, me({ mood: "bored" })) + bx(190, 262, 240, 16, "#7a4a2c", 5) + bx(206, 278, 16, 106, "#5f3820") + bx(398, 278, 16, 106, "#5f3820") + bx(212, 214, 70, 48, "#fff", 2) + bx(216, 206, 70, 48, "#eef1f3", 2) + bx(350, 210, 66, 48, "#33404f", 5) + at(600, 384, 1.45, boss({ mood: "smile", pose: "point" }), 1);
  const sky = night ? bx(0, 0, 800, 400, "#2f3d5c") + el(660, 74, 30, 30, "#f6e7b0") + el(648, 66, 26, 26, "#2f3d5c") + [[430, 60], [520, 110], [600, 40], [740, 130], [470, 150]].map(([x, y]) => el(x, y, 3, 3, "#fff")).join("") : bx(0, 0, 800, 400, "#bfe0e6") + el(660, 84, 38, 38, "#f7c948") + el(500, 90, 54, 16, "#fff") + el(540, 78, 34, 16, "#fff");
  const office = bx(40, 20, 290, 330, night ? "#56627c" : "#e3b98f") + [56, 226].map((x) => bx(x, 56, 84, 56, night ? "#ffe6a3" : "#8fc3d2", 4)).join("") + bx(140, 190, 96, 160, night ? "#ffe6a3" : "#7a4a2c", 4) + clock(183, 84, "200 94");
  return sky + bx(0, 346, 800, 54, night ? "#3d4a66" : "#a9c08a") + office + (s === 3 ? at(676, 384, 1.35, man({ shirt: "#8a7a52", pants: "#6d6142", skin: "#a86a45", mood: "big", pose: "up", tash: 1, extra: bx(-25, -196, 50, 16, "#6d6142", 5) + bx(-31, -184, 62, 6, "#4f4630", 3) })) : night ? "" : at(188, 350, .82, boss({ mood: "smile", pose: "up" })))
    + at(470, 384, 1.4, me({ mood: night ? "bored" : "big", pose: night ? "stand" : "run", extra: night ? bag : "" }));
};

/* the audience: in an office, or at a wedding with marigolds along the wall */
const GARLAND = [0, 1, 2, 3].map((k) => Array.from({ length: 15 }, (_, i) => { const t = i / 14; return el(k * 200 + t * 200, 14 + 58 * 4 * t * (1 - t), 9.5, 9.5, i % 2 ? "#e8912d" : "#f2b632"); }).join("")).join("") + [1, 2, 3].map((k) => [0, 1, 2, 3].map((j) => el(k * 200, 30 + j * 17, 8.5, 8.5, j % 2 ? "#f2b632" : "#e8912d")).join("")).join("");
PIC.crowd = (s, wed) => {
  const M = [["flat", "bored", "flat", "flat", "bored"], ["bored", "bored", "bored", "flat", "bored"], ["open", "open", "open", "open", "open"], ["angry", "angry", "sad", "angry", "angry"], ["big", "smile", "big", "big", "smile"], ["smile", "smile", "flat", "smile", "smile"]][s];
  const P = [["#4d86a8", "short", "#bd7c53", "#2a2220"], ["#c9a23c", "bun", "#a86a45", "#2a2220"], ["#5f8a4a", "bald", "#c98d66", "#d9d4cc"], ["#8a5a83", "bun", "#bd7c53", "#5a3a2a"], ["#b5473c", "short", "#a86a45", "#2a2220"]];
  return bx(0, 0, 800, 400, s === 4 ? "#f1cf96" : s === 3 ? "#c99b8b" : "#a9c0c4") + bx(0, 0, 800, 60, "#000").replace("/>", ` opacity=".07"/>`) + (wed ? GARLAND : bx(330, 24, 140, 84, "#fff8e6", 4) + ln("M350 88 380 66 404 76 450 44", "#b5473c", 5))
    + P.map((p, i) => at(112 + i * 144, 512 + (i % 2) * 14, 1.72, man({ shirt: p[0], hair: p[1], skin: p[2], hc: p[3], mood: M[i], tash: i === 2 }))).join("") + bx(0, 372, 800, 28, "#7a5636") + bx(0, 368, 800, 8, "#a8734a");
};
}

/* two whole drawings, one over the other */
const DEFS = `<symbol id="scoot" viewBox="0 0 150 100"><circle cx="30" cy="80" r="17" fill="#2b2b2e"/><circle cx="30" cy="80" r="7" fill="#b9bdc0"/><circle cx="122" cy="80" r="17" fill="#2b2b2e"/><circle cx="122" cy="80" r="7" fill="#b9bdc0"/><path d="M12 72C12 48 34 42 58 44L66 66H94L108 22 118 20 126 66C118 60 106 64 104 82H50C48 66 30 62 12 72Z" fill="currentColor"/><path d="M94 66 108 22 118 20 121 40 104 82H96Z" fill="#000" opacity=".16"/><path d="M20 42C30 34 52 34 64 40L62 47H20Z" fill="#33302f"/><path d="M98 17 124 13" stroke="#33302f" stroke-width="6" stroke-linecap="round"/><circle cx="121" cy="27" r="6" fill="#ffe9a8"/></symbol><filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>`;
PIC.space = (s) => { const [park, beach] = PIC.desk.split("</svg>").map((x) => x.replace(/^<svg[^>]*>/, "")); return s === 1 ? park : beach; }; /* 0 what you pictured, 1 what happened */
PIC.desk = `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8d9a9c"/><stop offset="1" stop-color="#b4bdbb"/></linearGradient></defs><rect width="800" height="400" fill="url(#wall)"/><rect width="800" height="34" fill="#6f7c7e"/><rect x="120" y="34" width="560" height="9" fill="#5f6b6d"/><path d="M290 43h220l90 247H200Z" fill="#fff" opacity=".13"/><rect x="330" y="43" width="140" height="9" rx="4" fill="#fdf6da"/><rect y="286" width="800" height="114" fill="#737a7a"/><path d="M0 286h800v7H0Z" fill="#5c6363"/><path d="M190 293 130 400M350 293 330 400M470 293 490 400M620 293 680 400" stroke="#e9ecea" stroke-width="5" opacity=".75"/><g><rect x="60" y="34" width="54" height="256" fill="#a7b1b0"/><rect x="96" y="34" width="18" height="256" fill="#8b9696"/><path d="M60 214h54v18H60ZM60 250h54v18H60Z" fill="#e6b93d"/><path d="M60 232h54v18H60Z" fill="#33302f"/></g><g><rect x="690" y="34" width="54" height="256" fill="#a7b1b0"/><rect x="726" y="34" width="18" height="256" fill="#8b9696"/><path d="M690 214h54v18h-54ZM690 250h54v18h-54Z" fill="#e6b93d"/><path d="M690 232h54v18h-54Z" fill="#33302f"/></g><rect x="560" y="92" width="74" height="74" rx="8" fill="#2d5f8a"/><text x="597" y="149" text-anchor="middle" font-family="Familjen Grotesk,sans-serif" font-weight="700" font-size="54" fill="#fff">P</text><g style="color:#7a8f55"><use href="#scoot" x="126" y="212" width="128" height="86"/></g><g style="color:#5d7fa3"><use href="#scoot" x="560" y="212" width="128" height="86"/></g><ellipse cx="400" cy="352" rx="165" ry="13" fill="#000" opacity=".2"/><path d="M372 236c0-34 56-34 56 0v44h-56Z" fill="#3a4648"/><path d="M352 286c0-54 20-72 48-72s48 18 48 72Z" fill="#e0692b"/><path d="M412 215c22 4 36 24 36 71h-26c4-30 0-54-10-71Z" fill="#b94f1a"/><rect x="390" y="196" width="20" height="24" fill="#a86a45"/><ellipse cx="400" cy="176" rx="27" ry="31" fill="#bd7c53"/><path d="M372 176c-6-40 22-46 34-42 20-2 28 18 22 42-4-14-10-20-18-22-14 6-30 6-38 22Z" fill="#2a2220"/><circle cx="391" cy="179" r="3" fill="#2a2220"/><circle cx="411" cy="179" r="3" fill="#2a2220"/><path d="M392 194h17" stroke="#2a2220" stroke-width="3" stroke-linecap="round"/><path d="M358 240h84l8 46h-100Z" fill="#d9dee0"/><circle cx="400" cy="263" r="5" fill="#9aa4a7"/><rect x="262" y="284" width="276" height="14" rx="3" fill="#c99a63"/><path d="M262 292h276v6H262Z" fill="#a87a48"/><path d="M278 298h14v54h-14ZM508 298h14v54h-14Z" fill="#a87a48"/><rect x="438" y="298" width="70" height="38" fill="#b98a55"/><path d="M464 314h18" stroke="#7d5730" stroke-width="4" stroke-linecap="round"/><path d="M290 284h28l-4-20h-20Z" fill="#fff"/><path d="M304 264c-14-6-16-22-12-30 10 6 14 16 12 30 0-16 8-26 18-28 0 14-6 24-18 28Z" fill="#5f8a4a"/><path d="M484 284h34M501 284l-6-40 18-16" stroke="#33302f" stroke-width="5" fill="none"/><path d="M502 218l28 18-22 14Z" fill="#33302f"/><g style="color:#b5473c"><use href="#scoot" x="548" y="276" width="172" height="115"/></g><g style="color:#d8a93a"><use href="#scoot" x="76" y="280" width="168" height="112"/></g></svg><svg id="over" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fcbd3"/><stop offset="1" stop-color="#f6e2bd"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3f98a5"/><stop offset="1" stop-color="#74c0be"/></linearGradient></defs><rect width="800" height="400" fill="url(#sky)"/><circle cx="608" cy="92" r="40" fill="#fff3cf"/><path d="M96 88c10-22 40-22 50-6 20-8 36 4 36 18H84c-4-6 2-12 12-12Z" fill="#fff" opacity=".7"/><rect y="196" width="800" height="90" fill="url(#sea)"/><path d="M0 204c60-6 90 6 150 0M560 216c60-6 100 6 170 0M300 230c50-5 80 5 130 0" stroke="#fff" stroke-width="3" opacity=".45" fill="none"/><path d="M470 196l34-52 4 52ZM512 196l2-44 24 44ZM462 200h84l-14 14h-58Z" fill="#fff"/><path d="M0 278c140-20 270 12 420 0s260-14 380 2v120H0Z" fill="#edcf97"/><path d="M0 330c200-24 420 26 800-8v78H0Z" fill="#dfb978"/><path d="M206 372c6-110 0-190-34-262l22-6c34 76 42 160 40 268Z" fill="#8f6238"/><path d="M194 104c34 76 42 160 40 268h-12c0-108-8-190-36-266Z" fill="#6e4928"/><path d="M592 372c-6-100 2-176 34-242l20 8c-30 66-34 142-26 234Z" fill="#8f6238"/><path d="M636 134l10 4c-30 66-34 142-26 234h-10c-6-94 0-170 26-238Z" fill="#6e4928"/><g fill="#3f7f4d"><path d="M182 108C130 60 70 78 48 124c44-22 84-24 134-16Z"/><path d="M182 108C160 44 106 24 64 44c50 8 84 26 118 64Z"/><path d="M182 108C206 40 262 30 300 56c-50 2-84 18-118 52Z"/><path d="M182 108c56-26 104-4 118 40-38-26-74-36-118-40Z"/></g><g fill="#2f653c"><path d="M182 108c-46 6-78 34-80 78 24-36 46-58 80-78Z"/><path d="M182 108c30 22 44 52 32 88-6-36-16-62-32-88Z"/></g><g fill="#3f7f4d"><path d="M636 134c-50-44-108-24-126 18 42-20 80-24 126-18Z"/><path d="M636 134c-20-60-70-80-112-60 48 8 80 24 112 60Z"/><path d="M636 134c20-66 74-78 114-54-48 4-80 20-114 54Z"/><path d="M636 134c54-26 100-6 116 36-38-24-72-34-116-36Z"/></g><path d="M636 134c30 22 42 50 32 84-6-34-16-60-32-84Z" fill="#2f653c"/><ellipse cx="408" cy="364" rx="150" ry="11" fill="#000" opacity=".16"/><path d="M212 222 286 262M612 222 530 262" stroke="#f7efe0" stroke-width="5"/><path d="M306 268c10-26 40-32 66-22l96 26c20 6 34 4 52-6l10 22c-60 40-170 36-224-20Z" fill="#e0692b"/><path d="M430 262l38 10c20 6 34 4 52-6l10 22c-30 18-70 24-108 22Z" fill="#4c6b86"/><path d="M516 262l16-20 14 4-10 34Z" fill="#a86a45"/><ellipse cx="318" cy="246" rx="27" ry="25" transform="rotate(-24 318 246)" fill="#bd7c53"/><path d="M290 250c-10-26 8-44 28-42-8 12-14 22-12 40Z" fill="#2a2220"/><path d="M314 222c14-10 34-2 36 14l-32 8Z" fill="#f3d58c"/><path d="M322 258c6 4 12 3 16-2" stroke="#2a2220" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M284 260c50 86 200 92 248 0-10 64-60 92-124 92s-114-32-124-92Z" fill="#f7efe0"/><path d="M296 282c50 60 176 64 226 0-18 46-62 70-114 70s-94-24-112-70Z" fill="#d9cbb2"/><path d="M330 310c40 22 112 24 156 0" stroke="#e0692b" stroke-width="6" fill="none"/><path d="M352 256c26 6 44-6 50-22l12 6c-4 26-30 38-60 34Z" fill="#bd7c53"/></svg>`;
