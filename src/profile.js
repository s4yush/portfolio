// Everything the site says about you starts here.
// Change a line and it changes on the desktop, on phones, in the Terminal and in the answers of the AI.
// Longer texts about the projects are in knowledge.js.

export const me = {
  name: "Suyash Singh",
  short: "Suyash",
  tagline: "First-year B.Tech CSE student",
  bio: "Suyash Singh is a first-year B.Tech CSE student who is learning DSA and builds projects like CodeSphere.",
  about: [
    "I'm learning DSA and building my logic, one problem at a time.",
    "I learn best by making things. CodeSphere is a place to practise coding questions, and this portfolio is a desktop that runs in your browser.",
  ],
  skills: ["C", "Python", "JavaScript", "TypeScript", "React", "Go", "PostgreSQL", "Git"],
  github: "https://github.com/s4yush",
  resume: "/resume.pdf",
};

// The city of the weather widget and the first page in Maps.
export const city = { name: "New Delhi", lat: 28.61, lon: 77.21 };

// "id" is also the name of the icon in src/assets/icons.
export const projects = [
  {
    id: "codesphere",
    name: "CodeSphere",
    about: "A LeetCode-style site for practising coding questions in seven languages. Your code runs against hidden tests in seconds.",
    points: ["Roadmap and timed mock tests", "Runtime and memory for every solution", "Discussions, streaks and a leaderboard"],
    tech: ["Go", "React", "PostgreSQL", "Docker"],
    photo: "codesphere-problem",
    live: "https://31-187-64-179.sslip.io",
    code: "https://github.com/s4yush/codesphere",
  },
  {
    id: "suyash",
    name: "macOS Portfolio",
    about: "The site you are looking at: a desktop with more than twenty apps, its own music and an AI that knows every project.",
    points: [],
    tech: ["TypeScript", "Preact", "Vite", "Web Audio"],
    photo: "",
    live: "",
    code: "https://github.com/s4yush/portfolio",
  },
  {
    id: "github",
    name: "GitHub Profile",
    about: "My profile page. A Python script draws every picture on it, and GitHub Actions redraws them each day.",
    points: [],
    tech: ["Python", "SVG", "GitHub Actions"],
    photo: "",
    live: "https://github.com/s4yush",
    code: "https://github.com/s4yush/s4yush",
  },
];

// Spotify: open a song, album or playlist, press Share > Copy link, and keep the part after open.spotify.com/
export const playlists = [
  { id: "playlist/37i9dQZF1DX5trt9i14X7j", name: "Coding Mode" },
  { id: "playlist/37i9dQZF1DWWQRwui0ExPn", name: "lofi beats" },
  { id: "playlist/37i9dQZF1DWZeKCadgRdKQ", name: "Deep Focus" },
  { id: "track/7gHs73wELdeycvS48JfIos", name: "Faded", note: "Alan Walker" },
];

// YouTube: the part after watch?v= in the address.
export const videos = [
  { id: "8hly31xKli0", name: "Algorithms and Data Structures", note: "freeCodeCamp.org" },
  { id: "KJgsSFOSQv0", name: "C Programming", note: "freeCodeCamp.org" },
  { id: "rfscVS0vtbw", name: "Learn Python", note: "freeCodeCamp.org" },
  { id: "un6ZyFkqFKo", name: "Go Programming", note: "freeCodeCamp.org" },
  { id: "bMknfKXIFA8", name: "React Course", note: "freeCodeCamp.org" },
  { id: "30LWjhZzg50", name: "Learn TypeScript", note: "freeCodeCamp.org" },
  { id: "qw--VYLpxG4", name: "Learn PostgreSQL", note: "freeCodeCamp.org" },
  { id: "RGOj5yH7evk", name: "Git and GitHub", note: "freeCodeCamp.org" },
];
