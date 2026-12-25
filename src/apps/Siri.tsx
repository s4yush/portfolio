import { useEffect, useRef, useState } from "preact/hooks";
import { me } from "../profile";
import { ask } from "../siri";
import { Icon, Line, Out } from "../ui";

const TRY = [`Who is ${me.short}?`, "What is CodeSphere?", "Which skills?", "Dark mode"];

// Turn web addresses in an answer into links.
const linked = (text: string) =>
  text.split(/(https?:\/\/[^\s)]+[^\s).,])/).map((part, i) => (i % 2 ? <Out key={i} href={part}>{part.replace(/^https?:\/\//, "")}</Out> : part));

export function Siri() {
  const [chat, setChat] = useState<{ mine: boolean; text: string }[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current!.scrollIntoView({ block: "end" }), [chat, busy]);

  const send = async (question: string) => {
    if (!question.trim() || busy) return;
    setText("");
    setBusy(true);
    setChat((c) => [...c, { mine: true, text: question.trim() }]);
    const answer = await ask(question);
    setChat((c) => [...c, { mine: false, text: answer }]);
    setBusy(false);
  };

  return (
    <div class="siri">
      <div class="chat" aria-live="polite">
        {!chat.length && (
          <div class="siri-start">
            <Icon id="siri" />
            <p>Ask me about {me.short}</p>
          </div>
        )}
        {chat.map((m, i) => (
          <p key={i} class={m.mine ? "mine" : ""}>{m.mine ? m.text : linked(m.text)}</p>
        ))}
        {busy && <p class="soft">…</p>}
        <div ref={end} />
      </div>
      {!chat.length && (
        <div class="buttons">
          {TRY.map((q) => (
            <button key={q} onClick={() => send(q)}>{q}</button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(text);
        }}
      >
        <input value={text} maxLength={300} onInput={(e) => setText(e.currentTarget.value)} placeholder="Ask Siri" aria-label="Ask Siri" />
        <button class="main" aria-label="Send" disabled={!text.trim() || busy}>
          <Line d="up" />
        </button>
      </form>
    </div>
  );
}
