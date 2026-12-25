import { useLayoutEffect, useState } from "preact/hooks";
import { walls } from "./assets";

export type Win = { id: string; z: number; min: boolean; max: boolean };
export type Theme = "auto" | "light" | "dark";

const saved = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private windows can block storage. The setting then lasts until the tab closes.
  }
};

const system = matchMedia("(prefers-color-scheme: dark)");

let state = {
  locked: true,
  wins: [] as Win[], // the order never changes, "z" decides which one is on top
  spotlight: false,
  theme: (saved("theme") ?? "auto") as Theme,
  wall: saved("wall") ?? "beach",
};
const listeners = new Set<() => void>();

const set = (patch: Partial<typeof state>) => {
  state = { ...state, ...patch };
  listeners.forEach((run) => run());
};

export function useStore() {
  const [, redraw] = useState(0);
  useLayoutEffect(() => {
    const run = () => redraw((n) => n + 1);
    listeners.add(run);
    return () => void listeners.delete(run);
  }, []);
  return state;
}

export const isDark = () => state.theme === "dark" || (state.theme === "auto" && system.matches);

function paint() {
  document.documentElement.classList.toggle("dark", isDark());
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
  set({});
});

export const setTheme = (theme: Theme) => {
  save("theme", theme);
  set({ theme });
  paint();
};
export const toggleDark = () => setTheme(isDark() ? "light" : "dark");
export const setWall = (wall: string) => {
  save("wall", wall);
  set({ wall });
  paint();
};

export const lock = (locked: boolean) => set({ locked, spotlight: false });
export const spotlight = (open: boolean) => set({ spotlight: open });

export const top = () => state.wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0];

export const open = (id: string) => {
  const z = Math.max(0, ...state.wins.map((w) => w.z)) + 1;
  const wins = state.wins.some((w) => w.id === id)
    ? state.wins.map((w) => (w.id === id ? { ...w, z, min: false } : w))
    : [...state.wins, { id, z, min: false, max: false }];
  set({ wins, spotlight: false });
};
export const close = (id: string) => set({ wins: state.wins.filter((w) => w.id !== id) });
export const change = (id: string, patch: Partial<Win>) =>
  set({ wins: state.wins.map((w) => (w.id === id ? { ...w, ...patch } : w)) });
