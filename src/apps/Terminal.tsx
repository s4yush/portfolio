import type { ComponentChildren } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { act } from "../actions";
import { ask } from "../ai";
import { apps } from "../apps";
import { pages } from "../knowledge";
import { Md } from "../md";
import { me, projects } from "../profile";
import { close } from "../store";
import { Out } from "../ui";

// Folders and files come from the notes about the projects.
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const tree: Record<string, Record<string, string>> = {};
for (const p of pages) (tree[slug(p.group)] ??= {})[`${slug(p.title)}.md`] = p.text;

const HELP: [string, string][] = [
  ["about, skills, projects, contact", "who and what"],
  ["ls, cd, cat", "look around, for example: cd codesphere"],
  ["ask <question>", "ask Suyash AI"],
  ["open <app>, close <app>, apps", "work with apps"],
  ["play, pause, next", "music"],
  ["neofetch, date, echo, history, clear", "the usual things"],
  ["dark, light, sudo, exit", "try them"],
  ["rm -rf /", ":)"],
];
const NAMES = "about skills projects contact ls cd cat ask open close apps play pause next neofetch date echo history clear dark light pwd whoami sudo exit help".split(" ");

export default function Terminal() {
  const [rows, setRows] = useState<ComponentChildren[]>([<p>Welcome. Type <b>help</b> to see what works here.</p>]);
  const [text, setText] = useState("");
  const [cwd, setCwd] = useState("");
  const [rain, setRain] = useState(false);
  const past = useRef<string[]>([]);
  const back = useRef(0);
  const end = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => end.current?.scrollIntoView({ block: "end" }), [rows]);
  useEffect(() => input.current?.focus({ preventScroll: true }), []);

  const here = () => (cwd ? Object.keys(tree[cwd]) : [...Object.keys(tree).map((d) => `${d}/`), "resume.pdf"]);

  function run(line: string): ComponentChildren {
    const [name, ...rest] = line.trim().split(/\s+/);
    const arg = rest.join(" ");
    switch (name.toLowerCase()) {
      case "": return null;
      case "help": return <dl>{HELP.map(([a, b]) => <><dt>{a}</dt><dd>{b}</dd></>)}</dl>;
      case "about": return me.bio;
      case "whoami": return "guest, but a welcome one";
      case "skills": return me.skills.join("  ");
      case "projects": return projects.map((p) => <div><b>{p.name}</b>  <Out href={p.live || p.code}>{(p.live || p.code).replace("https://", "")}</Out></div>);
      case "contact": return <Out href={me.github}>{me.github.replace("https://", "")}</Out>;
      case "pwd": return `/home/guest${cwd && `/${cwd}`}`;
      case "ls": return <div class="ls">{(tree[arg.replace(/\/$/, "")] ? Object.keys(tree[arg.replace(/\/$/, "")]) : here()).map((f) => (f.endsWith("/") ? <b>{f}</b> : <span>{f}</span>))}</div>;
      case "cd": {
        const to = arg.replace(/\/$/, "");
        if (!to || to === "~" || to === "..") return void setCwd("");
        if (cwd || !tree[to]) return `cd: no such directory: ${arg}`;
        return void setCwd(to);
      }
      case "cat": {
        const [dir, file] = arg.includes("/") ? arg.split("/") : [cwd, arg];
        if (arg === "resume.pdf") return <Out href={me.resume}>Open resume.pdf</Out>;
        const found = tree[dir]?.[file];
        return found ? <Md text={found} /> : `cat: ${arg || "?"}: no such file`;
      }
      case "ask": {
        if (!arg) return "ask: what would you like to know?";
        const row = rows.length + 1;
        const show = (t: string) => setRows((r) => r.map((x, i) => (i === row ? <Md text={t} /> : x)));
        void ask([{ mine: true, text: arg }], show).then((a) => show(a.text));
        return "…";
      }
      case "apps": return apps.filter((a) => !a.hidden).map((a) => a.id).join("  ");
      case "open": case "close": return act(line)?.replace(/\*/g, "") ?? `${name}: no app called "${arg}". Try: apps`;
      case "play": return act(`play ${arg || "music"}`)?.replace(/\*/g, "") ?? "play: no such song";
      case "pause": case "next": return act(name);
      case "dark": case "light": return act(`${name} mode`);
      case "date": return new Date().toString();
      case "echo": return arg;
      case "history": return past.current.map((l, i) => <div>{String(i + 1).padStart(3)}  {l}</div>);
      case "clear": return void setTimeout(() => setRows([]));
      case "exit": return void close("terminal");
      case "sudo": return arg === "hire suyash" ? "Good choice. Say hello on GitHub." : "guest is not in the sudoers file. This will be reported to Mom.";
      case "neofetch": return (
        <div class="fetch">
          <pre>{"  ______\n / ____/\n( (___  \n \\___ \\ \n ____) )\n/_____/ "}</pre>
          <div><b>guest@suyash</b>{"\n"}<b>OS</b> suyashOS 26{"\n"}<b>Host</b> {navigator.platform || "your browser"}{"\n"}<b>Cores</b> {navigator.hardwareConcurrency}{"\n"}<b>Screen</b> {screen.width}x{screen.height}{"\n"}<b>Up</b> {Math.round(performance.now() / 1000)} s{"\n"}<b>Apps</b> {apps.filter((a) => a.load).length}{"\n"}<b>Shell</b> tsx</div>
        </div>
      );
      case "rm": return /-(rf|fr)\b/.test(line) ? void setRain(true) : "rm: this is a museum, please don't touch";
      default: return act(line)?.replace(/\*/g, "") ?? `command not found: ${name}. Try: help`;
    }
  }

  const submit = (e: Event) => {
    e.preventDefault();
    if (text.trim()) past.current.push(text.trim());
    back.current = past.current.length;
    const answer = run(text);
    setRows((r) => [...r, <div><i>{cwd || "~"} ›</i> {text}</div>, answer]);
    setText("");
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      back.current = Math.max(0, Math.min(past.current.length, back.current + (e.key === "ArrowUp" ? -1 : 1)));
      setText(past.current[back.current] ?? "");
    } else if (e.key === "Tab" && text) {
      const [first, ...rest] = text.split(" ");
      const part = rest.join(" ");
      const from = !rest.length ? NAMES : /^(open|close)$/.test(first) ? apps.map((a) => a.id) : here().map((f) => f.replace(/\/$/, ""));
      const hit = from.find((x) => x.startsWith(rest.length ? part : first));
      if (hit) setText(rest.length ? `${first} ${hit}` : hit);
    } else if (e.key === "l" && e.ctrlKey) setRows([]);
    else return;
    e.preventDefault();
  };

  if (rain) return <Rain done={() => setRain(false)} />;
  return (
    <div class="terminal" onClick={() => getSelection()?.isCollapsed && input.current?.focus({ preventScroll: true })}>
      {rows}
      <form ref={end} onSubmit={submit}>
        <i>{cwd || "~"} ›&nbsp;</i>
        <input ref={input} value={text} onInput={(e) => setText(e.currentTarget.value)} onKeyDown={key} aria-label="Command" autocapitalize="off" autocomplete="off" spellcheck={false} />
      </form>
    </div>
  );
}

function Rain({ done }: { done: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const draw = el.getContext("2d")!;
    el.width = el.offsetWidth;
    el.height = el.offsetHeight;
    const drops = Array.from({ length: Math.ceil(el.width / 13) }, () => -Math.random() * 40);
    const timer = setInterval(() => {
      draw.fillStyle = "rgb(0 0 0 / .08)";
      draw.fillRect(0, 0, el.width, el.height);
      draw.fillStyle = "#3ddc6a";
      draw.font = "13px monospace";
      drops.forEach((y, i) => {
        draw.fillText(String.fromCharCode(0x30a0 + Math.random() * 90), i * 13, y * 13);
        drops[i] = y * 13 > el.height && Math.random() > 0.96 ? 0 : y + 1;
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);
  return (
    <button class="rain" onClick={done}>
      <canvas ref={canvas} />
      <span><strong>HOW DARE YOU!</strong>Click to go back</span>
    </button>
  );
}
