// The Pillow's Alibi: a pillow defends itself for making someone late, in court.
// The evidence is precise — 7:58 AM, "five more minutes" said 14 times — and the
// defence is that a pillow is not a parole officer. Gate: 1 to 160 characters;
// this line is 125, verified by running main.ts twice.
import * as fs from "node:fs";
import * as path from "node:path";

const alibi =
  "Your honour, at 7:58 AM he hugged me and said 'five more minutes' 14 times. I am a pillow, not a parole officer. Case closed.";

const ceiling = 160;
const n = [...alibi].length;
if (n < 1 || n > ceiling) {
  throw new Error(`alibi is ${n} characters; the gate allows 1 to ${ceiling}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), alibi, "utf8");
console.log(alibi);
console.error(`entry.txt: ${n} characters`);
