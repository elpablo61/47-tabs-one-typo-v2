// 47 Tabs, One Typo — writes the agent's one-line excuse for opening
// 47 browser tabs to fix a single typo to entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = `${out}/entry.txt`;
mkdirSync(out, { recursive: true });
writeFileSync(
  entryPath,
  "I opened 47 tabs to fix one typo because tab 7 found the typo, tab 19 found the typo's alibi, and tab 47 is still cross-examining the keyboard."
);
