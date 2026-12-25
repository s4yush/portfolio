import { useEffect, useState } from "preact/hooks";
import { pages } from "../knowledge";
import { read, write } from "../store";
import { Line, Split } from "../ui";

type Note = { id: string; text: string };
const roadmap = pages.find((p) => p.id === "cs-roadmap")!.text.match(/^\d+\. .*/gm)!;
const FIRST: Note[] = [
  { id: "a", text: "Read me\n\nWrite here. Your notes stay in this browser and nobody else can see them.\n\nThe first line is the title." },
  { id: "b", text: `DSA roadmap\n\n${roadmap.join("\n")}\n\nThe questions are on CodeSphere.` },
];

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>(() => read("notes", FIRST));
  const [at, setAt] = useState(notes[0]?.id ?? "");
  const note = notes.find((n) => n.id === at);
  useEffect(() => write("notes", notes), [notes]);

  const add = () => {
    const id = String(Date.now());
    setNotes([{ id, text: "" }, ...notes]);
    setAt(id);
  };
  const remove = () => {
    const rest = notes.filter((n) => n.id !== at);
    setNotes(rest);
    setAt(rest[0]?.id ?? "");
  };
  const items = notes.map((n) => {
    const [title, ...body] = n.text.split("\n").filter((l) => l.trim());
    return { id: n.id, name: title?.slice(0, 40) || "New note", note: body[0]?.slice(0, 48) || "No more text" };
  });
  return (
    <Split label="Notes" items={items} at={at} pick={setAt} foot={<button class="add" onClick={add}><Line d="plus" /> New note</button>}>
      {note ? (
        <div class="note">
          <textarea key={at} value={note.text} onInput={(e) => setNotes(notes.map((n) => (n.id === at ? { ...n, text: e.currentTarget.value } : n)))} placeholder="Start writing" aria-label="Note" />
          <button onClick={remove} aria-label="Delete note" title="Delete note"><Line d="trash" /></button>
        </div>
      ) : (
        <div class="empty"><p>No notes.</p><div class="buttons"><button class="main" onClick={add}>New note</button></div></div>
      )}
    </Split>
  );
}
