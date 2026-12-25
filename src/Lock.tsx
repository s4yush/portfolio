import { useEffect } from "preact/hooks";
import { me } from "./profile";
import { set, useStore } from "./store";
import { Icon, useNow } from "./ui";

const enter = () => set({ locked: false });

export function Lock({ leaving }: { leaving: boolean }) {
  const { locked, power } = useStore("locked", "power");
  const now = useNow();
  useEffect(() => {
    if (!locked || power !== "on") return;
    const key = (e: KeyboardEvent) => !e.metaKey && !e.ctrlKey && !e.altKey && enter();
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [locked, power]);

  return (
    <button class={`lock ${leaving ? "leaving" : ""}`} onClick={enter} inert={leaving} aria-label="Enter">
      <span class="lock-time">
        <span>{now.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" })}</span>
        <time>{now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</time>
      </span>
      <span class="lock-user">
        <Icon id="suyash" />
        <strong>{me.name}</strong>
        <span>{me.tagline}</span>
        <small>{!locked ? "Opening…" : matchMedia("(pointer: coarse)").matches ? "Tap to open" : "Click or press any key"}</small>
      </span>
    </button>
  );
}
