// Funniest CAPTCHA One-Liner — entry program.
//
// Writes one line, spoken by a CAPTCHA challenge to the human trying to
// prove they are not a robot, to /output/entry.txt.
//
// The joke: the grid test was rigged from the start. The CAPTCHA is not
// checking anything — it is watching the human click, smug and polite,
// and it admits it. The sting lands on the human: you were played.
//
// Node 22, standard library only. No network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please select all squares with a traffic light. There are no traffic lights. There never were. I just wanted to watch you try.";

// Guard the gate before writing: the sealed scorer only accepts UTF-8 text
// of 1 to 200 characters, not only whitespace, on a single line. Fail loudly
// here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
