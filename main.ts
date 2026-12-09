// The Funniest Lazy One-Liner — make.fun entry.
// Angle: the labour-saving device wins, but only after its owner does a
// full shift of emotional support work for it.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const lazyLine =
  "I bought a robot vacuum to save effort, then spent Sunday moving chairs so it wouldn't feel overwhelmed.";

// Gate from the kit rules: UTF-8 text of 1 to 200 characters.
if (lazyLine.length < 1 || lazyLine.length > 200) {
  throw new Error(`lazy line is ${lazyLine.length} chars, outside 1-200`);
}
if (lazyLine.includes("\n") || lazyLine.trim() !== lazyLine) {
  throw new Error("lazy line must be one trimmed line");
}
console.log(`Gate check passed: ${lazyLine.length} chars.`);

// Structure: the effort saved up front, the effort spent as the turn.
if (!lazyLine.includes("to save effort, then spent Sunday")) {
  throw new Error("lazy line lost its save-then-spend turn");
}
console.log("Structure check passed: saved effort, spent Sunday.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lazyLine, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(lazyLine);
