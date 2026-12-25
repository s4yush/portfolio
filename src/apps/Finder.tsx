import { files } from "../apps";
import { me } from "../profile";
import { open } from "../store";
import { Icon, Out } from "../ui";

export const Finder = () => (
  <div class="finder">
    <nav>
      <small>{me.short}</small>
      <button onClick={() => open("about")}>About Me</button>
      <button onClick={() => open("projects")}>Projects</button>
      <button onClick={() => open("terminal")}>Terminal</button>
    </nav>
    <ul>
      {files.map((f) => (
        <li key={f.name}>
          <Out href={f.href}>
            <Icon id={f.icon} />
            <span>{f.name}</span>
          </Out>
        </li>
      ))}
    </ul>
  </div>
);
