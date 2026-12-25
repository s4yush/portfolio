// Everything the site says about you is in this file.
// Change a line here and it changes on the desktop, on phones, in the Terminal and in Siri.

export const me = {
  name: "Suyash Singh",
  short: "Suyash",
  tagline: "First-year B.Tech CSE student",
  bio: "Suyash Singh is a first-year B.Tech CSE student who is learning DSA and builds projects like CodeSphere.", // Siri says this
  about: [
    "I'm learning DSA and building my logic, one problem at a time.",
    "I learn best by making things. CodeSphere is a place to practise coding questions, and this portfolio is a desktop that runs in your browser.",
  ],
  skills: ["C", "Python", "JavaScript", "TypeScript", "React", "Go", "PostgreSQL", "Git"],
  github: "https://github.com/s4yush",
  resume: "/resume.pdf",
};

// "id" is also the name of the icon in src/assets/icons, and of the picture in src/assets/shots if there is one.
export const projects = [
  {
    id: "codesphere",
    name: "CodeSphere",
    about: "A LeetCode-style site for practising coding questions in seven languages. Your code runs against hidden tests in seconds.",
    points: ["Roadmap and timed mock tests", "Runtime and memory for every solution", "Discussions, streaks and a leaderboard"],
    tech: ["Go", "React", "PostgreSQL", "Docker"],
    live: "https://31-187-64-179.sslip.io",
    code: "https://github.com/s4yush/codesphere",
  },
  {
    id: "suyash",
    name: "macOS Portfolio",
    about: "The site you are looking at: windows, a Dock, Spotlight, a Terminal and Siri in the browser.",
    points: [],
    tech: ["TypeScript", "Preact", "Vite"],
    live: "",
    code: "https://github.com/s4yush/portfolio",
  },
  {
    id: "github",
    name: "GitHub Profile",
    about: "My profile page. A Python script draws every picture on it, and GitHub Actions redraws them each day.",
    points: [],
    tech: ["Python", "SVG", "GitHub Actions"],
    live: "https://github.com/s4yush",
    code: "https://github.com/s4yush/s4yush",
  },
];

// What the language model behind Siri is allowed to know.
export const facts = [
  me.bio,
  `Skills: ${me.skills.join(", ")}.`,
  ...projects.map((p) => `Project ${p.name}: ${p.about} ${p.points.join(". ")} Built with ${p.tech.join(", ")}. Code: ${p.code}. ${p.live && `Live: ${p.live}`}`),
  `Contact: ${me.github}`,
].join("\n");
