import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// One-liner about being lazy: a to-do list with a single item, negotiated
// with since Tuesday morning, while the laundry chair files for squatters' rights.
const joke =
  "My to-do list has one item left — 'stand up' — and I've been negotiating with it since Tuesday morning while the laundry chair I haven't emptied since March files for squatters' rights.";

if ([...joke].length > 200 || joke.trim().length === 0 || joke.includes("\n")) {
  throw new Error("entry fails the gate: must be one line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== joke) {
  throw new Error("read-back mismatch");
}
