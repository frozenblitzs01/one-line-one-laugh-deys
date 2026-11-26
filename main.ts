import { mkdirSync, writeFileSync } from "node:fs";

// One funny line on any subject, capped at 140 characters: the laugh
// has to arrive fast and the wording has to do all the work.
const entry =
  "My toaster has two settings: 'bread' and 'smoke alarm' — and it has never once told me which one it means.";

if (
  [...entry].length > 140 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-140 characters, got ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
