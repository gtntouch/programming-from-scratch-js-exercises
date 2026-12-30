import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const program = runProgram(new URL("./exercise.js", import.meta.url));

test("the program runs without an error", () => {
  assert.equal(program.exitCode, 0, program.errorText);
});

test("the lines are in the right order", () => {
  assert.deepEqual(program.lines, ["3", "2", "1", "Start!"]);
});
