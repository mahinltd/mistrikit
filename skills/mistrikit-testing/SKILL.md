---
name: mistrikit-testing
description: Plan, write, or run tests for code changes and bugs. Use to verify behavior, prevent regressions, or investigate failing checks.
---

# Mistrikit Testing

Tests should provide evidence that behavior works and that a fixed bug stays fixed. Prefer a small reliable test over a large suite that checks implementation details.

## Discover the test setup

- Read project instructions, existing tests, CI configuration, and package scripts or build files.
- Identify the unit, integration, and end-to-end tools already in use. Do not install a new test framework without a concrete need.
- Find the public behavior and test fixtures involved. Keep test data isolated from production data and secrets.

## Choose useful coverage

- Cover the changed behavior through its public interface where practical.
- Include the normal path and the boundaries that matter: invalid input, empty data, permission denial, failure, or concurrent/repeated requests.
- For a bug fix, create a regression test that fails for the original bug and passes with the fix.
- Test a security boundary from both sides, such as an authorized request and an unauthorized one.
- Avoid duplicating tests that only restate constants, private implementation, or framework behavior.

## Keep tests dependable

- Make tests independent, deterministic, and clear about setup and cleanup.
- Mock at external boundaries when needed; never call production systems or use real credentials.
- Avoid arbitrary sleeps, network dependence, shared mutable fixtures, and broad catch blocks that turn failures into success.
- Do not delete, skip, weaken, or rewrite an assertion just to make a failing suite green. Diagnose whether the implementation, test, or environment is wrong.

## Run and interpret checks

1. Run the narrowest relevant test first, then the broader suite when the change warrants it.
2. Run type checks, lint, build, browser, or CLI checks only if the project provides them and they are relevant.
3. For UI changes, inspect the real UI when possible. For CLI changes, invoke the CLI and check its exit status and output.
4. Read the failure and fix its cause; do not report a command as passed if it failed, was skipped, or never ran.

Before reporting, list the commands and results, plus important checks you could not run.
