# Contributing

Requirements: Node.js 22 or newer. There are no dependencies and no build step.

```bash
npm test
node bin/mistrikit.js add --dry-run
```

- A skill is `skills/mistrikit-<name>/SKILL.md`. An agent is `agents/mistrikit-<name>.md`.
- Keep each skill focused, but include enough operational detail to make it usable: when it applies, what to inspect, a safe workflow, how to verify, and what to report.
- Keep the frontmatter `description` as a concise trigger and scope statement; do not put a colon followed by a space in it.
- Prefer project-aware instructions over framework assumptions. Tell the agent to inspect the repository and use its actual commands, conventions, and supported versions.
- Split a skill when it has a distinct trigger or workflow; do not duplicate large blocks across skills. Link related skills by name.
- Add or update a test scenario when adding a skill or agent. Check metadata, generated output, and installation through the CLI; manual tool-specific behavior must be described as unverified until tested.
- Add tests for behavior changes. Explain any new dependency.
- Claim tool support only with a documented source in `docs/COMPATIBILITY.md`.
- Never include real secrets or private code in examples.

## Adding an AI tool adapter

- Add its supported skill/agent paths and project markers in `src/targets.js`.
- Add only the agent format conversion needed in `src/content.js`.
- Test its project/global destinations and generated agent format in `test/mistrikit.test.js`.
- Update `docs/COMPATIBILITY.md` with official sources and clearly state any limits.
- Keep the installer independent of tool-specific branching; do not add a dependency or network call.

## Preparing a release

- Keep `package.json` and `CHANGELOG.md` aligned. Add release notes and the intended version before a release; do not rewrite an already published version.
- Before requesting release approval, run `npm test` and `npm pack --dry-run`, inspect the tarball contents, and verify the package metadata and CLI entry point.
- Before publishing a prepared candidate, replace its "prepared; not published" changelog marker with the release date and recheck all version-sensitive documentation.
- Publishing is a maintainer action and is never part of routine CI. Obtain explicit approval, publish the chosen version once, then verify the exact version and tarball metadata from the npm registry.
- After registry verification, verify the embedded README with `npm view @mahinltd/mistrikit readme`, then create the matching Git tag and GitHub release notes.
- Do not publish a version automatically or overwrite a published version. Documentation corrections to an existing release must be included in the next approved version.
