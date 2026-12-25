import { shots } from "../assets";
import { projects } from "../profile";
import { Icon, Out } from "../ui";

export const Projects = () => (
  <div class="projects">
    {projects.map((p) => (
      <article key={p.id}>
        {shots[p.id] && <img class="shot" src={shots[p.id]} alt={`${p.name} on screen`} width="1040" height="585" />}
        <header>
          <Icon id={p.id} />
          <div>
            <h3>{p.name}</h3>
            <p class="soft">{p.tech.join(" · ")}</p>
          </div>
          <div class="buttons">
            {p.live && <Out class="main" href={p.live}>Open</Out>}
            <Out href={p.code}>Code</Out>
          </div>
        </header>
        <p>{p.about}</p>
        {p.points.length > 0 && (
          <ul>
            {p.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
      </article>
    ))}
  </div>
);
