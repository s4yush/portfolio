import { chime } from "./player";
import { get, notify, set } from "./store";

// Timers and alarms run here, so they also ring when the Clock app is closed.
export const startTimer = (seconds: number) => set({ timer: { end: Date.now() + seconds * 1000, total: seconds } });
export const stopTimer = () => set({ timer: null });
export const timeLeft = () => {
  const { timer } = get();
  return timer ? Math.max(0, timer.left ?? Math.ceil((timer.end - Date.now()) / 1000)) : 0;
};
export const holdTimer = () => {
  const { timer } = get();
  if (!timer) return;
  set({ timer: timer.left === undefined ? { ...timer, left: timeLeft() } : { total: timer.total, end: Date.now() + timer.left * 1000 } });
};

let rang = "";
setInterval(() => {
  const { timer, alarms } = get();
  if (timer && timer.left === undefined && Date.now() >= timer.end) {
    stopTimer();
    notify("Timer", "Time is up.", "clock");
    chime([76, 83, 88, 76, 83, 88]);
  }
  const now = new Date().toTimeString().slice(0, 5);
  if (now !== rang && alarms.some((a) => a.on && a.time === now)) {
    rang = now;
    notify("Alarm", `It is ${now}.`, "clock");
    chime([72, 76, 79, 84, 79, 84, 88]);
  }
}, 500);
