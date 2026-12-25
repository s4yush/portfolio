// What the AI knows and what the Bear app shows. One entry is one topic, written in Markdown.
// "keys" holds other words people use for the topic, also in Hinglish.
import { me, projects } from "./profile.js";

const cs = projects[0];

export const pages = [
  {
    id: "about", group: "Suyash", title: "About Suyash", keys: "who kaun suyash singh student college btech cse year bio introduce intro person owner maker creator banaya kisne",
    text: `${me.bio}\n\nSuyash works with ${me.skills.join(", ")}, and learns best by making things that people can open and use.\n\nThe code is on [GitHub](${me.github}), and there is a one-page [resume](${me.resume}).`,
  },
  {
    id: "skills", group: "Suyash", title: "Skills", keys: "skill stack technology tech language languages know jaanta seekha learn learning dsa programming aata",
    text: `Suyash works with **${me.skills.join(", ")}**.\n\n- **Go and PostgreSQL:** the API of CodeSphere\n- **React:** the website of CodeSphere\n- **TypeScript:** this portfolio\n- **Python:** the script that draws the GitHub profile\n\nRight now the focus is on DSA and logic building.`,
  },
  {
    id: "contact", group: "Suyash", title: "Contact", keys: "contact reach message email mail hire talk baat sampark linkedin instagram phone collaborate",
    text: `The best place to reach Suyash is [GitHub](${me.github}). You can also write a message in the **Mail** app here. It opens as a GitHub issue that you check before you send it.`,
  },
  {
    id: "projects", group: "Suyash", title: "All projects", keys: "projects project list work portfolio kaam sab made built all kya",
    text: `Suyash has three public projects:\n\n${projects.map((p) => `- **${p.name}:** ${p.about} [Code](${p.code})${p.live ? ` · [Open](${p.live})` : ""}`).join("\n")}`,
  },
  {
    id: "github-stats", group: "Suyash", title: "GitHub in pictures", keys: "github stats contributions commits activity trophies graph",
    text: `These pictures are redrawn from real numbers every day.\n\n![Contributions in the last year](https://raw.githubusercontent.com/s4yush/s4yush/main/assets/contributions-light.svg)\n\n![Languages and commits](https://raw.githubusercontent.com/s4yush/s4yush/main/assets/metrics-light.svg)\n\n![Trophies](https://raw.githubusercontent.com/s4yush/s4yush/main/assets/trophies-light.svg)`,
  },

  {
    id: "cs", group: "CodeSphere", title: "What CodeSphere is", keys: "codesphere leetcode website site practice coding kya about overview explain batao",
    text: `CodeSphere is a LeetCode-style website for practising coding questions. You write code in the browser in seven languages, and it is checked against hidden tests in seconds.\n\nIt has a roadmap, timed mock tests, discussions, streaks, profiles and a leaderboard. Everyone can read the questions without an account.\n\n[Open CodeSphere](${cs.live}) · [Read the code](${cs.code})`,
  },
  {
    id: "cs-features", group: "CodeSphere", title: "Features", keys: "codesphere features feature do offer include functions khaas kya",
    text: `- **Questions** with areas, difficulty, tags, hints, saved questions, a question of the day and an editorial that opens after solving\n- **Editor** with resizable panels, runs on the samples or your own input, and submits against every test\n- **Runtime and memory** for each solution, with how many others in the same language it beats\n- **Roadmap** with 13 topics and **mock tests** with a clock\n- **Discuss** with posts, replies, code blocks, votes and search\n- **Progress:** a streak, a calendar of the year and charts\n- **Leaderboard** for the week, the month and all time, worldwide or for one country\n- **Admin** area to write, import and check questions\n- Dark and light mode, search with Ctrl + K, works on phones`,
  },
  {
    id: "cs-languages", group: "CodeSphere", title: "Languages you can code in", keys: "codesphere languages language c cpp java python javascript go rust seven support bhasha kaunsi",
    text: `CodeSphere runs seven languages: **C, C++, Java, Python, JavaScript, Go and Rust**. Each one has its own Docker image. A program reads from standard input and prints its answer, and a Java program needs \`public class Main\`.`,
  },
  {
    id: "cs-run", group: "CodeSphere", title: "How your code is run", keys: "codesphere run runs judge execute execution sandbox docker container safe secure isolated submit works kaise chalta test hidden",
    text: `Every test runs in a **new Docker container** that is thrown away afterwards. The container has:\n\n- no network and a read-only file system\n- no root user and no extra rights\n- 256 MB of memory (512 MB for Java) and half a CPU\n- at most 128 processes, a cap on the output and a hard time limit\n\nHidden tests are never sent to the browser.`,
  },
  {
    id: "cs-runtime", group: "CodeSphere", title: "Runtime, memory and Beats %", keys: "codesphere runtime memory speed beats percent percentage measure measured fast complexity",
    text: `After an accepted solution CodeSphere shows its **runtime and memory**, both measured inside the container from the counters of the Linux kernel. A chart then shows how many other solutions in the same language yours beats. The numbers are real and never made up.`,
  },
  {
    id: "cs-architecture", group: "CodeSphere", title: "Architecture", keys: "codesphere architecture stack built tech backend frontend database api server caddy nginx design kaise bana works system",
    text: `\`\`\`\nBrowser --HTTPS--> Caddy\n                     |-- /api/*  --> Go API --> PostgreSQL\n                     |                  \`--> Docker: one container per test\n                     \`-- the rest --> nginx with the React build\n\`\`\`\n\n- **Website:** React 18, React Router, Vite and the Monaco editor, the same editor as in VS Code\n- **API:** Go with PostgreSQL 16\n- **Web server:** Caddy with automatic HTTPS\n- **Checks:** GitHub Actions runs tests, builds, and scans for security holes and leaked secrets on every push`,
  },
  {
    id: "cs-roadmap", group: "CodeSphere", title: "Roadmap", keys: "codesphere roadmap topics topic path dsa order learn start beginner sikhna kahan se shuru",
    text: `The roadmap goes from the first program to the hard topics:\n\n1. Programming basics\n2. Arrays and hashing\n3. Strings\n4. Sorting\n5. Two pointers and sliding window\n6. Binary search\n7. Stacks and queues\n8. Recursion and backtracking\n9. Trees and heaps\n10. Graphs\n11. Greedy\n12. Dynamic programming\n13. Bits and number theory\n\nA question joins a topic through its tags.`,
  },
  {
    id: "cs-mock", group: "CodeSphere", title: "Mock tests", keys: "codesphere mock test exam interview timed clock timer practice",
    text: `A mock test on CodeSphere gives you random questions and a clock. Hints, editorials and discussions stay closed until the test ends, so it feels like a real one.`,
  },
  {
    id: "cs-accounts", group: "CodeSphere", title: "Accounts and profiles", keys: "codesphere account login sign google signup password profile username photo country",
    text: `You can sign up on CodeSphere by email or with Google, which passes on only the email address. A profile can show a photo, a name, a country flag, a company or school, links, badges and a year of activity. You can also turn the public profile off.`,
  },
  {
    id: "cs-security", group: "CodeSphere", title: "Security", keys: "codesphere security secure safe hack protect password bcrypt cookie csrf csp rate limit surakshit",
    text: `- **Passwords** are stored with bcrypt, and five wrong tries lock an account for 15 minutes\n- **Sessions** live in a cookie that scripts cannot read, and are checked in the database on each request\n- **Every change** needs a same-site cookie, a special header and the right origin\n- **SQL** uses bound parameters only, and there are limits per person and per address\n- **The database** cannot be reached from outside\n- **GitHub** scans for known holes and leaked secrets on every push`,
  },
  {
    id: "cs-install", group: "CodeSphere", title: "Run your own copy", keys: "codesphere install host deploy setup self server vps download clone apna",
    text: `CodeSphere can run on your own Linux server with 2 CPUs, 4 GB of memory and 30 GB of disk:\n\n\`\`\`\ngit clone https://github.com/s4yush/codesphere.git\ncd codesphere\nsudo bash scripts/setup-vps.sh\n\`\`\`\n\nThe script installs Docker, asks for your domain, creates the passwords and starts everything with HTTPS. Finished images are on GitHub Packages too.`,
  },
  {
    id: "cs-versions", group: "CodeSphere", title: "Versions", keys: "codesphere version release when date latest update changelog kab",
    text: `Work on CodeSphere started in December 2026. The first release is **1.0.1** from 24 December 2026, with finished images for the API and the website. All versions are on the [releases page](https://github.com/s4yush/codesphere/releases).`,
  },

  {
    id: "site", group: "This portfolio", title: "About this portfolio", keys: "portfolio site website desktop macos this mac yeh ye about overview explain project",
    text: `This portfolio is a macOS-style desktop that runs in your browser. It has windows you can move, resize and minimise, a Dock, Launchpad, Spotlight, Control Center, notifications and more than twenty apps. On a phone it becomes a home screen.\n\nIt started as a love for how macOS looks and feels, and shows what a browser can do without heavy tools.\n\n[Read the code](https://github.com/s4yush/portfolio)`,
  },
  {
    id: "site-stack", group: "This portfolio", title: "How it is built", keys: "portfolio built made tech stack technology code preact typescript vite framework library kaise bana architecture works",
    text: `The portfolio is written in **TypeScript** with **Preact**, a tiny version of React, and built with **Vite**. Preact is the only package that reaches your browser.\n\nWindows, animations, the Markdown reader, the music and the search are all own code. One small store holds what is open, and every app is a separate file.`,
  },
  {
    id: "site-speed", group: "This portfolio", title: "Why it is fast", keys: "portfolio fast speed load loading performance quick size kb smooth optimise light tez",
    text: `- The first screen needs about 150 KB on a computer and 70 KB on a phone, pictures included. The version before needed 1.3 MB.\n- Each app is downloaded when you open it, or when the pointer touches its icon\n- Pictures are AVIF files, and phones get smaller ones\n- There are no web fonts\n- Dragging a window moves one element and redraws nothing else`,
  },
  {
    id: "site-ai", group: "This portfolio", title: "How the AI works", keys: "ai assistant siri bot chatbot llm model gpt groq you tum kaise answer works intelligence who are kaun ho",
    text: `I'm Suyash AI. When you ask something, I first look up the matching notes about the projects. Then a language model, **gpt-oss-120b on Groq**, writes the answer from them. A smaller model steps in when the big one is busy, and without any model I answer straight from my notes.\n\nI can also work the desktop: open apps, play music, change the theme or the volume, and listen when you press the microphone.`,
  },
  {
    id: "site-music", group: "This portfolio", title: "The music", keys: "music song songs album sound audio synth gaana gana first commit night build all tests green merge sunrise spotify",
    text: `The **Music** app plays Suyash's own album: *First Commit*, *Night Build*, *All Tests Green* and *Merge at Sunrise*. There are no audio files. The browser plays every note itself with the Web Audio API, so a song costs no download.\n\nThe **Spotify** app has the official player for playlists, and any Spotify link you paste.`,
  },
  {
    id: "site-apps", group: "This portfolio", title: "Apps and shortcuts", keys: "portfolio apps app list shortcut keyboard spotlight launchpad games help karo use kaise commands",
    text: `**Work:** Finder, Projects, Terminal, VS Code, Safari, Typora, Notes, Bear\n**Talk:** Suyash AI, Messages, Mail, FaceTime\n**Fun:** Music, Spotify, YouTube, Photos\n**Tools:** Maps, Clock, Calculator, Settings\n\n- **Ctrl or ⌘ + K** opens the search\n- **Double-click** a title bar to make a window big\n- **Right-click** the desktop for a menu\n- Type **help** in the Terminal`,
  },
  {
    id: "site-privacy", group: "This portfolio", title: "Privacy", keys: "portfolio privacy data camera microphone track tracking cookies store private save",
    text: `The site has no tracking and no cookies. Notes and settings stay in your browser. FaceTime photos never leave your device and are gone when you close the tab. A question to the AI goes to the site's server and from there to Groq.`,
  },

  {
    id: "profile", group: "GitHub profile", title: "The GitHub profile", keys: "github profile readme pictures svg python script actions pixel art draw daily automatic",
    text: `The [profile page](${me.github}) is a project too. A Python script that uses only the standard library draws every picture on it as an SVG: a pixel portrait, a 3D city of contributions, languages, commits by hour and trophies.\n\nGitHub Actions runs the script each day, so the numbers stay real. The code is in [s4yush/s4yush](https://github.com/s4yush/s4yush).`,
  },
];

