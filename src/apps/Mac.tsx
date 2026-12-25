import { apps } from "../apps";
import { me } from "../profile";
import { Icon, Out } from "../ui";

export default function Mac() {
  const files = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
  const [page] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  const bytes = files.filter((f) => f.name.startsWith(location.origin)).reduce((sum, f) => sum + f.encodedBodySize, page?.encodedBodySize ?? 0);
  const first = performance.getEntriesByName("first-contentful-paint")[0];
  const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
  const facts: [string, string | undefined][] = [
    ["Built by", me.name],
    ["Processor", `${navigator.hardwareConcurrency} cores`],
    ["Memory", memory && `${memory} GB or more`],
    ["Display", `${screen.width} × ${screen.height}`],
    ["Apps", String(apps.filter((a) => a.load && !a.hidden).length)],
    ["First picture after", first && `${Math.round(first.startTime)} ms`],
    ["Loaded so far", `${Math.round(bytes / 1024)} KB`],
  ].filter((f): f is [string, string] => !!f[1]);
  return (
    <div class="mac">
      <Icon id="suyash" />
      <h1>suyashOS</h1>
      <p class="soft">Version 26</p>
      <dl>{facts.map(([a, b]) => <><dt>{a}</dt><dd>{b}</dd></>)}</dl>
      <div class="buttons"><Out href={`${me.github}/portfolio`}>Source code</Out></div>
    </div>
  );
}
