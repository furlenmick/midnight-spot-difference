// Scene 1 — the Midnight Corner Store: shelves of jars, a shop cat, and a
// window onto a quiet street. Differences: moon phase, clock hands, one jar's
// colour, the cat's tail, the sign's emblem, a missing bottle, a flower.
import {
  rect, circ, ell, path, line, text, shadow, starField, moon, cat,
  stringLights, pottedPlant, wallClock, picture, gradient,
  vignetteDefs, vignette, dust, speckle, lightCone,
} from "./art-kit.js";

function jar(x, baseY, w, h, fill, lid, label) {
  let out = shadow(x, baseY + 2, w * 0.55, 4);
  out += rect(x - w / 2, baseY - h, w, h, fill, 7);
  out += rect(x - w / 2 + 4, baseY - h + 6, 6, h - 14, "rgba(255,255,255,0.35)", 3);
  out += rect(x + w / 2 - 8, baseY - h + 4, 8, h - 8, "rgba(0,0,0,0.20)", 4);
  out += rect(x - w / 2 - 2, baseY - h - 9, w + 4, 11, lid, 3);
  out += rect(x - w * 0.32, baseY - h * 0.62, w * 0.64, h * 0.34, "#fdf3da", 3);
  if (label === "star") {
    out += path(`M ${x} ${baseY - h * 0.58} l 3.4 7 7.6.8 -5.6 5.1 1.6 7.5 -7 -3.9 -7 3.9 1.6 -7.5 -5.6 -5.1 7.6 -.8 z`, "#e08a2e");
  } else if (label === "dot") {
    out += circ(x, baseY - h * 0.45, 6, "#c1663e");
  } else {
    out += line(x - w * 0.2, baseY - h * 0.5, x + w * 0.2, baseY - h * 0.5, "#b09a72", 2.6);
    out += line(x - w * 0.2, baseY - h * 0.4, x + w * 0.14, baseY - h * 0.4, "#b09a72", 2.6);
  }
  return out;
}

function can(x, baseY, w, h, fill, band) {
  let out = shadow(x, baseY + 2, w * 0.55, 4);
  out += rect(x - w / 2, baseY - h, w, h, fill, 4);
  out += ell(x, baseY - h, w / 2, 4.5, "#d8dde2");
  out += rect(x - w / 2, baseY - h * 0.66, w, h * 0.34, band);
  out += rect(x - w / 2 + 4, baseY - h + 5, 5, h - 10, "rgba(255,255,255,0.4)", 2.5);
  out += rect(x + w / 2 - 7, baseY - h + 3, 7, h - 6, "rgba(0,0,0,0.20)", 3);
  out += circ(x, baseY - h * 0.49, 6.5, "#fdf3da");
  return out;
}

function box(x, baseY, w, h, fill, stripe) {
  let out = shadow(x, baseY + 2, w * 0.55, 4);
  out += rect(x - w / 2, baseY - h, w, h, fill, 3);
  out += rect(x - w / 2, baseY - h, w, 9, stripe, 3);
  out += circ(x, baseY - h * 0.46, Math.min(w, h) * 0.24, "rgba(253,243,218,0.9)");
  out += line(x - w * 0.28, baseY - h * 0.2, x + w * 0.28, baseY - h * 0.2, "rgba(60,40,20,0.4)", 2.6);
  out += rect(x + w / 2 - 8, baseY - h + 3, 8, h - 6, "rgba(0,0,0,0.18)", 3);
  return out;
}

function bottle(x, baseY, h, fill, cap) {
  let out = shadow(x, baseY + 2, 15, 4);
  out += path(
    `M ${x - 13} ${baseY} v ${-h * 0.62} q 0 ${-h * 0.16} 8 ${-h * 0.24} v ${-h * 0.14} h 10 v ${h * 0.14} q 8 ${h * 0.08} 8 ${h * 0.24} v ${h * 0.62} z`,
    fill,
  );
  out += rect(x - 6, baseY - h - 4, 12, 8, cap, 2);
  out += rect(x - 9, baseY - h * 0.52, 5, h * 0.42, "rgba(255,255,255,0.45)", 2.5);
  out += rect(x - 9, baseY - h * 0.4, 18, h * 0.2, "#fdf3da", 2);
  out += rect(x + 6, baseY - h * 0.58, 6, h * 0.54, "rgba(0,0,0,0.22)", 3);
  return out;
}

