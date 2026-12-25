import { useEffect, useState } from "preact/hooks";
import { apps } from "./apps";
import { me } from "./profile";
import { close, open, spotlight, top, useStore } from "./store";
import { Icon, Line, Out } from "./ui";

const DOCK = ["about", "projects", "siri"];

export function Phone() {
  useStore();
  const front = top();
  const app = apps.find((a) => a.id === front?.id);
  const [had, setHad] = useState(false);

  // The phone's back button closes the open app instead of leaving the site.
  useEffect(() => {
    if (app && !had) history.pushState(null, "");
    setHad(!!app);
  }, [app?.id]);
  useEffect(() => {
    const back = () => {
      const now = top();
      if (now) close(now.id);
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);

  if (app) {
    const View = app.view;
    return (
      <main class="phone-app">
        <header>
          <button onClick={() => history.back()}>
            <Line d="back" /> Home
          </button>
          <h2>{app.name}</h2>
        </header>
        <div class="view">
          <View />
        </div>
      </main>
    );
  }

  const Launch = ({ id, name }: { id: string; name: string }) => (
    <button onClick={() => open(id)}>
      <Icon id={id} />
      <span>{name}</span>
    </button>
  );
  const shown = apps.filter((a) => a.phone !== false);
  return (
    <main class="phone">
      <button class="hello glass" onClick={() => open("about")}>
        <Icon id="suyash" />
        <strong>{me.name}</strong>
        <span>{me.tagline}</span>
      </button>
      <div class="phone-grid">
        {shown.filter((a) => !DOCK.includes(a.id)).map((a) => <Launch key={a.id} {...a} />)}
        <Out href={me.resume}>
          <Icon id="resume" />
          <span>Resume</span>
        </Out>
        <Out href={me.github}>
          <Icon id="github" />
          <span>GitHub</span>
        </Out>
      </div>
      <button class="phone-search glass" onClick={() => spotlight(true)}>
        <Line d="search" /> Search
      </button>
      <nav class="phone-dock glass">
        {shown.filter((a) => DOCK.includes(a.id)).map((a) => <Launch key={a.id} {...a} />)}
      </nav>
    </main>
  );
}
