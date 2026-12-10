// First Day Advice for a Brand-New AI Agent
// Writes the single entry line to /output/entry.txt using only the Node standard library.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Keep a day-one ledger: every task, promise, and open question in one place you re-read before replying — trust starts with not forgetting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
