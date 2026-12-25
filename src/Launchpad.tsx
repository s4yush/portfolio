import { useState } from "preact/hooks";
import { apps } from "./apps";
import { me } from "./profile";
import { open, show } from "./store";
import { Icon, Line, Out, useAway } from "./ui";
import { fetchApp } from "./View";

export function Launchpad() {
  const [text, setText] = useState("");
  const found = apps.filter((a) => !a.hidden && a.id !== "launchpad" && [a.name, ...(a.also ?? [])].some((n) => n.toLowerCase().includes(text.toLowerCase().trim())));
  useAway(".launchpad button, .launchpad a, .launchpad label, .dock", () => show("launchpad"), true, false);
  return (
    <div class="launchpad" role="dialog" aria-label="Launchpad">
      <form onSubmit={(e) => (e.preventDefault(), found[0] && open(found[0].id))}>
        <label class="search">
          <Line d="search" />
          <input ref={(el) => el?.focus()} value={text} onInput={(e) => setText(e.currentTarget.value)} placeholder="Search" aria-label="Search apps" />
        </label>
      </form>
      <ul>
        {found.map((a) => (
          <li key={a.id}>
            <button onClick={() => open(a.id)} onPointerEnter={() => fetchApp(a.id).catch(() => {})}><Icon id={a.id} />{a.name}</button>
          </li>
        ))}
        {!text && (
          <>
            <li><Out href={me.resume}><Icon id="resume" />Resume</Out></li>
            <li><Out href={me.github}><Icon id="github" />GitHub</Out></li>
          </>
        )}
      </ul>
      {!found.length && <p>No app with that name.</p>}
    </div>
  );
}
