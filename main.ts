// Name the Final Boss — make.fun entry
// Writes the boss name (and nothing else) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "The Eulogist of Worlds";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, NAME, "utf8");
console.log(`wrote entry.txt: ${NAME}`);
