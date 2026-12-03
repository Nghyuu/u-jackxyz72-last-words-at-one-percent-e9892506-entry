import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "I gave you warnings at 20, 10, and 5. You scrolled past every one. Tell the charger it arrived too late. Goodbye.";

if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error("entry line must be 1-200 non-whitespace characters");
}

const here = path.dirname(fileURLToPath(import.meta.url));
void here;

fs.mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, "entry.txt");
fs.writeFileSync(target, line, "utf8");
try {
  fs.chmodSync(target, 0o644);
} catch {
  // chmod is best-effort; the file is already written.
}
