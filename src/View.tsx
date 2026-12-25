import type { ComponentType } from "preact";
import { useEffect, useState } from "preact/hooks";
import { appOf } from "./apps";

const ready = new Map<string, ComponentType>();
// Called early when the pointer touches an icon, so the app is often here before the click.
export const fetchApp = async (id: string) => {
  const { load } = appOf(id);
  if (load && !ready.has(id)) ready.set(id, (await load()).default);
};

export function View({ id }: { id: string }) {
  const [state, setState] = useState<"wait" | "ready" | "failed">("wait");
  const App = ready.get(id);
  useEffect(() => {
    if (!App) fetchApp(id).then(() => setState("ready"), () => setState("failed"));
  }, []);
  if (App) return <App />;
  if (state === "wait") return <p class="waiting" role="status"><i />Loading…</p>;
  return (
    <div class="empty">
      <p>This app could not be loaded. Check your connection.</p>
      <div class="buttons"><button class="main" onClick={() => location.reload()}>Try again</button></div>
    </div>
  );
}
