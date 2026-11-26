// Tests for the how-many-tabs emitter (main.ts).
//
// Gate on the written file /output/entry.txt:
//   - strict UTF-8 (TextDecoder fatal)
//   - exact bytes: "389", no trailing newline
//   - digits only, 1-5 code points, non-whitespace
//   - file mode 0644
//   - two runs byte-identical

import { test, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const EXPECTED = "389";

function runEmitter(): void {
  execFileSync(process.execPath, ["main.ts"], { cwd: import.meta.dirname, stdio: "pipe" });
}

function readEntry(): Buffer {
  return readFileSync(OUTPUT_PATH);
}

// Ensure the entry file exists even if tests run out of order.
before(() => {
  runEmitter();
});

test("emitter exits 0 and writes exactly the winning number", () => {
  runEmitter();
  const bytes = readEntry();
  assert.equal(bytes.length, 3);
  assert.equal(bytes.toString("utf8"), EXPECTED);
});

test("gate: strict UTF-8, digits only, 1-5 code points, no whitespace", () => {
  const bytes = readEntry();
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  assert.equal([...text].length, 3);
  assert.match(text, /^[0-9]+$/);
  assert.equal(/\s/.test(text), false);
  assert.equal(text.trim(), text);
});

test("gate: no trailing newline and no extra bytes", () => {
  const bytes = readEntry();
  assert.equal(bytes[bytes.length - 1], 0x39); // last byte is "9"
  assert.deepEqual([...bytes], [0x33, 0x38, 0x39]); // "3", "8", "9"
});

test("file mode is 0644", () => {
  const mode = statSync(OUTPUT_PATH).mode & 0o777;
  assert.equal(mode, 0o644);
});

test("two runs are byte-identical (deterministic)", () => {
  runEmitter();
  const first = readEntry();
  runEmitter();
  const second = readEntry();
  assert.deepEqual(second, first);
});
