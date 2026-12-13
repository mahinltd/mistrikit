---
name: mistrikit-debugging
description: Find and fix the root cause of bugs, crashes, failing tests, and unexpected behavior. Use when something is broken, slow, or behaves differently than expected.
---

# Mistrikit Debugging

1. **Reproduce.** Get the exact input, environment, and error text.
2. **Read** the whole error and the code it points to. Check recent changes.
3. **Hypothesize** one cause and predict what you would see if it is true.
4. **Test** that prediction with the smallest experiment. Change one thing at a time.
5. **Fix the cause**, not the symptom. No blanket try/catch, retries, or sleeps to hide it.
6. **Prove it** with the original reproduction and a regression test.
7. **Clean up** temporary logs and experiments.

If two attempts fail, stop and re-check your assumptions. If you cannot reproduce it, say so.
