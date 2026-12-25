import beach from "./assets/wallpapers/beach.avif";
import beachM from "./assets/wallpapers/beach-m.avif";
import beachT from "./assets/wallpapers/beach-t.avif";
import tahoeLight from "./assets/wallpapers/tahoe-light.avif";
import tahoeLightM from "./assets/wallpapers/tahoe-light-m.avif";
import tahoeLightT from "./assets/wallpapers/tahoe-light-t.avif";
import tahoeDark from "./assets/wallpapers/tahoe-dark.avif";
import tahoeDarkM from "./assets/wallpapers/tahoe-dark-m.avif";
import venturaLight from "./assets/wallpapers/ventura-light.avif";
import venturaLightM from "./assets/wallpapers/ventura-light-m.avif";
import venturaLightT from "./assets/wallpapers/ventura-light-t.avif";
import venturaDark from "./assets/wallpapers/ventura-dark.avif";
import venturaDarkM from "./assets/wallpapers/ventura-dark-m.avif";

// Each wallpaper has a wide and a phone picture. The small one is for Settings.
export const walls = [
  { id: "beach", name: "Tahoe Beach", light: [beach, beachM], dark: [beach, beachM], thumb: beachT },
  { id: "tahoe", name: "Tahoe", light: [tahoeLight, tahoeLightM], dark: [tahoeDark, tahoeDarkM], thumb: tahoeLightT },
  { id: "ventura", name: "Ventura", light: [venturaLight, venturaLightM], dark: [venturaDark, venturaDarkM], thumb: venturaLightT },
];
