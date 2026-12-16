// Scene 3 — The Courtyard at Dusk: lanterns, a fence, an apple tree and
// the last of the light. Differences: one lantern's colour, a missing
// apple, the house window, a bird on the fence, a flower, the cat's
// scarf, and the watering can.
import {
  rect, circ, ell, path, line, shadow, starField, moon, cat,
  picture, gradient, seeded, vignetteDefs, vignette, speckle,
} from "./art-kit.js";

function lantern(x, y, body, glow) {
  let out = circ(x, y + 16, 30, glow);
  out += line(x, y - 14, x, y, "rgba(20,16,30,0.8)", 2.6);
  out += rect(x - 7, y - 2, 14, 6, "#5d3a20", 2);
  out += ell(x, y + 16, 17, 19, body);
  for (const dx of [-10, -4, 4, 10]) {
    out += path(`M ${x + dx} ${y - 1} q ${dx * 0.35} 17 0 34`, "none",
      `stroke="rgba(120,60,30,0.35)" stroke-width="2.2" fill="none"`);
  }
  out += ell(x - 5, y + 9, 5, 8, "rgba(255,255,255,0.5)");
  out += rect(x - 7, y + 33, 14, 6, "#5d3a20", 2);
  out += line(x, y + 39, x, y + 50, "#c94f42", 3);
  out += circ(x, y + 53, 3.6, "#c94f42");
  return out;
}

function flower(x, y, s, petal, center = "#ffd166") {
  let out = line(x, y, x, y - 22 * s, "#3e7a4e", 3.4 * s);
  out += ell(x - 8 * s, y - 10 * s, 8 * s, 3.6 * s, "#4a8a5f");
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    out += circ(x + Math.cos(a) * 8 * s, y - 26 * s + Math.sin(a) * 8 * s, 6.4 * s, petal);
  }
  out += circ(x, y - 26 * s, 4.6 * s, center);
  return out;
}

function bird(x, y) {
  let out = ell(x, y, 17, 12, "#5b84b8");
  out += circ(x + 14, y - 9, 9.5, "#6b96c8");
  out += ell(x - 2, y + 1, 10, 6.5, "#466a96");
  out += path(`M ${x + 22} ${y - 10} l 11 3 -11 4z`, "#e08a2e");
  out += circ(x + 17, y - 11, 2.2, "#1c2436");
  out += path(`M ${x - 15} ${y - 2} l -16 -7 3 13z`, "#466a96");
  out += ell(x + 8, y + 4, 8, 6, "#f2e3c2");
  out += line(x - 3, y + 11, x - 3, y + 18, "#e08a2e", 2.6);
  out += line(x + 5, y + 11, x + 5, y + 18, "#e08a2e", 2.6);
  return out;
}

