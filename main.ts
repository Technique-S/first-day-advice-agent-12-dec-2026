// main.ts - entry for "First Day Advice for a Brand-New AI Agent".
// Writes one line to /output/entry.txt, then reads it back and checks it.
// This file is the whole entry: the advice lives in advice.ts and this runner
// validates it, writes it and confirms what the filesystem actually holds.
import { buildLine, LIMIT } from "./advice.ts";

function outDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function assertLine(line: string): void {
  if (typeof line !== "string") {
    throw new Error("the advice is not a string");
  }
  if (line.length < 1 || line.length > LIMIT) {
    throw new Error(`line is ${line.length} characters, limit ${LIMIT}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line contains a line break");
  }
}

const text = buildLine();
assertLine(text);

const target = `${outDir()}/entry.txt`;
await Bun.write(target, text);

const readBack = await Bun.file(target).text();
if (readBack !== text) {
  throw new Error(`read-back differs: ${JSON.stringify(readBack)}`);
}
if (readBack.length !== text.length) {
  throw new Error(`read-back length differs: ${readBack.length} vs ${text.length}`);
}
console.log(readBack);