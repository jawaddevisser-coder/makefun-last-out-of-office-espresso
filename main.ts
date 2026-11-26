import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have left the inbox to become a barista. Your email will be answered in 3 to 5 business days, or whenever the espresso machine stops judging me. Probably never.";

// Self-check: the sealed gate needs 1-280 characters, a single line, and no
// surrounding whitespace. Fail loudly instead of shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 280 ||
  LINE.trim() !== LINE ||
  LINE.includes("\n")
) {
  throw new Error(
    `line must be 1-280 chars, single line (got ${LINE.length})`,
  );
}

// Theme guard: the career change is the joke, so the line must name it.
if (!LINE.includes("barista")) {
  throw new Error("line must mention becoming a barista");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