export function drawCourtyard(twin, uid) {
  const defs =
    gradient(uid, "sky", [[0, "#2b2a5e"], [0.45, "#6b4468"], [0.78, "#c96a5e"], [1, "#e89a5e"]]) +
    gradient(uid, "grass", [[0, "#3e6b4a"], [1, "#2c5138"]]) + vignetteDefs(uid);

  let s = rect(0, 0, 640, 480, `url(#${uid}-sky)`);
  s += starField(53, 44, 10, 8, 630, 150);
  s += moon(78, 64, 21, "crescent", "#353468");
  for (const [cx, cy, cw] of [[210, 52, 64], [452, 38, 80], [574, 74, 52]]) {
    s += ell(cx, cy, cw, 13, "rgba(255,205,190,0.20)");
    s += ell(cx - cw * 0.4, cy + 7, cw * 0.62, 10, "rgba(255,190,175,0.16)");
  }
  for (const [bx, by] of [[268, 92], [302, 78], [520, 104]])
    s += path(`M ${bx - 9} ${by} q 9 -8 18 0 q 9 -8 18 0`, "none",
      `stroke="rgba(24,20,44,0.75)" stroke-width="2.6" fill="none" stroke-linecap="round"`);
  s += line(150, 30, 196, 52, "rgba(255,240,210,0.8)", 2.6);
  s += circ(150, 30, 3, "#fff3d9");
  // distant hills and rooftops
  s += path("M0 252 q90-58 190-30 q80 22 150-8 q110-46 300 6 v70 H0z", "#3a3a66");
  s += path("M430 238 l30-24 30 24zM452 238 v-34 h14 v34z", "#2c2c52");
  s += rect(440, 238, 44, 30, "#2c2c52");
  s += rect(456, 248, 11, 13, "#ffd98a", 1.5);

  // house on the left — its window goes dark in the twin
  s += shadow(118, 356, 96, 9);
  s += rect(36, 196, 164, 156, "#e8d8b8", 4);
  s += rect(36, 196, 164, 156, "none", 4, `stroke="rgba(120,90,50,0.35)" stroke-width="2.5" fill="none"`);
  for (let wy = 224; wy < 344; wy += 28) s += line(40, wy, 196, wy, "rgba(160,130,90,0.35)", 2.4);
  s += path("M22 202 L118 128 L214 202z", "#8a4460");
  s += path("M22 202 L118 128 L214 202 l-14 0 L118 142 L36 202z", "#a85570");
  for (let i = 0; i < 5; i++)
    s += line(44 + i * 8, 196 - i * 13, 192 - i * 8, 196 - i * 13, "rgba(90,40,55,0.35)", 2.4);
  s += rect(172, 196, 28, 156, "rgba(120,80,40,0.16)");
  s += rect(160, 138, 24, 40, "#b8a888");
  s += rect(156, 130, 32, 10, "#9a8a6e", 2);
  s += ell(176, 112, 10, 7, "rgba(255,255,255,0.4)");
  s += ell(188, 96, 13, 8, "rgba(255,255,255,0.3)");
  // round attic window
  s += circ(118, 178, 17, "#5d3a20");
  s += circ(118, 178, 13, "#ffd98a");
  s += line(105, 178, 131, 178, "#5d3a20", 3);
  s += line(118, 165, 118, 191, "#5d3a20", 3);
  // main window
  s += rect(62, 226, 74, 78, "#5d3a20", 6);
  s += rect(70, 234, 58, 62, twin ? "#2c3550" : "#ffd98a", 3);
  if (!twin) {
    s += circ(99, 258, 17, "rgba(255,180,80,0.55)");
    s += path("M84 296 q4-26 15-30 q11 4 15 30z", "#8a5a30"); // a plant silhouette
    s += circ(92, 262, 6, "#5f9e6e");
    s += circ(106, 258, 7, "#4a8a5f");
  } else {
    s += starField(4, 5, 76, 240, 122, 282, "#c8d4ea");
    s += path("M70 262 l58-20 M70 282 l58-20", "none", `stroke="rgba(200,212,234,0.28)" stroke-width="5" fill="none"`);
  }
  s += line(99, 234, 99, 296, "#5d3a20", 5);
  s += line(70, 265, 128, 265, "#5d3a20", 5);
  s += rect(56, 300, 86, 10, "#7a4c26", 3);
  for (const fx of [72, 92, 112, 128]) s += flower(fx, 302, 0.62, "#ff8f7a");
  // door with a wreath
  s += rect(150, 252, 44, 100, "#4a7a6b", 5);
  s += rect(157, 260, 30, 38, "#3e6b5c", 4);
  s += rect(157, 306, 30, 38, "#3e6b5c", 4);
  s += circ(172, 282, 13, "none", `stroke="#3e7a4e" stroke-width="7" fill="none"`);
  s += circ(163, 272, 3.6, "#c94f42");
  s += circ(181, 274, 3.6, "#ffd166");
  s += circ(172, 293, 3.6, "#ff8f7a");
  s += circ(186, 306, 3.6, "#c9a45c");
  s += rect(144, 348, 56, 9, "#9a8a6e", 3);

  // apple tree on the right — one apple is picked in the twin
  s += shadow(524, 360, 92, 10);
  s += path("M512 358 q4-70-8-118 l14-4 q10 44 12 78 q16-34 40-52 l10 10 q-30 26-38 62 q-4 16-4 24z", "#5d3a20");
  s += path("M516 268 q-34-18-52-44 l10-8 q22 26 48 38z", "#5d3a20");
  const canopy = [
    [470, 168, 52], [528, 138, 60], [580, 176, 50], [500, 206, 48], [562, 216, 44], [526, 182, 56],
  ];
  for (const [cx, cy, r] of canopy) s += circ(cx, cy, r, "#2e5a3e");
  for (const [cx, cy, r] of canopy) s += circ(cx - r * 0.28, cy - r * 0.3, r * 0.55, "#3a6e4c");
  for (const [cx, cy, r] of canopy) s += circ(cx + r * 0.3, cy + r * 0.42, r * 0.5, "rgba(16,40,26,0.35)");
  for (const [cx, cy, r] of canopy) s += circ(cx - r * 0.42, cy - r * 0.48, r * 0.34, "rgba(255,190,120,0.20)");
  const rnd = seeded(2024);
  for (let i = 0; i < 46; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = rnd() * 78;
    s += circ(526 + Math.cos(a) * rr, 182 + Math.sin(a) * rr * 0.78, 4 + rnd() * 5, rnd() < 0.5 ? "#46855c" : "#35684a");
  }
  const apples = [[468, 196], [512, 150], [556, 128], [592, 190], [536, 216], [488, 232], [578, 240]];
  apples.forEach(([ax, ay], i) => {
    if (twin && i === 1) {
      s += ell(ax + 6, ay - 8, 8, 4, "#4a8a5f"); // just the leaf remains
      return;
    }
    s += circ(ax, ay, 10, "#d94f42");
    s += circ(ax - 3.4, ay - 3.6, 3.4, "rgba(255,255,255,0.55)");
    s += line(ax, ay - 9, ax + 2, ay - 15, "#5d3a20", 2.6);
    s += ell(ax + 8, ay - 14, 7, 3.6, "#4a8a5f");
  });
  // swing hanging from the branch
  s += line(452, 232, 446, 316, "#c9b78f", 3);
  s += line(486, 240, 482, 316, "#c9b78f", 3);
  s += rect(438, 316, 56, 9, "#8a5a30", 3);

  // lantern string across the yard — the middle lantern changes colour
  s += path("M14 66 Q320 150 626 58", "none", `stroke="rgba(20,16,30,0.7)" stroke-width="2.6" fill="none"`);
  const lanternAt = (t) => {
    const x = 14 + (626 - 14) * t;
    const y = (1 - t) * (1 - t) * 66 + 2 * (1 - t) * t * 150 + t * t * 58;
    return [x, y];
  };
  const lanternColors = ["#ff9d7a", "#ffd166", "#ff8f7a", "#ffd166", "#ff9d7a"];
  for (let i = 0; i < 5; i++) {
    const [lx, ly] = lanternAt(0.1 + i * 0.2);
    const isMiddle = i === 2;
    const body = isMiddle && twin ? "#57c8b8" : lanternColors[i];
    const glow = isMiddle && twin ? "rgba(87,200,184,0.3)" : "rgba(255,190,110,0.3)";
    s += lantern(lx, ly + 12, body, glow);
  }

  // grass
  s += rect(0, 348, 640, 132, `url(#${uid}-grass)`);
  s += path("M0 348 q160-16 320-4 q180 12 320-2 v14 H0z", "#477a55");
  const grassRnd = seeded(88);
  for (let i = 0; i < 170; i++) {
    const gx = grassRnd() * 640;
    const gy = 362 + grassRnd() * 110;
    s += line(gx, gy, gx + (grassRnd() - 0.5) * 7, gy - 7 - grassRnd() * 6, "rgba(140,210,150,0.4)", 2);
  }
  // stepping-stone path from the door
  for (const [px, py, pr] of [[176, 372, 30], [206, 398, 36], [244, 428, 42], [292, 458, 48]]) {
    s += ell(px, py, pr, pr * 0.3, "#9a9a8e");
    s += ell(px - pr * 0.2, py - 2, pr * 0.6, pr * 0.18, "#b0b0a2");
  }

  // fence across the middle — a bird visits it in one picture
  for (let fx = 216; fx < 640; fx += 34) {
    s += path(`M ${fx} 352 v-62 l9-12 9 12 v62z`, "#8a6a4a");
    s += line(fx + 9, 292, fx + 9, 348, "rgba(0,0,0,0.16)", 2.4);
    s += line(fx + 4.5, 300, fx + 4.5, 344, "rgba(60,38,18,0.3)", 1.7);
    s += circ(fx + 9, 307, 1.9, "#4a3a28");
    s += circ(fx + 9, 335, 1.9, "#4a3a28");
  }
  s += rect(210, 302, 430, 10, "#7a5a3c");
  s += rect(210, 330, 430, 10, "#7a5a3c");
  if (!twin) s += bird(404, 268);
  // climbing roses on the fence
  for (const [rx, ry] of [[250, 318], [282, 296], [560, 322], [596, 300], [330, 334]]) {
    s += circ(rx, ry, 13, "#35684a");
    s += circ(rx - 4, ry - 3, 5.4, "#e87a9a");
    s += circ(rx + 6, ry + 4, 4.6, "#f09ab4");
    s += circ(rx + 1, ry - 8, 4.2, "#e87a9a");
  }

  // bench with the courtyard cat — its scarf changes colour
  s += shadow(320, 446, 118, 10);
  for (const bx of [232, 396]) {
    s += rect(bx, 398, 14, 46, "#3a3a44", 4);
    s += path(`M ${bx} 398 q-6-30 4-52 l12 0 q-6 26-2 52z`, "#3a3a44");
  }
  for (const sy of [352, 370, 388]) s += rect(226, sy, 188, 11, "#9a6a3e", 5);
  s += rect(220, 402, 200, 13, "#a87444", 6);
  s += rect(220, 402, 200, 5, "#c08a52", 2);
  s += rect(238, 384, 74, 20, "#c65b4e", 9);
  s += rect(238, 384, 74, 7, "#d97a6a", 3);
  s += cat(356, 404, 0.78, "#3e3e4e", "#d8d8e2", "up", null);
  // the scarf
  s += path("M338 356 q18 10 36 0 l-3 13 q-15 7-30 0z", twin ? "#57c8b8" : "#e8c96a");
  s += rect(366, 364, 11, 26, twin ? "#57c8b8" : "#e8c96a", 4);
  s += line(368, 390, 368, 397, twin ? "#3aa394" : "#c9a45c", 2.6);
  s += line(374, 390, 374, 397, twin ? "#3aa394" : "#c9a45c", 2.6);

  // watering can by the bench — its colour changes
  const canFill = twin ? "#c94f42" : "#4a8a8f";
  const canDark = twin ? "#a03a30" : "#3d7479";
  s += shadow(462, 452, 42, 6);
  s += path("M438 452 v-34 q0-8 10-8 h28 q10 0 10 8 v34z", canFill);
  s += ell(462, 410, 24, 6, canDark);
  s += path("M438 428 l-30-16 q-6-3-3 5 l26 24z", canFill);
  s += ell(406, 414, 9, 6, canDark);
  s += path("M486 420 q24 4 18 22", "none", `stroke="${canDark}" stroke-width="7" fill="none" stroke-linecap="round"`);
  s += path("M446 410 q16-16 32 0", "none", `stroke="${canDark}" stroke-width="6" fill="none"`);
  s += circ(462, 432, 9, "rgba(255,255,255,0.85)");
  s += path("M462 424 q6 8 0 14 q-6-6 0-14z", canFill);

  // flower beds — one tall sunflower is replaced by a pink bloom
  s += ell(104, 452, 104, 22, "#4a3524");
  s += ell(556, 456, 92, 20, "#4a3524");
  const bedLeft = [[36, "#e87a9a"], [66, "#ffd166"], [96, null], [126, "#a88ae0"], [156, "#ff8f7a"], [182, "#e87a9a"]];
  for (const [fx, color] of bedLeft) {
    if (color === null) {
      if (twin) {
        s += flower(fx, 452, 1.15, "#f09ab4");
      } else {
        // the sunflower
        s += line(fx, 452, fx, 392, "#3e7a4e", 5);
        s += ell(fx - 13, 424, 13, 5.4, "#4a8a5f");
        s += ell(fx + 13, 410, 13, 5.4, "#3e7a4e");
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          s += ell(fx + Math.cos(a) * 17, 380 + Math.sin(a) * 17, 10, 5.4, "#ffc46b",
            `transform="rotate(${a * 57.3} ${fx + Math.cos(a) * 17} ${380 + Math.sin(a) * 17})"`);
        }
        s += circ(fx, 380, 14, "#7a4c26");
        s += circ(fx - 4, 376, 2.4, "#5d3a20");
        s += circ(fx + 5, 383, 2.4, "#5d3a20");
        s += circ(fx + 1, 372, 2.4, "#5d3a20");
      }
    } else {
      s += flower(fx, 454, 0.95, color);
    }
  }
  for (const [fx, color] of [[496, "#ffd166"], [528, "#e87a9a"], [560, "#a88ae0"], [592, "#ff8f7a"], [618, "#ffd166"]]) {
    s += flower(fx, 458, 0.9, color);
  }
  // fireflies
  const ff = seeded(17);
  for (let i = 0; i < 16; i++) {
    const fx = 30 + ff() * 580;
    const fy = 300 + ff() * 130;
    s += circ(fx, fy, 5.5, "rgba(255,230,150,0.22)");
    s += circ(fx, fy, 2.1, "#ffe9a0");
  }

  // lantern light pooling on the grass, bench grain, foreground framing
  for (let i = 0; i < 5; i++) {
    const [lx] = lanternAt(0.1 + i * 0.2);
    s += ell(lx, 372, 52, 10, "rgba(255,190,110,0.10)");
  }
  for (const sy of [356, 374, 392]) s += line(232, sy, 408, sy, "rgba(70,42,16,0.4)", 1.8);
  for (const dx of [-18, 0, 18]) s += circ(275 + dx, 394, 3, "rgba(255,240,210,0.55)");
  for (const [fx, fy, fr] of [[8, 486, 54], [58, 494, 40], [632, 486, 56], [580, 496, 42]])
    s += circ(fx, fy, fr, "rgba(18,38,28,0.85)");
  for (const [fx, fy] of [[26, 452], [614, 450], [48, 466], [592, 468]])
    s += circ(fx, fy, 5, "rgba(255,190,170,0.8)");
  s += speckle(31, 110, 0, 348, 640, 480, "rgba(200,255,200,0.08)");
  s += ell(320, 210, 310, 220, "rgba(255,170,110,0.05)");
  s += vignette(uid);
  return picture(uid, defs, s);
}
