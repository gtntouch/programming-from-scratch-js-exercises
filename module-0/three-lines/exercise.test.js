import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const program = runProgram(new URL("./exercise.js", import.meta.url));

test("the program runs without an error", () => {
  assert.equal(program.exitCode, 0, program.errorText);
});

test("the program prints exactly three lines", () => {
  assert.equal(program.lines.length, 3);
});

test("no line is empty", () => {
  assert.ok(program.lines.length > 0, "The program printed nothing");
  assert.ok(program.lines.every((line) => line !== ""), "At least one line is empty");
});
