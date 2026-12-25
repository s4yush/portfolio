import { useEffect, useRef, useState } from "preact/hooks";
import { chime } from "../player";
import { get, open, set, useStore } from "../store";
import { Line } from "../ui";

export default function FaceTime() {
  const { wins, camera } = useStore("wins", "camera");
  const seen = !wins.find((w) => w.id === "facetime")?.min;
  const [on, setOn] = useState(false);
  const [error, setError] = useState("");
  const [count, setCount] = useState(0);
  const video = useRef<HTMLVideoElement>(null);

  // The camera runs only while the window can be seen.
  useEffect(() => {
    if (!on || !seen) return;
    let stream: MediaStream | undefined;
    let gone = false;
    const stop = () => stream?.getTracks().forEach((t) => t.stop());
    const ask = navigator.mediaDevices?.getUserMedia({ video: { width: 1280, facingMode: "user" } }) ?? Promise.reject(new Error("no camera"));
    ask.then(
      (s) => {
        stream = s;
        if (gone) stop();
        else video.current!.srcObject = s;
      },
      (e: Error) => {
        setOn(false);
        setError(e.name === "NotAllowedError" ? "The browser did not allow the camera. You can change that next to the address." : "No camera was found.");
      },
    );
    return () => {
      gone = true;
      stop();
    };
  }, [on, seen]);

  useEffect(() => {
    if (!count) return;
    const timer = setTimeout(() => {
      if (count > 1) return setCount(count - 1);
      setCount(0);
      const from = video.current;
      if (!from?.videoWidth) return;
      const canvas = document.createElement("canvas");
      canvas.width = from.videoWidth;
      canvas.height = from.videoHeight;
      const draw = canvas.getContext("2d")!;
      draw.translate(canvas.width, 0);
      draw.scale(-1, 1);
      draw.drawImage(from, 0, 0);
      set({ camera: [...get().camera, canvas.toDataURL("image/jpeg", 0.88)].slice(-12) });
      chime([88, 93]);
    }, 700);
    return () => clearTimeout(timer);
  }, [count]);

  if (!on)
    return (
      <div class="facetime empty">
        <p>{error || "Take a photo of yourself. It never leaves your device."}</p>
        <div class="buttons"><button class="main" onClick={() => (setError(""), setOn(true))}>Turn camera on</button></div>
      </div>
    );
  return (
    <div class="facetime">
      <video ref={video} autoPlay playsInline muted />
      {count > 0 && <strong class="big">{count}</strong>}
      <div class="shutter">
        {camera.length > 0 ? <button onClick={() => open("photos")} aria-label="Open photos"><img src={camera.at(-1)} alt="" /></button> : <span />}
        <button class="snap" onClick={() => setCount(3)} disabled={count > 0} aria-label="Take photo"><Line d="camera" /></button>
        <button onClick={() => setOn(false)} aria-label="Turn camera off"><Line d="close" /></button>
      </div>
    </div>
  );
}
