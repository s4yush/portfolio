import { useEffect, useState } from "preact/hooks";
import { me, projects } from "../profile";
import { set, setPref, useStore } from "../store";
import { Frame, Icon, Line, Out } from "../ui";

const own = [
  ...projects.map((p) => ({ icon: p.id, name: p.name, url: p.live || p.code })),
  { icon: "resume", name: "Resume", url: me.resume },
];
const reading = [
  { name: "MDN Web Docs", url: "https://developer.mozilla.org/" },
  { name: "Go documentation", url: "https://go.dev/doc/" },
  { name: "cp-algorithms", url: "https://cp-algorithms.com/" },
  { name: "Wikipedia", url: "https://en.m.wikipedia.org/" },
];
// These sites refuse to be shown inside another page.
const CLOSED = /^https:\/\/([\w-]+\.)*(github\.com|sslip\.io|google\.\w+|youtube\.com|spotify\.com|leetcode\.com|instagram\.com|linkedin\.com|x\.com|developer\.mozilla\.org)(\/|$)/;

const toUrl = (text: string) => {
  const t = text.trim();
  if (/^https?:\/\//.test(t) || t.startsWith("/")) return t;
  return /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(t) ? `https://${t}` : `https://www.bing.com/search?q=${encodeURIComponent(t)}`;
};

export default function Safari() {
  const { safari, wifi } = useStore("safari", "wifi");
  const [past, setPast] = useState([""]);
  const [at, setAt] = useState(0);
  const [text, setText] = useState("");
  const url = past[at];
  const go = (to: string) => {
    setPast([...past.slice(0, at + 1), to]);
    setAt(at + 1);
  };
  useEffect(() => {
    if (!safari) return;
    go(toUrl(safari));
    set({ safari: "" });
  }, [safari]);
  useEffect(() => setText(url), [url]);

  return (
    <div class="safari">
      <form onSubmit={(e) => (e.preventDefault(), text.trim() && go(toUrl(text)))}>
        <button type="button" disabled={!at} onClick={() => setAt(at - 1)} aria-label="Back"><Line d="back" /></button>
        <button type="button" disabled={at === past.length - 1} onClick={() => setAt(at + 1)} aria-label="Forward"><Line d="next" /></button>
        <input value={text} onInput={(e) => setText(e.currentTarget.value)} onFocus={(e) => e.currentTarget.select()} placeholder="Search or enter an address" aria-label="Address" autocomplete="off" spellcheck={false} />
        {url && <Out href={url} title="Open in a new tab"><Line d="out" /></Out>}
      </form>
      {!wifi ? (
        <div class="empty"><h1>You are offline</h1><p>Wi-Fi is switched off in Control Center.</p><div class="buttons"><button class="main" onClick={() => setPref("wifi", true)}>Turn Wi-Fi on</button></div></div>
      ) : !url ? (
        <div class="start">
          <h2>By {me.short}</h2>
          <ul>{own.map((s) => <li key={s.name}><Out href={s.url}><Icon id={s.icon} />{s.name}</Out></li>)}</ul>
          <h2>Good to read</h2>
          <ul class="text">{reading.map((s) => <li key={s.name}><Out href={s.url}>{s.name}</Out></li>)}</ul>
        </div>
      ) : CLOSED.test(url) ? (
        <div class="empty"><p>{new URL(url).hostname} does not allow other pages to show it.</p><div class="buttons"><Out class="main" href={url}>Open in a new tab</Out></div></div>
      ) : (
        <>
          {/* Other sites may not take over this page. Chrome shows no PDF in a frame with these limits, so own files go without. */}
          <Frame key={url} name="the page" wait={0} src={url} title="Web page" sandbox={url.startsWith("/") ? undefined : "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"} />
          <p class="soft">Page stays empty? Some sites do not allow this. <Out href={url}>Open it in a new tab</Out></p>
        </>
      )}
    </div>
  );
}
