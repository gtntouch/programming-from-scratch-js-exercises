import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const program = runProgram(new URL("./exercise.js", import.meta.url));

test("the program runs without an error", () => {
  assert.equal(program.exitCode, 0, program.errorText);
});

test("the drinks have been swapped", () => {
  assert.deepEqual(program.lines, ["coffee", "tea"]);
});
