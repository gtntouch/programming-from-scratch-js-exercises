import { test } from "node:test";
import assert from "node:assert/strict";
import { runProgram } from "../../helpers/run-program.js";

const url = new URL("./task-3.js", import.meta.url);

const cases = [
  [3, 4, 5, "true"],
  [5, 5, 5, "true"],
  [9, 10, 11, "true"],
  [1, 2, 3, "false"],
  [10, 2, 3, "false"],
  [2, 10, 3, "false"],
  [2, 3, 10, "false"],
];

for (const [a, b, c, expected] of cases) {
  test(`task 3: ${a}, ${b}, ${c} -> ${expected}`, () => {
    const program = runProgram(url, [a, b, c]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(program.lastLine, expected);
  });
}
