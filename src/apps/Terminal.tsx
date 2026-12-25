import type { ComponentChildren } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { apps } from "../apps";
import { me, projects } from "../profile";
import { close, open, toggleDark } from "../store";
import { Out } from "../ui";

const PROMPT = "suyash@portfolio ~ % ";

const commands: Record<string, (rest: string) => ComponentChildren> = {
  help: () => `about  projects  skills  resume  github\nopen <app>  theme  date  clear  exit\n\nApps: ${apps.map((a) => a.id).join("  ")}`,
  about: () => `${me.name}\n${me.tagline}\n\n${me.about.join("\n")}`,
  projects: () =>
    projects.map((p) => (
      <div key={p.id}>
        <b>{p.name}</b>  {p.tech.join(", ")}
        {"\n  "}
        <Out href={p.live || p.code}>{p.live || p.code}</Out>
      </div>
    )),
  skills: () => me.skills.join("  "),
  resume: () => <Out href={me.resume}>Resume.pdf</Out>,
  github: () => <Out href={me.github}>{me.github}</Out>,
  whoami: () => me.short.toLowerCase(),
  ls: () => ["about.txt", "Resume.pdf", ...projects.map((p) => p.name.replace(/ /g, "-") + "/")].join("  "),
  date: () => new Date().toString(),
  theme: () => (toggleDark(), "Done."),
  sudo: () => "Nice try. This Mac belongs to Suyash.",
  open: (id) => {
    if (!apps.some((a) => a.id === id)) return `No app called "${id}". Try: ${apps.map((a) => a.id).join(", ")}`;
    setTimeout(() => open(id));
    return `Opening ${id}.`;
  },
  exit: () => void setTimeout(() => close("terminal")),
};

export function Terminal() {
  const [lines, setLines] = useState<{ asked: string; answer: ComponentChildren }[]>([]);
  const [text, setText] = useState("");
  const [back, setBack] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => input.current!.focus({ preventScroll: true }), []);
  useEffect(() => end.current!.scrollIntoView({ block: "end" }), [lines]);

  const run = (e: Event) => {
    e.preventDefault();
    const [name, ...rest] = text.trim().split(/\s+/);
    setText("");
    setBack(0);
    if (name === "clear") return setLines([]);
    const known = Object.hasOwn(commands, name.toLowerCase()) ? commands[name.toLowerCase()] : null;
    const answer = known ? known(rest.join(" ").toLowerCase()) : name && `command not found: ${name}. Type "help".`;
    setLines([...lines, { asked: text, answer }]);
  };

  // Arrow up and down go through earlier commands.
  const keys = (e: KeyboardEvent) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const past = lines.map((l) => l.asked).filter(Boolean);
    const n = Math.max(0, Math.min(past.length, back + (e.key === "ArrowUp" ? 1 : -1)));
    setBack(n);
    setText(n ? past[past.length - n] : "");
  };

  return (
    <div class="terminal" onClick={() => !getSelection()?.toString() && input.current!.focus()}>
      <p>Type "help" to see what works here.</p>
      {lines.map((l, i) => (
        <div key={i}>
          <div><i>{PROMPT}</i>{l.asked}</div>
          <div>{l.answer}</div>
        </div>
      ))}
      <form onSubmit={run}>
        <i>{PROMPT}</i>
        <input
          ref={input}
          value={text}
          onInput={(e) => setText(e.currentTarget.value)}
          onKeyDown={keys}
          aria-label="Command"
          autocomplete="off"
          autocapitalize="off"
          spellcheck={false}
        />
      </form>
      <div ref={end} />
    </div>
  );
}
