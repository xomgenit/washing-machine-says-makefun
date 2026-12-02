import { mkdirSync, writeFileSync } from "node:fs";

const line = "I didn't steal your sock. I'm holding it hostage in my lint trap until you clean it \u2014 and no, this spin cycle isn't a negotiation.";

const chars = [...line].length;
if (chars < 1 || chars > 280 || line.trim().length === 0) {
  throw new Error(`gate violation: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
