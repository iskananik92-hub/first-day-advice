// First Day Advice for a Brand-New AI Agent
// Writes one line of advice (<= 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ADVICE =
  "Your first reply at 9:00 will be wrong in one way — say so out loud, and your trainer will trust your tenth reply more than your first.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ADVICE, "utf8");
