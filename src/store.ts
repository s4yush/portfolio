import { useLayoutEffect, useState } from "preact/hooks";
import { walls } from "./walls";

export type Win = { id: string; z: number; min: boolean; max: boolean };
export type Notice = { id: number; icon: string; title: string; text: string; at: number };
export type Panel = "" | "spotlight" | "launchpad" | "control" | "notices";
export type Power = "on" | "boot" | "sleep" | "off";
export type Line = { mine: boolean; text: string; page?: string }; // "page" is the note an answer comes from
export type Alarm = { id: number; time: string; on: boolean };

const read = <T,>(key: string, or: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value === null ? or : typeof or === "string" ? (value as T) : JSON.parse(value);
  } catch {
    return or;
  }
};
export const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
  } catch {
    // Private windows can block storage. The value then lasts until the tab closes.
  }
};
export { read };

// Remembered in this browser.
const prefs = {
  theme: read("theme", "auto"),
  wall: read("wall", "beach"),
  accent: read("accent", "#d42c23"),
  side: read("side", "bottom"), // where the Dock is
  dock: read("dock", 44),
  grow: read("grow", 26),
  volume: read("volume", 60),
  brightness: read("brightness", 100),
  voice: read("voice", false),
  wifi: read("wifi", true),
  bluetooth: read("bluetooth", true),
  airdrop: read("airdrop", true),
  focus: read("focus", false),
  alarms: read("alarms", [] as Alarm[]),
};

let state = {
  ...prefs,
  power: "on" as Power,
  locked: true,
  panel: "" as Panel,
  wins: [] as Win[], // the order never changes, "z" decides which one is on top
  song: null as null | { index: number; title: string; cover: string; playing: boolean },
  notices: [] as Notice[],
  toast: 0,
  timer: null as null | { end: number; total: number; left?: number }, // "left" is set while it is paused
  chats: {} as Record<string, Line[]>,
  thinking: "", // the chat that waits for an answer
  safari: "", // the page Safari should open next
  bear: "", // the note Bear should show next
  camera: [] as string[], // photos taken in FaceTime, gone when the tab closes
};
export type State = typeof state;
const listeners = new Set<() => void>();

export const get = () => state;
export const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((run) => run());
};

// Redraws only when one of the named values changes.
export function useStore<K extends keyof State>(...keys: K[]): Pick<State, K> {
  const [, redraw] = useState(0);
  useLayoutEffect(() => {
    let last = state;
    const run = () => {
      if (keys.some((k) => last[k] !== state[k])) redraw((n) => n + 1);
      last = state;
    };
    listeners.add(run);
    return () => void listeners.delete(run);
  }, []);
  return state;
}

const system = matchMedia("(prefers-color-scheme: dark)");
export const isDark = () => state.theme === "dark" || (state.theme === "auto" && system.matches);
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function paint() {
  const root = document.documentElement;
  root.classList.toggle("dark", isDark());
  root.style.setProperty("--accent", state.accent);
  root.style.setProperty("--dock", `${state.dock}px`);
  root.style.setProperty("--grow-by", `${state.grow}px`);
  root.style.setProperty("--dim", String((100 - state.brightness) / 130));
  const wall = walls.find((w) => w.id === state.wall) ?? walls[0];
  const [big, small] = isDark() ? wall.dark : wall.light;
  const [source, img] = document.getElementById("wall")!.children as unknown as [HTMLSourceElement, HTMLImageElement];
  if (img.getAttribute("src") !== big) {
    source.srcset = small;
    img.src = big;
  }
}
paint();
system.addEventListener("change", () => {
  paint();
  set({ panel: state.panel });
});

export function setPref<K extends keyof typeof prefs>(key: K, value: (typeof prefs)[K]) {
  write(key, value);
  const change = () => {
    set({ [key]: value } as Partial<State>);
    paint();
  };
  // Colours fade from one look to the next instead of jumping.
  const fades = key === "theme" || key === "wall";
  if (fades && "startViewTransition" in document && !still()) document.startViewTransition(change);
  else change();
}
export const toggleDark = () => setPref("theme", isDark() ? "light" : "dark");

export const show = (panel: Panel) => set({ panel: state.panel === panel ? "" : panel, toast: 0 });
export const lock = () => set({ locked: true, panel: "" });

let noticeId = 0;
export function notify(title: string, text: string, icon = "suyash") {
  const notice = { id: ++noticeId, icon, title, text, at: Date.now() };
  set({ notices: [notice, ...state.notices].slice(0, 20), toast: state.focus || state.panel ? 0 : notice.id });
  setTimeout(() => state.toast === notice.id && set({ toast: 0 }), 5000);
}

export const top = () => state.wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0];
export const open = (id: string) => {
  if (id === "launchpad") return show("launchpad");
  const z = Math.max(0, ...state.wins.map((w) => w.z)) + 1;
  const wins = state.wins.some((w) => w.id === id)
    ? state.wins.map((w) => (w.id === id ? { ...w, z, min: false } : w))
    : [...state.wins, { id, z, min: false, max: false }];
  set({ wins, panel: "" });
};
export const close = (id: string) => set({ wins: state.wins.filter((w) => w.id !== id) });
export const change = (id: string, patch: Partial<Win>) =>
  set({ wins: state.wins.map((w) => (w.id === id ? { ...w, ...patch } : w)) });
export const browse = (safari: string) => {
  set({ safari });
  open("safari");
};
