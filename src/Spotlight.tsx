import { useEffect, useRef, useState } from "preact/hooks";
import { send } from "./ai";
import { apps, files } from "./apps";
import { find } from "./knowledge";
import { solve } from "./maths";
import { me } from "./profile";
import { play } from "./player";
import { songs } from "./songs";
import { browse, open, set, show, top } from "./store";
import { Icon, Line } from "./ui";

type Hit = { icon: string; name: string; kind: string; run: () => void };

function search(text: string): Hit[] {
  const q = text.toLowerCase().trim();
  const has = (...names: string[]) => names.some((n) => n.toLowerCase().includes(q));
  const app = (a: (typeof apps)[number]): Hit => ({ icon: a.id, name: a.name, kind: "App", run: () => open(a.id) });
  if (!q) return ["ai", "projects", "about", "music", "terminal"].map((id) => app(apps.find((a) => a.id === id)!));
  const sum = /\d\s*[+\-*/%]/.test(q) ? solve(q) : undefined;
  return [
    ...(sum === undefined ? [] : [{ icon: "calculator", name: `= ${sum}`, kind: "Copy", run: () => (void navigator.clipboard?.writeText(String(sum)), show("")) }]),
    ...apps.filter((a) => has(a.name, ...(a.also ?? []))).slice(0, 4).map(app),
    ...files.filter((f) => has(f.name)).map((f) => ({ icon: f.icon, name: f.name, kind: "Open", run: () => (window.open(f.href, "_blank", "noopener"), set({ panel: "" })) })),
    ...songs.map((s, i) => ({ icon: "music", name: s.title, kind: "Song", run: () => (void play(i, 0), set({ panel: "" })) })).filter((s) => has(s.name)),
    ...(q.length > 2 ? find(q, 3).map(({ page }) => ({ icon: "bear", name: page.title, kind: page.group, run: () => (set({ bear: page.id }), open("bear")) })) : []),
    { icon: "ai", name: `Ask ${me.short} AI: ${text.trim()}`, kind: "", run: () => (open("ai"), void send("ai", text.trim())) },
    { icon: "safari", name: `Search the web for ${text.trim()}`, kind: "", run: () => browse(text.trim()) },
  ];
}

export function Spotlight() {
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const hits = search(text);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    input.current!.focus();
    // Go back to where the cursor was, unless another window has come to the front.
    return () => {
      const home = before?.closest(".window");
      if (!home || home.classList.contains(`app-${top()?.id}`)) before?.focus?.();
    };
  }, []);
  useEffect(() => document.querySelector(".spotlight .at")?.scrollIntoView({ block: "nearest" }), [at]);

  const key = (e: KeyboardEvent) => {
    const move = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (move) setAt((at + move + hits.length) % hits.length);
    else if (e.key === "Enter") hits[at]?.run();
    else if (e.key === "Escape") set({ panel: "" });
    else return;
    e.preventDefault();
  };
  return (
    <div class="veil" onPointerDown={(e) => e.target === e.currentTarget && set({ panel: "" })}>
      <div class="spotlight glass" role="dialog" aria-label="Search">
        <label>
          <Line d="search" />
          <input ref={input} value={text} onInput={(e) => (setText(e.currentTarget.value), setAt(0))} onKeyDown={key} placeholder="Search or ask anything" autocomplete="off" spellcheck={false} aria-label="Search" />
        </label>
        <ul>
          {hits.map((h, i) => (
            <li key={h.kind + h.name}>
              <button class={i === at ? "at" : ""} onPointerMove={() => setAt(i)} onClick={h.run}>
                <Icon id={h.icon} />
                <span>{h.name}</span>
                <small>{h.kind}</small>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
