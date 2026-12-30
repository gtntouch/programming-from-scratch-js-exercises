import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, runProgram } from "../../helpers/run-program.js";

const url = new URL("./task-5.js", import.meta.url);

const cases = [
  [0, "no", 0],
  [1, "no", 0],
  [2, "no", 3],
  [5, "no", 12],
  [6, "no", 15],
  [24, "no", 15],
  [1, "yes", 0],
  [5, "yes", 6],
  [10, "yes", 7.5],
  [2, "maybe", 3],
];

for (const [hours, resident, price] of cases) {
  test(`task 5: ${hours} hours, lives in the street: ${resident} -> ${price}`, () => {
    const program = runProgram(url, [hours, resident]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(lastNumber(program), price);
  });
}

for (const hours of ["-1", "25", "two"]) {
  test(`task 5: ${hours} hours give a message`, () => {
    const program = runProgram(url, [hours, "no"]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.notEqual(program.lastLine, "", "The program printed nothing");
    assert.doesNotMatch(program.lastLine, /\d|NaN|undefined/);
  });
}