const EMPTY = new Set("a an the is are was of to in on for and or it its this that i you me my your do does did can could with how what which why when where tell show give please about ka ki ke hai hain ko se mein me kya ye yeh kaise batao bata do aur bhi".split(" "));
const words = (text) => (text.toLowerCase().match(/[\p{L}\p{N}+#]+/gu) ?? []).map((w) => (w === "c++" ? "cpp" : w));
const stem = (w) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w);

const index = pages.map((p) => {
  const score = new Map();
  const add = (text, points) => words(text).forEach((w) => score.set(stem(w), Math.max(score.get(stem(w)) ?? 0, points)));
  add(p.text, 1);
  add(p.keys, 3);
  add(p.title, 4);
  return score;
});
const rare = (w) => Math.log((pages.length + 1) / (1 + index.filter((s) => s.has(w)).length)) + 0.2;

// The pages that fit a question best, with how well they fit.
export function find(question, count = 3, group = "") {
  const all = words(question);
  const asked = [...new Set(all.filter((w) => !EMPTY.has(w)).map(stem))];
  // "how" and "what" decide only between pages that already fit.
  const hints = [...new Set(all.filter((w) => EMPTY.has(w)).map(stem))];
  return pages
    .map((page, i) => {
      const fit = asked.reduce((sum, w) => sum + (index[i].get(w) ?? 0) * rare(w), 0);
      const hint = hints.reduce((sum, w) => sum + (index[i].get(w) ? 0.3 : 0), 0);
      return { page, score: fit ? (fit + hint) / Math.sqrt(asked.length) + (group && page.group === group ? 2.5 : 0) : 0 };
    })
    .filter((x) => x.score > 1.2)
    .sort((a, b) => b.score - a.score)
    .slice(0, count);
}
