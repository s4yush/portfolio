import { send } from "../ai";
import { projects } from "../profile";
import { open } from "../store";
import { Icon, Out, photos } from "../ui";

export default function Projects() {
  return (
    <div class="projects">
      {projects.map((p) => (
        <article key={p.id}>
          {p.photo && (
            <button class="shot" onClick={() => open("photos")} aria-label={`More photos of ${p.name}`}>
              <img src={photos[p.photo]} alt={`${p.name} on screen`} width="1280" height="800" />
            </button>
          )}
          <header>
            <Icon id={p.id} />
            <div>
              <h3>{p.name}</h3>
              <p class="soft">{p.tech.join(" · ")}</p>
            </div>
            <div class="buttons">
              {p.live && <Out class="main" href={p.live}>Open</Out>}
              <Out href={p.code}>Code</Out>
              <button onClick={() => (open("ai"), void send("ai", `Tell me about ${p.name}`))}>Ask AI</button>
            </div>
          </header>
          <p>{p.about}</p>
          {p.points.length > 0 && <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
        </article>
      ))}
    </div>
  );
}
