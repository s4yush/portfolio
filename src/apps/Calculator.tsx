import { useEffect, useRef, useState } from "preact/hooks";
import { solve } from "../maths";

const KEYS = ["C", "( )", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "0", ".", "⌫", "="];
const signs: Record<string, string> = { "÷": "/", "×": "*", "−": "-" };
const plain = (text: string) => text.replace(/[÷×−]/g, (c) => signs[c]);

export default function Calculator() {
  const [text, setText] = useState("");
  const [past, setPast] = useState("");
  const value = solve(plain(text));
  const pad = useRef<HTMLDivElement>(null);
  useEffect(() => pad.current!.focus({ preventScroll: true }), []);

  const press = (key: string) => {
    if (key === "C") return setText(""), setPast("");
    if (key === "⌫") return setText(text.slice(0, -1));
    if (key === "( )") {
      const open = text.split("(").length - text.split(")").length;
      return setText(text + (open > 0 && /[\d)]$/.test(text) ? ")" : "("));
    }
    if (key === "=") {
      if (value === undefined) return;
      setPast(`${text} =`);
      return setText(String(value).replace("-", "−"));
    }
    setText((text + key).slice(0, 40));
  };
  const type = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = { "*": "×", x: "×", "/": "÷", "-": "−", Enter: "=", Backspace: "⌫", Escape: "C", ",": "." }[e.key] ?? e.key;
    if (key === "(" || key === ")") setText(text + key);
    else if (KEYS.includes(key) && key !== "( )") press(key);
    else return;
    e.preventDefault();
  };
  return (
    <div class="calculator" tabIndex={0} ref={pad} onKeyDown={type}>
      <output>
        <small>{past || (value !== undefined && /[^\d.]/.test(text) ? value : "")}</small>
        <span>{text || "0"}</span>
      </output>
      {KEYS.map((k) => <button key={k} tabIndex={-1} class={/[÷×−+=]/.test(k) ? "sign" : /[\d.]/.test(k) ? "" : "top"} onClick={() => press(k)} aria-label={{ "⌫": "Delete", C: "Clear" }[k] ?? k}>{k}</button>)}
    </div>
  );
}
