// Exercise: grade. The task is in README.md.
import { ask } from "../../helpers/ask.js";

const points = Number(ask("Points: "));

if (points > 50) {
  console.log("C");
} else if (points >= 75) {
  console.log("B");
} else if (points >= 90) {
  console.log("A");
} else {
  console.log("F");
}
