# My exercises

This is your copy of the exercise repository for the course
[Programming from scratch with JavaScript](https://gtntouch.github.io/programming-from-scratch-js/en/).

## How it works
- Each module has a folder, `module-N/`, and each exercise has its own folder inside it.
- An exercise folder has a `README.md` with the task, a file to edit (`exercise.js`) and a test file (`exercise.test.js`).
- Edit `exercise.js`. Do not change the tests to make them pass.

## Run the tests
You need a current LTS version of Node.js. No `npm install` is needed.

```sh
# all tests
npm test

# one exercise
node --test module-0/example
```

Passing tests show your code behaves as expected. They do not replace understanding it.
Do not use AI assistants for the exercises.

## Automated checks
Every push runs the tests on GitHub (see the **Actions** tab). A red mark means some
exercise is not solved yet. That is normal while you work.
