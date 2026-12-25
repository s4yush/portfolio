import { useState } from "preact/hooks";
import { Chat } from "../Chat";
import { me } from "../profile";
import { useStore } from "../store";
import { Split } from "../ui";

const threads = [
  { id: "ai", name: `${me.short} AI`, icon: "ai", first: "Hi! Ask me anything.", group: "", ideas: ["Who is Suyash?", "Show me all projects", "What can you do?"] },
  { id: "codesphere", name: "CodeSphere", icon: "codesphere", first: "Ask me how the judge works.", group: "CodeSphere", ideas: ["Which languages can I use?", "How do mock tests work?", "Can I run my own copy?"] },
  { id: "portfolio", name: "macOS Portfolio", icon: "suyash", first: "I'm the site you are looking at.", group: "This portfolio", ideas: ["Why is this site so fast?", "How is the music made?", "Which shortcuts are there?"] },
  { id: "mom", name: "Mom", icon: "", first: "Beta aa ja khaana thanda ho raha hai", group: "", ideas: [] },
];

export default function Messages() {
  const { chats } = useStore("chats");
  const [at, setAt] = useState("ai");
  const thread = threads.find((t) => t.id === at)!;
  const items = threads.map((t) => ({ ...t, note: chats[t.id]?.at(-1)?.text.replace(/[*`#]/g, "").slice(0, 60) || t.first }));
  return (
    <Split label="Chats" items={items} at={at} pick={setAt}>
      {at === "mom" ? (
        <div class="chat">
          <div class="lines">
            <div class="bubble">{thread.first}</div>
            <div class="bubble mine">Coming in 5 min maa 😅</div>
            <small>One hour later</small>
            <div class="bubble">Paanch minute ho gaye?</div>
          </div>
        </div>
      ) : (
        <Chat key={at} thread={at} group={thread.group} ideas={thread.ideas}>
          <div class="bubble">{thread.first}</div>
        </Chat>
      )}
    </Split>
  );
}
