// Midnight Corner Store — a spot-the-difference game in three scenes.
// Click either picture where it differs from its twin; both pictures get
// ringed. Wrong clicks cost five seconds, hints cool down, and the clock
// is always running. Keyboard: arrows move the reticle, Enter marks,
// H hints, P pauses, Esc returns to the menu, 1-3 pick a scene.
import { LEVELS } from "./levels.js";
import { W, H } from "./art-kit.js";
import {
  playFound, playMiss, playHint, playWin, playLose, playClick, setMuted, isMuted,
} from "./audio.js";

const app = document.getElementById("app");
const statusEl = document.getElementById("status");
const params = new URLSearchParams(location.search);
const shot = params.get("shot");

const state = {
  screen: "start", // start | play
  levelIndex: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  hintId: null,
  hintUntil: 0,
  hintReadyAt: 0,
  timeLeft: 0,
  elapsed: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  message: "",
  overlay: null, // null | complete | gameover | paused
  reticle: { x: W / 2, y: H / 2, show: false },
  misses: [], // transient {side, x, y, at}
  frozen: false,
  unlocked: 1,
  best: {},
};

let lastTick = null;

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().differences.length - state.found.size;
const fmtTime = (sec) => {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

function announce(text) {
  statusEl.textContent = text;
}

function startLevel(index) {
  state.levelIndex = index;
  state.screen = "play";
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.hintId = null;
  state.hintReadyAt = 0;
  state.timeLeft = level().seconds;
  state.elapsed = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.overlay = null;
  state.misses = [];
  state.reticle.show = false;
  state.message = `Seven differences hide in ${level().short}. Click either picture where it changed.`;
  lastTick = null;
  announce(state.message);
  render();
}

function rating() {
  const par = level().seconds * 0.55;
  const penalty = state.mistakes * 9 + state.hintsUsed * 14;
  const effective = state.elapsed + penalty;
  if (effective <= par * 0.62) return { grade: "S", stars: 3, word: "Eagle-eyed!" };
  if (effective <= par) return { grade: "A", stars: 3, word: "Sharp eyes!" };
  if (effective <= par * 1.45) return { grade: "B", stars: 2, word: "Well spotted." };
  return { grade: "C", stars: 1, word: "Every difference found." };
}

function completeLevel() {
  const timeBonus = Math.round(state.timeLeft) * 5;
  state.score += timeBonus;
  state.overlay = "complete";
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length, state.levelIndex + 2));
  const prev = state.best[level().id] || 0;
  state.best[level().id] = Math.max(prev, state.score);
  state.message = `All seven found, with ${fmtTime(state.timeLeft)} to spare.`;
  announce(`Level complete. ${state.message}`);
  playWin();
  render();
}

function gameOver() {
  state.timeLeft = 0;
  state.overlay = "gameover";
  state.message = `Time's up — ${remaining()} difference${remaining() === 1 ? "" : "s"} stayed hidden.`;
  announce(state.message);
  playLose();
  render();
}

