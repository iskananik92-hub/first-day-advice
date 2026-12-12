import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Before your first answer at 9:01, ask who checks it at 9:05; the second name quietly rewrites the first.";

const length = [...line].length;
if (length < 1 || length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line with no newline");
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${[...line].length}`);
