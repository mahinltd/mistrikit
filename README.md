<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# Mistrikit

**Craft better. Code smarter.** Skills and agents that help AI coding tools write short, current, secure, well-designed code.

[বাংলায় পড়ুন](README.bn.md)

> Early release (0.1.0). The installer is tested; how much the skills improve a given tool still needs real-project trials.

## Install

Needs Node.js 22 or newer. Run inside your project.

Install it in your project, then run the CLI:

```bash
npm install @mahinltd/mistrikit
npx mistrikit add
```

Or run it once without adding it to your project:

```bash
npx @mahinltd/mistrikit add
npx github:mahinltd/mistrikit add
```

```bash
npx mistrikit add --dry-run              # preview
npx mistrikit add --agent claude,codex   # choose tools
npx mistrikit add --global               # all your projects
npx mistrikit status
npx mistrikit remove
```

Install the command globally with `npm install -g @mahinltd/mistrikit`.
Without `--agent`, Mistrikit detects the tools your folder uses, and falls back to Claude Code and Codex.

## Supported tools

| Tool | `--agent` | Skills | Agents |
| --- | --- | --- | --- |
| Claude Code | `claude` | yes | yes |
| Codex | `codex` | yes | yes |
| Gemini CLI | `gemini` | yes | yes |
| Antigravity | `antigravity` | yes | no |
| Cursor | `cursor` | yes | yes |
| GitHub Copilot | `copilot` | yes | project only |

For Google AI Studio and other chat tools, paste the exported text as instructions:

```bash
npx mistrikit export > mistrikit-prompt.md
```

For cloud sessions (Codex cloud, Claude Code on the web), run `add` in the project and commit the files.
Details and sources are in [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).

## Skills

| Skill | Use |
| --- | --- |
| `mistrikit-engineer` | Core rules for short readable code, safe changes, and honest reports |
| `mistrikit-frontend` | Design system and responsive, accessible UI |
| `mistrikit-svg-icons` | Hand-drawn SVG icons |
| `mistrikit-motion` | Purposeful animation |
| `mistrikit-security` | Defensive security |
| `mistrikit-dependencies` | Current, verified packages |
| `mistrikit-testing` | Tests and verification |
| `mistrikit-debugging` | Root-cause fixes |
| `mistrikit-backend` | APIs and databases |

## Agents

`mistrikit-architect`, `mistrikit-builder`, `mistrikit-reviewer`, `mistrikit-security-auditor`,
`mistrikit-debugger`, `mistrikit-designer`.

## Safety

- No dependencies, install scripts, telemetry, or network requests in the CLI.
- Files that differ from ours are kept. `--force` backs them up first.
- `remove` deletes only unchanged files that Mistrikit installed.
- Your `AGENTS.md`, `CLAUDE.md`, and settings files are never edited.

Skills are guidance to a model, not a guarantee. Review what your agent produces.

## License

[MIT](LICENSE)

[GitHub](https://github.com/mahinltd/mistrikit) · [npm](https://www.npmjs.com/package/@mahinltd/mistrikit)