function bread(x, baseY, w) {
  let out = shadow(x, baseY + 2, w * 0.55, 4);
  out += path(`M ${x - w / 2} ${baseY} q 0 ${-w * 0.52} ${w / 2} ${-w * 0.52} q ${w / 2} 0 ${w / 2} ${w * 0.52} z`, "#d99a52");
  out += path(`M ${x - w / 2} ${baseY} q 0 ${-w * 0.52} ${w / 2} ${-w * 0.52} q ${w * 0.2} 0 ${w * 0.34} ${w * 0.14} q ${-w * 0.5} ${-w * 0.16} ${-w * 0.84} ${w * 0.38} z`, "#eab26a");
  for (const dx of [-0.22, 0, 0.22]) {
    out += line(x + dx * w - 5, baseY - w * 0.42, x + dx * w + 5, baseY - w * 0.34, "#b57a38", 3);
  }
  return out;
}

function shelfBoard(x0, x1, y) {
  let out = rect(x0 + 4, y + 10, x1 - x0, 13, "rgba(0,0,0,0.28)", 5);
  out += rect(x0, y, x1 - x0, 11, "#7a4c26", 3);
  out += line(x0 + 14, y + 7.5, x1 - 30, y + 7.5, "rgba(50,28,10,0.45)", 1.8);
  out += rect(x0, y, x1 - x0, 4, "#96633a", 2);
  for (const bx of [x0 + 26, (x0 + x1) / 2, x1 - 26]) {
    out += path(`M ${bx - 9} ${y + 11} h 18 l -9 15 z`, "#5d3a20");
  }
  return out;
}

