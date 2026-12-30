// Checkpoint, task 1: parcels. The task is in README.md.
import { ask } from "../../helpers/ask.js";

const first = ask("Weight of the first parcel, in kg: ");
const second = ask("Weight of the second parcel, in kg: ");
const cost = 5;

cost = cost + first + second * 3;
console.log("Cost: " + Cost);
