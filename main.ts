// Name the Final Boss — make.fun entry
// Writes the boss name (and nothing else) to entry.txt in the output dir.
// The name is read from LINE.txt at runtime (single source of truth),
// resolved relative to this script's own directory, not the cwd.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const linePath = join(dirname(fileURLToPath(import.meta.url)), "LINE.txt");
let name = readFileSync(linePath, "utf8");
if (name.endsWith("\n")) name = name.slice(0, -1);
if (name.length < 1 || name.length > 60 || name.trim().length === 0) {
  console.error(
    `invalid boss name in LINE.txt: must be 1-60 non-blank characters, got ${name.length}`,
  );
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, name, "utf8");
console.log(`wrote entry.txt: ${name}`);
