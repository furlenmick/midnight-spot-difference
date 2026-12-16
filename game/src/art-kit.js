// Tiny SVG building blocks shared by the three hand-drawn scenes.
// Every scene is a 640x480 picture; a scene function takes `twin` (false for
// the left picture, true for the right) and branches only where a difference
// lives, so the two pictures can never drift out of alignment.

export const W = 640;
export const H = 480;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const rect = (x, y, w, h, fill, rx = 0, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
export const circ = (cx, cy, r, fill, extra = "") =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
export const ell = (cx, cy, rx, ry, fill, extra = "") =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
export const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const line = (x1, y1, x2, y2, stroke, w = 3, extra = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
export const text = (x, y, s, size, fill, extra = "") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-family="Georgia, serif" font-weight="bold" text-anchor="middle" ${extra}>${esc(s)}</text>`;
export const group = (inner, extra = "") => `<g ${extra}>${inner}</g>`;

// A soft drop shadow ellipse that grounds an object on a surface.
export const shadow = (cx, cy, rx, ry = 7) =>
  ell(cx, cy, rx, ry, "rgba(10,8,20,0.28)");

// Deterministic pseudo-random from a seed, so both twins scatter stars and
// speckles in exactly the same places.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function starField(seed, count, x0, y0, x1, y1, color = "#ffeec4") {
  const rnd = seeded(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0);
    const y = y0 + rnd() * (y1 - y0);
    const r = 1 + rnd() * 1.9;
    const o = (0.35 + rnd() * 0.65).toFixed(2);
    out += circ(x.toFixed(1), y.toFixed(1), r.toFixed(1), color, `opacity="${o}"`);
  }
  return out;
}

// A crescent-or-full moon. `phase` is "full" or "crescent".
export function moon(cx, cy, r, phase, sky) {
  let out = circ(cx, cy, r + 26, "rgba(255,232,170,0.07)");
  out += circ(cx, cy, r + 13, "rgba(255,232,170,0.16)");
  out += circ(cx, cy, r, "#f7df9e");
  out += circ(cx - r * 0.34, cy - r * 0.22, r * 0.16, "#ecd28c");
  out += circ(cx + r * 0.3, cy + r * 0.36, r * 0.12, "#ecd28c");
  out += circ(cx + r * 0.42, cy - r * 0.4, r * 0.09, "#ecd28c");
  if (phase === "crescent") out += circ(cx + r * 0.52, cy - r * 0.18, r * 0.86, sky);
  return out;
}

// A sitting cat, drawn once and reused across scenes with different coats.
// `tail` is "up" or "curled"; `bow` is a colour or null.
export function cat(cx, cy, scale, coat, belly, tail, bow) {
  const s = scale;
  let out = "";
  if (tail === "up") {
    out += path(
      `M ${cx + 26 * s} ${cy - 6 * s} q ${30 * s} ${-8 * s} ${26 * s} ${-52 * s} q ${-2 * s} ${-16 * s} ${-14 * s} ${-14 * s} q ${-10 * s} ${2 * s} ${-8 * s} ${16 * s} q ${3 * s} ${34 * s} ${-16 * s} ${42 * s} z`,
      coat,
    );
    out += circ(cx + 39 * s, cy - 68 * s, 8 * s, belly);
  } else {
    out += path(
      `M ${cx + 24 * s} ${cy} q ${38 * s} ${4 * s} ${44 * s} ${-16 * s} q ${3 * s} ${-13 * s} ${-9 * s} ${-13 * s} q ${-11 * s} ${0} ${-13 * s} ${11 * s} q ${-4 * s} ${13 * s} ${-24 * s} ${12 * s} z`,
      coat,
    );
  }
  out += ell(cx, cy - 26 * s, 30 * s, 30 * s, coat); // body
  out += ell(cx, cy - 18 * s, 17 * s, 20 * s, belly); // chest
  out += ell(cx - 20 * s, cy - 2 * s, 13 * s, 6 * s, coat); // paws
  out += ell(cx + 20 * s, cy - 2 * s, 13 * s, 6 * s, coat);
  out += circ(cx, cy - 66 * s, 24 * s, coat); // head
  out += path(`M ${cx - 20 * s} ${cy - 80 * s} l ${4 * s} ${-17 * s} l ${13 * s} ${11 * s} z`, coat); // ears
  out += path(`M ${cx + 20 * s} ${cy - 80 * s} l ${-4 * s} ${-17 * s} l ${-13 * s} ${11 * s} z`, coat);
  out += path(`M ${cx - 15 * s} ${cy - 81 * s} l ${2 * s} ${-9 * s} l ${7 * s} ${6 * s} z`, "#f2a7a7");
  out += path(`M ${cx + 15 * s} ${cy - 81 * s} l ${-2 * s} ${-9 * s} l ${-7 * s} ${6 * s} z`, "#f2a7a7");
  // stripes
  for (const dx of [-12, 0, 12]) {
    out += line(cx + dx * s, cy - 88 * s, cx + dx * s, cy - 79 * s, "rgba(60,35,20,0.35)", 3.4 * s);
  }
  // closed, contented eyes + nose + whiskers
  out += path(`M ${cx - 14 * s} ${cy - 66 * s} q ${5 * s} ${5 * s} ${10 * s} 0`, "none", `stroke="#3a2a1c" stroke-width="${2.6 * s}" fill="none" stroke-linecap="round"`);
  out += path(`M ${cx + 4 * s} ${cy - 66 * s} q ${5 * s} ${5 * s} ${10 * s} 0`, "none", `stroke="#3a2a1c" stroke-width="${2.6 * s}" fill="none" stroke-linecap="round"`);
  out += path(`M ${cx - 3.4 * s} ${cy - 58 * s} h ${6.8 * s} l ${-3.4 * s} ${4.4 * s} z`, "#d96a6a");
  for (const side of [-1, 1]) {
    out += line(cx + side * 12 * s, cy - 56 * s, cx + side * 30 * s, cy - 59 * s, "rgba(255,255,255,0.75)", 1.7 * s);
    out += line(cx + side * 12 * s, cy - 52 * s, cx + side * 29 * s, cy - 48 * s, "rgba(255,255,255,0.75)", 1.7 * s);
  }
  out += ell(cx - 17 * s, cy - 57 * s, 6 * s, 3.6 * s, "rgba(242,150,140,0.45)");
  out += ell(cx + 17 * s, cy - 57 * s, 6 * s, 3.6 * s, "rgba(242,150,140,0.45)");
  for (const px of [-20, 20]) for (const dx of [-5, 0, 5])
    out += line(cx + (px + dx) * s, cy - 6 * s, cx + (px + dx) * s, cy - 1 * s, "rgba(60,35,20,0.35)", 1.8 * s);
  if (bow) {
    const bx = cx + 17 * s;
    const by = cy - 84 * s;
    out += path(`M ${bx} ${by} l ${-13 * s} ${-8 * s} v ${16 * s} z`, bow);
    out += path(`M ${bx} ${by} l ${13 * s} ${-8 * s} v ${16 * s} z`, bow);
    out += circ(bx, by, 4.6 * s, bow);
  }
  return out;
}

// A hanging string of warm bulbs sagging between two points.
export function stringLights(x0, x1, y, sag, count, colors) {
  let out = path(`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`, "none",
    `stroke="rgba(20,16,30,0.65)" stroke-width="2.4" fill="none"`);
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const x = x0 + (x1 - x0) * t;
    const yy = y + sag * 2 * 2 * t * (1 - t);
    const c = colors[i % colors.length];
    out += line(x, yy, x, yy + 7, "rgba(20,16,30,0.8)", 2.4);
    out += circ(x, yy + 13, 15, c, `opacity="0.14"`);
    out += circ(x, yy + 13, 9.5, c, `opacity="0.28"`);
    out += circ(x, yy + 13, 5.2, c);
    out += circ(x - 1.6, yy + 11, 1.7, "rgba(255,255,255,0.85)");
  }
  return out;
}

// A potted plant; `flower` adds one coral bloom, `blooms` counts buds.
export function pottedPlant(cx, baseY, scale, flower) {
  const s = scale;
  let out = "";
  const leaf = (dx, dy, rot, len, fill) =>
    path(`M ${cx} ${baseY - 34 * s} q ${dx * s} ${dy * s} ${rot * s} ${-len * s} q ${-dx * 0.4 * s} ${len * 0.55 * s} ${-rot * 0.55 * s} ${len * 0.72 * s} z`, fill);
  out += leaf(-26, -26, -34, 52, "#2e7d5b");
  out += leaf(26, -26, 34, 52, "#35916a");
  out += leaf(-12, -40, -16, 66, "#3da374");
  out += leaf(12, -40, 16, 66, "#2e7d5b");
  out += leaf(0, -48, 0, 74, "#46b183");
  if (flower) {
    const fx = cx + 15 * s;
    const fy = baseY - 96 * s;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      out += circ(fx + Math.cos(a) * 8.5 * s, fy + Math.sin(a) * 8.5 * s, 7 * s, "#ff8f7a");
    }
    out += circ(fx, fy, 5.4 * s, "#ffd166");
  }
  out += path(`M ${cx - 24 * s} ${baseY - 36 * s} h ${48 * s} l ${-6 * s} ${36 * s} h ${-36 * s} z`, "#c1663e");
  out += rect(cx - 27 * s, baseY - 44 * s, 54 * s, 11 * s, "#a85430", 3 * s);
  out += rect(cx - 27 * s, baseY - 44 * s, 54 * s, 4 * s, "#cf7a4e", 2 * s);
  out += path(`M ${cx + 12 * s} ${baseY - 34 * s} h ${12 * s} l ${-6 * s} ${34 * s} h ${-9 * s} z`, "rgba(0,0,0,0.18)");
  return out;
}

// A round wall clock; hands given as [hourAngle, minuteAngle] in degrees.
export function wallClock(cx, cy, r, hourDeg, minuteDeg) {
  let out = circ(cx + 4, cy + 6, r + 5, "rgba(0,0,0,0.3)");
  out += circ(cx, cy, r + 5, "#5d3a20");
  out += circ(cx, cy, r, "#fdf3da");
  out += circ(cx, cy, r - 4, "none", `stroke="#e5d3a8" stroke-width="2" fill="none"`);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    out += line(
      cx + Math.sin(a) * (r - (big ? 11 : 8)), cy - Math.cos(a) * (r - (big ? 11 : 8)),
      cx + Math.sin(a) * (r - 4), cy - Math.cos(a) * (r - 4),
      "#7a5a34", big ? 3.4 : 2,
    );
  }
  const hand = (deg, len, w, color) => {
    const a = (deg * Math.PI) / 180;
    return line(cx, cy, cx + Math.sin(a) * len, cy - Math.cos(a) * len, color, w);
  };
  out += hand(hourDeg, r * 0.52, 5, "#3a2a1c");
  out += hand(minuteDeg, r * 0.78, 3.6, "#3a2a1c");
  out += ell(cx - r * 0.38, cy - r * 0.45, r * 0.34, r * 0.18, "rgba(255,255,255,0.35)",
    `transform="rotate(-32 ${cx - r * 0.38} ${cy - r * 0.45})"`);
  out += circ(cx, cy, 4.4, "#c1663e");
  return out;
}

// Radial gradient def (for vignettes and light pools).
export const radial = (uid, name, stops) =>
  `<radialGradient id="${uid}-${name}" cx="0.5" cy="0.46" r="0.78">` +
  stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("") +
  `</radialGradient>`;

// Soft darkened edges that make a flat picture read as a lit room / dusk yard.
export const vignetteDefs = (uid) =>
  radial(uid, "vig", [[0.58, "rgba(8,6,18,0)"], [0.86, "rgba(8,6,18,0.16)"], [1, "rgba(8,6,18,0.42)"]]);
export const vignette = (uid) => rect(0, 0, W, H, `url(#${uid}-vig)`);

// Deterministic dust motes drifting in lamplight (same in both twins).
export function dust(seed, count, x0, y0, x1, y1) {
  const rnd = seeded(seed);
  let out = "";
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0);
    out += circ(x.toFixed(1), y.toFixed(1), (0.9 + rnd() * 1.6).toFixed(1),
      "rgba(255,226,170,0.5)", `opacity="${(0.25 + rnd() * 0.55).toFixed(2)}"`);
  }
  return out;
}

// Fine paper-grain speckle over a region, for a hand-printed texture.
export function speckle(seed, count, x0, y0, x1, y1, color = "rgba(255,240,210,0.10)") {
  const rnd = seeded(seed);
  let out = "";
  for (let i = 0; i < count; i++)
    out += circ((x0 + rnd() * (x1 - x0)).toFixed(1), (y0 + rnd() * (y1 - y0)).toFixed(1),
      (0.7 + rnd() * 1.3).toFixed(1), color);
  return out;
}

// A translucent cone of light falling from a lamp or window.
export const lightCone = (x, y, halfTop, halfBottom, depth, color) =>
  path(`M ${x - halfTop} ${y} L ${x + halfTop} ${y} L ${x + halfBottom} ${y + depth} L ${x - halfBottom} ${y + depth} z`, color);

// Wrap scene markup in a full SVG picture with its own gradient defs.
// `uid` keeps gradient ids unique when both twins are on the page.
export function picture(uid, defs, inner) {
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="scene picture" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${inner}</svg>`;
}

export const gradient = (uid, name, stops, vertical = true) =>
  `<linearGradient id="${uid}-${name}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">` +
  stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("") +
  `</linearGradient>`;
