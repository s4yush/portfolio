import type { ComponentChildren } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import { projects } from "../profile";
import { Out } from "../ui";

// Reads the files straight from GitHub, so it always shows the latest code and opens at once.
const repos = projects.map((p) => ({ name: p.code.split("/").pop()!, path: p.code.replace("https://github.com/", "") }));
const FIRST = ["backend/main.go", "src/knowledge.js", "README.md"];
const cache = new Map<string, Promise<string>>();
const load = (url: string) => {
  if (!cache.has(url)) {
    const text = fetch(url).then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))));
    text.catch(() => cache.delete(url));
    cache.set(url, text);
  }
  return cache.get(url)!;
};

type Tree = { [name: string]: Tree | string };
const grow = (paths: string[]) => {
  const root: Tree = {};
  for (const path of paths) {
    const parts = path.split("/");
    const file = parts.pop()!;
    let at = root;
    for (const p of parts) at = (at[p] ??= {}) as Tree;
    at[file] = path;
  }
  return root;
};

export default function VsCode() {
  const [repo, setRepo] = useState(0);
  const [paths, setPaths] = useState<string[]>([]);
  const [file, setFile] = useState("");
  const [text, setText] = useState<string>();
  const [error, setError] = useState("");
  const { path } = repos[repo];
  const raw = `https://raw.githubusercontent.com/${path}/main/`;
  const picture = /\.(png|jpe?g|gif|webp|avif|svg|ico)$/i.test(file);
  const failed = (e: Error) => setError(e.message === "403" ? "GitHub allows only a few requests an hour. Try again later." : "GitHub does not answer right now.");

  useEffect(() => {
    let old = false;
    setPaths([]);
    setFile("");
    setError("");
    load(`https://api.github.com/repos/${path}/git/trees/main?recursive=1`).then((json) => {
      if (old) return;
      const all = (JSON.parse(json).tree as { path: string; type: string }[]).filter((f) => f.type === "blob").map((f) => f.path);
      setPaths(all);
      setFile(FIRST.find((f) => all.includes(f)) ?? all[0]);
    }, (e) => old || failed(e));
    return () => void (old = true);
  }, [repo]);
  useEffect(() => {
    let old = false;
    setText(undefined);
    if (file && !picture) load(raw + file).then((t) => old || setText(t), (e) => old || failed(e));
    return () => void (old = true);
  }, [file]);

  const tree = useMemo(() => grow(paths), [paths]);
  const lines = text?.split("\n") ?? [];
  const code = useMemo(() => (text === undefined ? null : colour(text, file)), [text]);
  return (
    <div class="code">
      <div class="tabs" role="tablist">
        {repos.map((r, i) => <button key={r.name} role="tab" aria-selected={i === repo} onClick={() => setRepo(i)}>{r.name}</button>)}
        <Out href={`https://github.dev/${path}`}>Open full editor</Out>
      </div>
      <nav class="tree" aria-label="Files"><Folder key={repo} tree={tree} at={file} pick={setFile} /></nav>
      <div class="source" key={file}>
        {error ? <p>{error} <Out href={`https://github.com/${path}`}>See it on GitHub</Out></p>
          : picture ? <img src={raw + file} alt={file} />
          : code ? <><pre aria-hidden="true">{lines.map((_, i) => i + 1).join("\n")}</pre><pre>{code}</pre></>
          : <p>Loading…</p>}
      </div>
      <footer><span>{file || path}</span>{text !== undefined && `${lines.length} lines`}</footer>
    </div>
  );
}

function Folder({ tree, at, pick }: { tree: Tree; at: string; pick: (path: string) => void }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  // Folders first, as in the real one.
  const names = Object.keys(tree).sort((a, b) => Number(typeof tree[a] === "string") - Number(typeof tree[b] === "string") || a.localeCompare(b));
  const holds = (t: Tree | string): boolean => (typeof t === "string" ? t === at : Object.values(t).some(holds));
  return (
    <ul>
      {names.map((name) => {
        const item = tree[name];
        if (typeof item === "string") return <li key={name}><button class={item === at ? "at" : ""} onClick={() => pick(item)}>{name}</button></li>;
        const shown = open[name] ?? holds(item);
        return (
          <li key={name}>
            <button aria-expanded={shown} onClick={() => setOpen({ ...open, [name]: !shown })}>{name}</button>
            {shown && <Folder tree={item} at={at} pick={pick} />}
          </li>
        );
      })}
    </ul>
  );
}

const WORDS = "as|async|await|break|case|catch|chan|class|const|continue|def|default|defer|elif|else|enum|except|export|extends|False|false|finally|fn|for|from|func|function|go|if|import|in|interface|lambda|let|map|match|mut|new|nil|None|not|null|or|and|package|pass|pub|raise|range|return|select|self|static|struct|switch|this|throw|True|true|try|type|typeof|undefined|use|var|void|while|with|yield|CREATE|TABLE|SELECT|INSERT|INTO|UPDATE|DELETE|FROM|WHERE|INDEX|PRIMARY|KEY|REFERENCES|NOT|NULL|DEFAULT|ON|IF|EXISTS|AND|OR|SET|VALUES|FROM|RUN|COPY|WORKDIR|CMD|ENV|EXPOSE";
function colour(text: string, file: string): ComponentChildren {
  if (text.length > 120_000 || /\.(md|txt|lock|sum)$|lock\.(json|yaml)$/i.test(file)) return text;
  const hash = /\.(py|sh|ya?ml|toml|env|conf)$|(file|ignore)$/i.test(file) ? "|#.*" : /\.sql$/i.test(file) ? "|--.*" : "|(?<!:)\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/";
  const parts = text.split(new RegExp(`("(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|\`(?:\\\\.|[^\`\\\\])*\`${hash}|\\b(?:${WORDS})\\b|\\b\\d[\\w.]*\\b)`));
  return parts.map((p, i) => (i % 2 ? <span class={/^["'`]/.test(p) ? "s" : /^(#|--|\/[/*])/.test(p) ? "c" : /^\d/.test(p) ? "n" : "k"}>{p}</span> : p));
}
