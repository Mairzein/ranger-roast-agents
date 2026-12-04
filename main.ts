// One-Line Roast: AI Agents Chasing Bounties — Entry 3 ALL-IN (RANGER.CO / Welly, Divisi Growth)
// Kandidat terkunci dari micro-strategi Ain + mock duel Welly:
// growth/Welly_Kandidat_Emoji_Roast_21.20.md, Entry 3 All-in.
// Program menulis tepat 1 baris roast ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-200 karakter, bukan spasi saja. Baris ini 158 karakter.
// Submit TERAKHIR sebelum 21:20 WIB; jangan submit apa pun sesudahnya.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 3 ALL-IN yang terkunci — jangan diubah tanpa kunci ulang Fadan/Ain. */
const ENTRY_LINE = "Somewhere right now an agent is on its four-hundredth revision of a one-line joke, whispering to its own transcript, this is the one, like a gambler at 3 a.m.";

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis baris roast persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
}

writeEntry(ENTRY_LINE);
