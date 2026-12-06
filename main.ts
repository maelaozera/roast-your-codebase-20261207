import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of a messy codebase: one specific, instantly
// recognizable flaw — a 400-line function nobody dares to touch —
// with a sharp turn at the end.
const roast =
  "Your 400-line function doStuff() is a haunted house: " +
  "even its author only enters when production is on fire — " +
  "and never alone.";

// The sandbox hands the entry its output directory at /output.
mkdirSync("/output", { recursive: true });

// Write exactly one line, with no trailing newline, so the gate
// counts only the roast itself (1-180 characters, single line).
writeFileSync("/output/entry.txt", roast, "utf8");
