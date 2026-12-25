// Suyash's own album. There are no audio files: synth.ts plays every note in the browser.
// Notes are numbers as on a piano keyboard, 60 is the middle C. One character in "drums" is a sixteenth.
export type Song = {
  title: string;
  about: string;
  cover: string;
  bpm: number;
  bars: number;
  swing: number;
  seed: number;
  chords: number[][];
  scale: number[];
  keys: "warm" | "bright" | "air";
  bass: string;
  kick: string;
  snare: string;
  hat: string;
};

export const ARTIST = "Suyash Singh";
export const songs: Song[] = [
  {
    title: "First Commit", about: "Slow beats for late nights", cover: "linear-gradient(140deg,#ff9a6b,#c93a5b 55%,#4a1f5c)",
    bpm: 76, bars: 40, swing: 0.16, seed: 11, keys: "warm",
    chords: [[50, 57, 60, 65, 69], [55, 59, 65, 69, 72], [48, 55, 59, 64, 67], [45, 55, 60, 64, 67]],
    scale: [72, 74, 76, 79, 81, 84], bass: "x......x..x.....", kick: "x.....x...x.....", snare: "....x.......x...", hat: "x.x.x.x.x.x.x.xx",
  },
  {
    title: "Night Build", about: "Neon lights and a green progress bar", cover: "linear-gradient(140deg,#2ad1ff,#5b3df5 50%,#e0359b)",
    bpm: 104, bars: 56, swing: 0, seed: 29, keys: "bright",
    chords: [[45, 57, 60, 64, 69], [41, 53, 57, 60, 65], [48, 55, 60, 64, 67], [43, 55, 59, 62, 67]],
    scale: [69, 72, 74, 76, 79, 81], bass: "x.x.x.x.x.x.x.x.", kick: "x...x...x...x...", snare: "....x.......x...", hat: "..x...x...x...x.",
  },
  {
    title: "All Tests Green", about: "The good part of the day", cover: "linear-gradient(140deg,#d9f26b,#2fb56a 55%,#0b5f6b)",
    bpm: 92, bars: 48, swing: 0.1, seed: 47, keys: "bright",
    chords: [[53, 57, 60, 64, 69], [55, 59, 62, 67, 71], [52, 55, 59, 64, 67], [57, 60, 64, 67, 72]],
    scale: [72, 74, 76, 79, 81, 83], bass: "x..x..x...x..x..", kick: "x..x..x...x.....", snare: "....x.......x..x", hat: "x.xxx.x.x.xxx.x.",
  },
  {
    title: "Merge at Sunrise", about: "No drums, only air", cover: "linear-gradient(140deg,#ffe3a6,#f2909c 50%,#6f86d6)",
    bpm: 62, bars: 28, swing: 0, seed: 71, keys: "air",
    chords: [[48, 55, 64, 67, 74], [45, 52, 60, 67, 71], [41, 53, 60, 64, 69], [43, 50, 59, 64, 69]],
    scale: [72, 76, 79, 81, 84, 88], bass: "x...............", kick: "................", snare: "................", hat: "................",
  },
];
export const songLength = (s: Song) => (s.bars * 4 * 60) / s.bpm;
