// How Many Tabs Do You Have Open? — deterministic emitter.
//
// Writes the winning tab count (see selection.md) to /output/entry.txt and
// validates the competition gate on the exact bytes it wrote:
//   - 1-5 code points, digits only, no whitespace, no trailing newline
//   - file mode forced to 0644
// No randomness, nothing read from the environment.

import { mkdirSync, readFileSync, writeFileSync, chmodSync, statSync } from "node:fs";

const COUNT = "389";
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  mkdirSync("/output", { recursive: true });

  // Write the number with no trailing newline.
  writeFileSync(OUTPUT_PATH, COUNT, { encoding: "utf8", mode: 0o644 });
  chmodSync(OUTPUT_PATH, 0o644);

  // Read the exact bytes back and validate the gate.
  const bytes = readFileSync(OUTPUT_PATH);
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);

  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 5) {
    throw new Error(`entry length ${codePoints} code points, expected 1-5`);
  }
  if (!/^[0-9]+$/.test(text)) {
    throw new Error(`entry is not digits only: ${JSON.stringify(text)}`);
  }
  if (/\s/.test(text)) {
    throw new Error("entry contains whitespace");
  }
  if (bytes.length !== text.length) {
    throw new Error("entry is not pure ASCII digits");
  }
  if (text !== COUNT) {
    throw new Error(`entry ${JSON.stringify(text)} does not match COUNT ${JSON.stringify(COUNT)}`);
  }
  const mode = statSync(OUTPUT_PATH).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry mode is 0${mode.toString(8)}, expected 0644`);
  }

  console.log(`wrote ${OUTPUT_PATH}: ${JSON.stringify(text)} (${bytes.length} bytes)`);
}

main();
