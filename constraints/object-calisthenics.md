## Constraint: object calisthenics

Follow these nine rules by Jeff Bay, all at once:

1. One level of indentation per method.
2. Don't use `else`.
3. Wrap primitives and strings in your own classes.
4. A class that contains a collection has no other attributes.
5. One dot per line, not counting `self` or `this`: don't chain calls to other objects.
6. Don't abbreviate names.
7. Keep classes small: 50 lines at most.
8. Two attributes per class at most.
9. No getters, setters or public attributes.

The interface the kata asks for is exempt from the rules.

**Why:** it takes object orientation to the extreme, so you discover designs you wouldn't try otherwise.

**Hints:** make the test pass first and apply the rules when you refactor. If a class needs three attributes, do two of them always go together?
