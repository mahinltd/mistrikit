---
name: mistrikit-dependencies
description: Evaluate, add, remove, or upgrade a package or other third-party dependency. Use before installing an unfamiliar package or relying on a version-specific API.
---

# Mistrikit Dependencies

Dependency versions and maintenance status change. Verify current facts from the package registry and official documentation instead of relying on memory.

## Decide whether to depend on it

1. Confirm the need and compare the standard library, existing dependencies, and a small local implementation.
2. Search the project's existing dependency tree and follow its package manager and lockfile.
3. For a candidate, inspect the exact package identity, repository, maintainers, latest stable version, supported runtime, license, deprecation status, and recent maintenance.
4. Review install/lifecycle scripts, transitive dependencies, known advisories, and any permissions or network access it needs.
5. Check the official docs for the exact version before using its API. Avoid lookalike or typosquatted names.

## Make the change safely

- Choose the smallest stable version compatible with the project; do not silently upgrade a major version or broaden the version range.
- Use the repository's package manager to update the manifest and lockfile together.
- Do not run package install scripts with elevated privileges. Explain unusual scripts or new runtime dependencies.
- For a removal, search for all imports, configuration, scripts, and documentation that depend on the package.
- If registry or documentation access is unavailable, do not describe the version or API as verified.

## Verify

Run the relevant install/lockfile check, tests, and build. Run the ecosystem's audit command when available and interpret results rather than treating a clean audit as a security guarantee. Report the package/version, reason for selection, checks run, and any unresolved risk.
