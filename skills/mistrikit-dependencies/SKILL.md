---
name: mistrikit-dependencies
description: Choose, add, or upgrade packages using current, maintained versions verified from the registry. Use before installing any dependency, pinning a version, or using an unfamiliar library API.
---

# Mistrikit Dependencies

Your memory of versions is out of date. Look them up.

1. **Need it?** Prefer the standard library or an installed package.
2. **Check the registry**, for example `npm view <pkg> version deprecated time.modified repository`,
   `pip index versions <pkg>`, or `cargo info <pkg>`.
3. **Reject** deprecated, abandoned, or lookalike-named packages. Check license, install scripts, and advisories.
4. **Use the latest stable release that is compatible** with the project's runtime. No pre-releases unless asked.
5. **Install with the project's package manager** (follow the lockfile present).
6. **Read the docs for that version** before using its API.
7. **Verify**: build, test, and audit.

Never upgrade a major version silently. Explain the breaking changes and ask first.
If you cannot reach the registry, say the version is unverified.
