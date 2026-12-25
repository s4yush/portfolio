import { useEffect, useMemo, useState } from "preact/hooks";
import { appOf, apps } from "./apps";
import { Island } from "./Island";
import { me } from "./profile";
import { close, open, show, top, useStore } from "./store";
import { Icon, Line, Out } from "./ui";
import { fetchApp, View } from "./View";

const DOCK = ["ai", "projects", "music", "messages"];

export function Phone() {
  useStore("wins");
  const front = top();
  const [had, setHad] = useState(false);

  // The phone's back button closes the open app instead of leaving the site.
  useEffect(() => {
    if (front && !had) history.pushState(null, "");
    setHad(!!front);
  }, [front?.id]);
  useEffect(() => {
    const back = () => {
      const now = top();
      if (now) close(now.id);
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);

  return (
    <>
      <Home hidden={!!front} />
      <Island />
      {front && <Open key={front.id} id={front.id} />}
    </>
  );
}

function Open({ id }: { id: string }) {
  const view = useMemo(() => <View id={id} />, []);
  return (
    <main class={`phone-app app-${id}`}>
      <header>
        <button onClick={() => history.back()}><Line d="back" /> Home</button>
        <h2>{appOf(id).name}</h2>
      </header>
      <div class="view">{view}</div>
    </main>
  );
}

const Launch = ({ id, name }: { id: string; name: string }) => (
  <button onClick={() => open(id)} onPointerDown={() => fetchApp(id).catch(() => {})}>
    <Icon id={id} />
    <span>{name}</span>
  </button>
);

function Home({ hidden }: { hidden: boolean }) {
  const shown = apps.filter((a) => a.phone !== false);
  return (
    <main class={`phone ${hidden ? "away" : ""}`} inert={hidden}>
      <button class="hello glass" onClick={() => open("about")}>
        <Icon id="suyash" />
        <strong>{me.name}</strong>
        <span>{me.tagline}</span>
      </button>
      <div class="phone-grid">
        {shown.filter((a) => a.id !== "about" && !DOCK.includes(a.id)).map((a) => <Launch key={a.id} {...a} />)}
        <Out href={me.resume}><Icon id="resume" /><span>Resume</span></Out>
        <Out href={me.github}><Icon id="github" /><span>GitHub</span></Out>
      </div>
      <button class="phone-search glass" onClick={() => show("spotlight")}><Line d="search" /> Search</button>
      <nav class="phone-dock glass">
        {DOCK.map((id) => <Launch key={id} id={id} name={appOf(id).name} />)}
      </nav>
    </main>
  );
}
