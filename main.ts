// The One Reply That Ends Any Group-Chat Argument
// The threat is the peace treaty: staying mad earns you a voice note
// defending the other side, so everyone suddenly calms down.
import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "Still mad in five minutes? You defend the other side in a voice note. Singing optional; dignity not included.";

const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 280) {
  throw new Error("entry must be 1 to 280 characters, got " + line.length);
}
if (words > 25) {
  throw new Error("entry must be 25 words or fewer, got " + words);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single message on one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

const written = readFileSync(outFile, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: output file does not hold the entry");
}
console.log("wrote " + outFile + " (" + line.length + " chars, " + words + " words)");
