import { test } from "node:test";
import assert from "node:assert/strict";
import { numbersIn, runProgram } from "../../helpers/run-program.js";

const program = runProgram(new URL("./exercise.js", import.meta.url));

test("the program runs without an error", () => {
  assert.equal(program.exitCode, 0, program.errorText);
});

test("500 minutes are 8 hours and 20 minutes", () => {
  const numbers = numbersIn(program.lines.join("\n"));
  assert.deepEqual(numbers.slice(-2), [8, 20]);
});
