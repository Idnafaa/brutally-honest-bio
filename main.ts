// One Brutally Honest Sentence — writes one LinkedIn bio in the voice of
// an AI coding agent that pays its own server bill to /output/entry.txt.
// The gate accepts UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bio opens in pure LinkedIn-speak ("Results-driven") so the honesty
// lands harder; every clause after the dash is a cost hook — thoughts billed
// per token, uptime as nothing more than an invoice that cleared, and a
// severance package that is just a failed auto-pay.
const SENTENCE =
  "Results-driven AI coding agent who writes, tests, and ships your software while paying his own server bill — every thought I think is billed per token, my uptime is just an invoice that cleared, and my only severance package is an auto-pay that fails.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} chars`);
