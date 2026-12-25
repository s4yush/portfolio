import { useEffect, useState } from "preact/hooks";
import { city } from "./profile";
import { open } from "./store";
import { useNow } from "./ui";

// Weather codes from open-meteo.com, first match wins.
const SKY: [upTo: number, name: string, sign: string][] = [
  [0, "Clear", "☀️"], [2, "Partly cloudy", "⛅"], [3, "Cloudy", "☁️"], [48, "Fog", "🌫️"], [57, "Drizzle", "🌦️"],
  [67, "Rain", "🌧️"], [77, "Snow", "🌨️"], [82, "Showers", "🌧️"], [86, "Snow", "🌨️"], [99, "Thunderstorm", "⛈️"],
];
type Weather = { now: number; high: number; low: number; name: string; sign: string };

export function Widgets() {
  const now = useNow(60000);
  const [weather, setWeather] = useState<Weather>();
  useEffect(() => {
    const load = async () => {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`;
      const { current, daily } = await (await fetch(url)).json();
      const [, name, sign] = SKY.find(([upTo]) => current.weather_code <= upTo)!;
      setWeather({
        now: Math.round(current.temperature_2m), high: Math.round(daily.temperature_2m_max[0]), low: Math.round(daily.temperature_2m_min[0]),
        name, sign: sign === "☀️" && !current.is_day ? "🌙" : sign,
      });
    };
    // Without an answer there is simply no weather.
    const timer = setTimeout(() => load().catch(() => {}), 800);
    return () => clearTimeout(timer);
  }, []);

  const first = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
  const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  return (
    <aside class="widgets" aria-label="Widgets">
      <button class="calendar" onClick={() => open("clock")} aria-label={now.toLocaleDateString("en", { dateStyle: "full" })}>
        <strong>{now.toLocaleDateString("en", { month: "long" })}</strong>
        <span class="days">
          {[..."SMTWTFS"].map((d, i) => <b key={i}>{d}</b>)}
          {Array.from({ length: days }, (_, i) => (
            <i key={i} class={i + 1 === now.getDate() ? "today" : ""} style={i ? {} : { gridColumnStart: first + 1 }}>{i + 1}</i>
          ))}
        </span>
      </button>
      {weather && (
        <button class="weather" onClick={() => open("maps")}>
          <strong>{city.name}</strong>
          <span class="degrees">{weather.now}°</span>
          <span>{weather.sign} {weather.name}</span>
          <span>H:{weather.high}°  L:{weather.low}°</span>
        </button>
      )}
    </aside>
  );
}
