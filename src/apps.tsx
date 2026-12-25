import type { ComponentChildren } from "preact";
import { me, projects } from "./profile";
import { About } from "./apps/About";
import { Projects } from "./apps/Projects";
import { Finder } from "./apps/Finder";
import { Terminal } from "./apps/Terminal";
import { Siri } from "./apps/Siri";
import { Settings } from "./apps/Settings";

type App = { id: string; name: string; w: number; h: number; view: () => ComponentChildren; phone?: boolean };

const Code = () => <iframe class="fill" src="https://github1s.com/s4yush/portfolio/blob/main/src/profile.js" title="Source code" />;

// The Dock, Spotlight, the phone screen and the Terminal all read this list.
export const apps: App[] = [
  { id: "finder", name: "Finder", w: 640, h: 380, view: Finder, phone: false },
  { id: "about", name: "About Me", w: 440, h: 540, view: About },
  { id: "projects", name: "Projects", w: 620, h: 600, view: Projects },
  { id: "terminal", name: "Terminal", w: 600, h: 380, view: Terminal },
  { id: "vscode", name: "VS Code", w: 940, h: 600, view: Code, phone: false },
  { id: "siri", name: "Siri", w: 380, h: 480, view: Siri },
  { id: "settings", name: "Settings", w: 460, h: 400, view: Settings },
];

// Files on the desktop and in Finder.
export const files = [
  ...projects.map((p) => ({ icon: p.id, name: p.name, href: p.live || p.code })),
  { icon: "resume", name: "Resume.pdf", href: me.resume },
];
