import { Chat } from "../Chat";
import { me } from "../profile";
import { get, set, setPref, useStore } from "../store";
import { Line } from "../ui";
import { hush } from "../voice";

const IDEAS = ["What is CodeSphere?", "How does CodeSphere run code safely?", "How is this portfolio built?", "Which languages does Suyash know?", "Play some music", "Dark mode"];

export default function Ai() {
  const { chats, thinking, voice } = useStore("chats", "thinking", "voice");
  const used = !!chats.ai?.length;
  return (
    <div class={`ai ${used ? "used" : ""} ${thinking === "ai" ? "busy" : ""}`}>
      <div class="ai-top">
        <div class="orb" aria-hidden="true"><i /><i /><i /></div>
        {used && (
          <>
            <strong>{me.short} AI</strong>
            <button onClick={() => thinking !== "ai" && set({ chats: { ...get().chats, ai: [] } })} aria-label="New chat" title="New chat"><Line d="plus" /></button>
          </>
        )}
        <button aria-pressed={voice} onClick={() => (setPref("voice", !voice), hush())} aria-label="Read answers aloud" title="Read answers aloud"><Line d={voice ? "sound" : "mute"} /></button>
      </div>
      <Chat thread="ai" ideas={IDEAS}>
        {!used && <h1>Ask me about {me.short}'s projects</h1>}
      </Chat>
    </div>
  );
}
