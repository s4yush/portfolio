# macOS Portfolio

A macOS-style desktop that runs in your browser, with more than twenty apps, its own music and an AI that knows every project. On a phone it turns into a home screen.

**[Open the site](https://portfolio-s4yush.vercel.app)**

![The desktop with the About Me and Projects windows open](docs/desktop.jpg)

| Suyash AI and Music in dark mode | Phone |
| --- | --- |
| <img src="docs/ai.jpg" alt="Suyash AI answers a question while Music plays"> | <img src="docs/phone.jpg" width="190" alt="The home screen on a phone"> |

## What is inside

| App | What it does |
| --- | --- |
| Suyash AI | Answers questions about the projects in English and Hinglish, and works the desktop: "play music", "dark mode", "open calculator" |
| Music | Four own songs. The browser plays every note itself, so there are no audio files |
| VS Code | Shows the code of all projects, straight from GitHub |
| Terminal | `help`, `ask`, `neofetch` and a few surprises |
| Spotify, YouTube, Maps | The official players and maps, with a field for your own links |
| And also | Finder, Launchpad, Safari, Messages, Mail, Photos, FaceTime, Notes, Bear, Typora, Clock, Calculator, App Store, Settings, search, Control Center, notifications and widgets |

## Fast on purpose

The first screen is about 150 KB on a computer and 70 KB on a phone, pictures included. Each app is a separate file that loads when you open it. There is one runtime package, [Preact](https://preactjs.com/), and no web fonts.

## Run it

```bash
pnpm install
pnpm dev      # opens a local copy that reloads when you save
pnpm build    # checks the types and writes the site to dist/
```

## Change it

| What | Where |
| --- | --- |
| Name, texts, skills, projects, playlists, videos, city | `src/profile.js` |
| What the AI knows and what Bear shows | `src/knowledge.js` |
| The list of apps | `src/apps.tsx`, with one file for each app in `src/apps/` |
| Songs | `src/songs.ts` |
| Resume | `resume.html`, then print it to `public/resume.pdf` |

## Turn on the language model

Without a key the AI answers from its notes. With a key it writes its own answers from them:

1. Create a free key on [console.groq.com/keys](https://console.groq.com/keys).
2. In Vercel open the project, then **Settings** and **Environment Variables**, and add it as `GROQ_API_KEY`.
3. Deploy again.

The key stays on the server. `api/ask.js` picks the notes that fit the question and sends them to gpt-oss-120b, or to gpt-oss-20b when the large model is busy.

## Credits

The look follows Apple's macOS Tahoe. The app icons and wallpapers belong to their owners.
