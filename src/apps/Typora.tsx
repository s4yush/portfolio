import { useEffect, useState } from "preact/hooks";
import { Md } from "../md";
import { read, write } from "../store";

const FIRST = `# Hello, Markdown

Type on the left and see it on the right. The text is saved in this browser.

## What works

- **bold**, *italic* and \`code\`
- lists, quotes and lines
- [links](https://github.com/s4yush) and pictures

> Code is read more often than it is written.

\`\`\`
func main() {
    fmt.Println("Hello from Suyash")
}
\`\`\`

---

1. Learn
2. Build
3. Repeat
`;

export default function Typora() {
  const [text, setText] = useState(() => read("typora", FIRST));
  useEffect(() => write("typora", text), [text]);
  const save = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
    Object.assign(document.createElement("a"), { href: url, download: "note.md" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div class="typora">
      <textarea value={text} onInput={(e) => setText(e.currentTarget.value)} aria-label="Markdown" spellcheck={false} />
      <div class="page"><Md text={text} /></div>
      <footer>
        <span>{words} words</span>
        <button onClick={save}>Download</button>
        <button onClick={() => setText(FIRST)}>Start over</button>
      </footer>
    </div>
  );
}
