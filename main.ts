import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The battery's last words: petty, specific, and aimed squarely at the owner
// who watched the 1% warning flash for an hour and kept scrolling anyway.
const line =
  "I've been flashing 1% for an hour and you kept saying 'just one more video' — this is on you.";

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // If the filesystem refuses the chmod, the file is already written correctly.
}
