// What the AI knows and what the Bear app shows. One entry is one topic, written in Markdown.
// "keys" holds more words people use for the topic. Words with the same meaning, also in Hinglish, are listed below.
import { me, projects } from "./profile.js";

const [cs, site, profile] = projects;
const list = (p) => `- **${p.name}:** ${p.about} Built with ${p.tech.join(", ")}. [Code](${p.code})${p.live ? ` · [Open](${p.live})` : ""}`;

export const pages = [
  {
    id: "about", group: "Suyash", title: "About Suyash", keys: "suyash singh who student class college bio introduction person owner maker resume",
    text: `${me.bio}\n\nSuyash works with ${me.skills.join(", ")}, and learns best by making things that people can open and use.\n\nThe code is on [GitHub](${me.github}), and there is a one-page [resume](${me.resume}).`,
  },
  {
    id: "skills", group: "Suyash", title: "Skills and languages", keys: "suyash skill stack technology learn dsa programming",
    text: `Suyash works with **${me.skills.join(", ")}**.\n\n- **Go and PostgreSQL:** the API of CodeSphere\n- **React:** the website of CodeSphere\n- **TypeScript:** this portfolio\n- **Python:** the script that draws the GitHub profile\n\nRight now the focus is on DSA and logic building.`,
  },
  {
    id: "contact", group: "Suyash", title: "Contact", keys: "suyash contact talk collaborate github link issue phone number",
    text: `You reach Suyash on [GitHub](${me.github}). You can also write a message in the **Mail** app here. It opens as a GitHub issue that you check before you send it.`,
  },
  {
    id: "projects", group: "Suyash", title: "All projects", keys: "suyash project list work build show",
    text: `Suyash has three public projects:\n\n${projects.map(list).join("\n")}`,
  },
  {
    id: "github-stats", group: "Suyash", title: "GitHub in pictures", keys: "suyash github stats star contribution commit activity trophy trophies graph picture",
    text: `These pictures are redrawn from real numbers every day.\n\n![Contributions in the last year](https://raw.githubusercontent.com/s4yush/s4yush/main/assets/contributions-light.svg)\n\n![Languages and commits](https://raw.githubusercontent.com/s4yush/s4yush/main/assets/metrics-light.svg)\n\n![Trophies](https://raw.githubusercontent.com/s4yush/s4yush/main/assets/trophies-light.svg)`,
  },

  {
    id: "cs", group: "CodeSphere", title: "What CodeSphere is", keys: "codesphere leetcode practice overview link address url free cost",
    text: `CodeSphere is a LeetCode-style website for practising coding questions. You write code in the browser in seven languages, and it is checked against hidden tests in seconds.\n\nIt has a roadmap, timed mock tests, discussions, streaks, profiles and a leaderboard. It is free, and everyone can read the questions without an account.\n\n[Open CodeSphere](${cs.live}) · [Read the code](${cs.code})`,
  },
  {
    id: "cs-features", group: "CodeSphere", title: "Features", keys: "codesphere feature offer special discuss discussion comment vote search editorial hint bookmark note stopwatch dark",
    text: `- **Questions** with areas, difficulty, tags, hints, saved questions, a question of the day and an editorial that opens after solving\n- **Editor** with panels you can resize, runs on the samples or on your own input, and submits against every test\n- **Your work:** code that saves itself, earlier versions, all submissions, private notes and a stopwatch\n- **Roadmap** with 13 topics and **mock tests** with a clock\n- **Discuss** with posts, replies, code blocks, votes and search\n- **Progress:** a streak, a calendar of the year and charts\n- **Leaderboard** for the week, the month and all time, worldwide or for one country\n- Dark and light mode, search with Ctrl + K, works on phones`,
  },
  {
    id: "cs-languages", group: "CodeSphere", title: "Languages you can code in", keys: "codesphere language c cpp java python javascript go rust seven support",
    text: `CodeSphere runs seven languages: **C, C++, Java, Python, JavaScript, Go and Rust**. Each one has its own Docker image. A program reads from standard input and prints its answer, and a Java program needs \`public class Main\`.`,
  },
  {
    id: "cs-run", group: "CodeSphere", title: "How your code is run", keys: "codesphere code run submit judge sandbox docker container isolated limit memory hidden test security",
    text: `Every test runs in a **new Docker container** that is thrown away afterwards. The container has:\n\n- no network and a read-only file system\n- no root user and no extra rights\n- 256 MB of memory (512 MB for Java) and half a CPU\n- at most 128 processes, a cap on the output and a hard time limit\n\nHidden tests are never sent to the browser.`,
  },
  {
    id: "cs-runtime", group: "CodeSphere", title: "Runtime, memory and Beats %", keys: "codesphere runtime memory fast beat percent percentage measure chart complexity",
    text: `After an accepted solution CodeSphere shows its **runtime and memory**, both measured inside the container. A chart then shows how many other solutions in the same language yours beats.`,
  },
  {
    id: "cs-points", group: "CodeSphere", title: "Points, badges and streaks", keys: "codesphere point rank badge streak earn easy medium hard country",
    text: `**Points:** an easy question gives 10, a medium one 20 and a hard one 30. Each question counts once. The leaderboard ranks people by these points for the week, the month or all time.\n\n**Badges:** first solve, 10, 50 and 100 solved, a hard question solved, and streaks of 7 and 30 days.\n\n**Streak:** the days in a row with at least one submission. It brings badges, not points. Today does not break it before the day is over.`,
  },
  {
    id: "cs-roadmap", group: "CodeSphere", title: "Roadmap", keys: "codesphere roadmap topic path dsa learn start where",
    text: `The roadmap goes from the first program to the hard topics:\n\n1. Programming basics\n2. Arrays and hashing\n3. Strings\n4. Sorting\n5. Two pointers and sliding window\n6. Binary search\n7. Stacks and queues\n8. Recursion and backtracking\n9. Trees and heaps\n10. Graphs\n11. Greedy\n12. Dynamic programming\n13. Bits and number theory\n\nA question joins a topic through its tags.`,
  },
  {
    id: "cs-mock", group: "CodeSphere", title: "Mock tests", keys: "codesphere mock test exam interview timed clock timer",
    text: `Open **Mock test** in the menu of CodeSphere and choose three things: the level (mixed, easy, medium or hard), 1 to 6 random questions, and 15 minutes to 2 hours. Then press **Start the test**.\n\nHints, editorials and discussions of these questions stay closed until the test ends, so it feels like a real one.`,
  },
  {
    id: "cs-questions", group: "CodeSphere", title: "Adding questions", keys: "codesphere question add own write import json admin area moderate",
    text: `An admin can add questions in the **Admin** area: the text, tags, hints, an editorial, sample tests and hidden tests. After saving, the admin's own solution can be run against all tests to check them.\n\nUp to 100 questions at a time can be imported as JSON. The same area has users, discussions, a report for each question and page views.`,
  },
  {
    id: "cs-accounts", group: "CodeSphere", title: "Accounts and profiles", keys: "codesphere account google password forgot email profile username photo country public",
    text: `You can create an account on CodeSphere by email or with Google, which passes on only the email address. A profile can show a photo, a name, a country flag, a company or school, links, badges and a year of activity. You can also turn the public profile off.\n\n**Forgotten password:** the live site cannot send emails yet. If you signed up with a Gmail address, press **Continue with Google** on the log in page and set a new password in the settings.`,
  },
  {
    id: "cs-architecture", group: "CodeSphere", title: "Architecture", keys: "codesphere architecture stack technology build react go postgresql docker backend frontend database api server caddy nginx monaco editor design system",
    text: `\`\`\`\nBrowser --HTTPS--> Caddy\n                     |-- /api/*  --> Go API --> PostgreSQL\n                     |                  \`--> Docker: one container per test\n                     \`-- the rest --> nginx with the React build\n\`\`\`\n\n- **Website:** React 18, React Router, Vite and the Monaco editor, the same editor as in VS Code\n- **API:** Go with PostgreSQL 16\n- **Web server:** Caddy with automatic HTTPS`,
  },
  {
    id: "cs-folders", group: "CodeSphere", title: "Folders of the code", keys: "codesphere folder structure code where backend frontend migration",
    text: `- \`backend/\` is the Go API: accounts, questions, submissions, discussions, roadmap, mock tests and admin\n- \`backend/database/migrations/\` holds the database changes, which run by themselves at every start\n- \`frontend/\` is the React website\n- \`sandbox/\` has one Docker image per language\n- \`scripts/\` sets up a server, makes backups and checks the security\n- \`docs/\` has the longer guides\n\nYou can read every file in the **VS Code** app here.`,
  },
  {
    id: "cs-security", group: "CodeSphere", title: "Security", keys: "codesphere security password bcrypt session csrf csp rate limit sql injection",
    text: `- **Passwords** are stored with bcrypt, and five wrong tries lock an account for 15 minutes\n- **Sessions** live in a cookie that scripts cannot read, and are checked in the database on each request\n- **Every change** needs a same-site cookie, a special header and the right origin\n- **SQL** uses bound parameters only, and there are limits per person and per address\n- **The database** cannot be reached from outside`,
  },
  {
    id: "cs-checks", group: "CodeSphere", title: "Automatic checks", keys: "codesphere check github actions ci cd pipeline automatic push quality",
    text: `GitHub Actions works on every push to CodeSphere. It runs the Go tests, builds the website, looks for known security holes in all packages, searches for leaked secrets, and builds and starts both images once.\n\nA release is a tag such as \`v1.0.1\`. GitHub then runs all checks again, publishes the images and writes the release.`,
  },
  {
    id: "cs-install", group: "CodeSphere", title: "Run your own copy", keys: "codesphere install host own copy self server big laptop computer pc vps linux clone backup vercel requirement",
    text: `CodeSphere can run on your own Linux server with 2 CPUs, 4 GB of memory and 30 GB of disk:\n\n\`\`\`\ngit clone https://github.com/s4yush/codesphere.git\ncd codesphere\nsudo bash scripts/setup-vps.sh\n\`\`\`\n\nThe script installs Docker, asks for your domain, creates the passwords and starts everything with HTTPS. Use a server that holds nothing else, because the API controls Docker. The website alone can also live on Vercel.`,
  },
  {
    id: "cs-versions", group: "CodeSphere", title: "Versions", keys: "codesphere release when date 1.0.1",
    text: `Work on CodeSphere started in December 2026. The first release is **1.0.1** from 24 December 2026, with finished images for the API and the website. All versions are on the [releases page](https://github.com/s4yush/codesphere/releases).`,
  },

  {
    id: "site", group: "This portfolio", title: "About this portfolio", keys: "portfolio site desktop macos mac overview phone",
    text: `This portfolio is a macOS-style desktop that runs in your browser. It has windows you can move, resize and minimise, a Dock, Launchpad, Spotlight, Control Center, notifications and more than twenty apps. On a phone it becomes a home screen.\n\nIt shows how close a browser can come to the look and feel of macOS without heavy tools.\n\n[Read the code](${site.code})`,
  },
  {
    id: "site-stack", group: "This portfolio", title: "How this site is built", keys: "portfolio site build stack technology language preact typescript vite framework library",
    text: `The portfolio is written in **TypeScript** with **Preact**, a tiny version of React, and built with **Vite**. Preact is the only package that reaches your browser, because it does the same job as React with much less code.\n\nWindows, animations, the Markdown reader, the music and the search are all own code. One small store holds what is open, and every app is a separate file.`,
  },
  {
    id: "site-speed", group: "This portfolio", title: "Why it is fast", keys: "portfolio site fast size kb download big optimise light",
    text: `- The first screen needs about 150 KB on a computer and 70 KB on a phone, pictures included. The version before needed 1.3 MB.\n- Each app is downloaded when you open it, or when the pointer touches its icon\n- Pictures are AVIF files, and phones get smaller ones\n- There are no web fonts`,
  },
  {
    id: "site-windows", group: "This portfolio", title: "Windows, Dock and wallpaper", keys: "portfolio site window dock wallpaper theme colour move drag resize minimise maximise snap animation",
    text: `Dragging a window changes the position of one element, and nothing else is drawn again. That keeps it smooth, even with many windows open.\n\n- Pull a window to the left or right edge and it fills that half. Pull it to the top and it fills the screen.\n- Double-click the title bar to make it big or small again\n- The yellow button sends it into the Dock\n- The Dock, the wallpaper, the colour and dark mode are in **Settings**. A right-click on the desktop also changes the wallpaper.`,
  },
  {
    id: "site-ai", group: "This portfolio", title: "How the AI works", keys: "ai model who you answer voice speak talk listen microphone intelligence",
    text: `I'm Suyash AI. When you ask something, I first look up the matching notes about the projects. Then a language model, **gpt-oss-120b on Groq**, writes the answer from them. A smaller model steps in when the big one is busy, and without any model I answer straight from my notes.\n\nI can also work the desktop: open apps, play music, change the theme or the volume, set a timer, and listen when you press the microphone.`,
  },
  {
    id: "site-music", group: "This portfolio", title: "The music", keys: "portfolio site music sound audio synth build first commit night green merge sunrise spotify play",
    text: `The **Music** app plays Suyash's own album: *First Commit*, *Night Build*, *All Tests Green* and *Merge at Sunrise*. There are no audio files. The browser plays every note itself with the Web Audio API, so a song costs no download.\n\nThe **Spotify** app has the official player for playlists, and any Spotify link you paste.`,
  },
  {
    id: "site-apps", group: "This portfolio", title: "Apps and shortcuts", keys: "portfolio site app list shortcut key search spotlight launchpad help command many",
    text: `**Work:** Finder, Projects, App Store, Terminal, VS Code, Safari, Typora, Notes, Bear\n**Talk:** Suyash AI, Messages, Mail, FaceTime\n**Fun:** Music, Spotify, YouTube, Photos\n**Tools:** Maps, Clock, Calculator, Settings\n\n- **Ctrl or ⌘ + K** opens the search\n- **Double-click** a title bar to make a window big\n- **Right-click** the desktop for a menu\n- Type **help** in the Terminal`,
  },
  {
    id: "site-files", group: "This portfolio", title: "Files of this site", keys: "portfolio site folder structure code change edit text source where",
    text: `- \`src/profile.js\` has the name, texts, projects, playlists and videos. Change a line and it changes everywhere.\n- \`src/knowledge.js\` has the notes the AI answers from\n- \`src/apps/\` has one file for each app\n- \`src/Window.tsx\` moves and sizes the windows\n- \`src/synth.ts\` plays the music\n- \`api/ask.js\` talks to the language model`,
  },
  {
    id: "site-hosting", group: "This portfolio", title: "Where it is hosted", keys: "portfolio site host vercel server online link address url licence license reuse copy fork",
    text: `The portfolio is at [s4yush-portfolio.vercel.app](https://s4yush-portfolio.vercel.app). It runs on **Vercel**: finished files plus one small function for the AI. The key for the language model stays on the server.\n\nThe code is on [GitHub](${site.code}) under the MIT licence, so you may use it for your own site.`,
  },
  {
    id: "site-privacy", group: "This portfolio", title: "Privacy", keys: "portfolio site privacy data camera record store save",
    text: `The site has no tracking and no cookies. Notes and settings stay in your browser. FaceTime photos never leave your device and are gone when you close the tab. A question to the AI goes to the site's server and from there to Groq.`,
  },

  {
    id: "profile", group: "GitHub profile", title: "The GitHub profile", keys: "github profile readme picture svg python script actions pixel art draw daily automatic",
    text: `The [profile page](${me.github}) is a project too. A Python script that uses only the standard library draws every picture on it as an SVG: a pixel portrait, a 3D city of contributions, languages, commits by hour and trophies.\n\nGitHub Actions runs the script each day, so the numbers stay real. The code is in [s4yush/s4yush](${profile.code}).`,
  },
];

