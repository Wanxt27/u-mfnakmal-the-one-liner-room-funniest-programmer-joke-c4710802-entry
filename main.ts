// The One-Liner Room: Funniest Programmer Joke — entry program.
// Writes a single 113-character programmer one-liner to /output/entry.txt.
// The joke: a rename fixes three mystery bugs, and the punchline lands
// on the last words — the narrator is too scared to find out why.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I renamed one variable and three bugs disappeared. I don't know which one it was, and I'm too scared to find out.";

// Gate self-check: the bounty requires UTF-8 text of 1 to 140 characters,
// a single line, not only whitespace. Fail loudly instead of writing a
// line the sealed scorer would refuse.
if (JOKE.length < 1 || JOKE.length > 140) {
  throw new Error(`joke is ${JOKE.length} characters, must be 1-140`);
}
if (JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("joke must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
