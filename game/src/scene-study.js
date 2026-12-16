// Scene 2 — The Reading Room: tall bookshelves, a desk under the window,
// tea going cold. Differences: one book's spine, the lamp's glow, the
// picture's sun/moon, teapot steam, a star on the globe, a curtain bow,
// and the bookmark ribbon.
import {
  rect, circ, ell, path, line, text, shadow, starField, moon, cat,
  pottedPlant, picture, gradient, seeded,
  vignetteDefs, vignette, dust, speckle, lightCone,
} from "./art-kit.js";

const SPINES = ["#c65b4e", "#5b84b8", "#7ab8a0", "#e8c96a", "#8a6ac0", "#d97a52", "#4a8a8f", "#b8577a"];

function bookRow(x0, x1, baseY, seed, specialX, twin) {
  const rnd = seeded(seed);
  let out = "";
  let x = x0;
  let i = 0;
  while (x < x1 - 14) {
    const w = 15 + rnd() * 10;
    const h = 44 + rnd() * 16;
    const isSpecial = specialX !== null && Math.abs(x + w / 2 - specialX) < 13;
    const fill = isSpecial ? (twin ? "#c94f42" : "#2e8f86") : SPINES[Math.floor(rnd() * SPINES.length)];
    const lean = rnd() < 0.08 ? `transform="rotate(-7 ${x} ${baseY})"` : "";
    out += groupBook(x, baseY, w, h, fill, lean, isSpecial);
    x += w + 2.5;
    i++;
    if (i % 7 === 6) x += 7;
  }
  return out;
}

function groupBook(x, baseY, w, h, fill, lean, special) {
  let out = `<g ${lean}>`;
  out += rect(x, baseY - h, w, h, fill, 2.5);
  out += rect(x + 2.5, baseY - h + 6, w - 5, 3, "rgba(255,243,217,0.75)");
  out += rect(x + 2.5, baseY - 12, w - 5, 3, "rgba(255,243,217,0.75)");
  out += rect(x + w - 5, baseY - h + 3, 5, h - 6, "rgba(0,0,0,0.22)", 2);
  out += rect(x + 1.5, baseY - h + 3, 3.4, h - 6, "rgba(255,255,255,0.16)", 1.6);
  if (special) out += circ(x + w / 2, baseY - h * 0.55, 4.6, "#ffd166");
  out += "</g>";
  return out;
}

function bookshelf(x, twin, specialRow) {
  let out = rect(x, 58, 164, 300, "#4a3220", 6);
  out += rect(x + 8, 66, 148, 284, "#38261a", 4);
  const rows = [132, 204, 276, 348];
  rows.forEach((baseY, r) => {
    const specialX = r === specialRow ? x + 90 : null;
    out += bookRow(x + 16, x + 148, baseY, 1000 + x + r * 37, specialX, twin);
    out += rect(x + 10, baseY + 8, 148, 10, "rgba(0,0,0,0.3)", 4);
    out += rect(x + 8, baseY, 148, 9, "#5d3a20", 2);
    out += rect(x + 8, baseY, 148, 3, "#7a4c26", 1.5);
  });
  // a small vase and stacked books break up the rows
  out += path(`M ${x + 128} 276 q-9-16 0-26 h10 q9 10 0 26z`, "#7ab8a0");
  out += rect(x + 18, 330, 52, 9, "#8a6ac0", 2);
  out += rect(x + 23, 320, 44, 9, "#c65b4e", 2);
  return out;
}

