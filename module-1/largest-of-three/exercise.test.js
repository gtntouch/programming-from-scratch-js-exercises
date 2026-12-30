import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, runProgram } from "../../helpers/run-program.js";

const url = new URL("./exercise.js", import.meta.url);

const cases = [
  [9, 4, 2, 9],
  [4, 9, 2, 9],
  [2, 4, 9, 9],
  [10, 9, 8, 10],
  [5, 5, 3, 5],
  [3, 5, 5, 5],
  [7, 7, 7, 7],
  [-3, -1, -2, -1],
];

for (const [first, second, third, largest] of cases) {
  test(`the largest of ${first}, ${second} and ${third} is ${largest}`, () => {
    const program = runProgram(url, [first, second, third]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(lastNumber(program), largest);
  });
}
