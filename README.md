<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# Mistrikit — Universal AI Engineering Toolkit

**Craft better. Code smarter.** Mistrikit provides reusable engineering skills and specialist agents for AI coding tools.

**Current release: v0.1.0** · [npm package](https://www.npmjs.com/package/@mahinltd/mistrikit) · [GitHub repository](https://github.com/mahinltd/mistrikit)

Includes configuration adapters for **Claude Code, Codex, Gemini CLI, Cursor, GitHub Copilot, and Antigravity** (skills only), with prompt export for Google AI Studio. See [compatibility](docs/COMPATIBILITY.md) for target paths and limitations.

[বাংলায় পড়ুন](README.bn.md) · [Installation guide](docs/INSTALLATION.md) · [Compatibility](docs/COMPATIBILITY.md)

## Install

Requires Node.js 22 or newer. Install the CLI globally:

```bash
npm install --global @mahinltd/mistrikit@0.1.0
mistrikit --version
```

Preview the files first, then install for the AI tool you use:

```bash
mistrikit add --dry-run --agent claude
mistrikit add --agent claude
mistrikit verify
```

For a one-time run without a global install:

```bash
npx --yes @mahinltd/mistrikit@0.1.0 add --agent claude
```

Replace `claude` with one or more targets, for example `codex,gemini`, or use `--agent all`. Mistrikit installs skill and agent files into the selected project or profile; it does not install or run the AI application.

## What it includes

- **12 focused skills** for engineering, frontend, backend, security, testing, debugging, dependencies, accessibility, databases, DevOps, SVG icons, and motion.
- **7 specialist agents** for architecture, building, review, security, debugging, design, and test engineering.
- A zero-dependency CLI with project/global install, dry-run, verification, update, and safe removal.

For tools without skill folders, such as Google AI Studio, export a prompt:

```bash
mistrikit export > mistrikit-prompt.md
```

## Safe by design

The CLI has no runtime dependencies, install scripts, telemetry, or network calls. It keeps files that differ from its own, backs up edited files before `--force` replacement, and removes only unchanged files it tracks. Package downloads use npm; review planned project writes with `--dry-run`.

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and the [installation guide](docs/INSTALLATION.md).

## License

[MIT](LICENSE)
