// Files the unsent memo where the grader will find it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const unsentMemo = {
  characterCap: 200,
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  memo: "Loved watching you present my dashboard at the all-hands — bold of you to keep my Tuesday 9:04 a.m. timestamp on the slide and just swap in your name.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("memo must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("memo must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`memo exceeds ${cap} characters`);
  }
  return trimmed;
}

function deliverMemo(): void {
  const text = validate(unsentMemo.memo, unsentMemo.characterCap);
  mkdirSync(dirname(unsentMemo.destination), { recursive: true });
  writeFileSync(unsentMemo.destination, `${text}\n`, "utf8");
}

deliverMemo();
