import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import type { apps } from "./apps";
import { change, close, open, type Win } from "./store";
import { isWide, still } from "./ui";

const BAR = 30; // menu bar
const DOCK = 84;
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, Math.max(min, max)));

// Room for two windows side by side when the site opens, otherwise the middle of the screen.
function place(id: string, w: number, h: number) {
  const width = Math.min(w, innerWidth - 24);
  const height = Math.min(h, innerHeight - BAR - DOCK - 16);
  const wide = isWide();
  const middle = (innerWidth - width) / 2;
  const x = wide && id === "about" ? innerWidth / 2 - 560 : wide && id === "projects" ? innerWidth / 2 - 100 : middle + (id.length % 5) * 22 - 44;
  const y = BAR + (innerHeight - BAR - DOCK - height) / 2;
  return { x: clamp(x, 12, innerWidth - width - 12), y, w: width, h: height };
}

export function Window({ app, win, front }: { app: (typeof apps)[number]; win: Win; front: boolean }) {
  const el = useRef<HTMLElement>(null);
  const [box, setBox] = useState(() => place(app.id, app.w, app.h));
  const View = app.view;

  const fit = (b: typeof box) => ({
    w: clamp(b.w, 300, innerWidth - 16),
    h: clamp(b.h, 200, innerHeight - BAR - 16),
    x: clamp(b.x, 80 - b.w, innerWidth - 80),
    y: clamp(b.y, BAR, innerHeight - 60),
  });

  useEffect(() => {
    const run = () => setBox(fit);
    addEventListener("resize", run);
    return () => removeEventListener("resize", run);
  }, []);

  // Follow the pointer until it is released.
  const drag = (e: PointerEvent, move: (dx: number, dy: number) => Partial<typeof box>) => {
    if (e.button || win.max || (e.target as Element).closest(".lights")) return;
    const handle = e.currentTarget as HTMLElement;
    const { clientX, clientY } = e;
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = (m) => setBox(fit({ ...box, ...move(m.clientX - clientX, m.clientY - clientY) }));
    handle.onlostpointercapture = () => (handle.onpointermove = null);
  };

  const toDock = () => {
    const from = el.current!.getBoundingClientRect();
    const to = document.getElementById(`dock-${app.id}`)!.getBoundingClientRect();
    const dx = to.x + to.width / 2 - from.x - from.width / 2;
    const dy = to.y + to.height / 2 - from.y - from.height / 2;
    return { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(.08)` };
  };
  const animate = (frames: Keyframe[], duration: number) =>
    el.current!.animate(frames, { duration: still() ? 0 : duration, easing: "cubic-bezier(.3,.7,.2,1)" }).finished;

  const leave = () => animate([{}, { opacity: 0, transform: "scale(.95)" }], 130).then(() => close(app.id));
  const minimise = () => animate([{}, toDock()], 260).then(() => change(app.id, { min: true }));

  const wasMin = useRef(false);
  useLayoutEffect(() => {
    if (wasMin.current && !win.min) animate([toDock(), {}], 260);
    wasMin.current = win.min;
  }, [win.min]);

  const style = win.max
    ? { zIndex: win.z }
    : { zIndex: win.z, translate: `${box.x}px ${box.y}px`, width: `${box.w}px`, height: `${box.h}px` };

  return (
    <section
      ref={el}
      class={`window ${front ? "front" : ""} ${win.max ? "max" : ""}`}
      style={style}
      hidden={win.min}
      aria-label={app.name}
      onPointerDownCapture={() => !front && open(app.id)}
    >
      <header
        onPointerDown={(e) => drag(e, (dx, dy) => ({ x: box.x + dx, y: box.y + dy }))}
        onDblClick={() => change(app.id, { max: !win.max })}
      >
        <div class="lights" onDblClick={(e) => e.stopPropagation()}>
          <button aria-label="Close" onClick={leave} />
          <button aria-label="Minimise" onClick={minimise} />
          <button aria-label="Zoom" onClick={() => change(app.id, { max: !win.max })} />
        </div>
        <h2>{app.name}</h2>
      </header>
      <div class="view">
        <View />
      </div>
      <i class="size-x" onPointerDown={(e) => drag(e, (dx) => ({ w: box.w + dx }))} />
      <i class="size-y" onPointerDown={(e) => drag(e, (_, dy) => ({ h: box.h + dy }))} />
      <i class="size-xy" onPointerDown={(e) => drag(e, (dx, dy) => ({ w: box.w + dx, h: box.h + dy }))} />
    </section>
  );
}
