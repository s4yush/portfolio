import { useEffect, useState } from "preact/hooks";
import { icons } from "./assets";

const paths = {
  search: "M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.300 15.300 20 20",
  moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400",
  back: "M15 5l-7 7 7 7",
  up: "M12 19V5M6 11l6-6 6 6",
};

export const Line = ({ d }: { d: keyof typeof paths }) => (
  <svg class="line" viewBox="0 0 24 24" aria-hidden="true">
    <path d={paths[d]} />
  </svg>
);

export const Icon = ({ id }: { id: string }) =>
  id === "resume" ? (
    <svg class="icon" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 5h25l12 12v39a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z" fill="#fff" />
      <path d="M39 5l12 12H42a3 3 0 0 1-3-3z" fill="#d3d3d8" />
      <path d="M19 27h24M19 34h24M19 41h15" stroke="#b9b9c0" stroke-width="2.500" stroke-linecap="round" />
      <path d="M11 47h40v9a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z" fill="#d92f26" />
    </svg>
  ) : (
    <img class="icon" src={icons[id]} alt="" width="48" height="48" draggable={false} />
  );

export const Out = (props: { href: string; class?: string; children: preact.ComponentChildren }) => (
  <a target="_blank" rel="noreferrer" {...props} />
);

export function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

export function usePhone() {
  const query = matchMedia("(max-width: 720px)");
  const [phone, setPhone] = useState(query.matches);
  useEffect(() => {
    const run = () => setPhone(query.matches);
    query.addEventListener("change", run);
    return () => query.removeEventListener("change", run);
  }, []);
  return phone;
}

// Room for two windows next to each other and the files on the right.
export const isWide = () => innerWidth >= 1270;
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
