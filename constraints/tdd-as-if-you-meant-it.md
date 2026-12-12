## Constraint: TDD as if you meant it

An exercise by Keith Braithwaite. Leave the skeleton alone until the end and follow this cycle:

1. Write the smallest test you can think of and check that it fails.
2. Make it pass by writing the code **inside the test itself**.
3. Refactor. You can only create a function by extracting code that already exists in the tests, and a class to move already extracted functions into.

Once the design is clear, move it to the skeleton.

**Why:** it keeps you from designing up front and lets the design emerge from the code.

**Hints:** wait until you see duplication before extracting anything.
