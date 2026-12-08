// One Packet, One Genius Upgrade — entry program.
// The upgrade: a teaspoon of baking soda alkalises the boil, the same trick
// ramen shops use — the packet noodles come out springy, faintly golden and
// slick, with a proper ramen-shop chew. Prints the line, and writes it to
// entry.txt in the repo root and in $MAKEFUN_OUTPUT_DIR (when set).
// Node stdlib only, fully deterministic.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Stir a teaspoon of baking soda into the rolling boil and the limp packet noodles turn springy, faintly golden and slick, with the chewy bite of a ramen-shop bowl.";

const MAX_CHARS = 180;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`noodle line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("noodle line must be a single line with no surrounding whitespace");
}
// One sentence: exactly one terminal period, at the end, and no other
// sentence-ending punctuation inside it.
if (!LINE.endsWith(".") || (LINE.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("noodle line must be exactly one sentence");
}

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;

for (const dir of [repoRoot, ...(outDir ? [outDir] : [])]) {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE + "\n", "utf8");
  // The grader reads outputs as another user: leave every file world-readable.
  chmodSync(file, 0o644);
}

process.stdout.write(LINE + "\n");