export function drawStudy(twin, uid) {
  const defs =
    gradient(uid, "wall", [[0, "#4a3550"], [0.6, "#3e2c44"], [1, "#32243a"]]) +
    gradient(uid, "sky", [[0, "#1b2c55"], [1, "#46608f"]]) +
    gradient(uid, "desk", [[0, "#7a4c26"], [1, "#5d3a20"]]) + vignetteDefs(uid);

  let s = rect(0, 0, 640, 480, `url(#${uid}-wall)`);
  for (let gx = 24; gx < 640; gx += 48) {
    for (let gy = 30; gy < 400; gy += 48) {
      s += circ(gx, gy, 2.2, "rgba(255,230,180,0.07)");
    }
  }
  // floor and rug
  s += rect(0, 404, 640, 76, "#3c281a");
  for (let fx = 0; fx < 640; fx += 72) s += line(fx, 404, fx - 18, 480, "rgba(0,0,0,0.32)", 3);
  s += ell(320, 448, 238, 27, "#6b3a4e");
  s += ell(320, 448, 205, 21, "#7d465c");
  s += ell(320, 448, 160, 15, "#8f5468");
  s += ell(320, 448, 186, 18, "none", `stroke="rgba(232,201,106,0.4)" stroke-width="2.4" stroke-dasharray="7 6" fill="none"`);
  s += ell(320, 448, 128, 11.5, "none", `stroke="rgba(255,220,180,0.3)" stroke-width="2" fill="none"`);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    s += circ(320 + Math.cos(a) * 222, 448 + Math.sin(a) * 24, 3.4, "#e8c96a");
  }

  // bookshelves; the left one holds the book whose spine changes (row 1)
  s += bookshelf(24, twin, 1);
  s += bookshelf(452, twin, -1);
  // owl keeping watch on the right shelf
  s += ell(534, 44, 17, 15, "#8a6a4a");
  s += path("M520 36 l4-9 7 7zM548 36 l-4-9-7 7z", "#8a6a4a");
  s += circ(527, 42, 5.6, "#fdf3da");
  s += circ(541, 42, 5.6, "#fdf3da");
  s += circ(527, 42, 2.6, "#2c2118");
  s += circ(541, 42, 2.6, "#2c2118");
  s += path("M530 49 h8 l-4 5z", "#e08a2e");

  // window between the shelves
  s += rect(226, 58, 188, 216, "#5d3a20", 10);
  s += rect(238, 70, 164, 192, `url(#${uid}-sky)`, 5);
  s += starField(31, 30, 246, 78, 394, 210);
  s += moon(356, 112, 19, "full", "#243a66");
  s += path("M238 262 v-30 l34-20 30 16 26-26 34 20 40-12 v52z", "#141f3a");
  for (const [wx, wy] of [[272, 232], [314, 224], [356, 234]]) s += rect(wx, wy, 10, 13, "#ffd98a", 1.5);
  s += line(320, 70, 320, 262, "#5d3a20", 7);
  s += line(238, 166, 402, 166, "#5d3a20", 7);
  // curtains; the left tie gains a bow in the twin
  s += path("M238 70 q34 14 28 74 q-4 44 12 74 l-40 0 q-8-74 0-148z", "#8a4460");
  s += path("M402 70 q-34 14 -28 74 q4 44 -12 74 l40 0 q8-74 0-148z", "#8a4460");
  s += path("M248 78 q16 60 8 132", "none", `stroke="rgba(0,0,0,0.22)" stroke-width="5" fill="none"`);
  s += path("M392 78 q-16 60 -8 132", "none", `stroke="rgba(0,0,0,0.22)" stroke-width="5" fill="none"`);
  s += rect(226, 52, 188, 12, "#7a4c26", 6);
  s += circ(222, 58, 8, "#c9a45c");
  s += circ(418, 58, 8, "#c9a45c");
  s += ell(262, 196, 15, 8, "#c9a45c");
  s += ell(378, 196, 15, 8, "#c9a45c");
  if (twin) {
    s += path("M262 188 l-17-10 v20zM262 188 l17-10 v20z", "#ffd166");
    s += circ(262, 188, 5, "#e0a458");
  }
  s += rect(220, 268, 200, 11, "#7a4c26", 4);
  s += pottedPlant(262, 268, 0.46, false);
  s += pottedPlant(382, 268, 0.4, true);

  // picture above the desk line — sun in one, moon in the other
  s += rect(282, 288, 76, 56, "#c9a45c", 5);
  s += rect(289, 295, 62, 42, twin ? "#22355e" : "#a8d4e8", 3);
  if (twin) {
    s += moon(320, 313, 11, "crescent", "#22355e");
    s += starField(9, 7, 294, 299, 346, 322);
  } else {
    s += circ(320, 312, 12, "#ffd166");
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      s += line(320 + Math.cos(a) * 16, 312 + Math.sin(a) * 16, 320 + Math.cos(a) * 21, 312 + Math.sin(a) * 21, "#e0a458", 3);
    }
  }
  s += path("M289 337 q16-14 31-4 q16-12 31 4z", twin ? "#2e4a3e" : "#5f9e6e");

  // desk
  s += shadow(320, 452, 190, 10);
  s += rect(148, 366, 344, 15, `url(#${uid}-desk)`, 5);
  s += rect(148, 366, 344, 5, "#96633a", 2);
  s += rect(164, 381, 20, 66, "#4a3220");
  s += rect(456, 381, 20, 66, "#4a3220");
  s += rect(196, 386, 110, 30, "#54381f", 5);
  s += rect(334, 386, 110, 30, "#54381f", 5);
  s += circ(251, 401, 5, "#c9a45c");
  s += circ(389, 401, 5, "#c9a45c");
  // chair peeking behind the desk
  s += path("M282 366 v-34 q38-16 76 0 v34z", "#6b3a4e");
  s += path("M292 366 v-28 q28-12 56 0 v28z", "#7d465c");

  // teapot and cup — the steam is only in one picture
  if (!twin) {
    for (const dx of [-9, 3]) {
      s += path(`M ${216 + dx} 312 q-7-12 0-22 q7-10 0-20`, "none",
        `stroke="rgba(255,255,255,0.75)" stroke-width="3.6" fill="none" stroke-linecap="round"`);
    }
  }
  s += shadow(218, 368, 34, 5);
  s += ell(218, 344, 27, 21, "#4a8a8f");
  s += ell(218, 352, 27, 13, "#3d7479");
  s += path("M193 340 q-18-4-20-18 q14-2 24 10z", "#4a8a8f");
  s += path("M244 334 q20 2 14 18 q-5 12-18 8", "none", `stroke="#3d7479" stroke-width="6" fill="none" stroke-linecap="round"`);
  s += circ(218, 322, 6, "#c9a45c");
  s += ell(218, 326, 13, 4.6, "#3d7479");
  s += path("M258 352 h26 l-4 14 h-18z", "#fdf3da");
  s += ell(271, 352, 13, 3.6, "#8a5a30");
  s += ell(271, 368, 17, 3.6, "#e5d3a8");

  // open book — the red ribbon bookmark vanishes in the twin
  s += shadow(336, 368, 58, 5);
  s += path("M336 338 q-30-12-58-4 v30 q28-8 58 4z", "#fdf3da");
  s += path("M336 338 q30-12 58-4 v30 q-28-8-58 4z", "#f7ead0");
  s += path("M336 338 q-30-12-58-4 v30 q28-8 58 4 q30-12 58-4 v-30 q-28-8-58 4z", "none",
    `stroke="#c9b78f" stroke-width="2.4" fill="none"`);
  for (let i = 0; i < 3; i++) {
    s += line(290, 342 + i * 8, 326, 336 + i * 8, "#b09a72", 2.6);
    s += line(346, 336 + i * 8, 382, 342 + i * 8, "#b09a72", 2.6);
  }
  if (!twin) {
    s += path("M336 340 l7 2 v34 l-7-6-7 6 v-34z", "#c94f42");
  }
  // pencil and spectacles
  s += line(404, 362, 432, 350, "#e8c96a", 5);
  s += path("M432 350 l9-3-4 8z", "#3a2a1c");
  s += circ(300, 358, 10, "none", `stroke="#8a6a4a" stroke-width="2.6" fill="none"`);
  s += circ(324, 358, 10, "none", `stroke="#8a6a4a" stroke-width="2.6" fill="none"`);
  s += line(310, 356, 314, 356, "#8a6a4a", 2.6);

  // desk lamp — lit warm in one picture, cool and dim in the other
  if (!twin) s += circ(452, 312, 58, "rgba(255,205,110,0.17)");
  s += ell(452, 368, 26, 6, "#2c4049");
  s += line(452, 366, 444, 326, "#2c4049", 7);
  s += line(444, 326, 452, 306, "#2c4049", 7);
  s += path("M428 306 q24-30 48 0 l6 14 h-60z", twin ? "#5b7a8a" : "#e08a2e");
  s += ell(452, 320, 30, 6, twin ? "#47626f" : "#c97a26");
  s += circ(452, 322, 8, twin ? "#b8c8d0" : "#ffe3a0");

  // globe on its stand — a gold star appears on it in the twin
  s += shadow(556, 452, 44, 7);
  s += line(556, 448, 556, 402, "#5d3a20", 8);
  s += ell(556, 450, 34, 7, "#4a3220");
  s += path("M522 356 a40 40 0 0 1 68 28", "none", `stroke="#c9a45c" stroke-width="5" fill="none"`);
  s += circ(556, 356, 38, "#5b84b8");
  s += path("M530 332 q18-12 30 2 q-6 14-22 12 q-14-2-8-14z", "#7ab86a");
  s += path("M562 362 q16-6 24 6 q-4 14-18 12 q-12-4-6-18z", "#7ab86a");
  s += path("M536 372 q10 10 4 20 q-12-2-12-14 q0-8 8-6z", "#8fc47a");
  s += ell(542, 338, 13, 8, "rgba(255,255,255,0.35)");
  for (const gy of [338, 356, 374])
    s += path(`M ${556 - 36} ${gy} q 36 ${gy === 356 ? 7 : 5} 72 0`, "none",
      `stroke="rgba(255,255,255,0.28)" stroke-width="1.8" fill="none"`);
  if (twin) {
    s += path("M574 330 l3.6 7.6 8.2 1-6 5.7 1.6 8.1-7.4-4-7.4 4 1.6-8.1-6-5.7 8.2-1z", "#ffd166");
  }

  // armchair with the reading cat
  s += shadow(96, 452, 62, 8);
  s += path("M44 452 v-72 q0-26 26-26 h52 q26 0 26 26 v72z", "#7d465c");
  s += path("M56 452 v-64 q0-18 18-18 h44 q18 0 18 18 v64z", "#8f5468");
  s += rect(36, 396, 26, 56, "#6b3a4e", 12);
  s += rect(130, 396, 26, 56, "#6b3a4e", 12);
  s += rect(58, 418, 76, 24, "#a86880", 10);
  s += cat(96, 424, 0.62, "#5a5a6e", "#d8d8e2", "curled", "#c65b4e");

  // floor cushion, a leaning stack of books, crown moulding, pendant
  s += ell(196, 446, 42, 13, "#4a7a6b");
  s += ell(196, 441, 42, 12, "#5b8f7d");
  s += circ(196, 441, 4, "#c9a45c");
  s += rect(492, 438, 56, 11, "#c65b4e", 3);
  s += rect(498, 427, 46, 11, "#5b84b8", 3);
  s += rect(504, 416, 36, 11, "#e8c96a", 3);
  s += rect(0, 0, 640, 14, "rgba(0,0,0,0.3)");
  s += rect(0, 14, 640, 4, "rgba(255,220,170,0.14)");
  s += line(320, 14, 320, 34, "#2c2118", 3);
  s += circ(320, 46, 26, "rgba(255,205,110,0.13)");
  s += path("M302 44 q18-20 36 0z", "#8a4460");
  s += circ(320, 46, 6, "#ffe3a0");
  // moonlight through the window, lamp cone when lit, dust and grain
  s += path("M238 262 L402 262 L478 452 L196 452 z", "rgba(150,190,255,0.07)");
  if (!twin) s += lightCone(452, 318, 24, 86, 52, "rgba(255,205,110,0.10)");
  s += dust(23, 30, 230, 80, 470, 360);
  s += speckle(11, 120, 0, 18, 640, 404, "rgba(255,230,200,0.08)");
  s += ell(320, 240, 300, 215, "rgba(255,190,140,0.045)");
  s += vignette(uid);
  return picture(uid, defs, s);
}
