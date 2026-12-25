import type { ComponentType } from "preact";
import { me, projects } from "./profile";

export type App = {
  id: string; // also the name of its icon
  name: string;
  size: [width: number, height: number];
  load?: () => Promise<{ default: ComponentType }>;
  also?: string[]; // other names people type or say
  dock?: boolean;
  phone?: boolean;
  hidden?: boolean;
};

// The Dock, Launchpad, Spotlight, the phone screen, the Terminal and the AI all read this list.
// Each app is its own file and is downloaded when somebody wants it.
export const apps: App[] = [
  { id: "finder", name: "Finder", size: [680, 420], load: () => import("./apps/Finder"), dock: true, phone: false, also: ["files"] },
  { id: "launchpad", name: "Launchpad", size: [0, 0], dock: true, phone: false, also: ["all apps"] },
  { id: "about", name: "About Me", size: [440, 540], load: () => import("./apps/About"), dock: true, also: ["about"] },
  { id: "projects", name: "Projects", size: [620, 600], load: () => import("./apps/Projects"), dock: true, also: ["project"] },
  { id: "ai", name: "Suyash AI", size: [480, 620], load: () => import("./apps/Ai"), dock: true, also: ["siri", "assistant", "ai"] },
  { id: "safari", name: "Safari", size: [900, 600], load: () => import("./apps/Safari"), dock: true, also: ["browser"] },
  { id: "messages", name: "Messages", size: [760, 520], load: () => import("./apps/Messages"), dock: true, also: ["chat", "message"] },
  { id: "mail", name: "Mail", size: [800, 520], load: () => import("./apps/Mail"), dock: true, also: ["email"] },
  { id: "photos", name: "Photos", size: [820, 560], load: () => import("./apps/Photos"), dock: true, also: ["gallery", "pictures"] },
  { id: "music", name: "Music", size: [760, 520], load: () => import("./apps/Music"), dock: true },
  { id: "spotify", name: "Spotify", size: [760, 540], load: () => import("./apps/Spotify"), dock: true },
  { id: "terminal", name: "Terminal", size: [640, 420], load: () => import("./apps/Terminal"), dock: true, also: ["shell"] },
  { id: "vscode", name: "VS Code", size: [980, 620], load: () => import("./apps/VsCode"), dock: true, phone: false, also: ["vscode", "code editor", "source code"] },
  { id: "settings", name: "Settings", size: [660, 480], load: () => import("./apps/Settings"), dock: true, also: ["system settings"] },
  { id: "appstore", name: "App Store", size: [780, 560], load: () => import("./apps/AppStore"), also: ["store"] },
  { id: "youtube", name: "YouTube", size: [820, 560], load: () => import("./apps/YouTube"), also: ["videos"] },
  { id: "facetime", name: "FaceTime", size: [680, 500], load: () => import("./apps/FaceTime"), also: ["camera"] },
  { id: "maps", name: "Maps", size: [820, 560], load: () => import("./apps/Maps"), also: ["map"] },
  { id: "notes", name: "Notes", size: [680, 460], load: () => import("./apps/Notes") },
  { id: "bear", name: "Bear", size: [840, 580], load: () => import("./apps/Bear"), also: ["documentation", "docs"] },
  { id: "typora", name: "Typora", size: [860, 560], load: () => import("./apps/Typora"), also: ["markdown editor"] },
  { id: "clock", name: "Clock", size: [560, 460], load: () => import("./apps/Clock"), also: ["stopwatch"] },
  { id: "calculator", name: "Calculator", size: [280, 440], load: () => import("./apps/Calculator") },
  { id: "mac", name: "About This Mac", size: [320, 460], load: () => import("./apps/Mac"), hidden: true, phone: false },
];
export const appOf = (id: string) => apps.find((a) => a.id === id)!;

// Files on the desktop and in Finder.
export const files = [
  ...projects.map((p) => ({ icon: p.id, name: p.name, href: p.live || p.code })),
  { icon: "resume", name: "Resume.pdf", href: me.resume },
];
