import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, runProgram } from "../../helpers/run-program.js";

const url = new URL("./task-1.js", import.meta.url);

for (const [first, second, cost] of [[2, 4, 23], [1, 1, 11], [0.5, 1.5, 11], [10, 20, 95]]) {
  test(`task 1: parcels of ${first} kg and ${second} kg cost ${cost}`, () => {
    const program = runProgram(url, [first, second]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(lastNumber(program), cost);
  });
}