function markAt(side, x, y) {
  if (state.screen !== "play" || state.overlay || state.frozen) return;
  const diffs = level().differences;
  const hit = diffs
    .filter((d) => !state.found.has(d.id))
    .map((d) => ({ d, dist: Math.hypot(d.x - x, d.y - y) }))
    .filter(({ d, dist }) => dist <= d.r)
    .sort((a, b) => a.dist - b.dist)[0];

  if (hit) {
    state.found.add(hit.d.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    if (state.hintId === hit.d.id) state.hintId = null;
    state.message = `${hit.d.found} +${gained}${state.streak > 1 ? ` · streak ×${state.streak}` : ""}`;
    announce(`${hit.d.found} ${remaining()} remaining.`);
    playFound(state.streak);
    if (remaining() === 0) {
      completeLevel();
      return;
    }
  } else {
    const already = diffs.some((d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
    if (already) {
      state.message = "You already ringed that one — keep hunting.";
      announce(state.message);
      render();
      return;
    }
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.misses.push({ side, x, y, at: performance.now() });
    state.message = "Not there — five seconds gone. Look again, slowly.";
    announce(`Wrong spot. ${fmtTime(state.timeLeft)} left.`);
    playMiss();
    if (state.timeLeft <= 0) {
      gameOver();
      return;
    }
  }
  render();
}

function useHint() {
  if (state.screen !== "play" || state.overlay || state.frozen) return;
  const now = performance.now();
  if (state.hintsLeft <= 0) {
    state.message = "No hints left in this scene — trust your eyes.";
    render();
    return;
  }
  if (now < state.hintReadyAt) {
    state.message = `The lantern needs a moment — hint ready in ${Math.ceil((state.hintReadyAt - now) / 1000)}s.`;
    render();
    return;
  }
  const unfound = level().differences.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintId = pick.id;
  state.hintUntil = now + 2600;
  state.hintReadyAt = now + 15000;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 40);
  state.message = "The lantern glows around one hiding place…";
  announce("Hint shown.");
  playHint();
  render();
}

function tick(now) {
  requestAnimationFrame(tick);
  if (state.screen !== "play" || state.overlay || state.frozen) {
    lastTick = null;
    return;
  }
  if (lastTick === null) {
    lastTick = now;
    return;
  }
  const dt = Math.min(0.25, (now - lastTick) / 1000);
  lastTick = now;
  state.timeLeft -= dt;
  state.elapsed += dt;

  let dirty = false;
  if (state.hintId && now > state.hintUntil) {
    state.hintId = null;
    dirty = true;
  }
  const before = state.misses.length;
  state.misses = state.misses.filter((m) => now - m.at < 760);
  if (state.misses.length !== before) dirty = true;

  if (state.timeLeft <= 0) {
    gameOver();
    return;
  }
  // Repaint the clock about four times a second without rebuilding panels.
  if (!tick.acc || now - tick.acc > 240) {
    tick.acc = now;
    paintClock();
    paintHintButton();
  }
  if (dirty) render();
}
requestAnimationFrame(tick);

function paintClock() {
  const clock = document.getElementById("clock");
  const bar = document.getElementById("timebar-fill");
  const box = document.getElementById("timer-box");
  if (!clock) return;
  clock.textContent = `⏱ ${fmtTime(state.timeLeft)}`;
  const frac = Math.max(0, state.timeLeft / level().seconds);
  if (bar) bar.style.width = `${frac * 100}%`;
  if (box) box.classList.toggle("low", state.timeLeft <= 30);
}

function paintHintButton() {
  const btn = document.getElementById("hint-btn");
  if (!btn) return;
  const cooling = Math.ceil((state.hintReadyAt - performance.now()) / 1000);
  if (state.hintsLeft <= 0) {
    btn.textContent = "✦ No hints";
    btn.disabled = true;
  } else if (cooling > 0 && !state.frozen) {
    btn.textContent = `✦ Hint (${state.hintsLeft}) · ${cooling}s`;
    btn.disabled = true;
  } else {
    btn.textContent = `✦ Hint (${state.hintsLeft})`;
    btn.disabled = false;
  }
}

/* ---------------- rendering ---------------- */

function markerHtml(d) {
  const size = (d.r * 1.55) / W * 100;
  return `<div class="marker" style="left:${d.x / W * 100}%;top:${d.y / H * 100}%;width:${size}%;aspect-ratio:1"></div>`;
}

function panelHtml(side) {
  const twin = side === "right";
  const diffs = level().differences;
  const markers = diffs.filter((d) => state.found.has(d.id)).map(markerHtml).join("");
  const hintDiff = diffs.find((d) => d.id === state.hintId);
  const hint = hintDiff
    ? `<div class="hint-ring" style="left:${hintDiff.x / W * 100}%;top:${hintDiff.y / H * 100}%;width:${hintDiff.r * 1.7 / W * 100}%;aspect-ratio:1"></div>`
    : "";
  const misses = state.misses
    .filter((m) => m.side === side)
    .map((m) => `<div class="miss-x" style="left:${m.x / W * 100}%;top:${m.y / H * 100}%">✕</div>`)
    .join("");
  const reveal = state.overlay === "gameover"
    ? diffs.filter((d) => !state.found.has(d.id)).map((d) =>
      `<div class="hint-ring" style="left:${d.x / W * 100}%;top:${d.y / H * 100}%;width:${d.r * 1.55 / W * 100}%;aspect-ratio:1;animation:none;opacity:.85"></div>`).join("")
    : "";
  const reticle = side === "left" && state.reticle.show
    ? `<div class="reticle show" style="left:${state.reticle.x / W * 100}%;top:${state.reticle.y / H * 100}%"></div>`
    : "";
  return `
  <section class="panel">
    <div class="tag">${twin ? "Right picture" : "Left picture"}</div>
    <div class="scene-wrap" data-side="${side}" role="button" tabindex="0"
         aria-label="${twin ? "Right" : "Left"} picture of ${level().name}. Click a difference.">
      ${level().draw(twin, `${level().id}-${side}`)}
      ${markers}${hint}${reveal}${misses}${reticle}
    </div>
  </section>`;
}

function overlayHtml() {
  if (!state.overlay) return "";
  if (state.overlay === "paused") {
    return `<div class="overlay"><div class="card">
      <div class="kicker">Paused</div><h2>Tea break</h2>
      <p>The clock is holding its breath at ${fmtTime(state.timeLeft)}.</p>
      <div class="row"><button class="btn primary" data-action="resume">▶ Keep hunting</button>
      <button class="btn" data-action="menu">Menu</button></div>
    </div></div>`;
  }
  if (state.overlay === "gameover") {
    return `<div class="overlay"><div class="card">
      <div class="kicker">${level().name}</div><h2>Time's up</h2>
      <p>${state.message} The dashed rings show where they were hiding.</p>
      <div class="result-grid">
        <div class="cell"><div class="v">${state.found.size} / 7</div><div class="k">Found</div></div>
        <div class="cell"><div class="v">${state.mistakes}</div><div class="k">Wrong clicks</div></div>
        <div class="cell"><div class="v">${state.hintsUsed}</div><div class="k">Hints used</div></div>
        <div class="cell"><div class="v">${state.score}</div><div class="k">Score</div></div>
      </div>
      <div class="row"><button class="btn primary" data-action="retry">↻ Try again</button>
      <button class="btn" data-action="menu">Menu</button></div>
    </div></div>`;
  }
  const r = rating();
  const stars = "★".repeat(r.stars) + `<span class="dim">${"★".repeat(3 - r.stars)}</span>`;
  const hasNext = state.levelIndex < LEVELS.length - 1;
  return `<div class="overlay"><div class="card">
    <div class="kicker">${level().name} · complete</div>
    <h2>${r.word}</h2>
    <div class="stars">${stars}</div>
    <div class="rating-badge">${r.grade}</div>
    <div class="result-grid">
      <div class="cell"><div class="v">${fmtTime(state.elapsed)}</div><div class="k">Time taken</div></div>
      <div class="cell"><div class="v">${state.mistakes}</div><div class="k">Wrong clicks</div></div>
      <div class="cell"><div class="v">${state.hintsUsed}</div><div class="k">Hints used</div></div>
      <div class="cell"><div class="v">${state.score}</div><div class="k">Score</div></div>
    </div>
    <p>Best streak ×${state.bestStreak} · time bonus +${Math.round(state.timeLeft) * 5}</p>
    <div class="row">
      ${hasNext ? `<button class="btn primary" data-action="next">Next scene →</button>` : `<button class="btn primary" data-action="menu">All scenes cleared 🎉</button>`}
      <button class="btn" data-action="retry">↻ Replay</button>
      <button class="btn" data-action="menu">Menu</button>
    </div>
  </div></div>`;
}

function playHtml() {
  const diffs = level().differences;
  const dots = diffs.map((d) => `<i class="${state.found.has(d.id) ? "on" : ""}"></i>`).join("");
  const chips = diffs.map((d) => state.found.has(d.id)
    ? `<span class="chip found">✓ ${d.label}</span>`
    : `<span class="chip">? ? ?</span>`).join("");
  return `
  <header class="topbar">
    <div class="brand"><div class="moon">☾</div>
      <div><h1>Midnight Corner Store<small>Spot the difference</small></h1></div>
    </div>
    <span class="level-pill">Scene ${state.levelIndex + 1} · ${level().short}</span>
    <div class="hud-spacer"></div>
    <div class="found-box">
      <div class="count">${state.found.size} / ${diffs.length} found</div>
      <div class="dots">${dots}</div>
    </div>
    <div class="remaining"><div class="word">Still<br>hiding</div><div class="num">${remaining()}</div></div>
    <div class="timer-box ${state.timeLeft <= 30 ? "low" : ""}" id="timer-box">
      <div class="clock" id="clock">⏱ ${fmtTime(state.timeLeft)}</div>
      <div class="timebar"><i id="timebar-fill" style="width:${Math.max(0, state.timeLeft / level().seconds) * 100}%"></i></div>
    </div>
    <div class="stat"><div class="v">${state.score}</div><div class="k">Score</div></div>
    <div class="stat"><div class="v">${state.mistakes}</div><div class="k">Misses</div></div>
    <button class="btn primary" id="hint-btn" data-action="hint">✦ Hint (${state.hintsLeft})</button>
    <button class="btn icon" data-action="pause" title="Pause (P)">⏸</button>
    <button class="btn icon" data-action="sound" title="Sound on/off">${isMuted() ? "♪̸" : "♪"}</button>
    <button class="btn icon" data-action="menu" title="Menu (Esc)">☰</button>
  </header>
  <main class="stage">
    <div class="panels">${panelHtml("left")}${panelHtml("right")}</div>
    <div class="versus">vs</div>
    ${overlayHtml()}
  </main>
  <div class="under">
    <div class="message">🔍 ${state.message}</div>
    <div class="chips">${chips}</div>
    <div class="controls-line"><b>Click</b> either picture where it changed · wrong click <b>−5s</b> ·
      <b>H</b> hint · <b>←↑↓→</b> + <b>Enter</b> keyboard hunt · <b>P</b> pause · <b>Esc</b> menu</div>
  </div>`;
}

function startHtml() {
  const cards = LEVELS.map((lv, i) => `
    <button class="level-card" data-action="level" data-index="${i}">
      <div class="preview">${lv.draw(false, `card-${lv.id}`)}</div>
      <h3>${i + 1}. ${lv.name}</h3>
      <p class="sub">${lv.blurb}</p>
      <div class="meta">
        <span>7 differences</span><span>⏱ ${fmtTime(lv.seconds)}</span>
        ${state.best[lv.id] ? `<span>Best ${state.best[lv.id]}</span>` : ""}
      </div>
      <div class="play-row">
        <span class="diff-stars">${"★".repeat(lv.difficulty)}${"☆".repeat(3 - lv.difficulty)}</span>
        <span class="go">Play →</span>
      </div>
    </button>`).join("");
  return `
  <div class="hero">
    <div class="kicker">A spot-the-difference game · three scenes · seven secrets each</div>
    <h1>Midnight <em>Corner Store</em></h1>
    <p>Two pictures that look the same — but seven things quietly changed.
       Ring every difference before the clock runs out. Wrong clicks cost five
       seconds, and the lantern hint needs time to recharge.</p>
  </div>
  <div class="level-cards">${cards}</div>
  <div class="howto">
    <div>🖱 <span><b>Click</b> either picture</span></div>
    <div>✓ <span>Both twins get <b>ringed</b></span></div>
    <div>⏱ <span>Wrong click <b>−5 seconds</b></span></div>
    <div>✦ <span><b>3 hints</b> per scene</span></div>
    <div>⌨ <span><b>Arrows + Enter</b> to hunt by keyboard</span></div>
  </div>`;
}

function render() {
  app.innerHTML = state.screen === "start" ? startHtml() : playHtml();
  if (state.screen === "play") {
    paintClock();
    paintHintButton();
  }
}

/* ---------------- input ---------------- */

app.addEventListener("click", (event) => {
  const wrap = event.target.closest(".scene-wrap");
  if (wrap && state.screen === "play" && !state.overlay) {
    const rect = wrap.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * W;
    const y = (event.clientY - rect.top) / rect.height * H;
    const before = state.mistakes;
    markAt(wrap.dataset.side, x, y);
    if (state.mistakes > before) {
      const fresh = app.querySelector(`.scene-wrap[data-side="${wrap.dataset.side}"]`);
      if (fresh) {
        fresh.classList.remove("shake");
        void fresh.offsetWidth;
        fresh.classList.add("shake");
      }
    }
    return;
  }
  const btn = event.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === "level") { playClick(); startLevel(Number(btn.dataset.index)); }
  else if (action === "hint") useHint();
  else if (action === "pause") { state.overlay = "paused"; render(); }
  else if (action === "resume") { state.overlay = null; lastTick = null; render(); }
  else if (action === "retry") { playClick(); startLevel(state.levelIndex); }
  else if (action === "next") { playClick(); startLevel(state.levelIndex + 1); }
  else if (action === "menu") { playClick(); state.screen = "start"; state.overlay = null; render(); }
  else if (action === "sound") { setMuted(!isMuted()); render(); }
});

document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (state.screen === "start") {
    if (["1", "2", "3"].includes(key)) startLevel(Number(key) - 1);
    return;
  }
  if (key === "Escape") {
    if (state.overlay === "paused") { state.overlay = null; render(); }
    else { state.screen = "start"; state.overlay = null; render(); }
    return;
  }
  if (key.toLowerCase() === "p") {
    state.overlay = state.overlay === "paused" ? null : "paused";
    lastTick = null;
    render();
    return;
  }
  if (state.overlay) {
    if (key === "Enter" && state.overlay === "complete" && state.levelIndex < LEVELS.length - 1) {
      startLevel(state.levelIndex + 1);
    }
    return;
  }
  if (key.toLowerCase() === "h") { useHint(); return; }
  const step = event.shiftKey ? 6 : 22;
  const r = state.reticle;
  if (key.startsWith("Arrow")) {
    event.preventDefault();
    r.show = true;
    if (key === "ArrowLeft") r.x = Math.max(8, r.x - step);
    if (key === "ArrowRight") r.x = Math.min(W - 8, r.x + step);
    if (key === "ArrowUp") r.y = Math.max(8, r.y - step);
    if (key === "ArrowDown") r.y = Math.min(H - 8, r.y + step);
    render();
  } else if ((key === "Enter" || key === " ") && r.show) {
    event.preventDefault();
    markAt("left", r.x, r.y);
  }
});

