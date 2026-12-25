import type { ComponentChildren } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { send } from "./ai";
import { find, pages } from "./knowledge";
import { Md } from "./md";
import { open, set, useStore } from "./store";
import { Line } from "./ui";
import { canListen, listen } from "./voice";

// The chat of Suyash AI, also used by Messages. "group" keeps it to one project.
export function Chat(props: { thread: string; group?: string; ideas?: string[]; children?: ComponentChildren }) {
  const { chats, thinking } = useStore("chats", "thinking");
  const [text, setText] = useState("");
  const [ear, setEar] = useState<(() => void) | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const lines = chats[props.thread] ?? [];
  const busy = thinking === props.thread;
  const last = lines.at(-1);

  useEffect(() => {
    list.current!.scrollTop = list.current!.scrollHeight;
  }, [lines, busy]);
  // Not on phones, where the keyboard would cover half of the screen.
  useEffect(() => void (matchMedia("(pointer: fine)").matches && field.current!.focus({ preventScroll: true })), []);
  const stopEar = useRef(ear);
  stopEar.current = ear;
  useEffect(() => () => stopEar.current?.(), []);

  const ask = (question: string) => {
    if (!question.trim() || thinking) return;
    setText("");
    void send(props.thread, question.trim(), props.group);
  };
  const talk = () => {
    if (ear) return ear();
    const stop = listen(setText, (heard) => (setEar(null), ask(heard)));
    setEar(() => stop);
  };
  // Three more topics close to the last question.
  const asked = lines.findLast((l) => l.mine)?.text ?? "";
  const more = !busy && last && !last.mine ? find(asked, 5, props.group).map((x) => x.page).filter((p) => p.id !== last.page && !asked.includes(p.title)).slice(0, 3) : [];
  const source = pages.find((p) => p.id === last?.page);

  return (
    <div class={`chat ${busy ? "busy" : ""} ${ear ? "hears" : ""}`}>
      <div class="lines" ref={list} role="log">
        {props.children}
        {lines.map((l, i) => (
          <div key={i} class={l.mine ? "bubble mine" : "bubble"}>{l.mine ? l.text : <Md text={l.text} />}</div>
        ))}
        {busy && last?.mine && <div class="bubble dots" aria-label="Thinking"><i /><i /><i /></div>}
        {(more.length > 0 || (source && !busy)) && (
          <div class="ideas">
            {source && !busy && <button class="from" onClick={() => (set({ bear: source.id }), open("bear"))}>Read the note</button>}
            {more.map((p) => <button key={p.id} onClick={() => ask(`${p.group}: ${p.title}`)}>{p.title}</button>)}
          </div>
        )}
        {!lines.length && props.ideas && (
          <div class="ideas">{props.ideas.map((x) => <button key={x} onClick={() => ask(x)}>{x}</button>)}</div>
        )}
      </div>
      <form onSubmit={(e) => (e.preventDefault(), ask(text))}>
        <input ref={field} value={text} onInput={(e) => setText(e.currentTarget.value)} placeholder={ear ? "Listening…" : "Ask anything"} aria-label="Message" autocomplete="off" maxLength={600} />
        {canListen && <button type="button" onClick={talk} aria-pressed={!!ear} aria-label="Speak"><Line d="mic" /></button>}
        <button class="main" disabled={!text.trim() || !!thinking} aria-label="Send"><Line d="up" /></button>
      </form>
    </div>
  );
}
