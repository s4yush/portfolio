import { songs } from "./songs";
import { get, set } from "./store";

let ctx: AudioContext | undefined;
let loud: GainNode;
let turn = 0;
let now: { stop: () => void; at: () => number } | null = null;
let paused = 0;
export let analyser: AnalyserNode | undefined;

export const setLoud = () => loud?.gain.setTargetAtTime((get().volume / 100) ** 1.6, ctx!.currentTime, 0.03);
export const position = () => now?.at() ?? paused;

export async function play(index = get().song?.index ?? 0, from = index === get().song?.index ? paused : 0) {
  // Browsers allow sound only from a click, so this has to come before the first wait.
  if (!ctx) {
    ctx = new AudioContext();
    loud = ctx.createGain();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;
    const press = ctx.createDynamicsCompressor();
    loud.connect(press).connect(analyser).connect(ctx.destination);
    loud.gain.value = (get().volume / 100) ** 1.6;
  }
  void ctx.resume();
  const mine = ++turn;
  paused = from;
  const { title, cover } = songs[index];
  now?.stop();
  now = null;
  set({ song: { index, title, cover, playing: true } });
  const { start } = await import("./synth");
  if (mine === turn) now = start(ctx, loud, songs[index], from, () => skip(1));
}
export function pause() {
  const { song } = get();
  if (!song) return;
  turn++;
  paused = position();
  now?.stop();
  now = null;
  set({ song: { ...song, playing: false } });
}
export const toggle = () => (get().song?.playing ? pause() : play());
export const seek = (seconds: number) => {
  paused = seconds;
  if (get().song?.playing) play(get().song!.index, seconds);
};
export const skip = (by: number) => {
  const index = ((get().song?.index ?? 0) + by + songs.length) % songs.length;
  paused = 0;
  return play(index, 0);
};

// A short bell for timers, alarms and the camera.
export function chime(notes = [76, 83, 88]) {
  const c = ctx ?? new AudioContext();
  notes.forEach((n, i) => {
    const osc = c.createOscillator();
    const amp = c.createGain();
    const t = c.currentTime + i * 0.13;
    osc.frequency.value = 440 * 2 ** ((n - 69) / 12);
    amp.gain.setValueAtTime((get().volume / 100) * 0.25, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    osc.connect(amp).connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.75);
  });
}
