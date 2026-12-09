import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join, isAbsolute, resolve } from "node:path";

const SENTENCE = "A soft-boiled egg with a jammy golden yolk melting into the hot broth turns a plain packet of instant noodles into a rich, silky, restaurant-worthy bowl.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  const dir = outDir && isAbsolute(outDir) ? outDir : resolve(process.cwd(), "out");
  const chars = Array.from(SENTENCE);
  let bad = false;
  for (const ch of chars) {
    const n = ch.codePointAt(0) as number;
    if ((n < 32 && n !== 10) || n === 127) {
      bad = true;
    }
  }
  if (bad || chars.length < 1 || chars.length > 180) {
    throw new Error("invalid entry");
  }
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, SENTENCE, "utf8");
  chmodSync(file, 0o644);
}

main();
