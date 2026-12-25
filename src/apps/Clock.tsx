import { useEffect, useRef, useState } from "preact/hooks";
import { holdTimer, startTimer, stopTimer, timeLeft } from "../clocks";
import { setPref, useStore } from "../store";
import { clock, Line, Switch, useNow } from "../ui";

const cities = [["New Delhi", "Asia/Kolkata"], ["London", "Europe/London"], ["New York", "America/New_York"], ["San Francisco", "America/Los_Angeles"], ["Tokyo", "Asia/Tokyo"], ["Sydney", "Australia/Sydney"]];
const tabs = ["World", "Alarm", "Stopwatch", "Timer"] as const;

// Kept outside the app, so the stopwatch goes on while the window is closed.
let watch = { since: 0, before: 0, laps: [] as number[] };

export default function Clock() {
  const { timer } = useStore("timer");
  const [at, setAt] = useState<(typeof tabs)[number]>(timer ? "Timer" : watch.since ? "Stopwatch" : "World");
  return (
    <div class="clock">
      <div class="tabs" role="tablist">{tabs.map((t) => <button key={t} role="tab" aria-selected={t === at} onClick={() => setAt(t)}>{t}</button>)}</div>
      {at === "World" && <World />}
      {at === "Alarm" && <Alarms />}
      {at === "Stopwatch" && <Stopwatch />}
      {at === "Timer" && <Timer />}
    </div>
  );
}

function World() {
  const now = useNow();
  return (
    <ul class="world">
      {cities.map(([name, zone]) => {
        const [h, m, s] = now.toLocaleTimeString("en-GB", { timeZone: zone }).split(":").map(Number);
        return (
          <li key={name}>
            <svg viewBox="0 0 100 100" class={h >= 6 && h < 18 ? "day" : "night"} aria-hidden="true">
              <circle cx="50" cy="50" r="48" />
              {Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 8v6" transform={`rotate(${i * 30} 50 50)`} />)}
              <path class="h" d="M50 50V28" transform={`rotate(${h * 30 + m / 2} 50 50)`} />
              <path class="m" d="M50 50V15" transform={`rotate(${m * 6} 50 50)`} />
              <path class="s" d="M50 56V13" transform={`rotate(${s * 6} 50 50)`} />
            </svg>
            <strong>{name}</strong>
            <span class="soft">{now.toLocaleString("en", { timeZone: zone, weekday: "short", hour: "numeric", minute: "2-digit" })}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Alarms() {
  const { alarms } = useStore("alarms");
  const [time, setTime] = useState("07:00");
  const add = (e: Event) => {
    e.preventDefault();
    if (time) setPref("alarms", [...alarms, { id: Date.now(), time, on: true }].sort((a, b) => a.time.localeCompare(b.time)));
  };
  return (
    <div class="alarms">
      <form onSubmit={add}><input type="time" value={time} onInput={(e) => setTime(e.currentTarget.value)} aria-label="Time" required /><button class="main">Add alarm</button></form>
      <ul>
        {alarms.map((a) => (
          <li key={a.id} class={a.on ? "" : "soft"}>
            <strong>{a.time}</strong>
            <Switch label={`Alarm at ${a.time}`} on={a.on} set={(on) => setPref("alarms", alarms.map((x) => (x.id === a.id ? { ...x, on } : x)))} />
            <button onClick={() => setPref("alarms", alarms.filter((x) => x.id !== a.id))} aria-label="Delete alarm"><Line d="trash" /></button>
          </li>
        ))}
      </ul>
      <p class="soft">An alarm rings while this page is open.</p>
    </div>
  );
}

const fine = (ms: number) => `${clock(ms / 1000)}.${String(Math.floor((ms % 1000) / 10)).padStart(2, "0")}`;
function Stopwatch() {
  const [, redraw] = useState(0);
  const passed = () => watch.before + (watch.since ? performance.now() - watch.since : 0);
  const face = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const run = () => {
      face.current!.textContent = fine(passed());
      if (watch.since) frame = requestAnimationFrame(run);
    };
    run();
    return () => cancelAnimationFrame(frame);
  });
  const change = (patch: Partial<typeof watch>) => {
    watch = { ...watch, ...patch };
    redraw((n) => n + 1);
  };
  return (
    <div class="count">
      <div class="big" ref={face} role="timer" />
      <div class="buttons">
        {watch.since ? <button onClick={() => change({ laps: [passed(), ...watch.laps] })}>Lap</button> : <button disabled={!watch.before} onClick={() => change({ since: 0, before: 0, laps: [] })}>Reset</button>}
        <button class="main" onClick={() => change(watch.since ? { since: 0, before: passed() } : { since: performance.now() })}>{watch.since ? "Stop" : "Start"}</button>
      </div>
      <ol reversed>{watch.laps.map((l, i) => <li key={l}><span>Lap {watch.laps.length - i}</span>{fine(l - (watch.laps[i + 1] ?? 0))}</li>)}</ol>
    </div>
  );
}

function Timer() {
  const { timer } = useStore("timer");
  const [minutes, setMinutes] = useState(25);
  useNow(250);
  const left = timer ? timeLeft() : minutes * 60;
  return (
    <div class="count">
      <div class="ring" style={{ "--part": timer ? left / timer.total : 1 }}><div class="big" role="timer">{clock(left)}</div></div>
      {!timer && <div class="buttons">{[1, 5, 10, 25, 50].map((m) => <button key={m} aria-pressed={m === minutes} onClick={() => setMinutes(m)}>{m} min</button>)}</div>}
      <div class="buttons">
        {timer && <button onClick={stopTimer}>Cancel</button>}
        <button class="main" onClick={() => (timer ? holdTimer() : startTimer(minutes * 60))}>{!timer ? "Start" : timer.left === undefined ? "Pause" : "Go on"}</button>
      </div>
    </div>
  );
}