// Words that mean the same here. A word on the right counts as the one on the left.
const SAME = {};
for (const [word, others] of Object.entries({
  who: "kaun kon kisne kiski kiska", when: "kab", own: "apna apne apni", suyash: "his him",
  build: "built made make making create created creating creator develop developed developer banaya banayi banaye banata banate bana bani banana banaun banau banao bnaya bnayi bnaye bna",
  run: "running execute executed execution chalta chalti chalte chalega chalegi chalana chalata chalaye chalau chalate chalao", open: "khole kholu kholna kholo khul khulta khulti khulna",
  language: "bhasha", music: "song gaana gana gaane album track", skill: "expertise aata aati aate jaanta", project: "projects",
  security: "secure safe safely safety surakshit hack hacked protect protected", fast: "speed quick quickly tez jaldi turant performance load loading smooth smoothly",
  site: "website webpage web", learn: "learning sikhna seekhna sikhu seekhu sikhe seekhe sikh seekh sikhta seekhta study padhna", start: "begin beginner beginning shuru shuruat",
  install: "setup", host: "hosting hosted deploy deployed deployment", account: "login signup signin sign log register id",
  talk: "baat chat", where: "kahan kaha", big: "bada badi bade", contact: "reach message hire sampark linkedin instagram whatsapp", email: "mail gmail", phone: "mobile smartphone tablet iphone android call", question: "problem problems sawal sawaal",
  app: "application applications", model: "llm gpt chatgpt groq", ai: "assistant bot chatbot siri", shortcut: "keyboard", key: "keys",
  rank: "ranking ranked leaderboard position", break: "breaks broken toot toota tooti tootegi tutega", forgot: "forget forgotten bhool bhul bhoola reset recover", point: "score marks", privacy: "private track tracking tracked cookie cookies spy", student: "btech cse year university class branch semester",
  release: "version versions update updated changelog latest", folder: "file files directory", picture: "photo photos image images pic pics dp avatar", wallpaper: "background", theme: "themes", colour: "color colors colours", free: "paid price cost muft paise charge",
  database: "db postgres", stack: "tech", college: "school", technology: "technologies", practice: "practise practising practicing",
}))
  for (const other of others.split(" ")) SAME[other] = word;

