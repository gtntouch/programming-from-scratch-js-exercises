# Checkpoint: Module 1

Five tasks you have not seen before, to show you what you can already do. **Suggested time: 90 minutes.**

- Try to work without the lessons. If you need one, open it, and remember which it was: that is a topic to review.
- When the time is up, note how far you got. Then finish the rest without a time limit.
- Start each program with `node task-1.js`, and so on.
- `node --test` runs the tests of all five tasks. `node --test task-1.test.js` runs those of one task.
- If the answer is a number, it must be the last number your program prints. Messages about wrong input must not contain digits.

The result is for you only, and nothing here stops you from starting Module 2. If a task was difficult, the
[checkpoint page](https://gtntouch.github.io/programming-from-scratch-js/en/module-1/checkpoint) says which lessons to review.

## Task 1. Parcels

`task-1.js` should ask for the weights of two parcels and print the total cost: 3 for each kilogram, plus 5 for delivery.
It does not work. Find and correct all the mistakes.

For parcels of 2 kg and 4 kg, the cost is 23.

## Task 2. Seconds

Ask for a number of seconds, and print how many full hours, minutes and seconds that is, in this order. The three numbers can be on one
line or on three.

For example, 3725 seconds are 1 hour, 2 minutes and 5 seconds.

## Task 3. Triangle

You can build a triangle from three sticks only if every two of them together are longer than the third one.

Ask for three lengths. Print `true` if they can make a triangle and `false` if they cannot. The last line must contain only that word.

## Task 4. Days in a month

Ask for the number of a month, from 1 to 12, and print how many days it has. February has 28 days; ignore leap years.
For any other answer, print a message instead.

## Task 5. Parking

Ask two questions, in this order: for how many hours a car was parked, and whether the driver lives in the street (`yes` or `no`).
Print the price:

- Up to 1 hour is free.
- Up to 5 hours, the first hour is free and each hour after it costs 3.
- More than 5 hours cost 15, however long it was.
- People who live in the street pay half.

The hours are whole numbers. If the answer is not a number, or if it is below 0 or above 24, print a message instead of a price.
For the second question, treat every answer other than `yes` as `no`.
