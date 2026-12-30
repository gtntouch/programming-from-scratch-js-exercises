import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, numbersIn, runProgram } from "../../helpers/run-program.js";

const program = runProgram(new URL("./exercise.js", import.meta.url));

test("the program runs without an error", () => {
  assert.equal(program.exitCode, 0, program.errorText);
});

test("the program prints the film, then the tickets, then the total", () => {
  assert.equal(program.lines.length, 3);
  assert.ok(program.lines[0].includes("The Last Train"));
  assert.deepEqual(numbersIn(program.lines[1]), [3]);
});

test("the total for 3 tickets at 9 each is 27", () => {
  assert.equal(lastNumber(program), 27);
});
