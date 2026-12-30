# Calculator

Practises: `switch`, and input that makes no sense (lesson 1.8).

1. **Write:** a program that asks for three things, in this order:
   1. a number
   2. one of the signs `+`, `-`, `*` or `/`
   3. another number

   Then it prints the result. The last number it prints must be the result. For example:

   ```
   First number: 12
   Operation (+ - * /): /
   Second number: 4
   Result: 3
   ```

2. **Modify:** if the sign is a different one, print a message instead of a result.
3. **Modify:** if the user tries to divide by zero, print a message instead of a result.
4. **Run:** try every sign and both messages.
5. Run `node --test` until all tests pass, then commit your work.

The two messages must not contain any digits. That is how the tests tell a message from a result.
