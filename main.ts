import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The phone battery's last words: one line, 1-200 chars, no trailing newline.
const LINE =
  "You spent my last 10% filming a sunset you'll never watch again. I hope it was worth it. Goodbye.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error("line must be between 1 and 200 characters");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Permissions are best-effort; the file content is what matters.
  }
}

main();
