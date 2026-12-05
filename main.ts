// One line only: a cat's honest review of its human.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One star: he put a bell on my collar for 'safety,' then complained he could hear me judging him from the hallway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
