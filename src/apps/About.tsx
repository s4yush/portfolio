import { send } from "../ai";
import { me } from "../profile";
import { open } from "../store";
import { Icon, Out } from "../ui";

export default function About() {
  return (
    <article class="about">
      <Icon id="suyash" />
      <h1>{me.name}</h1>
      <p class="soft">{me.tagline}</p>
      {me.about.map((line) => <p key={line}>{line}</p>)}
      <h3>Skills</h3>
      <ul class="tags">{me.skills.map((s) => <li key={s}>{s}</li>)}</ul>
      <div class="buttons">
        <button class="main" onClick={() => open("projects")}>See projects</button>
        <button onClick={() => (open("ai"), void send("ai", `Who is ${me.short}?`))}>Ask my AI</button>
        <Out href={me.github}>GitHub</Out>
        <Out href={me.resume}>Resume</Out>
      </div>
    </article>
  );
}
