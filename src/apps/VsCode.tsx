import { useState } from "preact/hooks";
import { Out } from "../ui";

const tabs = [
  { name: "codesphere", path: "s4yush/codesphere/blob/main/README.md" },
  { name: "portfolio", path: "s4yush/portfolio" },
  { name: "s4yush", path: "s4yush/s4yush" },
];

export default function VsCode() {
  const [at, setAt] = useState(0);
  return (
    <div class="code">
      <div class="tabs" role="tablist">
        {tabs.map((t, i) => <button key={t.name} role="tab" aria-selected={i === at} onClick={() => setAt(i)}>{t.name}</button>)}
        <Out href={`https://github.com/${tabs[at].path}`}>Open on GitHub</Out>
      </div>
      <iframe key={at} class="fill" src={`https://github1s.com/${tabs[at].path}`} title={`Source code of ${tabs[at].name}`} />
    </div>
  );
}
