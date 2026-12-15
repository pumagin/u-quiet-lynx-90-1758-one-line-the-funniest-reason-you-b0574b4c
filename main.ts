import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late: Mrs Patel's goat escaped at 8:04, stood on my car bonnet, and wouldn't budge until I paid the toll — half my cheese sandwich.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
