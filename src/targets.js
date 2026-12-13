// Where each tool reads skills and agents. Sources and limits: docs/COMPATIBILITY.md
const shared = { project: ".agents/skills", global: ".agents/skills" };

export const targets = {
  claude: {
    label: "Claude Code",
    skills: { project: ".claude/skills", global: ".claude/skills" },
    agents: { project: ".claude/agents", global: ".claude/agents" },
    detect: [".claude", "CLAUDE.md"],
  },
  codex: {
    label: "Codex",
    skills: shared,
    agents: { project: ".codex/agents", global: ".codex/agents" },
    detect: [".codex", ".agents"],
  },
  gemini: {
    label: "Gemini CLI",
    skills: shared,
    agents: { project: ".gemini/agents", global: ".gemini/agents" },
    detect: [".gemini", "GEMINI.md"],
  },
  antigravity: {
    label: "Antigravity",
    skills: { project: ".agents/skills", global: ".gemini/config/skills" },
    detect: [".agent"],
  },
  cursor: {
    label: "Cursor",
    skills: shared,
    agents: { project: ".cursor/agents", global: ".cursor/agents" },
    detect: [".cursor"],
  },
  copilot: {
    label: "GitHub Copilot",
    skills: shared,
    agents: { project: ".github/agents" },
    detect: [".github/copilot-instructions.md", ".github/agents"],
  },
};