/* ---------------- screenshot states ----------------
   ?shot=play|hint|complete|start freezes a representative moment so the
   screenshots in screenshots/ are real renders of this exact code. */
function applyShot() {
  if (!shot) return;
  state.frozen = true;
  if (shot === "start") {
    state.best = { store: 940 };
    render();
    return;
  }
  if (shot === "hint") {
    startLevel(1);
    state.frozen = true;
    for (const id of ["book", "lamp"]) state.found.add(id);
    state.hintId = "curtain";
    state.hintUntil = performance.now() + 60000;
    state.hintReadyAt = performance.now() + 11000;
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.mistakes = 1;
    state.score = 185;
    state.timeLeft = 74;
    state.elapsed = 91;
    state.message = "The lantern glows around one hiding place…";
    render();
    return;
  }
  if (shot === "complete") {
    startLevel(0);
    state.frozen = true;
    for (const d of level().differences) state.found.add(d.id);
    state.mistakes = 1;
    state.hintsUsed = 1;
    state.hintsLeft = 2;
    state.elapsed = 108;
    state.timeLeft = 72;
    state.score = 725 + Math.round(state.timeLeft) * 5;
    state.bestStreak = 4;
    state.overlay = "complete";
    state.message = "All seven found, with 1:12 to spare.";
    render();
    return;
  }
  // shot=play (the cover): mid-hunt in the store, three ringed, four hiding.
  startLevel(0);
  state.frozen = true;
  for (const id of ["jar", "cat-tail", "sign"]) state.found.add(id);
  state.mistakes = 1;
  state.score = 340;
  state.streak = 2;
  state.timeLeft = 96;
  state.elapsed = 84;
  state.message = "The sign swapped its star for a heart. +125 · streak ×2";
  render();
}

applyShot();
if (!shot) render();
