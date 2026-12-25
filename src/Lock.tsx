import { useEffect } from "preact/hooks";
import { me } from "./profile";
import { lock } from "./store";
import { Icon, useNow } from "./ui";

export function Lock() {
  const now = useNow();
  useEffect(() => {
    const enter = (e: KeyboardEvent) => {
      if (!e.metaKey && !e.ctrlKey && !e.altKey) lock(false);
    };
    addEventListener("keydown", enter);
    return () => removeEventListener("keydown", enter);
  }, []);

  return (
    <button class="lock" onClick={() => lock(false)} aria-label="Enter">
      <span class="lock-time">
        <span>{now.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" })}</span>
        <time>{now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</time>
      </span>
      <span class="lock-user">
        <Icon id="suyash" />
        <strong>{me.name}</strong>
        <span>{me.tagline}</span>
        <small>{matchMedia("(pointer: coarse)").matches ? "Tap to open" : "Click or press any key"}</small>
      </span>
    </button>
  );
}
