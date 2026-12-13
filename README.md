<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# Mistrikit

**Craft better. Code smarter.** A free, open-source toolkit of practical skills and specialist agents for AI coding tools.

[বাংলায় পড়ুন](README.bn.md)

Mistrikit helps you share reusable instructions across your coding tools. Its zero-dependency CLI installs tool-ready skill and agent files into your project or user profile.

## Quick start

**Requirements:** Node.js 22 or newer.

Mistrikit is currently available from GitHub:

```bash
# Preview the files first; this does not write anything
npx github:mahinltd/mistrikit add --dry-run

# Install for the tools you use
npx github:mahinltd/mistrikit add --agent claude,codex
```

Replace `claude,codex` with the tool names you use. If you omit `--agent`, Mistrikit detects tools from project markers; if it finds none, it defaults to Claude Code and Codex.

To keep the CLI available on your machine, install the current GitHub version globally:

```bash
npm install -g github:mahinltd/mistrikit
mistrikit add
```

> **npm:** The package is prepared as `@mahinltd/mistrikit`, but is not published to npm yet. After publication, install it in a project with `npm install --save-dev @mahinltd/mistrikit` and run `npx mistrikit add`. You can also install it globally with `npm install -g @mahinltd/mistrikit`, or run it once with `npx @mahinltd/mistrikit add`.

## What gets installed?

Mistrikit copies:

- **9 skills**: focused, reusable guidance for engineering, frontend, backend, security, testing, debugging, dependencies, SVG icons, and motion.
- **6 specialist agents**: architect, builder, reviewer, security auditor, debugger, and designer.

Skills use the open Agent Skills format. Agents are converted to the format each supported tool expects. The tool reads these files when you start or refresh a session; Mistrikit does not run an AI model for you.

| Tool | `--agent` name | Skills | Agents |
| --- | --- | --- | --- |
| Claude Code | `claude` | Yes | Yes |
| Codex | `codex` | Yes | Yes |
| Gemini CLI | `gemini` | Yes | Yes |
| Antigravity | `antigravity` | Yes | No |
| Cursor | `cursor` | Yes | Yes |
| GitHub Copilot | `copilot` | Yes | Project only |

See [compatibility details and file locations](docs/COMPATIBILITY.md). For Google AI Studio and other chat tools without skill folders, use `export` below.

## CLI commands

The examples use the GitHub version until the npm package is published. Add options after `add` as needed.

| Command | What it does |
| --- | --- |
| `npx github:mahinltd/mistrikit add --dry-run` | Preview planned changes without writing files |
| `npx github:mahinltd/mistrikit add --agent claude,codex` | Install for selected tools |
| `npx github:mahinltd/mistrikit add --global --agent claude` | Install into your home profile for use across projects |
| `npx github:mahinltd/mistrikit add --skill mistrikit-security` | Install one skill only (no agents) |
| `npx github:mahinltd/mistrikit list` | List included skills, agents, and tool names |
| `npx github:mahinltd/mistrikit status` | Show files tracked by the Mistrikit install |
| `npx github:mahinltd/mistrikit remove` | Remove unchanged files from the project install |
| `npx github:mahinltd/mistrikit export > mistrikit-prompt.md` | Combine skills into a prompt for tools such as Google AI Studio |

Use `remove --global` to remove a global install. `--skill` accepts comma-separated skill names. Run `mistrikit --help` for the full options after installing the CLI globally.

## Safe by design

- Mistrikit has no runtime dependencies, install scripts, telemetry, or network calls in its CLI. `npx` needs a connection to fetch Mistrikit from GitHub.
- Files that differ from Mistrikit are kept. Use `--force` only if you intend to replace them; a backup is saved first.
- `remove` deletes only unchanged files recorded by Mistrikit.
- Your `AGENTS.md`, `CLAUDE.md`, settings, and other unrelated files are not edited.
- Project installs are recorded in `.mistrikit/manifest.json` so later updates and removal can identify Mistrikit's files.

Restart or refresh your coding tool after installing so it discovers the new files. Review agent output as you would any AI-generated work; skills are guidance, not a guarantee.

## Skills and agents

| Skill | Focus |
| --- | --- |
| `mistrikit-engineer` | Careful, small, verified engineering changes |
| `mistrikit-frontend` | Responsive, accessible interface design |
| `mistrikit-backend` | APIs, databases, and background jobs |
| `mistrikit-security` | Defensive security practices |
| `mistrikit-testing` | Focused tests and reliable verification |
| `mistrikit-debugging` | Reproducing issues and fixing root causes |
| `mistrikit-dependencies` | Choosing current, maintained packages |
| `mistrikit-svg-icons` | Accessible, hand-drawn SVG icons |
| `mistrikit-motion` | Purposeful, accessible motion |

Agents: `mistrikit-architect`, `mistrikit-builder`, `mistrikit-reviewer`, `mistrikit-security-auditor`, `mistrikit-debugger`, and `mistrikit-designer`.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before making a change. Please report security concerns using [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)

[GitHub repository](https://github.com/mahinltd/mistrikit)
