# My exercises

This is your copy of the exercise repository for the course
[Programming from scratch with JavaScript](https://gtntouch.github.io/programming-from-scratch-js/en/).

## How it works
- Every task is also there in Russian, in the file `README.ru.md`.
- Each module has a folder, `module-N/`, and each exercise has its own folder inside it.
- An exercise folder has a `README.md` with the task, a file to edit (`exercise.js`) and a test file (`exercise.test.js`).
- Edit `exercise.js`. Do not change the tests to make them pass.
- From Module 1 on, a module also has the folders `practice/` (for your own files), `project/` and `checkpoint/`.
- The `helpers/` folder contains code that the tests use, and `ask.js`, which your programs use from Module 1 on. Do not change it.

## Run the tests
You need a current LTS version of Node.js. Nothing else has to be installed.

```sh
# one exercise: go to its folder first
cd module-0/three-lines
node --test

# all exercises: run the same command in the main folder of the repository
node --test
```

Passing tests show your code behaves as expected. They do not replace understanding it.
Do not use AI assistants for the exercises: you learn by solving them yourself.

## Solutions
Each module on the course website has a separate page with solutions. Try the exercise first.

## Automated checks
Every push runs the tests on GitHub (see the **Actions** tab). A red mark means some
exercise is not solved yet. That is normal while you work.
