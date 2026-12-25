import { act } from "./actions";
import { find, pages } from "./knowledge";
import { me } from "./profile";
import { get, set, type Line } from "./store";
import { say } from "./voice";

type Answer = { text: string; page?: string };
let model = true; // turns false when the server has no key

function fromNotes(question: string, group: string): Answer {
  const text = question.toLowerCase();
  if (/^\W*(hi+|hello|hey|namaste|yo)\b/.test(text) && text.length < 24)
    return { text: `Hi! I'm ${me.short} AI. Ask me anything about ${me.short}, CodeSphere or this site. I can also open apps and play music.` };
  if (/\b(thanks|thank you|shukriya|dhanyavaad)\b/.test(text)) return { text: "You're welcome!" };
  if (/\b(who|what) are you\b|\b(tum|aap) (kaun|kya)\b/.test(text)) return { text: pages.find((p) => p.id === "site-ai")!.text, page: "site-ai" };
  const [best] = find(question, 1, group);
  return best
    ? { text: best.page.text, page: best.page.id }
    : { text: `I don't have a note about that. I can tell you about ${me.short}, **CodeSphere**, **this portfolio** and the **GitHub profile**: how they work, what they are built with, or how to use them.` };
}

// Asks the language model on the server. Returns nothing when it cannot answer.
async function fromModel(chat: Line[], show: (text: string) => void, group: string): Promise<string | undefined> {
  const res = await fetch("/api/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ group, chat: chat.slice(-8).map((l) => ({ role: l.mine ? "user" : "assistant", content: l.text.slice(0, 1200) })) }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok || !res.body || !res.headers.get("Content-Type")?.startsWith("text/plain")) {
    if (res.status !== 429 && res.status !== 502) model = false;
    return;
  }
  let text = "";
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  for (let part = await reader.read(); !part.done; part = await reader.read()) {
    text += part.value;
    show(text.replace(/\[\[[^\]]*\]?\]?\s*$/, "").trimEnd());
  }
  // The model asks for an action with a last line such as [[open music]].
  const wish = text.match(/\[\[([^\]]+)\]\]\s*$/);
  const did = wish ? act(wish[1]) : undefined;
  return text.replace(/\[\[[^\]]*\]\]/g, "").trim() || did;
}

// Answers the last line of a chat. "show" gets the answer as it grows.
export async function ask(chat: Line[], show: (text: string) => void, group = ""): Promise<Answer> {
  const question = chat.at(-1)!.text;
  const done = act(question);
  if (done) return { text: done };

  if (model) {
    // Offline, too slow or cut off: the notes have to do.
    const text = await fromModel(chat, show, group).catch(() => undefined);
    const [best] = find(question, 1, group);
    if (text) return { text, page: best?.score > 3 ? best.page.id : undefined };
  }
  const answer = fromNotes(question, group);
  const words = answer.text.split(/(?<=\s)/);
  for (let i = 5; i < words.length; i += 5) {
    show(words.slice(0, i).join(""));
    await new Promise((r) => setTimeout(r, 20));
  }
  return answer;
}

// Sends a message to one of the chats in the store.
export async function send(thread: string, text: string, group = "") {
  if (get().thinking) return;
  const chat = [...(get().chats[thread] ?? []), { mine: true, text }];
  const put = (line: Line[]) => set({ chats: { ...get().chats, [thread]: [...chat, ...line] } });
  put([]);
  set({ thinking: thread });
  const answer = await ask(chat, (t) => t && put([{ mine: false, text: t }]), group);
  put([{ mine: false, ...answer }]);
  set({ thinking: "" });
  if (get().voice) say(answer.text);
}
