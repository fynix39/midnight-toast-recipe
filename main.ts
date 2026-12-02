// The Midnight Toast Recipe Contest
// Writes one original toast recipe to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock.
// The file holds exactly the recipe text, no trailing newline,
// so the gate counts 497 characters and the judge reads it as written.
import { mkdirSync, writeFileSync } from "node:fs";

// One slice of bread, three pantry ingredients (butter, honey,
// flaky sea salt). The twist: brown butter — nutty, amber,
// poured hot over the toast — with honey and a salty crack on top.
const RECIPE =
  "Midnight Brown-Butter Honey Toast\n" +
  "\n" +
  "Toast 1 thick slice of white bread in a dry pan over medium heat, " +
  "2 minutes a side, until deep gold, crisp. In the same pan, melt " +
  "1 tablespoon of butter until it foams, turns amber and smells " +
  "nutty — 90 seconds. Pour the brown butter over the toast, ribbon " +
  "1 teaspoon of honey over it, finish with a pinch of flaky sea salt. " +
  "Salt cracks against warm honey, butter sinks into the crumb, and " +
  "every bite is crisp, gooey, salty-sweet. Eat it standing, off the board.";

// The recipe is a single static string: running the program twice
// writes byte-identical output, and the gate sees 497 UTF-8 chars.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
