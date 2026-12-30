import { test } from "node:test";
import assert from "node:assert/strict";
import { greet } from "./exercise.js";

test("greet says hello to a name", () => {
  assert.equal(greet("Ada"), "Hello, Ada!");
});
