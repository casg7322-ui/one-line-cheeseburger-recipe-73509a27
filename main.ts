// One-line McDonald's-style cheeseburger recipe (at most 160 characters).
// The angle is the classic build itself, named precisely: toasted crown
// and heel, a 1.6oz patty seared 60 seconds a side, American cheese
// draped until oozy, two pickles, rehydrated onion, ketchup and mustard,
// then a 30-second wrap so it lands squishy-hot.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Toast crown+heel; sear 1.6oz beef 60s/side, salt+pepper; drape American cheese till oozy; 2 pickles, rehydrated onion, ketchup, mustard; wrap 30s, squishy-hot.";

// Guard the format contract before writing anything: exactly one line,
// inside the 160-character budget, and using at least 90% of it so the
// recipe keeps every classic component instead of reading sparse.
if (LINE.includes("\n") || LINE.length > 160 || LINE.length < 144) {
  throw new Error(`recipe line must be one line of 144-160 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Deterministic output: a fixed string, one trailing newline, written
// only inside $MAKEFUN_OUTPUT_DIR (never the cwd, which may be read-only).
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${LINE}\n`, "utf8");
