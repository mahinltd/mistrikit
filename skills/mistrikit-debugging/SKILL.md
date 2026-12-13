---
name: mistrikit-debugging
description: Investigate and fix reproducible bugs, crashes, failing tests, and unexpected or slow behavior.
---

# Mistrikit Debugging

Find the smallest change that explains and fixes the observed failure. Do not hide symptoms with retries, sleeps, swallowed errors, or unrelated rewrites.

## Investigate

1. Capture the exact symptom, input, expected result, environment, and complete error or failing test.
2. Read the code path and recent relevant changes. Check whether the failure is deterministic, environment-specific, or data-dependent.
3. Form one concrete hypothesis and predict an observation that would support or disprove it.
4. Run the smallest safe experiment. Change one variable at a time and preserve useful logs or a minimal reproduction.
5. Trace the cause through inputs, state transitions, I/O, concurrency, and error handling; do not stop at the line where the symptom appears.

## Fix and prove

- Correct the underlying cause while preserving unrelated behavior.
- Add or update a regression test that reproduces the original failure.
- Re-run the exact reproduction and the narrowest relevant test; broaden verification when warranted.
- For performance problems, measure before and after with representative input. Do not optimize based on guesses.
- Remove temporary instrumentation and test artifacts that are no longer needed.

## If stuck

After two unsuccessful hypotheses, pause and revisit assumptions, environment, and reproduction steps rather than stacking speculative fixes. If the failure cannot be reproduced or a required system is unavailable, state that clearly and report the evidence gathered.

Related: `mistrikit-testing`, `mistrikit-engineer`.