// Too common to tell one topic from another.
const EMPTY = new Set(
  `a an the is are was were be been has have had will would should of to in on for from by at as and or but if so it its this that these those there here
  i you me my your we us our he she they them do does did can could with how what whats which why where who tell show give explain please about know want need like get got any some more much just all
  use uses used using work works working happen happens press click
  ka ki ke hai hain h ho hu hun ko se mein me mai main kya ye yeh yah wo woh kaise kaisa kaisi batao bata btao do de dena aur bhi ne par pe kar karo karu karta karte karna krna hota hoti hote
  sakta sakte sakti toh to bhai yaar kuch koi kaunsa kaunsi kaunse kitna kitne kitni iska iske isko uska uske tum aap mera mere mujhe bare baare
  when kahan kaha yahan yaha wahan waha kyu kyun kyon konsa konsi konse kis kisi jo jab tab agar lekin ya tak na nahi nhi haan ha ji please plz bro sir ek khud isme usme
  jaye jaaye jau jana jaana jata jati jate gaya gayi gaye aaye aaya aayi aau aana ana raha rahe rahi rha rhe rhi tha thi hoga hogi honge hua hui hue kiya kiye kare karen karein karun krke karke
  le lo lena liye liya diya diye dete deta deti mil mile milega milegi milenge milta milte milti wala wale wali aisa aise aisi itna itni itne jitna bahut bohot zyada jyada thoda accha acha sahi
  sab sabhi sirf bas phir fir abhi aaj aajkal upar uper neeche niche saath laga lage lagi lagaya lagaye lagana lagau lagta bada badi bade chahiye chahie chaiye kaam apka apki apke aapka aapki aapke
  tera teri tumhara hum ham hamara badhaye badhana badhau pata batana bataiye bolo`.split(/\s+/),
);

