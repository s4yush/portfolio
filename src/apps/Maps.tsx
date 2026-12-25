import { useState } from "preact/hooks";
import { city } from "../profile";
import { Frame, Out } from "../ui";

const places = [city.name, "India Gate, New Delhi", "Taj Mahal, Agra", "Marine Drive, Mumbai", "Apple Park, Cupertino"];

export default function Maps() {
  const [at, setAt] = useState(places[0]);
  const [text, setText] = useState("");
  const place = encodeURIComponent(at);
  return (
    <div class="maps">
      <form onSubmit={(e) => (e.preventDefault(), text.trim() && setAt(text.trim()))}>
        <input value={text} onInput={(e) => setText(e.currentTarget.value)} placeholder="Search a place" aria-label="Search a place" list="places" />
        <datalist id="places">{places.map((p) => <option key={p} value={p} />)}</datalist>
        <Out href={`https://www.google.com/maps/search/?api=1&query=${place}`}>Open in Google Maps</Out>
      </form>
      <Frame key={at} name="the map" src={`https://maps.google.com/maps?q=${place}&output=embed`} title={`Map of ${at}`} />
    </div>
  );
}
