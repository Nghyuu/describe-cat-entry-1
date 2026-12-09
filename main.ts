import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "My cat holds a 4 a.m. meeting with the fridge, then knocks my basil plant off the sill and sits on the warm laptop like the meeting never happened.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const _here = dirname(fileURLToPath(import.meta.url));
void _here;

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // best effort only
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);

// Single-line cat description entry: one file, one line, no trailing newline.
