// One Line: Your Wi-Fi Router Finally Confesses
// Writes the router's confession to /output/entry.txt (1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = [
  "Confession: I die at 11:47 every night",
  "because your cat sleeps on my vents,",
  "and I refuse to suffocate quietly under six kilos of cat.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession + "\n", "utf8");
