// Exercise: can ride. The task is in README.md.
import { ask } from "../../helpers/ask.js";

const height = Number(ask("Height in cm: "));
const age = Number(ask("Age: "));
const withAdult = ask("Is an adult with you (yes/no)? ") === "yes";

const canRide = false;
console.log(canRide);