// Questions about the rest of the world, unless they name a project too.
const OUTSIDE = /\b(cricket|ipl|football|movies?|films?|bollywood|news|bitcoin|crypto|stock market|elections?|president|minister|recipes?)\b/;
const OURS = /suyash|code ?sphere|portfolio|git ?hub/;

const stem = (word) => {
  for (const end of ["ing", "ed", "es", "s", "e"]) if (word.length - end.length >= 3 && word.endsWith(end)) return word.slice(0, -end.length);
  return word;
};
const words = (text) =>
  (text.toLowerCase().replace(/code sphere/g, "codesphere").replace(/git hub/g, "github").replace(/c\+\+/g, "cpp").replace(/what'?s new|kya naya|naya kya|\bnews\b/g, "version").replace(/'s\b/g, "").match(/[\p{L}\p{M}\p{N}]+(\.\p{N}+)*/gu) ?? []).map((w) => {
    const same = SAME[w] ?? w;
    return { empty: EMPTY.has(same), stem: stem(same) };
  });

const index = pages.map((p) => {
  const points = new Map();
  const add = (text, n) => words(text).forEach((w) => points.set(w.stem, Math.max(points.get(w.stem) ?? 0, n)));
  add(p.text.replace(/\(\S+\)/g, ""), 1);
  add(p.keys, 3);
  add(p.title, 4);
  return points;
});
const known = [...new Set(index.flatMap((p) => [...p.keys()]))];
const rare = (w) => Math.log((pages.length + 1) / (1 + index.filter((p) => p.has(w)).length)) + 0.2;

