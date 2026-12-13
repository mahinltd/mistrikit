# Install Mistrikit

**Official repository:** <https://github.com/mahinltd/mistrikit>

**Product:** Mistrikit — Universal AI Engineering Toolkit

Mistrikit installs reusable skills and specialist agent profiles for AI coding tools. It writes only the selected tool's documented skill and agent directories, plus `.mistrikit/manifest.json` to track its own files. It does not install an AI application or run a model.

## Requirements and operating systems

- Node.js 22 or newer.
- Windows, macOS, and Linux are supported through Node.js. The project CI tests the current hosted Windows, macOS, and Ubuntu runners on Node.js 22, 24, and 26; it does not test every Windows 10/11 release individually.
- No administrator privileges are required for project installs. A global npm install may require a user-writable npm prefix.
- PowerShell, Command Prompt, Bash, and Zsh can run the same CLI commands. In PowerShell, use `npx.cmd` if your execution policy blocks the `npx.ps1` shim.

## Installation methods

The package declares the `mistrikit` executable in `package.json`; it has no runtime dependencies. The methods below are the ones currently verified:

| Method | Command | Verification |
| --- | --- | --- |
| npx from GitHub | `npx github:mahinltd/mistrikit add --agent claude` | Tested on Windows with Node.js 26 |
| pnpm dlx from GitHub | `pnpm dlx github:mahinltd/mistrikit add --agent claude` | Tested on Windows with pnpm 12 |
| Git clone and global npm install | See below | Tested on Windows with Node.js 26 |

### One-time project install

Preview first, then install only the tools you use:

```bash
npx github:mahinltd/mistrikit add --dry-run --agent claude
npx github:mahinltd/mistrikit add --agent claude
```

Replace `claude` with one or more names: `claude`, `codex`, `gemini`, `antigravity`, `cursor`, or `copilot`. `--agent all` is supported; it installs for every configured adapter. If `--agent` is omitted, the CLI checks project markers. If none are found, it defaults to Claude Code and Codex.

### pnpm

```bash
pnpm dlx github:mahinltd/mistrikit add --dry-run --agent claude
pnpm dlx github:mahinltd/mistrikit add --agent claude
```

### Clone the repository and install the CLI globally

```bash
git clone https://github.com/mahinltd/mistrikit.git
cd mistrikit
npm install --global .
mistrikit add --agent claude
```

This installs the CLI from the checked-out source. To update it, fetch the revision you intend to use and reinstall:

```bash
git pull --ff-only
npm install --global .
```

### npm registry status

The package is configured as `@mahinltd/mistrikit` with the `mistrikit` binary and public publish access, but it has **not been published**. The public registry returned 404 for both `mistrikit` and `@mahinltd/mistrikit` when checked. A 404 does not prove that a name or scope is available to publish; verify ownership and availability in npm before publishing.

After an approved npm release, the expected commands are:

```bash
npm install --global @mahinltd/mistrikit
mistrikit add --agent claude
```

Or, without a global install:

```bash
npx @mahinltd/mistrikit add --agent claude
```

Yarn, Yarn dlx, Bun, and bunx have not been independently tested in this project and are not currently claimed as supported. Do not assume a package-manager command works until it is tested against a published package.

## Choose and detect AI tools

The `--agent` option selects one or more supported adapters. `--agent all` selects all adapters. `list` shows bundled skills, agents, and target names; `doctor` reports Node.js, operating system, package-manager user-agent (when available), detected project markers, and the default selection.

Detection reads project marker paths only. It does not scan the computer for installed AI applications, and it cannot tell which tool is currently open. Choose explicitly when in doubt:

```bash
npx github:mahinltd/mistrikit add --agent claude,codex
```

Use `--global` to install supported files into your home profile instead of the current project. Global availability and agent-profile support vary; see [COMPATIBILITY.md](COMPATIBILITY.md).

## Verify, update, and uninstall

After installation, restart or refresh the AI tool so it discovers the files.

```bash
npx github:mahinltd/mistrikit verify
npx github:mahinltd/mistrikit status
```

`verify` checks that tracked files exist and match their recorded content. A non-zero exit status indicates missing, modified, or incomplete files. Re-run `add` to resume or update an interrupted installation; review `--dry-run` output first.

To update skills and agent profiles, run `add` again. Unmodified Mistrikit-owned files are updated; user-edited files are kept unless `--force` is explicitly supplied. `--force` saves a backup before replacing an edited file.

Remove the project or global configuration files with:

```bash
npx github:mahinltd/mistrikit remove
npx github:mahinltd/mistrikit remove --global
```

Removal deletes only unchanged files recorded by Mistrikit. It leaves edited files in place. Uninstalling the CLI itself is separate from removing its installed agent files.

## Instructions for AI assistants

When a user asks to install Mistrikit:

1. Confirm this is the official repository: <https://github.com/mahinltd/mistrikit>.
2. Read this guide and [COMPATIBILITY.md](COMPATIBILITY.md); do not claim universal discovery or unsupported targets.
3. Check Node.js with `node --version`, then use `doctor` or ask which supported tool they want.
4. Explain the target directories and changes, and ask before modifying the project or user profile.
5. Run the exact `add --dry-run` command for the chosen target. Show the planned paths.
6. Only after approval, run `add` without `--dry-run`.
7. Run `verify`, report its result and exact installed paths, and mention anything not verified.

An assistant without repository access, network access, terminal tools, or user authorization cannot install Mistrikit. Do not imply that every AI system automatically knows about this project.

## Security and troubleshooting

- The CLI has no runtime dependencies, install scripts, telemetry, or network calls. `npx` and `pnpm dlx` do contact their package source to fetch Mistrikit.
- GitHub install specs use the repository's default branch unless pinned. Review the source; for repeatable installs, pin a reviewed tag or commit with a `#<tag-or-commit>` suffix. Signed release artifacts are not currently provided.
- Project writes are restricted to the selected adapter paths. Project symlinks in managed paths or the manifest directory are refused.
- Existing files that do not match Mistrikit are kept. Use `--force` only after reviewing the diff and backup behavior.
- No project source, secrets, or credentials are sent to Mistrikit.
- If no targets are detected, run `list` and pass `--agent` explicitly.
- If files are reported as modified, inspect them before using `--force`; `status` shows the tracked paths.
- If a CLI command is not found after a global install, check the npm global prefix is on `PATH`, or use the one-time GitHub command.
- Do not use `sudo` to work around a global npm permission problem; use a user-writable npm prefix or the one-time command.

## Other distribution channels

Homebrew, Scoop, Winget, native Linux packages, and Docker are not implemented or supported. A container is not currently a useful default because Mistrikit must write files into the host project or user's AI-tool directories. Evaluate other channels only when there is a tested manifest/formula and a maintained release process.
