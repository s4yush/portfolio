import { apps } from "../apps";
import { projects } from "../profile";
import { open } from "../store";
import { Icon, Out, photos } from "../ui";

export default function AppStore() {
  const [first, ...rest] = projects;
  return (
    <div class="store">
      <article class="hero">
        <img src={photos["codesphere-landing"]} alt="The start page of CodeSphere" width="1280" height="800" />
        <div>
          <small>MADE BY SUYASH</small>
          <h1>{first.name}</h1>
          <p>{first.about}</p>
          <div class="buttons"><Out class="main" href={first.live}>Open</Out><Out href={first.code}>Code</Out></div>
        </div>
      </article>
      <h2>More projects</h2>
      <ul class="rows wide">
        {rest.map((p) => (
          <li key={p.id}><Icon id={p.id} /><span><strong>{p.name}</strong>{p.about}</span><Out href={p.live || p.code}>Open</Out></li>
        ))}
      </ul>
      <h2>On this desktop</h2>
      <ul class="rows">
        {apps.filter((a) => a.load && !a.hidden && a.id !== "appstore").map((a) => (
          <li key={a.id}><Icon id={a.id} /><strong>{a.name}</strong><button onClick={() => open(a.id)}>Open</button></li>
        ))}
      </ul>
    </div>
  );
}
