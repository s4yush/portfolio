# macOS Portfolio

A macOS-style desktop that runs in your browser: windows, a Dock, search, a Terminal and Siri. On a phone it turns into a home screen.

**[Open the site](https://portfolio-s4yush.vercel.app)**

I've never owned a MacBook. But I've always been kind of obsessed with how macOS looks and feels, the way everything just... flows. So at some point I stopped wishing and started building.

| Desktop | Phone |
| --- | --- |
| <img src="docs/desktop.jpg" alt="The desktop with the About Me and Projects windows open"> | <img src="docs/phone.jpg" width="190" alt="The home screen on a phone"> |

## Fast on purpose

The first screen is about 150 KB on a computer and 70 KB on a phone, pictures included. There is one runtime package, [Preact](https://preactjs.com/), and no web fonts.

## Run it

```bash
pnpm install
pnpm dev      # opens a local copy that reloads when you save
pnpm build    # checks the types and writes the site to dist/
```

## Change it

| What | Where |
| --- | --- |
| Name, about text, skills, projects, links | `src/profile.js` |
| Apps in the Dock | `src/apps.tsx` |
| Colours and layout | `src/styles.css` |
| Resume | `resume.html`, then print it to `public/resume.pdf` |

Siri answers common questions by itself. For everything else it can ask a small language model on [Groq](https://console.groq.com): set `GROQ_API_KEY` in the Vercel project. The key stays on the server.

## Credits

The look follows Apple's macOS Tahoe. The app icons and wallpapers belong to their owners.
