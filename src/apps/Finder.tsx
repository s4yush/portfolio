import { useState } from "preact/hooks";
import { apps, files } from "../apps";
import { pages } from "../knowledge";
import { me } from "../profile";
import { open, set } from "../store";
import { Icon, Out, photos, Split } from "../ui";

type Item = { icon: string; name: string; href?: string; run?: () => void };
const folders: Record<string, Item[]> = {
  Desktop: files,
  Projects: [
    ...files.filter((f) => f.icon !== "resume"),
    ...[...new Set(pages.map((p) => p.group))].slice(1).map((group) => ({ icon: "folder", name: group, run: () => (set({ bear: pages.find((p) => p.group === group)!.id }), open("bear")) })),
  ],
  Applications: apps.filter((a) => !a.hidden && a.id !== "finder").map((a) => ({ icon: a.id, name: a.name, run: () => open(a.id) })),
  Documents: [
    { icon: "resume", name: "Resume.pdf", href: me.resume },
    ...pages.map((p) => ({ icon: "bear", name: `${p.title}.md`, run: () => (set({ bear: p.id }), open("bear")) })),
  ],
  Pictures: Object.keys(photos).map((id) => ({ icon: id, name: `${id}.avif`, run: () => open("photos") })),
};

export default function Finder() {
  const [at, setAt] = useState("Desktop");
  return (
    <Split label="Folders" items={Object.keys(folders).map((name) => ({ id: name, name }))} at={at} pick={setAt}>
      <ul class="finder">
        {folders[at].map((f) => {
          const inside = <>{photos[f.icon] ? <img class="thumb" src={photos[f.icon]} alt="" loading="lazy" /> : <Icon id={f.icon} />}<span>{f.name}</span></>;
          return <li key={f.name}>{f.href ? <Out href={f.href}>{inside}</Out> : <button onClick={f.run}>{inside}</button>}</li>;
        })}
      </ul>
    </Split>
  );
}
