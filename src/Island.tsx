import { timeLeft } from "./clocks";
import { skip, toggle } from "./player";
import { open, useStore } from "./store";
import { clock, Line, useNow } from "./ui";

// The black pill at the top. It shows the song and the timer, and opens up under the pointer.
export function Island() {
  const { song, timer } = useStore("song", "timer");
  if (!song && !timer) return null;
  return (
    <div class="island">
      {song && (
        <>
          <button class="now" onClick={() => open("music")} title="Open Music">
            <i class="cover" style={{ background: song.cover }} />
            <span>{song.title}</span>
            <i class={`bars ${song.playing ? "on" : ""}`}><b /><b /><b /></i>
          </button>
          <span class="keys">
            <button onClick={() => skip(-1)} aria-label="Previous song"><Line d="prev" /></button>
            <button onClick={toggle} aria-label={song.playing ? "Pause" : "Play"}><Line d={song.playing ? "pause" : "play"} /></button>
            <button onClick={() => skip(1)} aria-label="Next song"><Line d="skip" /></button>
          </span>
        </>
      )}
      {timer && <button class="count" onClick={() => open("clock")} title="Open Clock"><Left /></button>}
    </div>
  );
}
export function Left() {
  useNow(500);
  return <>{clock(timeLeft())}</>;
}
