# Compatibility

Mistrikit is distributed as the [`@mahinltd/mistrikit` npm package](https://www.npmjs.com/package/@mahinltd/mistrikit) and from the [official GitHub repository](https://github.com/mahinltd/mistrikit). See [INSTALLATION.md](INSTALLATION.md) for CLI commands.

The table below describes adapter file locations, not live certification of every tool release. Install only documented targets and check each tool's current official guidance.

Paths checked against public documentation in December 2026. Tools change, so recheck before each release.
"Checked" means the documented location, not a live test inside the tool.
The CI matrix uses the current hosted Windows, macOS, and Ubuntu runners; it does not separately certify every release of Windows 10/11 or Linux distribution.

| Tool | Project skills | Global skills | Project agents | Global agents |
| --- | --- | --- | --- | --- |
| Claude Code | `.claude/skills` | `~/.claude/skills` | `.claude/agents` | `~/.claude/agents` |
| Codex | `.agents/skills` | `~/.agents/skills` | `.codex/agents` (TOML) | `~/.codex/agents` |
| Gemini CLI | `.agents/skills` | `~/.agents/skills` | `.gemini/agents` | `~/.gemini/agents` |
| Antigravity | `.agents/skills` | `~/.gemini/config/skills` | not supported | not supported |
| Cursor | `.agents/skills` | `~/.agents/skills` | `.cursor/agents` | `~/.cursor/agents` |
| Copilot | `.agents/skills` | `~/.agents/skills` | `.github/agents` | not installed |

## Read-only agents

The architect, reviewer, and security auditor are restricted by configuration in Claude Code, Gemini CLI,
Cursor, and Copilot profiles. Codex restrictions are instruction-based; use Codex permission settings for enforcement.

## Notes

- Tools that read several folders (Cursor and Copilot also read `.claude`) may show an item twice.
  Install only the tools you use.
- Custom `CODEX_HOME` or `CLAUDE_CONFIG_DIR` locations are not detected.

## Sources

- https://code.claude.com/docs/en/skills
- https://code.claude.com/docs/en/sub-agents
- https://developers.openai.com/codex/skills
- https://developers.openai.com/codex/subagents
- https://geminicli.com/docs/cli/skills/
- https://geminicli.com/docs/core/subagents/
- https://antigravity.google/docs/skills
- https://docs.grok.com/build/agents-window/skills
- https://docs.grok.com/build/agents-window/customize-cursor
- https://docs.github.com/en/copilot/reference/custom-agents-configuration
- https://docs.github.com/en/copilot/reference/customization-cheat-sheet
