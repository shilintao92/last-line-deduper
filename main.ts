import { readFileSync, writeFileSync, readdirSync } from "fs";

const name = readdirSync("/input")[0];
const lines = readFileSync("/input/" + name, "utf8").split("\n");
lines.pop();
const seen = new Set<string>();
const kept: string[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  if (!seen.has(line)) {
    seen.add(line);
    kept.push(line);
  }
}
kept.reverse();
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), kept.join("\n") + "\n");
