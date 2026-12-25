import { render } from "preact";
import { useEffect, useState } from "preact/hooks";
import "./styles.css";
import { apps } from "./apps";
import { lock, open, spotlight, useStore } from "./store";
import { isWide, usePhone } from "./ui";
import { Lock } from "./Lock";
import { Desktop } from "./Desktop";
import { Phone } from "./Phone";
import { Spotlight } from "./Spotlight";

// A link such as /#projects opens that app straight away.
const linked = apps.find((a) => a.id === location.hash.slice(1));
if (linked) lock(false);

function App() {
  const { locked, spotlight: searching } = useStore();
  const phone = usePhone();
  const [first, setFirst] = useState(true);

  useEffect(() => {
    if (locked || !first) return;
    setFirst(false);
    if (linked) open(linked.id);
    else if (!phone) {
      if (isWide()) open("projects");
      open("about");
    }
  }, [locked]);

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === "k" || e.code === "Space")) {
        e.preventDefault();
        spotlight(!searching);
      }
      if (e.key === "Escape") spotlight(false);
    };
    if (locked) return;
    addEventListener("keydown", keys);
    return () => removeEventListener("keydown", keys);
  }, [locked, searching]);

  if (locked) return <Lock />;
  return (
    <>
      {phone ? <Phone /> : <Desktop />}
      {searching && <Spotlight />}
    </>
  );
}

render(<App />, document.getElementById("app")!);
