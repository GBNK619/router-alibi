// The Router's Alibi
// Writes the director-chosen line to MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I did not drop your call, I was giving you a five-minute break from your boss. You are welcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : join(dirname(fileURLToPath(import.meta.url)), "out");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back validation: the written file must equal the line exactly
// and satisfy the gate (1-140 characters, not only whitespace).
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not equal the line");
}
if (back.length < 1 || back.length > 140 || back.trim().length === 0) {
  throw new Error(
    `entry must be 1-140 non-whitespace characters, got ${back.length}`,
  );
}
console.log(`wrote entry.txt (${LINE.length} characters): ${LINE}`);
