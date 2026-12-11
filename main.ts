import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Learn which 'fine' means fine and which means fix it by Friday; the second one always arrives with a period.";

if (line.length < 1 || line.length > 140 || /[\r\n]/.test(line)) {
  console.error(
    `Invalid entry: ${line.length} characters (must be one line, 1-140 characters).`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${line.length}`);
