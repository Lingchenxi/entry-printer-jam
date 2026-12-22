// Printer jam excuse rewrite, round two entry.
// Previous round ranked 3345 of 3829, paid to five.
// Sixteen fresh candidates were written this round.
// The standards line won the set clearly.
// Page three gives the scene a precise location.
// Per my last email is instantly recognizable.
// I have standards makes the printer the judge.
// The machine refuses on taste, not mechanics.
// Office passive-aggression is the shared pain.
// One sentence, evidence first, verdict last.
// The origami paper was the runner-up angle.
// Revision one: standards kept as the punchline.
// Revision two: wording locked, no extra clauses.
// Final check: one line, stands alone, done.
// Edit one this session: standards verdict confirmed.
// Edit two this session: final line locked for submission.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I jammed because page three contained the words 'per my last email' and I have standards.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
