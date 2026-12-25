import { useEffect, useLayoutEffect, useMemo, useRef } from "preact/hooks";
import type { App } from "./apps";
import { change, close, get, open, still, type Win } from "./store";
import { View } from "./View";

const BAR = 32; // menu bar
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, Math.max(min, max)));
type Box = { x: number; y: number; w: number; h: number };

// The part of the screen that the menu bar and the Dock leave free.
function room(): Box {
  const { side, dock } = get();
  const edge = dock + 36;
  const [left, right, bottom] = [side === "left" ? edge : 8, side === "right" ? edge : 8, side === "bottom" ? edge : 8];
  return { x: left, y: BAR + 8, w: innerWidth - left - right, h: innerHeight - BAR - 8 - bottom };
}

// On a large screen the site starts with two windows between the widgets and the files.
export const roomForTwo = () => innerWidth >= 1420;
const PAIR = 440 + 16 + 620;

function place(app: App): Box {
  const free = room();
  const w = Math.min(app.size[0], free.w);
  const h = Math.min(app.size[1], free.h);
  const step = (get().wins.length % 5) * 24;
  const left = 204 + (innerWidth - 204 - 136 - PAIR) / 2;
  const x = roomForTwo() && app.id === "about" ? left : roomForTwo() && app.id === "projects" ? left + 456 : (innerWidth - w) / 2 + step - 24;
  return { x: clamp(x, free.x, free.x + free.w - w), y: clamp(free.y + (free.h - h) / 2 + step - 24, free.y, free.y + free.h - h), w, h };
}

const halves = (x: number, y: number): Box | undefined => {
  const all = room();
  const half = (all.w - 8) / 2;
  if (x <= 6) return { ...all, w: half };
  if (x >= innerWidth - 6) return { ...all, w: half, x: all.x + half + 8 };
  if (y <= 6) return all;
};

export function Window({ app, win, front }: { app: App; win: Win; front: boolean }) {
  const el = useRef<HTMLElement>(null);
  const box = useRef<Box | undefined>(undefined);
  box.current ??= place(app);
  // The app itself is drawn once. Moving or raising the window does not redraw it.
  const view = useMemo(() => <View id={app.id} />, []);

  const put = (b: Box) => {
    const { style } = el.current!;
    style.translate = `${b.x}px ${b.y}px`;
    style.width = `${b.w}px`;
    style.height = `${b.h}px`;
  };
  const fit = (b: Box): Box => {
    const w = clamp(b.w, 260, innerWidth - 16);
    return { w, h: clamp(b.h, 200, innerHeight - BAR - 16), x: clamp(b.x, 90 - w, innerWidth - 60), y: clamp(b.y, BAR, innerHeight - 60) };
  };
  const glide = () => {
    el.current!.classList.add("glide");
    setTimeout(() => el.current?.classList.remove("glide"), 320);
  };

  const animate = (frames: Keyframe[], duration: number) =>
    el.current!.animate(frames, { duration: still() ? 0 : duration, easing: "cubic-bezier(.25,.8,.25,1)" }).finished;
  const atDock = (scale: number): Keyframe => {
    const from = el.current!.getBoundingClientRect();
    const icon = document.getElementById(`dock-${app.id}`) ?? document.getElementById("dock-launchpad");
    const to = icon!.getBoundingClientRect();
    const dx = to.x + to.width / 2 - from.x - from.width / 2;
    const dy = to.y + to.height / 2 - from.y - from.height / 2;
    return { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(${scale})` };
  };

  useLayoutEffect(() => {
    put(win.max ? room() : box.current!);
    animate([atDock(0.2), { opacity: 1, offset: 0.55 }, {}], 300);
  }, []);

  const before = useRef(win);
  useLayoutEffect(() => {
    const { min, max } = before.current;
    before.current = win;
    if (min && !win.min) animate([atDock(0.08), {}], 280);
    if (max !== win.max) {
      glide();
      put(win.max ? room() : box.current!);
    }
  }, [win.min, win.max]);

  useEffect(() => {
    // When the browser gets smaller, the whole window moves back onto the screen.
    const run = () => {
      const b = fit(box.current!);
      box.current = { ...b, x: clamp(b.x, 8, innerWidth - b.w - 8), y: clamp(b.y, BAR + 4, innerHeight - b.h - 8) };
      put(before.current.max ? room() : box.current);
    };
    addEventListener("resize", run);
    return () => removeEventListener("resize", run);
  }, []);

  // Follows the pointer until it is released. Only the style of this element changes on the way.
  const drag = (e: PointerEvent, move: (dx: number, dy: number, b: Box) => Partial<Box>, snaps = false) => {
    if (e.button || (e.target as Element).closest(".lights")) return;
    const handle = e.currentTarget as HTMLElement;
    const ghost = document.getElementById("ghost")!;
    let from = box.current!;
    let next = from;
    let snap: Box | undefined;
    let moved = false;
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = (m) => {
      const [dx, dy] = [m.clientX - e.clientX, m.clientY - e.clientY];
      if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      if (!moved) {
        moved = true;
        document.documentElement.classList.add("moving");
        if (before.current.max) {
          // A window that fills the screen shrinks under the pointer.
          from = { ...from, x: e.clientX - from.w / 2, y: e.clientY - 18 };
          change(app.id, { max: false });
        }
      }
      put((next = fit({ ...from, ...move(dx, dy, from) })));
      box.current = next;
      snap = snaps ? halves(m.clientX, m.clientY) : undefined;
      ghost.hidden = !snap;
      if (snap) Object.assign(ghost.style, { translate: `${snap.x}px ${snap.y}px`, width: `${snap.w}px`, height: `${snap.h}px` });
    };
    handle.onlostpointercapture = () => {
      handle.onpointermove = null;
      ghost.hidden = true;
      document.documentElement.classList.remove("moving");
      if (!snap) return;
      glide();
      put((box.current = snap));
    };
  };

  const leave = () => animate([{}, { opacity: 0, transform: "scale(.94)" }], 140).then(() => close(app.id));
  const minimise = () => animate([{}, atDock(0.08)], 280).then(() => change(app.id, { min: true }));
  const zoom = () => change(app.id, { max: !win.max });

  return (
    <section
      ref={el}
      class={`window ${front ? "front" : ""} app-${app.id}`}
      style={{ zIndex: win.z }}
      hidden={win.min}
      aria-label={app.name}
      onPointerDownCapture={() => !front && open(app.id)}
      onFocusCapture={() => !front && open(app.id)}
    >
      <header onPointerDown={(e) => drag(e, (dx, dy, b) => ({ x: b.x + dx, y: b.y + dy }), true)} onDblClick={zoom}>
        <div class="lights" onDblClick={(e) => e.stopPropagation()}>
          <button aria-label="Close" onClick={leave} />
          <button aria-label="Minimise" onClick={minimise} />
          <button aria-label="Zoom" onClick={zoom} />
        </div>
        <h2>{app.name}</h2>
      </header>
      <div class="view">{view}</div>
      {!win.max && (
        <>
          <i class="size-x" onPointerDown={(e) => drag(e, (dx, _, b) => ({ w: b.w + dx }))} />
          <i class="size-y" onPointerDown={(e) => drag(e, (_, dy, b) => ({ h: b.h + dy }))} />
          <i class="size-xy" onPointerDown={(e) => drag(e, (dx, dy, b) => ({ w: b.w + dx, h: b.h + dy }))} />
        </>
      )}
    </section>
  );
}
