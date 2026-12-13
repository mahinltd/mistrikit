<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# Mistrikit — Universal AI Engineering Toolkit

**Craft better. Code smarter.** Mistrikit gives AI coding tools reusable engineering skills and specialist agent instructions, helping teams apply consistent workflows across projects.

**Published npm package:** [@mahinltd/mistrikit](https://www.npmjs.com/package/@mahinltd/mistrikit) · **Source:** [GitHub](https://github.com/mahinltd/mistrikit) · Check the latest published version with `npm view @mahinltd/mistrikit version`.

Configuration adapters target **Claude Code, Codex, Gemini CLI, Cursor, GitHub Copilot, and Antigravity** (skills only). Google AI Studio can use exported prompts. These are documented file-format integrations, not a claim that every tool version has been live-tested; see [compatibility](docs/COMPATIBILITY.md).

[বাংলায় পড়ুন](README.bn.md) · [Installation guide](docs/INSTALLATION.md) · [Compatibility](docs/COMPATIBILITY.md)

## Install

Requires Node.js 22 or newer. Install the published CLI globally:

```bash
npm install --global @mahinltd/mistrikit
mistrikit --help
```

Preview the planned files, then install for the AI tool you use:

```bash
mistrikit add --dry-run --agent claude
mistrikit add --agent claude
mistrikit verify
```

For a one-time run without a global install:

```bash
npx --yes @mahinltd/mistrikit add --agent claude
```

You can also install from the official GitHub repository:

```bash
npx github:mahinltd/mistrikit add --agent claude
```

Replace `claude` with one or more targets, such as `codex,gemini`, or use `--agent all`. Mistrikit writes skill and agent files into the selected project or profile; it does not install or run the AI application.

## What it includes

- **12 focused skills** for engineering, frontend, backend, security, testing, debugging, dependencies, accessibility, databases, DevOps, SVG icons, and motion.
- **7 specialist agents** for architecture, building, review, security, debugging, design, and test engineering.
- A zero-dependency CLI with project/global install, dry-run, verification, update, and safe removal.

For tools without skill folders, such as Google AI Studio, export a prompt:

```bash
mistrikit export > mistrikit-prompt.md
```

## Safe by design

The CLI has no runtime dependencies, install scripts, telemetry, or network calls. It keeps files that differ from its own, backs up edited files before `--force` replacement, and removes only unchanged files it tracks. Package downloads use npm or GitHub; review planned project writes with `--dry-run`.

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and the [installation guide](docs/INSTALLATION.md).

## License

[MIT](LICENSE)
