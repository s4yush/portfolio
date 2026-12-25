import type { Song } from "./songs";

const hz = (note: number) => 440 * 2 ** ((note - 69) / 12);
// The same step always gives the same number, so a song sounds the same every time.
const dice = (seed: number, step: number) => {
  let n = Math.imul(seed * 7919 + step * 104729, 2654435761) >>> 0;
  n = Math.imul(n ^ (n >>> 15), 2246822519) >>> 0;
  return ((n ^ (n >>> 13)) >>> 0) / 2 ** 32;
};

let noise: AudioBuffer, room: AudioBuffer;
function prepare(ctx: BaseAudioContext) {
  if (noise?.sampleRate === ctx.sampleRate) return;
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  noise.getChannelData(0).forEach((_, i, a) => (a[i] = Math.random() * 2 - 1));
  room = ctx.createBuffer(2, ctx.sampleRate * 2, ctx.sampleRate);
  for (const side of [0, 1]) room.getChannelData(side).forEach((_, i, a) => (a[i] = (Math.random() * 2 - 1) * (1 - i / a.length) ** 3));
}

export function start(ctx: BaseAudioContext, out: AudioNode, song: Song, from: number, done: () => void) {
  prepare(ctx);
  const step = 60 / song.bpm / 4;
  const total = song.bars * 16;
  const first = Math.min(total - 1, Math.max(0, Math.floor(from / step)));
  const zero = ctx.currentTime + 0.08 - first * step;

  const bus = ctx.createGain();
  const echo = ctx.createConvolver();
  const wet = ctx.createGain();
  echo.buffer = room;
  wet.gain.value = song.keys === "air" ? 0.55 : 0.28;
  bus.gain.value = 0.85;
  bus.connect(out);
  echo.connect(wet).connect(bus);

  const tone = (type: OscillatorType, freq: number, t: number, len: number, loud: number, cut: number, attack = 0.01, detune = 0, room = 0.4) => {
    const osc = ctx.createOscillator();
    const low = ctx.createBiquadFilter();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;
    low.frequency.value = cut;
    amp.gain.setValueAtTime(0, t);
    amp.gain.linearRampToValueAtTime(loud, t + attack);
    amp.gain.setTargetAtTime(0, t + attack + len * 0.35, len * 0.3);
    osc.connect(low).connect(amp).connect(bus);
    if (room) {
      const send = ctx.createGain();
      send.gain.value = room;
      amp.connect(send).connect(echo);
    }
    osc.start(t);
    osc.stop(t + attack + len * 1.9);
  };
  const hiss = (t: number, len: number, loud: number, type: BiquadFilterType, freq: number) => {
    const src = ctx.createBufferSource();
    const band = ctx.createBiquadFilter();
    const amp = ctx.createGain();
    src.buffer = noise;
    band.type = type;
    band.frequency.value = freq;
    amp.gain.setValueAtTime(loud, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(band).connect(amp).connect(bus);
    src.start(t, Math.random() * 0.5, len);
  };
  const thump = (t: number) => {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.frequency.setValueAtTime(130, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    amp.gain.setValueAtTime(0.75, t);
    amp.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    osc.connect(amp).connect(bus);
    osc.start(t);
    osc.stop(t + 0.35);
  };

  const play = (n: number) => {
    const bar = n >> 4;
    const s = n & 15;
    const t = zero + (n + (s % 4 === 2 ? song.swing * 2 : 0)) * step;
    const chord = song.chords[bar % song.chords.length];
    const ends = bar >= song.bars - 4;
    const rest = bar % 16 === 15; // a breath before the next part
    const beat = bar >= 4 && !ends && !rest;

    if (s === 0 || (song.keys !== "air" && s === 10)) {
      const long = step * (s ? 5 : song.keys === "air" ? 18 : 11);
      chord.slice(1).forEach((note, i) => {
        const at = t + i * (song.keys === "air" ? 0.09 : 0.014);
        const loud = s ? 0.035 : 0.06;
        if (song.keys === "warm") {
          tone("triangle", hz(note), at, long, loud * 1.5, 1300, 0.012);
          tone("sine", hz(note + 12), at, long * 0.5, loud * 0.4, 3000, 0.005);
        } else if (song.keys === "bright") {
          tone("sawtooth", hz(note), at, long, loud * 0.6, 1100 + 500 * Math.sin(bar), 0.02, -7);
          tone("sawtooth", hz(note), at, long, loud * 0.6, 1100, 0.02, 7);
        } else {
          tone("sine", hz(note), at, long, loud * 1.3, 2400, 0.7, -4, 0.8);
          tone("triangle", hz(note), at, long, loud * 0.6, 900, 0.9, 5, 0.8);
        }
      });
    }
    if (song.bass[s] === "x" && bar >= 2) {
      const root = chord[0] - (chord[0] > 47 ? 12 : 0);
      tone("triangle", hz(root), t, step * 2.6, song.keys === "air" ? 0.13 : 0.26, 420, 0.01, 0, 0);
    }
    if (beat) {
      if (song.kick[s] === "x") thump(t);
      if (song.snare[s] === "x") {
        hiss(t, 0.16, 0.24, "bandpass", 1900);
        tone("triangle", 190, t, 0.08, 0.12, 900, 0.002, 0, 0.3);
      }
      if (song.hat[s] === "x") hiss(t, s % 4 === 2 ? 0.07 : 0.035, 0.05 + 0.03 * dice(song.seed, n), "highpass", 7500);
    }
    // The tune repeats every four bars and changes a little in every second round.
    const tune = bar >= (song.keys === "air" ? 2 : 8) && !ends && bar % 16 < 12;
    if (tune && s % 2 === 0) {
      const at = (bar % 4) * 16 + s + (bar % 8 > 5 ? 64 : 0);
      if (dice(song.seed, at) < (s % 4 ? 0.26 : 0.5)) {
        const note = song.scale[Math.floor(dice(song.seed + 1, at) * song.scale.length)];
        tone(song.keys === "bright" ? "square" : "triangle", hz(note), t, step * 3, song.keys === "bright" ? 0.028 : 0.075, 2600, 0.008, 0, 0.7);
      }
    }
  };

  let n = first;
  // Browsers slow timers in hidden tabs to one a second, so stay a little ahead of the sound.
  const ahead = () => {
    while (n < total && zero + n * step < ctx.currentTime + 1.6) play(n++);
    if (n >= total && ctx.currentTime > zero + total * step + 1.5) {
      stop();
      done();
    }
  };
  ahead();
  const timer = setInterval(ahead, 200);
  const stop = () => {
    clearInterval(timer);
    bus.gain.setTargetAtTime(0, ctx.currentTime, 0.04);
    setTimeout(() => bus.disconnect(), 400);
  };
  return { stop, at: () => Math.min(total * step, Math.max(0, ctx.currentTime - zero)), renderAll: () => { while (n < total) play(n++); } };
}
