import { me } from "../profile";
import { open } from "../store";
import { Icon, Out } from "../ui";

export const About = () => (
  <article class="about">
    <Icon id="suyash" />
    <h1>{me.name}</h1>
    <p class="soft">{me.tagline}</p>
    {me.about.map((line) => (
      <p key={line}>{line}</p>
    ))}
    <h3>Skills</h3>
    <ul class="tags">
      {me.skills.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
    <div class="buttons">
      <button class="main" onClick={() => open("projects")}>See projects</button>
      <Out href={me.github}>GitHub</Out>
      <Out href={me.resume}>Resume</Out>
    </div>
  </article>
);
