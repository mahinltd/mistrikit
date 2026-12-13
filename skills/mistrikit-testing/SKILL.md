---
name: mistrikit-testing
description: Write meaningful tests and verify that changes really work before reporting completion. Use when adding behavior, fixing a bug, or finishing any code change.
---

# Mistrikit Testing

- Use the project's test runner and style.
- Test behavior through public interfaces, not source text or private details.
- Cover the normal case, edges, invalid input, permission failures, and every fixed bug.
- A bug-fix test must fail before the fix and pass after it.
- Keep tests independent; no real network, production data, or real secrets.
- Do not delete, skip, or weaken a failing test to get green.

Before reporting: run tests, type check, lint, and build. For UI or CLI work, also run the real thing.
State each command and its result, including what you could not run.
