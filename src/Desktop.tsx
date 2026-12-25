import { useEffect, useLayoutEffect, useRef, useState } from "preact/hooks";
import { fullscreen, power } from "./actions";
import { appOf, apps, files } from "./apps";
import { Island } from "./Island";
import { Launchpad } from "./Launchpad";
import { Control, Notices } from "./Panels";
import { me } from "./profile";
import { close, get, isDark, lock, open, setPref, show, toggleDark, top, useStore } from "./store";
import { Icon, Line, Out, useAway, useNow } from "./ui";
import { fetchApp } from "./View";
import { walls } from "./walls";
import { Widgets } from "./Widgets";
import { Window } from "./Window";

type Entry = [label: string, run: () => void] | null;

function Menu({ items, away }: { items: Entry[]; away: () => void }) {
  return (
    <div class="menu glass" role="menu">
      {items.map((item) =>
        item ? <button role="menuitem" onClick={() => (away(), item[1]())}>{item[0]}</button> : <hr />,
      )}
    </div>
  );
}

export function Desktop() {
  const { wins, panel } = useStore("wins", "panel");
  const [spot, setSpot] = useState<{ x: number; y: number }>();
  useAway(".menu", () => setSpot(undefined), !!spot);

  const nextWall = () => setPref("wall", walls[(walls.findIndex((w) => w.id === get().wall) + 1) % walls.length].id);
  const menu: Entry[] = [
    [`Ask ${me.short} AI`, () => open("ai")],
    ["New Note", () => open("notes")],
    ["Open Terminal", () => open("terminal")],
    null,
    ["Next Wallpaper", nextWall],
    [isDark() ? "Use Light Mode" : "Use Dark Mode", toggleDark],
    ["Full Screen", fullscreen],
    null,
    ["Settings…", () => open("settings")],
  ];

  return (
    <main
      class="desktop"
      onContextMenu={(e) => {
        if ((e.target as Element).closest(".window, .dock, .menubar, .panel, a, input, textarea")) return;
        e.preventDefault();
        setSpot({ x: Math.min(e.clientX, innerWidth - 220), y: Math.min(e.clientY, innerHeight - 290) });
      }}
    >
      <MenuBar />
      <Island />
      <Widgets />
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
      <div id="ghost" hidden />
      {wins.map((win) => (
        <Window key={win.id} app={appOf(win.id)} win={win} front={top()?.id === win.id} />
      ))}
      <Dock />
      {panel === "launchpad" && <Launchpad />}
      {panel === "control" && <Control />}
      {panel === "notices" && <Notices />}
      {spot && <div class="spot" style={{ left: `${spot.x}px`, top: `${spot.y}px` }}><Menu items={menu} away={() => setSpot(undefined)} /></div>}
    </main>
  );
}

function MenuBar() {
  const { panel } = useStore("wins", "panel", "theme");
  const now = useNow();
  const [menu, setMenu] = useState(false);
  const front = top();
  useAway(".logo-menu", () => setMenu(false), menu);

  const items: Entry[] = [
    ["About This Mac", () => open("mac")],
    [`About ${me.short}`, () => open("about")],
    ["Settings…", () => open("settings")],
    ["App Store…", () => open("appstore")],
    null,
    ...(front ? [[`Close ${appOf(front.id).name}`, () => close(front.id)] as Entry] : []),
    ["Full Screen", fullscreen],
    null,
    ["Sleep", () => power("sleep")],
    ["Restart…", () => power("boot")],
    ["Shut Down…", () => power("off")],
    ["Lock Screen", lock],
  ];

  return (
    <header class="menubar">
      <div class="logo-menu">
        <button class="logo" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu"><Icon id="suyash" /></button>
        {menu && <Menu items={items} away={() => setMenu(false)} />}
      </div>
      <strong>{front ? appOf(front.id).name : "Finder"}</strong>
      <nav>
        <button onClick={() => open("projects")}>Projects</button>
        <Out href={me.resume}>Resume</Out>
        <Out href={me.github}>GitHub</Out>
      </nav>
      <Battery />
      <button onClick={toggleDark} aria-label={isDark() ? "Use light mode" : "Use dark mode"}><Line d={isDark() ? "sun" : "moon"} /></button>
      <button onClick={() => show("spotlight")} aria-label="Search" title="Search (Ctrl or ⌘ + K)"><Line d="search" /></button>
      <button class="keep" onClick={() => show("control")} aria-expanded={panel === "control"} aria-label="Control Center"><Line d="switches" /></button>
      <button class="keep" onClick={() => show("notices")} aria-expanded={panel === "notices"} aria-label="Notifications">
        <time>
          {now.toLocaleDateString("en", { weekday: "short", month: "short", day: "numeric" })}
          {"  "}
          {now.toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" })}
        </time>
      </button>
    </header>
  );
}

type Power = EventTarget & { level: number; charging: boolean };
function Battery() {
  const [now, setNow] = useState<{ level: number; charging: boolean }>();
  useEffect(() => {
    // Only Chrome and Edge tell a page about the battery.
    const ask = (navigator as unknown as { getBattery?: () => Promise<Power> }).getBattery;
    let end = () => {};
    ask?.call(navigator).then((b) => {
      const run = () => setNow({ level: b.level, charging: b.charging });
      const events = ["levelchange", "chargingchange"];
      run();
      events.forEach((e) => b.addEventListener(e, run));
      end = () => events.forEach((e) => b.removeEventListener(e, run));
    }, () => {});
    return () => end();
  }, []);
  if (!now) return null;
  const percent = Math.round(now.level * 100);
  return (
    <span class={`battery ${percent <= 20 && !now.charging ? "low" : ""}`} title={now.charging ? "Charging" : "On battery"}>
      {percent}%<i style={{ "--level": `${percent}%` }}>{now.charging && <Line d="bolt" />}</i>
    </span>
  );
}

function Dock() {
  const { wins, side } = useStore("wins", "side", "dock", "grow");
  const list = useRef<HTMLUListElement>(null);
  const centers = useRef<number[]>([]);
  const upright = side !== "bottom";
  const shown = apps.filter((a) => a.dock || (wins.some((w) => w.id === a.id) && !a.hidden));

  // Icons grow near the pointer. Their resting places are measured once, so they do not jitter.
  const items = () => [...list.current!.children] as HTMLElement[];
  const measure = () => {
    centers.current = items().map((li) => {
      const box = li.getBoundingClientRect();
      return upright ? box.y + box.height / 2 : box.x + box.width / 2;
    });
  };
  const grow = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (!centers.current.length) measure();
    const at = upright ? e.clientY : e.clientX;
    items().forEach((li, i) => {
      const near = Math.max(0, 1 - Math.abs(at - centers.current[i]) / 130);
      li.style.setProperty("--grow", (near * near * (3 - 2 * near)).toFixed(3));
    });
  };
  const rest = () => {
    centers.current = [];
    items().forEach((li) => li.style.removeProperty("--grow"));
  };
  useLayoutEffect(rest, [shown.length, side]);

  return (
    <nav class={`dock glass ${side}`} aria-label="Dock" style={{ "--n": shown.length + 1 }} onPointerMove={grow} onPointerLeave={rest}>
      <ul ref={list}>
        {shown.map((app) => (
          <li key={app.id} id={`dock-${app.id}`} class={wins.some((w) => w.id === app.id) ? "on" : ""}>
            <button onClick={() => open(app.id)} onPointerEnter={() => fetchApp(app.id).catch(() => {})} aria-label={app.name}>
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
