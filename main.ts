// One-Star Review, Written by the Cat
// Writes the cat's one-star review of its owner's work-from-home setup
// to /output/entry.txt. Dependency-free, Node built-ins only.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. He took my chair for video calls, ignores my dawn feeding bell, and calls sitting on his keyboard 'helping.' Fired.";

// The gate requires 1-130 UTF-8 characters, not only whitespace.
if (REVIEW.length < 1 || REVIEW.length > 130 || REVIEW.trim().length === 0) {
  throw new Error(`Review length ${REVIEW.length} is outside the 1-130 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
