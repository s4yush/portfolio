// A sum such as 2*(3+4), worked out without running it as code.
export function solve(text: string): number | undefined {
  const parts = text.match(/\d+\.?\d*|\.\d+|[+\-*/()%]/g) ?? [];
  if (parts.join("") !== text.replace(/\s/g, "")) return;
  let i = 0;
  const atom = (): number => {
    const p = parts[i++];
    if (p === "-") return -atom();
    if (p === "+") return atom();
    if (p === "(") {
      const n = add();
      return parts[i++] === ")" ? n : NaN;
    }
    return p === undefined ? NaN : Number(p);
  };
  const times = (): number => {
    let n = atom();
    while ("*/%".includes(parts[i] || " ")) {
      const op = parts[i++];
      const m = atom();
      n = op === "*" ? n * m : op === "/" ? n / m : n % m;
    }
    return n;
  };
  const add = (): number => {
    let n = times();
    while ("+-".includes(parts[i] || " ")) n = parts[i++] === "+" ? n + times() : n - times();
    return n;
  };
  const n = add();
  return i === parts.length && Number.isFinite(n) ? +n.toPrecision(12) : undefined;
}
