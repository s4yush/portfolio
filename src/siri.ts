import { apps } from "./apps";
import { me, projects } from "./profile";
import { isDark, open, setTheme } from "./store";

const list = (items: string[]) => new Intl.ListFormat("en").format(items);
const names = projects.map((p) => p.name);

// Ready answers, in order. The first match wins, and they need no network. The first two are commands.
const ready: [RegExp, (text: string) => string | undefined][] = [
  [
    /\b(open|show|launch|start|kholo)\b/,
    (text) => {
      const app = apps.find((a) => text.includes(a.name.toLowerCase()) || text.includes(a.id));
      if (!app) return;
      open(app.id);
      return `Opening ${app.name}.`;
    },
  ],
  [/\b(dark|night|light)\b.*\b(mode|theme)?\b/, (text) => {
    if (!/\b(mode|theme|switch|turn)\b/.test(text)) return;
    setTheme(/\blight\b/.test(text) ? "light" : "dark");
    return isDark() ? "Dark mode is on." : "Light mode is on.";
  }],
  [/./, (text) => {
    // "portfolio" is enough for "macOS Portfolio".
    const p = projects.find((x) => text.includes(x.name.toLowerCase().split(" ").pop()!));
    return p && `${p.about} Built with ${list(p.tech)}. ${p.live || p.code}`;
  }],
  [/\b(projects?|built|build|made|work|banaya)\b/, () => `${me.short} has made ${list(names)}. Say "open projects" to see them.`],
  [/\b(skills?|languages?|tech|stack|coding|know)\b/, () => `${me.short} works with ${list(me.skills)}.`],
  [/\b(resume|cv)\b/, () => `Here it is: ${location.origin}${me.resume}`],
  [/\b(contact|reach|email|mail|hire|github|linkedin)\b/, () => `The best place to reach ${me.short} is GitHub: ${me.github}`],
  [/\b(time|date|day)\b/, () => `It is ${new Date().toLocaleString("en", { dateStyle: "full", timeStyle: "short" })}.`],
  [/\b(who|about|suyash|kaun|study|studying|college|year)\b/, () => me.bio],
  [/\b(hi|hello|hey|namaste|thanks|thank you)\b/, () => `Hi! Ask me about ${me.short} or the projects.`],
];

const answerNow = (text: string, from = ready) => {
  for (const [match, answer] of from) {
    const found = match.test(text) && answer(text);
    if (found) return found;
  }
};

async function askModel(question: string): Promise<string | undefined> {
  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) return (await res.json()).answer;
  } catch {
    // Offline or no server. A ready answer has to do.
  }
}

export async function ask(question: string): Promise<string> {
  const text = question.toLowerCase().trim() + " ";
  // Short questions and commands get a ready answer. Longer ones go to the model first.
  const quick = answerNow(text, text.split(/\s+/).length > 7 ? ready.slice(0, 2) : ready);
  return (
    quick ??
    (await askModel(question)) ??
    answerNow(text) ??
    `I don't know that one. I can tell you about ${me.short}, the projects, skills and resume.`
  );
}
