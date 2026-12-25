import { useEffect, useRef, useState } from "preact/hooks";
import { apps, files } from "./apps";
import { me } from "./profile";
import { close, isDark, lock, open, spotlight, toggleDark, top, useStore } from "./store";
import { Icon, Line, Out, useNow } from "./ui";
import { Window } from "./Window";

export function Desktop() {
  const { wins } = useStore();
  return (
    <main class="desktop">
      <MenuBar />
      <ul class="files">
        {files.map((f) => (
          <li key={f.name}>
            <Out href={f.href}>
              <Icon id={f.icon} />
              <span>{f.name}</span>
            </Out>
          </li>
        ))}
      </ul>
      {wins.map((win) => (
        <Window key={win.id} app={apps.find((a) => a.id === win.id)!} win={win} front={top()?.id === win.id} />
      ))}
      <Dock />
    </main>
  );
}

function MenuBar() {
  useStore();
  const now = useNow();
  const [menu, setMenu] = useState(false);
  const front = top();
  const pick = (run: () => void) => () => {
    setMenu(false);
    run();
  };

  useEffect(() => {
    if (!menu) return;
    const hide = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as Element).closest(".menu")) setMenu(false);
    };
    addEventListener("pointerdown", hide);
    addEventListener("keydown", hide);
    return () => {
      removeEventListener("pointerdown", hide);
      removeEventListener("keydown", hide);
    };
  }, [menu]);

  return (
    <header class="menubar">
      <div class="menu">
        <button class="logo" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">
          <Icon id="suyash" />
        </button>
        {menu && (
          <div class="menu-list glass">
            <button onClick={pick(() => open("about"))}>About {me.short}</button>
            <button onClick={pick(() => open("settings"))}>Settings…</button>
            <hr />
            {front && <button onClick={pick(() => close(front.id))}>Close Window</button>}
            <button onClick={pick(() => lock(true))}>Lock Screen</button>
          </div>
        )}
      </div>
      <strong>{apps.find((a) => a.id === front?.id)?.name ?? "Finder"}</strong>
      <nav>
        <button onClick={() => open("projects")}>Projects</button>
        <Out href={me.resume}>Resume</Out>
        <Out href={me.github}>GitHub</Out>
      </nav>
      <button onClick={toggleDark} aria-label={isDark() ? "Use light mode" : "Use dark mode"}>
        <Line d={isDark() ? "sun" : "moon"} />
      </button>
      <button onClick={() => spotlight(true)} aria-label="Search" title="Search (Ctrl or ⌘ + K)">
        <Line d="search" />
      </button>
      <time>
        {now.toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" })}
        {"  "}
        {now.toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" })}
      </time>
    </header>
  );
}

function Dock() {
  const { wins } = useStore();
  const list = useRef<HTMLUListElement>(null);
  const centers = useRef<number[]>([]);

  // Icons grow near the pointer. Their resting places are measured once, so they do not jitter.
  const items = () => [...list.current!.children] as HTMLElement[];
  const measure = () => {
    centers.current = items().map((li) => li.getBoundingClientRect().x + li.offsetWidth / 2);
  };
  const grow = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    items().forEach((li, i) => {
      const near = Math.max(0, 1 - Math.abs(e.clientX - centers.current[i]) / 130);
      li.style.setProperty("--grow", (near * near * (3 - 2 * near)).toFixed(3));
    });
  };
  const rest = () => items().forEach((li) => li.style.removeProperty("--grow"));

  return (
    <nav class="dock glass" aria-label="Dock" onPointerEnter={measure} onPointerMove={grow} onPointerLeave={rest}>
      <ul ref={list}>
        {apps.map((app) => (
          <li key={app.id} id={`dock-${app.id}`} class={wins.some((w) => w.id === app.id) ? "on" : ""}>
            <button onClick={() => open(app.id)} aria-label={app.name}>
              <Icon id={app.id} />
              <span class="tip">{app.name}</span>
            </button>
          </li>
        ))}
        <li class="apart">
          <Out href={me.github}>
            <Icon id="github" />
            <span class="tip">GitHub</span>
          </Out>
        </li>
      </ul>
    </nav>
  );
}
