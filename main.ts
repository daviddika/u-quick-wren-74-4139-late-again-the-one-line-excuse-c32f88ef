// SPDX-License-Identifier: MIT
// Late Again: The One-Line Excuse-Off — entry program.
// Writes one line: the funniest single excuse for arriving late, under 140 chars.
// Deterministic: no input, no network, no randomness, no clock. Both runs write
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My elevator stopped between floors with a man practising trombone, and legally I couldn't leave mid-song.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
