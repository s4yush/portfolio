import { useEffect, useState } from "preact/hooks";
import { fullscreen } from "./actions";
import { setLoud, skip, toggle } from "./player";
import { projects } from "./profile";
import { get, isDark, open, set, setPref, toggleDark, useStore } from "./store";
import { Icon, Line, Out, Slider, useAway, type Glyph } from "./ui";
import { appOf } from "./apps";
import { songs, ARTIST } from "./songs";

const away = () => get().panel && set({ panel: "" });

export function Volume() {
  const { volume } = useStore("volume");
  return <Slider label="Volume" value={volume} set={(n) => (setPref("volume", n), setLoud())} />;
}
export function Brightness() {
  const { brightness } = useStore("brightness");
  return <Slider label="Brightness" value={brightness} min={20} set={(n) => setPref("brightness", n)} />;
}

const Tile = ({ d, name, on, run }: { d: Glyph; name: string; on: boolean; run: () => void }) => (
  <button aria-pressed={on} onClick={run}>
    <i><Line d={d} /></i>
    <span><strong>{name}</strong>{on ? "On" : "Off"}</span>
  </button>
);

export function Control() {
  const now = useStore("wifi", "bluetooth", "airdrop", "focus", "song", "theme", "volume");
  useAway(".panel, .keep", away);
  return (
    <aside class="panel control" aria-label="Control Center">
      <div class="glass tiles">
        <Tile d="wifi" name="Wi-Fi" on={now.wifi} run={() => setPref("wifi", !now.wifi)} />
        <Tile d="bluetooth" name="Bluetooth" on={now.bluetooth} run={() => setPref("bluetooth", !now.bluetooth)} />
        <Tile d="airdrop" name="AirDrop" on={now.airdrop} run={() => setPref("airdrop", !now.airdrop)} />
        <Tile d="moon" name="Focus" on={now.focus} run={() => setPref("focus", !now.focus)} />
        <Tile d="sun" name="Dark Mode" on={isDark()} run={toggleDark} />
        <Tile d="full" name="Full Screen" on={!!document.fullscreenElement} run={fullscreen} />
      </div>
      <div class="glass bar"><strong>Display</strong><span><Line d="sun" /><Brightness /></span></div>
      <div class="glass bar"><strong>Sound</strong><span><Line d={now.volume ? "sound" : "mute"} /><Volume /></span></div>
      <div class="glass playing">
        <i class="cover" style={{ background: (now.song ?? songs[0]).cover }} />
        <button class="name" onClick={() => open("music")}><strong>{(now.song ?? songs[0]).title}</strong>{ARTIST}</button>
        <button onClick={toggle} aria-label={now.song?.playing ? "Pause" : "Play"}><Line d={now.song?.playing ? "pause" : "play"} /></button>
        <button onClick={() => skip(1)} aria-label="Next song"><Line d="skip" /></button>
      </div>
    </aside>
  );
}

type Commit = { sha: string; url: string; icon: string; name: string; text: string; at: number };
let news: Commit[] | undefined;
async function fetchNews() {
  const lists = await Promise.all(
    projects.slice(0, 2).map(async (p) => {
      const res = await fetch(`${p.code.replace("github.com", "api.github.com/repos")}/commits?per_page=4`);
      if (!res.ok) throw new Error(String(res.status));
      const list: { sha: string; html_url: string; commit: { message: string; committer: { date: string } } }[] = await res.json();
      return list.map((c) => ({ sha: c.sha, url: c.html_url, icon: p.id, name: p.name, text: c.commit.message.split("\n")[0], at: Date.parse(c.commit.committer.date) }));
    }),
  );
  return lists.flat().sort((a, b) => b.at - a.at).slice(0, 5);
}

const ago = (at: number) => {
  const minutes = Math.round((Date.now() - at) / 60000);
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)} h ago`;
  const days = Math.round(minutes / 60 / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
};

export function Notices() {
  const { notices } = useStore("notices");
  const [list, setList] = useState(news);
  const [failed, setFailed] = useState(false);
  useAway(".panel, .keep", away);
  useEffect(() => {
    if (!news) fetchNews().then((n) => setList((news = n)), () => setFailed(true));
  }, []);
  return (
    <aside class="panel notices" aria-label="Notifications">
      <h2>Notifications {notices.length > 0 && <button onClick={() => set({ notices: [] })}>Clear</button>}</h2>
      {!notices.length && <p class="glass">You're all caught up.</p>}
      {notices.map((n) => (
        <button key={n.id} class="glass" onClick={() => appOf(n.icon) && open(n.icon)}>
          <Icon id={n.icon} />
          <span><strong>{n.title}<time>{ago(n.at)}</time></strong>{n.text}</span>
        </button>
      ))}
      <h2>From GitHub</h2>
      {failed && <p class="glass">GitHub does not answer right now.</p>}
      {!failed && !list && <p class="glass">Loading…</p>}
      {list?.map((c) => (
        <Out key={c.sha} class="glass" href={c.url}>
          <Icon id={c.icon} />
          <span><strong>{c.name}<time>{ago(c.at)}</time></strong>{c.text}</span>
        </Out>
      ))}
    </aside>
  );
}
