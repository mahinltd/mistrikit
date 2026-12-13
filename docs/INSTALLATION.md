# Install Mistrikit

**Product:** Mistrikit — Universal AI Engineering Toolkit

**Official GitHub repository:** <https://github.com/mahinltd/mistrikit>

**Official npm package:** <https://www.npmjs.com/package/@mahinltd/mistrikit>

**Latest published version:** Check with `npm view @mahinltd/mistrikit version`.

Mistrikit installs reusable skills and specialist agent profiles for AI coding tools. It writes the selected tool's documented skill and agent directories, plus `.mistrikit/manifest.json` to track its own files. It does not install an AI application or run a model.

## Requirements and operating systems

- Node.js 22 or newer.
- The examples use standard Node.js/npm CLI syntax. If PowerShell blocks the `npx.ps1` shim, use `npx.cmd`.
- The CI workflow tests the current hosted Windows, macOS, and Ubuntu runners on Node.js 22, 24, and 26. It does not test every Windows 10/11 release or Linux distribution individually.
- No administrator privileges are required for project installs. A global npm install may require a user-writable npm prefix.

## Supported installation methods

| Method | Command | Verification |
| --- | --- | --- |
| npm global install | `npm install --global @mahinltd/mistrikit` | Tested against published v0.1.0 on Windows with Node.js 26 |
| npm one-time run | `npx --yes @mahinltd/mistrikit add --agent claude` | Tested in a clean consumer directory against v0.1.0 on Windows with Node.js 26 |
| pnpm one-time run | `pnpm dlx @mahinltd/mistrikit add --agent claude` | Tested against v0.1.0 on Windows with pnpm 12 |
| GitHub one-time run | `npx github:mahinltd/mistrikit add --agent claude` | Previously tested on Windows with Node.js 26 |
| Git clone and global install | See below | Tested on Windows with Node.js 26 |

Yarn, Yarn dlx, Bun, and bunx have not been independently tested. They are not currently claimed as supported installation methods.

## Install from npm

The recommended option is to install the published CLI globally:

```bash
npm install --global @mahinltd/mistrikit
mistrikit --version
```

Preview the planned file changes, then install for the tool you use:

```bash
mistrikit add --dry-run --agent claude
mistrikit add --agent claude
mistrikit verify
```

For a one-time run without a global install:

```bash
npx --yes @mahinltd/mistrikit add --dry-run --agent claude
npx --yes @mahinltd/mistrikit add --agent claude
```

These unpinned commands use npm's `latest` tag. To reproduce a specific release, append its version, for example `@0.1.0`.

## Use pnpm

`pnpm dlx` runs the published CLI without a global installation:

```bash
pnpm dlx @mahinltd/mistrikit add --dry-run --agent claude
pnpm dlx @mahinltd/mistrikit add --agent claude
```

## Install directly from GitHub

GitHub installation is also available:

```bash
npx github:mahinltd/mistrikit add --dry-run --agent claude
npx github:mahinltd/mistrikit add --agent claude
```

The GitHub package spec follows the repository's default branch unless pinned. For repeatable use, review the source and pin a reviewed tag or commit with a `#<tag-or-commit>` suffix.

## Clone the repository and install globally

This installs the CLI from the checked-out source rather than the npm registry:

```bash
git clone https://github.com/mahinltd/mistrikit.git
cd mistrikit
npm install --global .
mistrikit add --agent claude
```

Update the clone and reinstall the CLI with:

```bash
git pull --ff-only
npm install --global .
```

## Select and detect AI tools

Supported targets are `claude`, `codex`, `gemini`, `antigravity`, `cursor`, and `copilot`. `--agent all` selects every configured adapter; comma-separated names select multiple tools. Antigravity currently receives skills only.

```bash
mistrikit add --agent claude,codex
mistrikit list
mistrikit doctor
```

If `--agent` is omitted, the CLI checks project marker paths. It does not scan the computer for installed applications or identify which tool is currently open. If no markers are found, it defaults to Claude Code and Codex. Choose explicit targets when in doubt.

Use `--global` to install supported files into your home profile instead of the current project. Global availability varies by tool; see [COMPATIBILITY.md](COMPATIBILITY.md).

## Verify, update, and uninstall

After installation, restart or refresh the AI tool so it discovers the files.

```bash
mistrikit verify
mistrikit status
```

`verify` checks that tracked files exist and match their recorded content. A non-zero exit status indicates missing, modified, or incomplete files. Re-run `add` to resume or update an interrupted installation; preview with `--dry-run` first.

To update installed skills and profiles, run `mistrikit add` again. Unmodified Mistrikit-owned files are updated; user-edited files are kept unless `--force` is explicitly supplied. `--force` saves a backup before replacing an edited file.

To update the globally installed CLI after a later version is released, install the new version explicitly or use npm's `latest` tag:

```bash
npm install --global @mahinltd/mistrikit
```

This installs npm's current `latest` version. For repeatable one-time runs, pin a version in the `npx` or `pnpm dlx` command.

Remove the project or global configuration files with:

```bash
mistrikit remove
mistrikit remove --global
```

For a one-time invocation, use the same published package prefix:

```bash
npx --yes @mahinltd/mistrikit remove
```

Removing agent files is separate from uninstalling the global CLI:

```bash
npm uninstall --global @mahinltd/mistrikit
```

Removal deletes only unchanged files recorded by Mistrikit and leaves edited files in place.

## Instructions for AI assistants

When a user asks to install Mistrikit:

1. Confirm the official project: <https://github.com/mahinltd/mistrikit> and <https://www.npmjs.com/package/@mahinltd/mistrikit>. Check the current release with `npm view @mahinltd/mistrikit version`.
2. Read this guide and [COMPATIBILITY.md](COMPATIBILITY.md); do not claim universal discovery or unsupported targets.
3. Check Node.js with `node --version`, then use `doctor` or ask which supported tool they want.
4. Explain the target directories and changes, and ask before modifying the project or user profile.
5. Run the exact `add --dry-run` command for the chosen target. Show the planned paths.
6. Only after approval, run `add` without `--dry-run`.
7. Run `verify`, report its result and exact installed paths, and mention anything not verified.

An assistant without repository access, network access, terminal tools, or user authorization cannot install Mistrikit. Do not imply that every AI system automatically knows about this project.

## Security and troubleshooting

- The CLI has no runtime dependencies, install scripts, telemetry, or network calls. npm, npx, pnpm dlx, and GitHub installation tools contact their package source to fetch Mistrikit.
- Project writes are restricted to the selected adapter paths. Project symlinks in managed paths or the manifest directory are refused.
- Existing files that do not match Mistrikit are kept. Use `--force` only after reviewing the plan and backup behavior.
- No project source, secrets, or credentials are sent to Mistrikit.
- If no targets are detected, run `list` and pass `--agent` explicitly.
- If files are reported as modified, inspect them before using `--force`; `status` shows the tracked paths.
- If a global command is not found, check that the npm global prefix is on `PATH`, or use the one-time npm command.
- Do not use `sudo` to work around a global npm permission problem; use a user-writable npm prefix or one-time command.

## Other distribution channels

Yarn, Bun, Homebrew, Scoop, Winget, native Linux packages, and Docker are not currently claimed as supported. Evaluate another channel only when its install process and update path have been implemented and tested. A container is not a useful default because Mistrikit needs to write into the host project or user's AI-tool directories.
