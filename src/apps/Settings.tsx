import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";
import { Brightness, Volume } from "../Panels";
import { chime } from "../player";
import { me } from "../profile";
import { open, setPref, useStore } from "../store";
import { Out, Slider, Split, Switch } from "../ui";
import { walls } from "../walls";

const tabs = ["Appearance", "Wallpaper", "Dock", "Sound", "Display", "Network", "Suyash AI", "About"].map((name) => ({ id: name, name }));
// All dark enough for white text.
const accents = [["Red", "#d42c23"], ["Blue", "#0a66e8"], ["Purple", "#8f3fd0"], ["Pink", "#cf2574"], ["Orange", "#b9500a"], ["Green", "#1c7f3a"], ["Graphite", "#6a6a70"]];

const Row = (props: { name: string; children: ComponentChildren }) => <div class="row"><span>{props.name}</span>{props.children}</div>;
const Choice = <T extends string>({ list, value, set }: { list: [T, string][]; value: string; set: (v: T) => void }) => (
  <span class="choice">{list.map(([id, name]) => <button key={id} aria-pressed={id === value} onClick={() => set(id)}>{name}</button>)}</span>
);
export default function Settings() {
  const now = useStore("theme", "wall", "accent", "side", "dock", "grow", "voice", "wifi", "bluetooth", "airdrop", "focus");
  const [at, setAt] = useState("Appearance");
  return (
    <Split label="Settings" items={tabs} at={at} pick={setAt}>
      <div class="settings">
        <h1>{at}</h1>
        {at === "Appearance" && (
          <>
            <div class="pick">
              {[["light", "Light"], ["dark", "Dark"], ["auto", "Automatic"]].map(([id, name]) => (
                <button key={id} aria-pressed={now.theme === id} onClick={() => setPref("theme", id)}><i class={`look ${id}`} />{name}</button>
              ))}
            </div>
            <Row name="Colour">
              <span class="accents">{accents.map(([name, hex]) => <button key={hex} aria-label={name} title={name} aria-pressed={now.accent === hex} style={{ background: hex }} onClick={() => setPref("accent", hex)} />)}</span>
            </Row>
          </>
        )}
        {at === "Wallpaper" && (
          <div class="pick">
            {walls.map((w) => <button key={w.id} aria-pressed={now.wall === w.id} onClick={() => setPref("wall", w.id)}><img src={w.thumb} alt="" />{w.name}</button>)}
          </div>
        )}
        {at === "Dock" && (
          <>
            <Row name="Position"><Choice list={[["left", "Left"], ["bottom", "Bottom"], ["right", "Right"]]} value={now.side} set={(v) => setPref("side", v)} /></Row>
            <Row name="Size"><Slider label="Dock size" min={32} max={60} value={now.dock} set={(n) => setPref("dock", n)} /></Row>
            <Row name="Magnification"><Slider label="Magnification" max={48} value={now.grow} set={(n) => setPref("grow", n)} /></Row>
          </>
        )}
        {at === "Sound" && (
          <>
            <Row name="Volume"><Volume /></Row>
            <Row name="Alert"><span class="buttons"><button onClick={() => chime()}>Play</button></span></Row>
            <Row name="Focus, no banners"><Switch label="Focus" on={now.focus} set={(on) => setPref("focus", on)} /></Row>
          </>
        )}
        {at === "Display" && <Row name="Brightness"><Brightness /></Row>}
        {at === "Network" && (
          <>
            <Row name="Wi-Fi"><Switch label="Wi-Fi" on={now.wifi} set={(on) => setPref("wifi", on)} /></Row>
            <Row name="Bluetooth"><Switch label="Bluetooth" on={now.bluetooth} set={(on) => setPref("bluetooth", on)} /></Row>
            <Row name="AirDrop"><Switch label="AirDrop" on={now.airdrop} set={(on) => setPref("airdrop", on)} /></Row>
            <p class="soft">Only for this desktop. Without Wi-Fi, Safari here is offline too.</p>
          </>
        )}
        {at === "Suyash AI" && (
          <>
            <Row name="Read answers aloud"><Switch label="Read answers aloud" on={now.voice} set={(on) => setPref("voice", on)} /></Row>
            <p class="soft">Questions go to a language model on Groq. When it is not there, answers come from the notes of this site.</p>
            <div class="buttons"><button class="main" onClick={() => open("ai")}>Open {me.short} AI</button></div>
          </>
        )}
        {at === "About" && (
          <>
            <p>Built by {me.name}. Settings are kept in this browser only.</p>
            <div class="buttons"><button onClick={() => open("mac")}>About This Mac</button><Out href={`${me.github}/portfolio`}>Source code</Out></div>
          </>
        )}
      </div>
    </Split>
  );
}
