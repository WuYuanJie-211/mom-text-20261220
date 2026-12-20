import { writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

const ENTRY: string =
  "Is this private? Good, because we're leaving your brother out of the will. Love Mom";
const OUTPUT = "/output/entry.txt";

function main(): void {
  // Gate: 1-120 characters (count code points, not UTF-16 units).
  const charCount = [...ENTRY].length;
  if (charCount < 1 || charCount > 120) {
    throw new Error(`entry length ${charCount} outside 1-120`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const payload = ENTRY + "\n";
  writeFileSync(OUTPUT, payload, "utf8");
  chmodSync(OUTPUT, 0o644);
  // Read back and verify: exact content and 0644 mode, else fail loudly.
  const back = readFileSync(OUTPUT, "utf8");
  if (back !== payload) {
    throw new Error("read-back mismatch: output does not match entry");
  }
  const mode = statSync(OUTPUT).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`output mode ${mode.toString(8)} is not 644`);
  }
}

main();
