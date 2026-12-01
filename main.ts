// The Dinner Table Argument Line — one sharp, funny sentence arguing an
// unpopular food opinion. The program writes the line to /output/entry.txt.
// The line attacks the clean-plate rule: a rule everyone at the table grew
// up with, enforced as manners, here reframed as the cook covering for
// cooking too much. Single sentence, one line, under the 180-char gate.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The clean-plate rule exists because someone cooked too much and needed it to look like discipline.";

// The judge brief caps the line at about 25 words, and the entry must read
// as one sentence, so the gate below checks words and the final full stop
// as well as the 1-180 character gate.
const MAX_WORDS = 25;

function checkEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`entry is ${chars.length} chars, gate is 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, brief asks about ${MAX_WORDS}`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end as one sentence");
  }
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.length > 0) return dir;
  return "/output";
}

function main(): void {
  checkEntry(ENTRY);
  const chars = [...ENTRY];
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${target} (${chars.length} chars)`);
}

main();
