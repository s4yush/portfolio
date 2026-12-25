import { useEffect } from "preact/hooks";
import "./shell.css";
import "./apps/apps.css";
import { power as turn } from "./actions";
import { apps, appOf } from "./apps";
import "./clocks";
import { Desktop } from "./Desktop";
import { Phone } from "./Phone";
import { me } from "./profile";
import { Spotlight } from "./Spotlight";
import { get, notify, open, read, set, show, useStore, write } from "./store";
import { Icon, usePhone } from "./ui";
import { fetchApp } from "./View";
import { roomForTwo } from "./Window";

export function Shell() {
  const { locked, panel } = useStore("locked", "panel");
  const phone = usePhone();

  useEffect(() => {
    // A link such as /#projects opens that app straight away.
    const linked = apps.find((a) => a.id === location.hash.slice(1));
    if (linked) open(linked.id);
    else if (!phone) {
      if (roomForTwo()) open("projects");
      open("about");
    }
    const idle = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 1500));
    idle(() => void fetchApp("ai"));
    if (read("met", false)) return;
    write("met", true);
    const hello = setTimeout(() => {
      if (!get().wins.some((w) => w.id === "ai")) notify(`${me.short} AI`, `Hi! Ask me anything about ${me.short}'s projects, or say "play music".`, "ai");
    }, 2500);
    return () => clearTimeout(hello);
  }, []);

  useEffect(() => {
    if (locked) return;
    const keys = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === "k" || e.code === "Space")) {
        e.preventDefault();
        show("spotlight");
      }
    };
    addEventListener("keydown", keys);
    return () => removeEventListener("keydown", keys);
  }, [locked]);

  return (
    <>
      <div class="shell" inert={locked}>
        {phone ? <Phone /> : <Desktop />}
        {panel === "spotlight" && <Spotlight />}
        <Toast />
      </div>
      <Power />
    </>
  );
}

function Toast() {
  const { notices, toast } = useStore("notices", "toast");
  const notice = notices.find((n) => n.id === toast);
  return (
    <div class="toast" role="status">
      {notice && (
        <button key={notice.id} class="glass" onClick={() => (set({ toast: 0 }), appOf(notice.icon) && open(notice.icon))}>
          <Icon id={notice.icon} />
          <span><strong>{notice.title}</strong>{notice.text}</span>
        </button>
      )}
    </div>
  );
}

function Power() {
  const { power } = useStore("power");
  useEffect(() => {
    if (power === "boot") {
      const timer = setTimeout(() => set({ power: "on" }), 2600);
      return () => clearTimeout(timer);
    }
    if (power === "on") return;
    const wake = () => (power === "sleep" ? set({ power: "on" }) : turn("boot"));
    // Wait a moment, so the click that turned it off does not turn it on again.
    const timer = setTimeout(() => ["pointerdown", "keydown"].forEach((e) => addEventListener(e, wake)), 400);
    return () => {
      clearTimeout(timer);
      ["pointerdown", "keydown"].forEach((e) => removeEventListener(e, wake));
    };
  }, [power]);
  if (power === "on") return null;
  return (
    <div class={`power ${power}`} role="status">
      {power === "boot" && <><Icon id="suyash" /><i class="progress" /><span class="hide">Starting</span></>}
      {power === "off" && <p>Click to start</p>}
    </div>
  );
}
