import { useState } from "preact/hooks";
import { apps, files } from "./apps";
import { me } from "./profile";
import { open, spotlight } from "./store";
import { Icon, Line, usePhone } from "./ui";

const focus = (input: HTMLInputElement | null) => input?.focus();

export function Spotlight() {
  const phone = usePhone();
  const [text, setText] = useState("");
  const [at, setAt] = useState(0);

  const go = (href: string) => () => {
    spotlight(false);
    window.open(href, "_blank", "noreferrer");
  };
  const all = [
    ...apps.filter((a) => !phone || a.phone !== false).map((a) => ({ id: a.id, name: a.name, kind: "App", run: () => open(a.id) })),
    ...files.map((f) => ({ id: f.icon, name: f.name, kind: "Opens in a new tab", run: go(f.href) })),
    ...me.skills.map((s) => ({ id: "about", name: s, kind: "Skill", run: () => open("about") })),
  ];
  const query = text.trim().toLowerCase();
  const found = query ? all.filter((x) => x.name.toLowerCase().includes(query)).slice(0, 7) : [];

  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (found.length) setAt((at + (e.key === "ArrowDown" ? 1 : found.length - 1)) % found.length);
    }
    if (e.key === "Enter") found[at]?.run();
  };

  return (
    <div class="veil" onPointerDown={(e) => e.target === e.currentTarget && spotlight(false)}>
      <div class="spotlight glass" role="dialog" aria-label="Search">
        <label>
          <Line d="search" />
          <input
            ref={focus}
            value={text}
            placeholder="Search apps, projects and skills"
            aria-label="Search"
            onInput={(e) => {
              setText(e.currentTarget.value);
              setAt(0);
            }}
            onKeyDown={keys}
          />
        </label>
        {query && (
          <ul>
            {found.map((x, i) => (
              <li key={x.kind + x.name}>
                <button class={i === at ? "at" : ""} onPointerMove={() => setAt(i)} onClick={x.run}>
                  <Icon id={x.id} />
                  {x.name}
                  <small>{x.kind}</small>
                </button>
              </li>
            ))}
            {!found.length && <li class="none">Nothing found for “{text.trim()}”</li>}
          </ul>
        )}
      </div>
    </div>
  );
}
