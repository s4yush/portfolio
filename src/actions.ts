import { apps } from "./apps";
import { startTimer } from "./clocks";
import { solve } from "./maths";
import { me, projects } from "./profile";
import { pause, play, position, setLoud, skip } from "./player";
import { songs } from "./songs";
import { browse, close, get, lock, open, set, setPref, show, top, type Power } from "./store";
import { walls } from "./walls";

export function power(to: Power) {
  pause();
  set({ power: to, locked: true, panel: "", ...(to === "sleep" ? {} : { wins: [] }) });
}

const appIn = (text: string) =>
  apps
    .flatMap((a) => [a.name, a.id, ...(a.also ?? [])].map((name) => ({ a, name: name.toLowerCase() })))
    .filter(({ name }) => new RegExp(`(^|\\W)${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\W|$)`).test(text))
    .sort((x, y) => y.name.length - x.name.length)[0]?.a;

const number = (text: string) => {
  const n = text.match(/\d+/);
  return n ? Math.min(100, +n[0]) : undefined;
};
const level = (key: "volume" | "brightness", text: string) => {
  const low = key === "brightness" ? 20 : 0;
  const now = get()[key];
  const to = number(text) ?? (/\b(up|more|louder|high|max|full|badhao|zyada|tez)\b/.test(text) ? (/\b(max|full)\b/.test(text) ? 100 : now + 20) : /\b(down|less|lower|quiet|kam|low|dheere)\b/.test(text) ? now - 20 : /\bmute\b/.test(text) ? 0 : undefined);
  if (to === undefined) return;
  setPref(key, Math.max(low, Math.min(100, to)));
  if (key === "volume") setLoud();
  return `${key === "volume" ? "Volume" : "Brightness"} is at ${get()[key]}%.`;
};

const OPEN = /\b(open|launch|start|kholo|khol|chalu|dikhao|show me|go to)\b/;
const CLOSE = /\b(close|quit|exit|band)\b/;

