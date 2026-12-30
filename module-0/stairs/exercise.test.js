import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const program = runProgram(new URL("./exercise.js", import.meta.url));

test("the program runs without an error", () => {
  assert.equal(program.exitCode, 0, program.errorText);
});

test("the program prints exactly five lines", () => {
  assert.equal(program.lines.length, 5);
});

test("each line is longer than the line above it", () => {
  assert.ok(program.lines.length > 1, "The program printed fewer than two lines");
  for (let i = 1; i < program.lines.length; i++) {
    assert.ok(
      program.lines[i].length > program.lines[i - 1].length,
      `Line ${i + 1} is not longer than line ${i}`,
    );
  }
});
