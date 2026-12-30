import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, runProgram } from "../../helpers/run-program.js";

const url = new URL("./exercise.js", import.meta.url);

for (const [first, second, sum] of [[2, 3, 5], [10, -4, 6], [1.5, 2, 3.5]]) {
  test(`${first} and ${second} give ${sum}`, () => {
    const program = runProgram(url, [first, second]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(lastNumber(program), sum);
  });
}