// Does what a sentence asks for and says what happened. Returns nothing when it is not a command.
export function act(sentence: string): string | undefined {
  const text = sentence.toLowerCase().trim().replace(/[?!.]+$/, "");
  const count = text.split(/\s+/).length;
  if (count > 9) return;

  if (/\b(dark|light)\b/.test(text) && /\b(mode|theme|switch|turn|on|karo)\b/.test(text)) {
    const dark = !/\blight\b/.test(text);
    setPref("theme", dark ? "dark" : "light");
    return dark ? "Dark mode is on." : "Light mode is on.";
  }
  if (/\bvolume\b|\bmute\b|\blouder\b|\bawaa?z\b/.test(text)) return level("volume", text);
  if (/\bbrightness\b/.test(text)) return level("brightness", text);

  const music = /\b(music|songs?|gaa?na|gaa?ne|album|track|play|bajao|chalao)\b/.test(text);
  if (/\b(next|skip|agla)\b/.test(text) && (music || count <= 2)) return void skip(1), "Here is the next song.";
  if (/^(pause|stop)$|\b(stop|pause|band|roko|rok)\b/.test(text) && (music || count <= 1)) {
    if (!get().song?.playing) return "Nothing is playing right now.";
    pause();
    return "Music paused.";
  }
  const song = songs.findIndex((s) => text.includes(s.title.toLowerCase()));
  const wants = /\b(play|bajao|chalao|resume|start|chalu|turn on)\b/.test(text);
  if (wants && !/\b(spotify|youtube|video)\b/.test(text) && (song >= 0 || music) && (song >= 0 || count <= 6)) {
    const index = song >= 0 ? song : (get().song?.index ?? 0);
    void play(index, index === get().song?.index ? position() : 0);
    return `Playing **${songs[index].title}** by ${me.name}.`;
  }

  const wall = walls.find((w) => text.includes(w.name.toLowerCase()));
  if (/\bwallpaper\b/.test(text)) {
    const next = wall ?? (/\b(change|next|another|badlo|new)\b/.test(text) ? walls[(walls.findIndex((w) => w.id === get().wall) + 1) % walls.length] : undefined);
    if (next) return setPref("wall", next.id), `The wallpaper is now ${next.name}.`;
  }
  if (/\block\b/.test(text) && count <= 4) return setTimeout(lock, 700), "Locking the screen.";
  if (/^(please )?(restart|reboot)\b/.test(text)) return setTimeout(() => power("boot"), 700), "Restarting.";
  if (/^(please )?(shut ?down|sleep)\b/.test(text)) return setTimeout(() => power(text.includes("sleep") ? "sleep" : "off"), 700), "Good night.";
  if (/\bfull ?screen\b/.test(text)) return fullscreen(), "Full screen switched.";

  const site = text.match(/^(?:search|google)\s+(?:the web\s+|web\s+)?(?:for\s+)?(.+)/);
  if (site && !/\b(suyash|codesphere|portfolio)\b/.test(text)) return browse(site[1]), `Searching the web for "${site[1]}".`;

  const wait = text.match(/\btimer\b.*?(\d+)\s*(s|m|h)|(\d+)\s*(s|m|h)\w*\s.*\btimer\b/);
  if (wait) {
    const n = +(wait[1] ?? wait[3]);
    const unit = wait[2] ?? wait[4];
    startTimer(n * { s: 1, m: 60, h: 3600 }[unit as "s" | "m" | "h"]);
    return `The timer is running: ${n} ${{ s: "second", m: "minute", h: "hour" }[unit as "s" | "m" | "h"]}${n === 1 ? "" : "s"}.`;
  }

  if (OPEN.test(text) && count <= 5) {
    const page = /\bresume\b|\bcv\b/.test(text) ? { name: "the resume", url: me.resume } : /\bcode ?sphere\b/.test(text) ? { name: "CodeSphere", url: projects[0].live } : undefined;
    if (page) {
      window.open(page.url, "_blank", "noopener");
      return `Opening ${page.name} in a new tab. If nothing happens, [open it here](${page.url}).`;
    }
  }

  const app = appIn(text);
  if (CLOSE.test(text)) {
    if (/\b(all|sab|everything)\b/.test(text)) return set({ wins: [] }), "All windows are closed.";
    const id = app?.id ?? (/\b(window|this|it)\b/.test(text) ? top()?.id : undefined);
    if (!id) return;
    const was = get().wins.some((w) => w.id === id);
    close(id);
    return was ? `Closed ${apps.find((a) => a.id === id)!.name}.` : "That app is not open.";
  }
  if (OPEN.test(text) && app) return open(app.id), `Opening ${app.name}.`;
  if (OPEN.test(text) && /\bcontrol cent(er|re)\b/.test(text)) return show("control"), "Here is Control Center.";
  if (OPEN.test(text) && /\bnotifications?\b/.test(text)) return show("notices"), "Here are your notifications.";
  if (count === 1 && app) return open(app.id), `Opening ${app.name}.`;

  if (/^(what('s| is)? )?(the )?(time|date|day)( is it)?( now| today)?$|\b(time|date) kya\b|\bkitne baje\b|^aaj (kya )?(date|din)\b/.test(text))
    return `It is ${new Date().toLocaleString("en", { dateStyle: "full", timeStyle: "short" })}.`;
  const sum = text.replace(/^(what('s| is)|calculate|solve)\s+/, "").replace(/x|×/g, "*").replace(/÷/g, "/");
  if (/^[\d\s.+\-*/()%]+$/.test(sum) && /\d\s*[+\-*/%]\s*[\d(]/.test(sum)) {
    const value = solve(sum);
    if (value !== undefined) return `${sum.trim()} = **${value}**`;
  }
}

export const fullscreen = () => void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())?.catch(() => {});
