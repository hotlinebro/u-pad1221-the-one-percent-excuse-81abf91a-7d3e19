// The One Percent Excuse — make.fun u-pad1221-the-one-percent-excuse-81abf91a
// Writes exactly one line: the excuse a laptop gives for dying at 1% battery.
// Standard library only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I kept one percent just long enough to choose which of your forty tabs dies with me. Spoiler: all of them.";

// Self-check gate: the entry must be 1-200 chars, one line, not only whitespace.
// Fail loudly instead of writing an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`invalid entry line (${LINE.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
