import { test } from "node:test";
import assert from "node:assert/strict";
import { lastNumber, runProgram } from "../../helpers/run-program.js";

const url = new URL("./ticket-price.js", import.meta.url);

// Age, day, student card, price.
const visitors = [
  [30, "mon", "no", 12],
  [30, "mon", "yes", 10],
  [30, "tue", "no", 10],
  [30, "tue", "yes", 8],
  [30, "sat", "no", 15],
  [30, "sun", "yes", 13],
  [0, "mon", "no", 0],
  [3, "tue", "no", 0],
  [3, "sat", "no", 0],
  [4, "wed", "no", 8],
  [15, "thu", "no", 8],
  [15, "tue", "no", 6],
  [15, "fri", "yes", 8],
  [16, "fri", "no", 12],
  [16, "fri", "yes", 10],
  [64, "wed", "no", 12],
  [65, "wed", "no", 9],
  [65, "wed", "yes", 9],
  [70, "sun", "no", 12],
  [120, "mon", "no", 9],
];

for (const [age, day, student, price] of visitors) {
  test(`age ${age}, ${day}, student card: ${student} -> ${price}`, () => {
    const program = runProgram(url, [age, day, student]);
    assert.equal(program.exitCode, 0, program.errorText);
    assert.equal(lastNumber(program), price);
  });
}

function assertMessageOnly(program) {
  assert.equal(program.exitCode, 0, program.errorText);
  assert.notEqual(program.lastLine, "", "The program printed nothing");
  assert.doesNotMatch(program.lastLine, /\d|NaN|Infinity|undefined/);
}

const mistakes = [
  ["an age that is not a number", ["ten", "mon", "no"]],
  ["an empty answer for the age", ["", "mon", "no"]],
  ["a negative age", [-1, "mon", "no"]],
  ["an age above 120", [121, "mon", "no"]],
  ["an unknown day", [30, "someday", "no"]],
  ["an answer other than yes or no", [30, "mon", "maybe"]],
];

for (const [name, answers] of mistakes) {
  test(`${name} gives a message without a price`, () => {
    assertMessageOnly(runProgram(url, answers));
  });
}
