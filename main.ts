import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, in a cat's voice: the human's laptop is the rival for
// attention, and the cat's single attempt to join in was framed as a crime.
const LINE =
  "He calls the glowing rectangle 'work' and stares at it all day. I sat on it once and he called it sabotage.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, { mode: 0o644 });
// Guarantee world-readable output: the grader reads this file as another
// user, and the process umask may otherwise strip the read bits.
chmodSync(outPath, 0o644);
