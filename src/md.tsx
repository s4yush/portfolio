import type { ComponentChildren } from "preact";
import { Out } from "./ui";

// A small Markdown reader for the notes, the editor and the answers of the assistant.
// It builds elements and never HTML text, so nothing in a note can run as code.
const PARTS = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\s][^*\n]*\*|!?\[[^\]\n]*\]\([^)\s]+\)|https?:\/\/[^\s)]*[^\s).,!?])/;
const safe = (url: string) => /^(https?:\/\/|\/[^/]|mailto:)/.test(url);

const inline = (text: string): ComponentChildren =>
  text.split(PARTS).map((p, i) => {
    if (i % 2 === 0) return p;
    if (p[0] === "`") return <code>{p.slice(1, -1)}</code>;
    if (p.startsWith("**")) return <strong>{p.slice(2, -2)}</strong>;
    if (p[0] === "*") return <em>{p.slice(1, -1)}</em>;
    const link = p.match(/^(!?)\[([^\]]*)\]\((.+)\)$/);
    if (!link) return <Out href={p}>{p.replace(/^https?:\/\//, "")}</Out>;
    if (!safe(link[3])) return link[2];
    return link[1] ? <img src={link[3]} alt={link[2]} loading="lazy" /> : <Out href={link[3]}>{link[2]}</Out>;
  });

export function Md({ text }: { text: string }) {
  const out: ComponentChildren[] = [];
  const lines = text.replace(/\r/g, "").split("\n");
  const take = (match: RegExp) => {
    const found: string[] = [];
    while (lines.length && match.test(lines[0])) found.push(lines.shift()!.replace(match, ""));
    return found;
  };
  while (lines.length) {
    const line = lines[0];
    const head = line.match(/^(#{1,4})\s+(.*)/);
    if (!line.trim()) lines.shift();
    else if (head) {
      lines.shift();
      const Tag = `h${head[1].length}` as "h1";
      out.push(<Tag>{inline(head[2])}</Tag>);
    } else if (line.startsWith("```")) {
      lines.shift();
      const end = lines.findIndex((l) => l.startsWith("```"));
      const code = lines.splice(0, end < 0 ? lines.length : end);
      if (end >= 0) lines.shift();
      out.push(<pre>{code.join("\n")}</pre>);
    } else if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      lines.shift();
      out.push(<hr />);
    } else if (/^\s*[-*•]\s+/.test(line)) out.push(<ul>{take(/^\s*[-*•]\s+/).map((x) => <li>{inline(x)}</li>)}</ul>);
    else if (/^\s*\d+[.)]\s+/.test(line)) out.push(<ol>{take(/^\s*\d+[.)]\s+/).map((x) => <li>{inline(x)}</li>)}</ol>);
    else if (/^>\s?/.test(line)) out.push(<blockquote>{inline(take(/^>\s?/).join(" "))}</blockquote>);
    else {
      const words = [lines.shift()!];
      while (lines.length && lines[0].trim() && !/^(#{1,4}\s|```|>|\s*[-*•]\s|\s*\d+[.)]\s)/.test(lines[0])) words.push(lines.shift()!);
      out.push(<p>{inline(words.join("\n"))}</p>);
    }
  }
  return <div class="md">{out}</div>;
}
