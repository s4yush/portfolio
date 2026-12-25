import { useState } from "preact/hooks";
import { videos } from "../profile";
import { Frame, Out } from "../ui";

const LINK = /(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/;

export default function YouTube() {
  const [at, setAt] = useState("");
  const [text, setText] = useState("");
  const [wrong, setWrong] = useState(false);
  const add = (e: Event) => {
    e.preventDefault();
    const id = text.match(LINK)?.[1];
    setWrong(!id);
    if (id) (setAt(id), setText(""));
  };
  return (
    <div class="youtube">
      <form onSubmit={add}>
        {at && <button type="button" onClick={() => setAt("")}>All videos</button>}
        <input value={text} onInput={(e) => (setText(e.currentTarget.value), setWrong(false))} placeholder="Paste a YouTube link" aria-label="YouTube link" />
        {wrong && <small role="alert">That is not a YouTube link.</small>}
      </form>
      {at ? (
        <>
          <Frame key={at} name="the video" src={`https://www.youtube-nocookie.com/embed/${at}?autoplay=1`} title="YouTube video" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
          <p class="soft"><Out href={`https://www.youtube.com/watch?v=${at}`}>Open on YouTube</Out></p>
        </>
      ) : (
        <ul>
          {videos.map((v) => (
            <li key={v.id}>
              <button onClick={() => setAt(v.id)}>
                <img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" width="320" height="180" loading="lazy" />
                <strong>{v.name}</strong>
                <span class="soft">{v.note}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
