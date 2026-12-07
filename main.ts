import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "I opened 47 tabs to fix one typo because tab 7 found the typo, tab 19 found the typo's alibi, and tab 47 is still cross-examining the keyboard."
);
