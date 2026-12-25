import { useEffect, useState } from "preact/hooks";
import { isDark, open, useStore } from "../store";
import { Line, photos, Split } from "../ui";

type Photo = { src: string; name: string };
const NAMES: Record<string, string> = {
  landing: "Landing page", home: "Questions", problem: "Editor", list: "All questions", mock: "Mock test", leaderboard: "Leaderboard", discuss: "Discuss", profile: "Profile", phone: "On a phone",
};

export default function Photos() {
  const { camera } = useStore("camera", "theme");
  const [at, setAt] = useState("codesphere");
  const [shown, setShown] = useState<number>();
  const look = isDark() ? "dark" : "light";
  const albums: Record<string, Photo[]> = {
    codesphere: Object.entries(NAMES).map(([id, name]) => ({ src: photos[`codesphere-${id}`], name })),
    github: ["hero", "contributions", "metrics", "stack", "trophies"].map((id) => ({
      src: `https://raw.githubusercontent.com/s4yush/s4yush/main/assets/${id}-${look}.svg`,
      name: { hero: "Pixel desk", contributions: "A year in 3D", metrics: "Languages and commits", stack: "Tools", trophies: "Trophies" }[id]!,
    })),
    camera: camera.map((src, i) => ({ src, name: `Photo ${i + 1}` })),
  };
  const list = albums[at];
  const photo = shown === undefined ? undefined : list[shown];
  const move = (by: number) => setShown((n) => (n! + by + list.length) % list.length);

  useEffect(() => {
    if (!photo) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "Escape") setShown(undefined);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [!photo, at]);

  const items = [
    { id: "codesphere", name: "CodeSphere", icon: "codesphere", note: `${albums.codesphere.length} photos` },
    { id: "github", name: "GitHub Profile", icon: "github", note: `${albums.github.length} pictures` },
    { id: "camera", name: "Camera", icon: "facetime", note: camera.length ? `${camera.length} photos` : "Empty" },
  ];
  return (
    <Split label="Albums" items={items} at={at} pick={(id) => (setAt(id), setShown(undefined))}>
      {photo ? (
        <div class="photo">
          <img key={photo.src} src={photo.src} alt={photo.name} />
          <div class="buttons">
            <button onClick={() => setShown(undefined)}>All photos</button>
            <button onClick={() => move(-1)} aria-label="Previous"><Line d="back" /></button>
            <span>{photo.name}</span>
            <button onClick={() => move(1)} aria-label="Next"><Line d="next" /></button>
            {at === "camera" && <a href={photo.src} download={`${photo.name}.jpg`}>Save</a>}
          </div>
        </div>
      ) : list.length ? (
        <ul class="photos">
          {list.map((p, i) => (
            <li key={p.src}><button onClick={() => setShown(i)}><img src={p.src} alt="" loading="lazy" /><span>{p.name}</span></button></li>
          ))}
        </ul>
      ) : (
        <div class="empty"><p>Photos you take in FaceTime show up here. They stay in your browser and are gone when you close the tab.</p><div class="buttons"><button class="main" onClick={() => open("facetime")}>Open FaceTime</button></div></div>
      )}
    </Split>
  );
}
