import { useState } from "preact/hooks";
import { playlists } from "../profile";
import { read, write } from "../store";
import { Frame, Out, Split } from "../ui";

const LINK = /open\.spotify\.com\/(?:intl-\w+\/)?(?:embed\/)?((?:track|album|playlist|artist|episode|show)\/\w+)/;

export default function Spotify() {
  const [mine, setMine] = useState<string[]>(() => read("spotify", []));
  const [at, setAt] = useState(playlists[0].id);
  const [text, setText] = useState("");
  const [wrong, setWrong] = useState(false);

  const add = (e: Event) => {
    e.preventDefault();
    const id = text.match(LINK)?.[1];
    setWrong(!id);
    if (!id) return;
    const next = [id, ...mine.filter((m) => m !== id)].slice(0, 8);
    setMine(next);
    write("spotify", next);
    setAt(id);
    setText("");
  };
  const items = [
    ...playlists.map((p) => ({ ...p, icon: "spotify", group: "Playlists" })),
    ...mine.map((id) => ({ id, name: `Your ${id.split("/")[0]}`, icon: "spotify", group: "Added by you" })),
  ];
  return (
    <Split
      label="Playlists"
      items={items}
      at={at}
      pick={setAt}
      foot={
        <form class="paste" onSubmit={add}>
          <input value={text} onInput={(e) => (setText(e.currentTarget.value), setWrong(false))} placeholder="Paste a Spotify link" aria-label="Spotify link" />
          {wrong && <small role="alert">That is not a Spotify link.</small>}
        </form>
      }
    >
      <div class="player">
        <Frame key={at} name="Spotify" src={`https://open.spotify.com/embed/${at}?utm_source=generator`} title="Spotify player" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
        <p class="soft">Log in to Spotify in this browser to hear whole songs. <Out href={`https://open.spotify.com/${at}`}>Open in Spotify</Out></p>
      </div>
    </Split>
  );
}
