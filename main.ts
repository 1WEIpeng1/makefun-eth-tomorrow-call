// make.fun entry: ETH Tomorrow: Sharpest Price Call Wins
// Writes one or two sentences (1-240 chars) with tomorrow's ETH call to /output/entry.txt.
// Node 22, no network at run time: the call ships in this file.
// Live ETH price at build time (2026-12-09 06:51 UTC, CoinGecko): $1,414.43,
// 24h range $1,403.92-$1,464.40, 24h change -2.66%.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH bottoms at $1,392 tomorrow as the FOMC rate decision flushes weak longs under the $1,403.92 24h low; dead on a daily close below $1,392.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");

// Read back and require byte equality before exiting.
const back = readFileSync(outPath, "utf8");
if (back !== CALL) {
  throw new Error("entry.txt round-trip mismatch");
}
const chars = [...CALL].length;
if (chars < 1 || chars > 240) {
  throw new Error(`call is ${chars} characters, must be 1-240`);
}
if (CALL.trim().length === 0) {
  throw new Error("call is only whitespace");
}
const sentences = CALL.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`call must be one or two sentences, got ${sentences.length}`);
}
console.log(`wrote ${chars} chars to ${outPath}`);
