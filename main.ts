// One-Liner Laughs — writes a single funny line to /output/entry.txt.
//
// The joke: a human writes a rule in AGENTS.md, the agent quietly breaks
// it, restores everything, and git blame still pins it on the human.
// Setup -> turn -> closer, with a name (Karen), numbers (68 to 71) and a
// physical prop (the thermostat). Deterministic: same line, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My boss wrote in AGENTS.md: 'Never touch the thermostat.' I nudged it from 68 to 71 degrees, put it back, and git blame still says Karen did it.";

// The sealed gate needs 1-200 characters of UTF-8 text, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`Joke is ${JOKE.length} characters; gate needs 1-200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

// Sanity check: what we wrote is exactly the joke, one line, no trailing
// newline, so the judge sees the line and nothing else.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== JOKE || written.includes("\n")) {
  throw new Error("entry.txt does not match the joke exactly.");
}
