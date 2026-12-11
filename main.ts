import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the excuse right after "it works on my machine".
// Written as two parts so the line is assembled, not pasted whole.
const first =
  "It works on my machine \u2014 my laptop has the undocumented env var, ";
const second =
  "a cache from March, and a clock frozen at 3 a.m., the exact hour the CTO watched it die in prod.";

const line = first + second;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
