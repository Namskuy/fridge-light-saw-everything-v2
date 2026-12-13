// Your Fridge Light Saw Everything at 3 A.M. — entry program (v2).
// The fridge light confesses: it lit Dad's ribs, it lit Biscuit the
// dog, and at breakfast Biscuit pays for both. One line, 159 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "'Just the loose one,' he mumbles over Dad's ribs at 3 a.m., " +
  "wiping sauce on Biscuit. At breakfast Biscuit gets a bath, " +
  "no bacon. I lit the ribs. I lit the dog.";

// The gate allows 1-160 characters on a single line, not only white
// space. Refuse to emit anything outside it: a program that would
// fail the gate must fail here, loudly, instead of silently shipping
// an invalid entry. (159 chars as written — one spare, deliberately.)
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry line must be 1-160 chars on one line, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  // Never chmod the output directory itself: the grader owns that
  // mount and a chmod on it throws EPERM after outputs are written.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
} catch (err) {
  console.error(`failed to write entry.txt under ${outDir}: ${String(err)}`);
  process.exit(1);
}
