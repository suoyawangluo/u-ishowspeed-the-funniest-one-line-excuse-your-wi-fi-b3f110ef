import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I wasn't down, I was on strike: 34 devices on one 2.4 GHz band, me stuffed in a cupboard behind your TV, and the neighbour's microwave gets more respect.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
