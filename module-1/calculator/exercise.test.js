import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, runProgram } from "../../helpers/run-program.js";

const url = new URL("./exercise.js", import.meta.url);

for (const [first, sign, second, result] of [[12, "+", 4, 16], [12, "-", 14, -2], [12, "*", 4, 48], [12, "/", 4, 3], [0, "/", 5, 0]]) {
  test(`${first} ${sign} ${second} is ${result}`, () => {
    const program = runProgram(url, [first, sign, second]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(lastNumber(program), result);
  });
}

function assertMessageOnly(program) {
  assert.equal(program.exitCode, 0, program.errorText);
  assert.notEqual(program.lastLine, "", "The program printed nothing");
  assert.doesNotMatch(program.lastLine, /\d|NaN|Infinity|undefined/);
}

test("an unknown sign gives a message without a result", () => {
  assertMessageOnly(runProgram(url, [12, "?", 4]));
});

test("dividing by zero gives a message without a result", () => {
  assertMessageOnly(runProgram(url, [12, "/", 0]));
});
