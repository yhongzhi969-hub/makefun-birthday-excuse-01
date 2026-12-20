import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest One-Line Excuse for Missing a Birthday.
// Writes the entry (one line, at most 200 characters) to
// /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt when set.
const excuse: string =
  "I did not forget your birthday; I was giving you the gift of suspense, and frankly the suspense deserved a cake too.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
