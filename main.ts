import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "New rule: anyone still mad in five minutes must defend the other side by voice note. Singing optional. Dignity not included.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const words = line.trim().split(/\s+/).filter(Boolean);
const characters = line.length;

if (line !== line.trim() || line.length === 0) {
  throw new Error("The entry must be non-empty with no surrounding whitespace.");
}
if (words.length === 0 || words.length > 25) {
  throw new Error(`Word count must be between 1 and 25, got ${words.length}.`);
}
if (characters > 280) {
  throw new Error(`Character count must be at most 280, got ${characters}.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("The entry must be a single line.");
}

mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const outputPath = join(outputDir, "entry.txt");
const contents = line + "\n";
writeFileSync(outputPath, contents, { encoding: "utf8", mode: 0o644 });

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== contents) {
  throw new Error("Read-back verification failed: entry.txt does not match.");
}

console.log(
  `Wrote entry.txt: ${words.length} words, ${characters} characters, verified by read-back.`
);
