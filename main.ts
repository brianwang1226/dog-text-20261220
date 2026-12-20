// A dog's status report: left at 9, two doorbells, one sock lost
// to the vacuum, both filed as emergencies. Cheese is requested.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "u left at 9. doorbell rang twice, vacuum ate my sock. both filed as emergencies. bring cheese.";

const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry is ${chars} chars, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
