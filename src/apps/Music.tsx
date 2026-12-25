import { useEffect, useRef } from "preact/hooks";
import { Volume } from "../Panels";
import { analyser, play, position, seek, skip, toggle } from "../player";
import { ARTIST, songLength, songs } from "../songs";
import { useStore } from "../store";
import { clock, Line, Slider, useNow } from "../ui";

export default function Music() {
  const { song } = useStore("song");
  const now = song ?? { index: 0, playing: false };
  const { title, about, cover } = songs[now.index];
  return (
    <div class="music" style={{ "--cover": cover }}>
      <div class="stage">
        <div class={`sleeve ${now.playing ? "on" : ""}`}><Bars on={now.playing} /></div>
        <h1>{title}</h1>
        <p>{ARTIST} · {about}</p>
        <Seek index={now.index} />
        <div class="keys">
          <button onClick={() => skip(-1)} aria-label="Previous song"><Line d="prev" /></button>
          <button class="big" onClick={toggle} aria-label={now.playing ? "Pause" : "Play"}><Line d={now.playing ? "pause" : "play"} /></button>
          <button onClick={() => skip(1)} aria-label="Next song"><Line d="skip" /></button>
        </div>
        <label class="loud"><Line d="sound" /><Volume /></label>
      </div>
      <ol>
        {songs.map((s, i) => (
          <li key={s.title}>
            <button class={song && i === now.index ? "at" : ""} onClick={() => (song && i === now.index ? toggle() : play(i, 0))}>
              <i class="cover" style={{ background: s.cover }} />
              <span><strong>{s.title}</strong>{s.about}</span>
              <time>{clock(songLength(s))}</time>
            </button>
          </li>
        ))}
        <li class="soft">No audio files here. Your browser plays every note of these songs itself.</li>
      </ol>
    </div>
  );
}

function Seek({ index }: { index: number }) {
  useNow(250);
  const total = songLength(songs[index]);
  const at = Math.min(total, position());
  return (
    <div class="seek">
      <time>{clock(at)}</time>
      <Slider label="Position" value={at} max={total} step={0.1} set={seek} />
      <time>-{clock(total - at)}</time>
    </div>
  );
}

function Bars({ on }: { on: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const draw = el.getContext("2d")!;
    const [w, h, n] = [(el.width = 440), (el.height = 440), 22];
    const now = new Uint8Array(64);
    let frame = 0;
    const run = () => {
      analyser?.getByteFrequencyData(now);
      draw.clearRect(0, 0, w, h);
      draw.fillStyle = "rgb(255 255 255 / .85)";
      for (let i = 0; i < n; i++) {
        const tall = 6 + (now[1 + Math.floor((i / n) ** 1.5 * 44)] / 255) * 190;
        draw.beginPath();
        draw.roundRect(36 + (i * (w - 72)) / n, h - 40 - tall, 10, tall, 5);
        draw.fill();
      }
      if (on) frame = requestAnimationFrame(run);
    };
    run();
    return () => cancelAnimationFrame(frame);
  }, [on]);
  return <canvas ref={canvas} aria-hidden="true" />;
}
