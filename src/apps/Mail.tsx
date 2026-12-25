import { useState } from "preact/hooks";
import { Md } from "../md";
import { me, projects } from "../profile";
import { Icon, Line, Split } from "../ui";

const [codesphere, portfolio] = projects;
const mails = [
  {
    id: "welcome", icon: "suyash", name: "Welcome to my desktop", note: "Nice to have you here", date: "Today",
    text: `Hi,\n\nnice to have you here. This is my portfolio, and it works like a computer: move the windows, open the apps, play the music.\n\nThree good places to start:\n\n- **Projects** shows what I have built\n- **${me.short} AI** answers questions about all of it\n- **Bear** has the long version, if you like to read\n\nIf something is broken or you have an idea, press **New message**. It opens as an issue on GitHub.\n\n${me.short}`,
  },
  {
    id: "codesphere", icon: "codesphere", name: "CodeSphere 1.0.1 is out", note: "Seven languages, one judge", date: "24 Dec 2026",
    text: `Hi,\n\nthe first release of CodeSphere is out. You can solve questions in seven languages, follow a roadmap, take mock tests with a clock and see how fast your solution is.\n\nEvery test runs in its own container without network, so nobody's code can bother anybody else's.\n\n[Open CodeSphere](${codesphere.live}) · [Read the code](${codesphere.code})\n\n${me.short}`,
  },
  {
    id: "mac", icon: "finder", name: "Why a desktop?", note: "And not a page to scroll", date: "Dec 2026",
    text: `Hi,\n\nmost portfolios are a page you scroll. I like how macOS looks and feels, so I wanted mine to be a place you can use.\n\nEverything here is plain TypeScript with one tiny library. You can [read all of it](${portfolio.code}).\n\n${me.short}`,
  },
];

export default function Mail() {
  const [at, setAt] = useState("welcome");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const mail = mails.find((m) => m.id === at);
  const issue = `${portfolio.code}/issues/new?${new URLSearchParams({ title, body: text })}`;
  return (
    <Split label="Inbox" items={mails} at={at} pick={setAt} foot={<button class="add" onClick={() => setAt("")}><Line d="plus" /> New message</button>}>
      {mail ? (
        <article class="mail">
          <header><Icon id={mail.icon} /><div><h1>{mail.name}</h1><p class="soft">{me.name} · {mail.date}</p></div></header>
          <Md text={mail.text} />
        </article>
      ) : (
        <form class="mail write" onSubmit={(e) => (e.preventDefault(), window.open(issue, "_blank", "noopener"))}>
          <h1>New message to {me.short}</h1>
          <input value={title} onInput={(e) => setTitle(e.currentTarget.value)} placeholder="Subject" aria-label="Subject" required maxLength={120} />
          <textarea value={text} onInput={(e) => setText(e.currentTarget.value)} placeholder="Your message" aria-label="Your message" required maxLength={4000} />
          <p class="soft">This opens GitHub with your text filled in. Everyone can read it there, and nothing is sent before you press the button on GitHub.</p>
          <div class="buttons"><button class="main">Continue on GitHub</button></div>
        </form>
      )}
    </Split>
  );
}
