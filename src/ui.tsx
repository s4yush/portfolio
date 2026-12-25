import type { ComponentChildren, ComponentProps } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";

const names = (files: Record<string, string>) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split("/").pop()!.split(".")[0], url]));
export const icons = names(import.meta.glob("./assets/icons/*", { eager: true, import: "default" }));
export const photos = names(import.meta.glob("./assets/photos/*", { eager: true, import: "default" }));

const paths = {
  search: "M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.300 15.300 20 20",
  moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  up: "M12 19V5M6 11l6-6 6 6",
  plus: "M12 5v14M5 12h14",
  close: "M6 6l12 12M18 6L6 18",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",
  out: "M14 4h6v6M20 4l-9 9M18 14v5H5V6h5",
  mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3",
  sound: "M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11",
  mute: "M4 9.500v5h3.500L12 19V5L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5",
  wifi: "M2.500 9a14 14 0 0 1 19 0M5.500 12.300a9.500 9.500 0 0 1 13 0M8.700 15.700a5 5 0 0 1 6.600 0M12 19.200v.1",
  bluetooth: "M7 7.500l10 9L12 21V3l5 4.500-10 9",
  airdrop: "M8.500 19a8.500 8.500 0 1 1 7 0M10 15.500a4.500 4.500 0 1 1 4 0M12 12.500V21",
  full: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  switches: "M8 5.500h8a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6zM8 8.500v.1M8 14.500h8a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6zM16 17.500v.1",
  camera: "M4 8h3l1.500-2.500h7L17 8h3v11H4zM12 10a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z",
};
const solid = {
  play: "M7 4.500v15l13-7.500z",
  pause: "M6 5h4v14H6zM14 5h4v14h-4z",
  skip: "M4 5.500v13l9-6.500zM13 5.500v13l9-6.500z",
  prev: "M20 5.500v13L11 12zM11 5.500v13L2 12z",
  bolt: "M13 2L5 14h6l-1 8 8-12h-6z",
};
export type Glyph = keyof typeof paths | keyof typeof solid;

export const Line = ({ d }: { d: Glyph }) =>
  d in solid ? (
    <svg class="line solid" viewBox="0 0 24 24" aria-hidden="true"><path d={solid[d as keyof typeof solid]} /></svg>
  ) : (
    <svg class="line" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[d as keyof typeof paths]} /></svg>
  );

export const Icon = ({ id }: { id: string }) =>
  id === "resume" ? (
    <svg class="icon" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 5h25l12 12v39a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z" fill="#fff" stroke="#c4c4ca" />
      <path d="M39 5l12 12H42a3 3 0 0 1-3-3z" fill="#d3d3d8" />
      <path d="M19 27h24M19 34h24M19 41h15" stroke="#b9b9c0" stroke-width="2.500" stroke-linecap="round" />
      <path d="M11 47h40v9a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z" fill="#d42c23" />
    </svg>
  ) : (
    <img class="icon" src={icons[id === "about" ? "suyash" : id]} alt="" width="48" height="48" draggable={false} />
  );

export const Out = (props: { href: string; class?: string; title?: string; children: ComponentChildren }) => (
  <a target="_blank" rel="noreferrer" {...props} />
);

// A page from another site. These take seconds, so a note waits behind the page until the page covers it.
export function Frame({ name, wait = 5000, ...page }: { name: string; wait?: number } & ComponentProps<"iframe">) {
  const [ready, setReady] = useState(false);
  return (
    <div class={`frame ${ready ? "ready" : ""}`}>
      {!ready && <p class="waiting" role="status"><i />Loading {name}…</p>}
      <iframe {...page} onLoad={() => setTimeout(() => setReady(true), wait)} />
    </div>
  );
}

// The layout most apps share. In a narrow window or on a phone the list moves to the top.
export function Split(props: {
  label: string;
  items: { id: string; name: string; note?: string; icon?: string; group?: string }[];
  at: string;
  pick: (id: string) => void;
  foot?: ComponentChildren;
  children: ComponentChildren;
}) {
  return (
    <div class="split">
      <nav aria-label={props.label}>
        <ul>
          {props.items.map((x, i) => (
            <li key={x.id}>
              {x.group && x.group !== props.items[i - 1]?.group && <small>{x.group}</small>}
              <button class={x.id === props.at ? "at" : ""} aria-current={x.id === props.at} onClick={() => props.pick(x.id)}>
                {x.icon && <Icon id={x.icon} />}
                <span>{x.name}{x.note && <em>{x.note}</em>}</span>
              </button>
            </li>
          ))}
        </ul>
        {props.foot}
      </nav>
      <section>{props.children}</section>
    </div>
  );
}

export const Slider = (props: { label: string; value: number; min?: number; max?: number; step?: number; set: (n: number) => void }) => (
  <input
    type="range"
    aria-label={props.label}
    min={props.min ?? 0}
    max={props.max ?? 100}
    step={props.step ?? 1}
    value={props.value}
    onInput={(e) => props.set(+e.currentTarget.value)}
    style={{ "--at": `${((props.value - (props.min ?? 0)) / ((props.max ?? 100) - (props.min ?? 0))) * 100}%` }}
  />
);

export const Switch = ({ label, on, set }: { label: string; on: boolean; set: (on: boolean) => void }) => (
  <button class="switch" role="switch" aria-checked={on} aria-label={label} onClick={() => set(!on)}><i /></button>
);

export function useNow(every = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), every);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export function usePhone() {
  const query = matchMedia("(max-width: 720px)");
  const [phone, setPhone] = useState(query.matches);
  useEffect(() => {
    const run = () => setPhone(query.matches);
    query.addEventListener("change", run);
    return () => query.removeEventListener("change", run);
  }, []);
  return phone;
}

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

// Closes a menu on Escape or on a click anywhere else. A click into another page, such as the
// Spotify player, only shows up here as "blur".
export function useAway(inside: string, away: () => void, on = true, blur = true) {
  const run = useRef(away);
  run.current = away;
  useEffect(() => {
    if (!on) return;
    const check = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target instanceof Element && e.target.closest(inside))) run.current();
    };
    const events = ["pointerdown", "keydown", ...(blur ? ["blur"] : [])];
    events.forEach((name) => addEventListener(name, check));
    return () => events.forEach((name) => removeEventListener(name, check));
  }, [on]);
}
