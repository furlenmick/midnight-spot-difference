// Small WebAudio chimes, synthesized on the spot — no audio files to load.
let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, start, length, type = "sine", gain = 0.16) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

function ensure() {
  if (muted) return false;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return true;
}

export function playFound(streak = 1) {
  if (!ensure()) return;
  const base = 660 + Math.min(streak, 6) * 45;
  tone(base, 0, 0.22, "sine", 0.18);
  tone(base * 1.5, 0.09, 0.3, "sine", 0.16);
  tone(base * 2, 0.18, 0.36, "triangle", 0.1);
}

export function playMiss() {
  if (!ensure()) return;
  tone(196, 0, 0.24, "triangle", 0.14);
  tone(147, 0.1, 0.3, "triangle", 0.12);
}

export function playHint() {
  if (!ensure()) return;
  tone(880, 0, 0.18, "sine", 0.12);
  tone(1174, 0.12, 0.26, "sine", 0.12);
}

export function playWin() {
  if (!ensure()) return;
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, "triangle", 0.16));
  tone(1318, 0.55, 0.6, "sine", 0.14);
}

export function playLose() {
  if (!ensure()) return;
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, "triangle", 0.13));
}

export function playClick() {
  if (!ensure()) return;
  tone(520, 0, 0.09, "triangle", 0.08);
}
