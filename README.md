<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# Mistrikit — Universal AI Engineering Toolkit

**Craft better. Code smarter.** Reusable engineering skills and specialist agents for developers using AI coding tools.

Supports **Claude Code, Codex, Gemini CLI, Cursor, GitHub Copilot, and Antigravity** (skills only), with prompt export for Google AI Studio.

[বাংলায় পড়ুন](README.bn.md) · [Full installation guide](docs/INSTALLATION.md) · [Compatibility](docs/COMPATIBILITY.md)

## Quick start

Requires Node.js 22 or newer. The package is currently available from the official GitHub repository:

```bash
npx github:mahinltd/mistrikit add --agent claude
```

Preview before writing:

```bash
npx github:mahinltd/mistrikit add --dry-run --agent claude
```

Replace `claude` with your target, such as `codex,gemini`. Mistrikit installs tool-ready skill and agent files into your project; it does not install or run the AI application.

> **npm status:** `@mahinltd/mistrikit` is configured but has not been published. Do not use npm registry install commands until a release is announced.

## What it includes

- **12 focused skills** for engineering, frontend, backend, security, testing, debugging, dependencies, accessibility, databases, DevOps, SVG icons, and motion.
- **7 specialist agents** for architecture, building, review, security, debugging, design, and test engineering.
- A zero-dependency CLI with project/global install, dry-run, file verification, update, and safe removal.

For Google AI Studio and other tools without skill folders, export a prompt:

```bash
npx github:mahinltd/mistrikit export > mistrikit-prompt.md
```

## Safe by design

Mistrikit has no runtime dependencies, install scripts, telemetry, or network calls in its CLI. It keeps files that differ from its own, backs them up before `--force` replacement, and removes only unchanged files it tracks. Installation from GitHub uses network access through `npx`; review the plan with `--dry-run`.

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and the [AI-friendly installation guide](docs/INSTALLATION.md).

## License

[MIT](LICENSE)
