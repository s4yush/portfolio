import { render, type ComponentType } from "preact";
import { useEffect, useState } from "preact/hooks";
import "./styles.css";
import { Lock } from "./Lock";
import { set, useStore } from "./store";

// The lock screen is all that loads first. The desktop follows as soon as that is on the screen.
const linked = location.hash.length > 1;
if (linked) set({ locked: false });

function App() {
  const { locked } = useStore("locked");
  const [Shell, setShell] = useState<ComponentType>();
  const [used, setUsed] = useState(linked);
  const [cover, setCover] = useState(!linked);

  useEffect(() => {
    const load = () => import("./Shell").then((m) => setShell(() => m.Shell), () => location.reload());
    requestAnimationFrame(() => setTimeout(load));
  }, []);
  // The desktop stays alive below the lock screen, so windows are still there afterwards.
  useEffect(() => {
    if (locked) return setCover(true);
    if (!Shell) return;
    setUsed(true);
    const timer = setTimeout(() => setCover(false), 500);
    return () => clearTimeout(timer);
  }, [locked, Shell]);

  return (
    <>
      {Shell && used && <Shell />}
      {(cover || locked) && <Lock leaving={!locked && !!Shell} />}
      <div class="dim" />
    </>
  );
}

render(<App />, document.getElementById("app")!);
