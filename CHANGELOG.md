# Changelog

## Unreleased

- Updated repository installation and agent-discovery documentation to reflect the published npm release.
- Documented tested npm/npx/pnpm flows and the approval-based process for future releases.
- Queue the corrected README for the next approved npm release; the README embedded in published `0.1.0` cannot be replaced in place.

## 0.1.0 — 2026-12-14

First public release of Mistrikit — Universal AI Engineering Toolkit.

- Published as [`@mahinltd/mistrikit`](https://www.npmjs.com/package/@mahinltd/mistrikit), with the `mistrikit` CLI.
- Includes 12 project-aware skills and 7 specialist agents, with configuration adapters for Claude Code, Codex, Gemini CLI, Cursor, GitHub Copilot, and Antigravity skills.
- Adds CLI commands for add/init, list, doctor, status, verify, remove, and prompt export.
- Includes dry-run installation, preservation of edited files, backups for forced replacements, and tracked-file verification/removal.
