import { useEffect, useRef, useState } from "preact/hooks";
import { pages } from "../knowledge";
import { Md } from "../md";
import { set, useStore } from "../store";
import { Split } from "../ui";

const items = pages.map((p) => ({ id: p.id, name: p.title, group: p.group }));

export default function Bear() {
  const { bear } = useStore("bear");
  const [at, setAt] = useState(bear || "cs");
  const top = useRef<HTMLElement>(null);
  const page = pages.find((p) => p.id === at)!;
  useEffect(() => {
    if (!bear) return;
    setAt(bear);
    set({ bear: "" });
  }, [bear]);
  useEffect(() => top.current?.scrollIntoView({ block: "start" }), [at]);
  return (
    <Split label="Notes" items={items} at={at} pick={setAt}>
      <article class="page" ref={top}>
        <small>{page.group}</small>
        <h1>{page.title}</h1>
        <Md text={page.text} />
      </article>
    </Split>
  );
}
