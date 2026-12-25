import { walls } from "../assets";
import { setTheme, setWall, useStore, type Theme } from "../store";

const themes: Theme[] = ["auto", "light", "dark"];

export function Settings() {
  const { theme, wall } = useStore();
  return (
    <div class="settings">
      <h3>Appearance</h3>
      <div class="pick">
        {themes.map((t) => (
          <button key={t} aria-pressed={t === theme} onClick={() => setTheme(t)}>
            <i class={`look ${t}`} />
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      <h3>Wallpaper</h3>
      <div class="pick">
        {walls.map((w) => (
          <button key={w.id} aria-pressed={w.id === wall} onClick={() => setWall(w.id)}>
            <img src={w.thumb} alt="" width="240" height="150" />
            {w.name}
          </button>
        ))}
      </div>
    </div>
  );
}