export function drawStore(twin, uid) {
  const defs =
    gradient(uid, "wall", [[0, "#2c4a52"], [0.62, "#23404a"], [1, "#1b333d"]]) +
    gradient(uid, "sky", [[0, "#16264d"], [1, "#2b4470"]]) +
    gradient(uid, "counter", [[0, "#8a5a30"], [1, "#6b4426"]]) + vignetteDefs(uid);

  let s = rect(0, 0, 640, 480, `url(#${uid}-wall)`);
  // wallpaper diamonds
  for (let gx = 24; gx < 640; gx += 48) {
    for (let gy = 58; gy < 350; gy += 48) {
      s += path(`M ${gx} ${gy - 6} l 6 6 -6 6 -6 -6 z`, "rgba(255,230,180,0.055)");
    }
  }
  // floor
  s += rect(0, 448, 640, 32, "#4a3220");
  for (let fx = 0; fx < 640; fx += 64) s += line(fx, 448, fx - 14, 480, "rgba(0,0,0,0.3)", 3);
  s += ell(320, 466, 190, 12, "#7a3b3b");
  s += ell(320, 466, 158, 8.5, "#8f4a44");
  s += ell(320, 466, 120, 5.5, "#a85a4e");

  // awning with scalloped edge
  for (let i = 0; i < 16; i++) {
    s += rect(i * 40, 0, 40, 34, i % 2 ? "#c65b4e" : "#f2e3c2");
    s += circ(i * 40 + 20, 34, 20, i % 2 ? "#c65b4e" : "#f2e3c2");
  }
  s += rect(0, 30, 640, 5, "rgba(90,40,30,0.35)");
  s += stringLights(26, 614, 56, 20, 13, ["#ffd166", "#ff9d7a", "#9be3b8", "#ffd166", "#a8c8f0"]);

  // window with the night street
  s += rect(34, 72, 148, 164, "#5d3a20", 8);
  s += rect(44, 82, 128, 144, `url(#${uid}-sky)`, 4);
  s += starField(77, 26, 50, 88, 166, 190);
  s += moon(106, 128, 23, twin ? "crescent" : "full", "#1d315c");
  s += path("M44 226 v-34 l26-16 24 14 20-22 26 18 32-10 v50 z", "#101d38");
  for (const [wx, wy] of [[66, 204], [96, 196], [128, 206], [152, 198]]) {
    s += rect(wx, wy, 9, 12, "#ffd98a", 1.5);
  }
  s += line(108, 82, 108, 226, "#5d3a20", 6);
  s += line(44, 154, 172, 154, "#5d3a20", 6);
  // curtains
  s += path("M44 82 q22 10 18 52 q-3 34 8 58 l-26 0 z", "#a84a44");
  s += path("M172 82 q-22 10 -18 52 q3 34 -8 58 l26 0 z", "#a84a44");
  s += rect(34, 226, 148, 10, "#7a4c26", 3);
  s += pottedPlant(66, 226, 0.42, false);

  // chalk menu board under the window
  s += rect(40, 252, 104, 84, "#31473e", 6);
  s += rect(40, 252, 104, 84, "none", 6, `stroke="#7a4c26" stroke-width="6" fill="none"`);
  s += text(92, 276, "TONIGHT", 13, "#ffe9b0");
  for (const [i, item] of ["tea · 2", "buns · 3", "jam · 4"].entries()) {
    s += text(92, 296 + i * 15, item, 12.5, "rgba(255,243,217,0.92)");
    s += circ(52, 292 + i * 15, 2.6, "#ffd166");
  }
  s += path("M126 262 l2 4.4 4.8.6 -3.5 3.3 1 4.7 -4.3-2.4 -4.3 2.4 1-4.7 -3.5-3.3 4.8-.6z", "#ffe9b0");

  // wall clock — hands differ
  s += wallClock(556, 108, 31, twin ? 10 : 352, twin ? 110 : 330);

  // hanging lamp
  s += line(320, 40, 320, 74, "#2c2118", 3.4);
  s += circ(320, 116, 52, "rgba(255,205,110,0.14)");
  s += path("M288 106 q32-40 64 0 z", "#c65b4e");
  s += path("M288 106 q32-40 64 0 l-5 7 q-27-9-54 0 z", "#a84a44");
  s += circ(320, 110, 10, "#ffe3a0");

  // shelves and their goods
  s += jar(238, 168, 38, 52, "#e0a458", "#8a5a30", "dot");
  s += jar(284, 168, 34, 44, "#9fc46a", "#5d7a3a", "lines");
  s += can(328, 168, 32, 46, "#c65b4e", "#f2e3c2");
  s += can(368, 168, 32, 52, "#5b84b8", "#f2e3c2");
  s += box(416, 168, 44, 50, "#e8c96a", "#c65b4e");
  s += jar(466, 168, 36, 48, "#b87ab8", "#7a4c7a", "star");
  s += shelfBoard(205, 612, 168);

  s += box(240, 240, 46, 54, "#7ab8a0", "#2e6b57");
  s += can(292, 240, 34, 48, "#e08a2e", "#fdf3da");
  // the jar whose colour changes
  s += jar(352, 240, 44, 60, twin ? "#3e8ea6" : "#c94f42", twin ? "#256273" : "#8a3226", "star");
  s += jar(404, 240, 36, 50, "#e8c96a", "#a8842e", "lines");
  s += can(450, 240, 34, 54, "#8a6ac0", "#f2e3c2");
  s += box(502, 240, 48, 56, "#d97a52", "#8a4426");
  s += jar(560, 240, 38, 52, "#9fc46a", "#5d7a3a", "dot");
  s += shelfBoard(205, 612, 240);

  s += bread(248, 312, 62);
  s += bottle(308, 312, 58, "#7a4a6b", "#4a2c40");
  s += bottle(340, 312, 64, "#b86a3e", "#6b3a1e");
  s += box(392, 312, 50, 52, "#5b84b8", "#2c4a70");
  s += jar(446, 312, 40, 54, "#e0a458", "#8a5a30", "lines");
  s += can(494, 312, 36, 50, "#c65b4e", "#f2e3c2");
  s += shelfBoard(205, 612, 312);
  // price tags along the lowest shelf
  for (const [tx, label] of [[248, "3"], [392, "5"], [494, "2"]]) {
    s += rect(tx - 15, 316, 30, 19, "#fdf3da", 3);
    s += text(tx, 330, label, 14, "#8a5a30");
  }

  // counter
  s += rect(28, 344, 584, 14, "#96633a", 4);
  s += rect(28, 344, 584, 5, "#b57f4c", 2);
  s += rect(40, 358, 560, 92, `url(#${uid}-counter)`);
  for (let px = 64; px < 580; px += 104) {
    s += rect(px, 372, 84, 62, "rgba(0,0,0,0.14)", 8);
    s += rect(px, 372, 84, 62, "none", 8, `stroke="rgba(255,220,170,0.18)" stroke-width="2.5" fill="none"`);
  }

  // hanging OPEN sign on the counter front — its emblem changes
  s += line(240, 358, 252, 372, "#2c2118", 2.6);
  s += line(304, 358, 292, 372, "#2c2118", 2.6);
  s += rect(228, 372, 88, 56, "#31473e", 9);
  s += rect(228, 372, 88, 56, "none", 9, `stroke="#c9a45c" stroke-width="3" fill="none"`);
  if (twin) {
    s += path("M272 402 q-16-14-8-24 q6-7 8 1 q2-8 8-1 q8 10-8 24z", "#ff8f7a");
  } else {
    s += path("M272 378 l4.4 9.4 10.2 1.2 -7.5 7 2 10 -9.1-5 -9.1 5 2-10 -7.5-7 10.2-1.2z", "#ffd166");
  }
  s += text(272, 420, "OPEN", 15, "#ffe9b0");

  s += text(418, 402, "EST. MIDNIGHT", 14, "rgba(255,233,176,0.85)");
  s += text(418, 424, "· tea · buns · jam ·", 11.5, "rgba(255,220,170,0.6)");
  for (const [px, py] of [[96, 398], [122, 416], [96, 430]]) {
    s += ell(px, py, 7, 5.6, "rgba(255,220,170,0.4)");
    for (const dx of [-7, 0, 7]) s += circ(px + dx, py - 8, 2.8, "rgba(255,220,170,0.4)");
  }
  // till, scale and paper bags on the counter
  s += rect(352, 306, 58, 38, "#3e5a66", 5);
  s += rect(360, 292, 42, 20, "#2c4049", 4);
  s += text(381, 307, "12.50", 13, "#9be3b8");
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) s += circ(364 + c * 12, 320 + r * 11, 3.6, "#c9d4da");
  }
  s += path("M232 344 l6-34 h30 l6 34z", "#c9a45c");
  s += path("M238 310 l4-12 h22 l4 12z", "#b08d4c");
  s += circ(253, 328, 8, "#a84a44");

  // the shop cat — its tail changes
  s += shadow(172, 346, 46, 6);
  s += cat(170, 344, 0.92, "#e0954f", "#f7e3c2", twin ? "curled" : "up", null);
  // cushion under the cat
  s += ell(170, 346, 52, 9, "#a84a44");
  s += ell(170, 343, 52, 8, "#c65b4e");

  // three green bottles — the middle one vanishes in the twin
  s += bottle(424, 344, 56, "#4a8a5f", "#2e5a3e");
  if (!twin) s += bottle(452, 344, 62, "#57a06e", "#2e5a3e");
  s += bottle(480, 344, 56, "#4a8a5f", "#2e5a3e");

  // plant by the till — it flowers in the twin
  s += pottedPlant(560, 344, 0.82, twin);

  // crate of oranges on the floor
  s += shadow(566, 452, 52, 6);
  for (const [ox, oy] of [[540, 404], [566, 398], [592, 404], [553, 420], [580, 420]]) {
    s += circ(ox, oy, 14, "#f09a3e");
    s += circ(ox - 4, oy - 5, 4, "rgba(255,255,255,0.5)");
    s += ell(ox + 3, oy - 14, 6, 3.4, "#4a8a5f");
  }
  s += path("M524 414 h84 l-8 38 h-68z", "#8a5a30");
  for (const fy of [426, 438]) s += line(528, fy, 604, fy, "rgba(0,0,0,0.25)", 3.4);

  // hanging herb bundles beside the window, a crate stack, the cat's bowl
  for (const hx of [194, 196]) {
    s += line(hx, 66, hx, 92, "#2c2118", 2.2);
    for (let i = 0; i < 5; i++)
      s += ell(hx + (i % 2 ? 6 : -6), 100 + i * 11, 7, 4.4, i % 2 ? "#4a8a5f" : "#3e7a4e");
  }
  s += shadow(74, 452, 52, 6);
  s += rect(30, 408, 88, 42, "#7a4c26", 4);
  s += rect(44, 382, 60, 28, "#8a5a30", 4);
  for (const fy of [394, 422, 436]) s += line(34, fy, 114, fy, "rgba(0,0,0,0.28)", 3);
  s += jar(74, 382, 26, 30, "#c94f42", "#8a3226", "dot");
  s += ell(104, 342, 17, 5.4, "#5b84b8");
  s += ell(104, 339, 13, 3.8, "#f2e3c2");
  s += circ(300, 452, 11, "#c65b4e");
  s += path("M291 446 q9 6 18 0 M290 453 q10 6 20 0", "none",
    `stroke="rgba(120,40,30,0.6)" stroke-width="2.2" fill="none"`);
  s += path("M310 458 q26 8 44 2", "none",
    `stroke="#c65b4e" stroke-width="2.4" fill="none" stroke-linecap="round"`);
  // moonlight spill from the window, lamp cone, dust and grain over it all
  s += path("M44 226 L172 226 L262 448 L96 448 z", "rgba(150,190,255,0.07)");
  s += lightCone(320, 108, 26, 150, 210, "rgba(255,205,110,0.07)");
  s += dust(41, 34, 210, 90, 610, 340);
  s += speckle(7, 130, 0, 40, 640, 448);
  s += ell(320, 250, 300, 210, "rgba(255,190,110,0.05)");
  s += vignette(uid);
  return picture(uid, defs, s);
}
