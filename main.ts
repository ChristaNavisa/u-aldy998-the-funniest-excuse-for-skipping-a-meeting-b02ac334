import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I'm stuck in a meeting about why I missed the meeting.";

// Fail loudly instead of writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
