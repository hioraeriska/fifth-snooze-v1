import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "6:47. Fifth snooze. Your toothbrush quit, the cold floor unionized, and Priya now runs the 9:00 without you.";

if (line.length < 1 || line.length > 139 || line.includes("\n")) {
  throw new Error("entry must be one line of 1 to 139 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, line + "\n", "utf8");
console.log(line);