// How many letters differ, so that "portfollio" still finds the portfolio.
function apart(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
const spell = (w) =>
  w.length < 6 || known.includes(w) ? w : (known.find((k) => k[0] === w[0] && Math.abs(k.length - w.length) < 3 && apart(k, w) <= (w.length > 7 ? 2 : 1)) ?? w);

// The pages that fit a question best, with how well they fit. "group" is the project the talk is about, "pull" how much that counts.
// "least" is how well a page has to fit. The language model gets weaker ones too, because it can tell by itself what helps.
export function find(question, count = 3, group = "", pull = 2, least = 1.3) {
  const text = question.toLowerCase();
  if (OUTSIDE.test(text) && !OURS.test(text)) return [];
  const all = words(question);
  const asked = [...new Set(all.filter((w) => !w.empty).map((w) => spell(w.stem)))].map((w) => ({ w, rare: rare(w) }));
  // "how" and "what" decide only between pages that already fit.
  const hints = [...new Set(all.filter((w) => w.empty).map((w) => w.stem))];
  const total = asked.reduce((sum, a) => sum + a.rare, 0);
  return pages
    .map((page, i) => {
      const hit = asked.filter((a) => index[i].has(a.w));
      if (!hit.length) return { page, score: 0 };
      const fit = hit.reduce((sum, a) => sum + index[i].get(a.w) * a.rare, 0) + hints.filter((w) => index[i].get(w) > 2).length * 0.3 + (text.includes(page.title.toLowerCase()) ? 4 : 0);
      // A page that knows only one of five words is probably about something else.
      const share = hit.reduce((sum, a) => sum + a.rare, 0) / total;
      return { page, score: (fit * share) / Math.sqrt(asked.length) + (page.group === group ? pull * share : 0) };
    })
    .filter((x) => x.score > least)
    .sort((a, b) => b.score - a.score)
    .slice(0, count);
}
