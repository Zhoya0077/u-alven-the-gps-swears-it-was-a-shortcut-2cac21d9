// The GPS Swears It Was a Shortcut — make.fun entry.
// Writes the GPS's one-line excuse to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The map said turn left at the wedding, so I did — the lake was just a bonus scenic detour, you're welcome.";
const MAX_CHARS = 200;

function checkGate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `gate failed: entry is ${text.length} chars, must be 1-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
checkGate(ENTRY);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read back what landed on disk and prove it is byte-for-byte the entry
// the gate just approved; a mismatch means the run failed, not the entry.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("gate failed: entry.txt on disk does not match the entry");
}
console.log(ENTRY);
