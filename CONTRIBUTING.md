# Contributing

Requirements: Node.js 22 or newer. There are no dependencies and no build step.

```bash
npm test
node bin/mistrikit.js add --dry-run
```

- A skill is `skills/mistrikit-<name>/SKILL.md`. An agent is `agents/mistrikit-<name>.md`.
- Keep skills short. Say when to use them in `description`, without a colon followed by a space.
- Add tests for behavior changes. Explain any new dependency.
- Claim tool support only with a documented source in `docs/COMPATIBILITY.md`.
- Never include real secrets or private code in examples.
