import { readdir, readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);

export function parse(text) {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text.replaceAll("\r\n", "\n"));
  if (!match) throw new Error("Missing frontmatter");
  const meta = Object.fromEntries(
    match[1].split("\n").map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
  return { meta, body: match[2].trim() };
}

async function load(relative) {
  const text = (await readFile(new URL(relative, root), "utf8")).replaceAll("\r\n", "\n");
  return { ...parse(text), text };
}

export async function loadSkills() {
  const names = (await readdir(new URL("skills/", root))).sort();
  return Promise.all(names.map(async (name) => ({ name, ...(await load(`skills/${name}/SKILL.md`)) })));
}

export async function loadAgents() {
  const files = (await readdir(new URL("agents/", root))).filter((f) => f.endsWith(".md")).sort();
  return Promise.all(files.map(async (f) => ({ name: f.slice(0, -3), ...(await load(`agents/${f}`)) })));
}

/** Convert one neutral agent definition into the file a given tool expects. */
export function renderAgent(tool, { name, meta, body }) {
  // JSON string escaping is also valid TOML and YAML.
  const q = JSON.stringify;
  if (tool === "codex") {
    return {
      file: `${name}.toml`,
      text: `name = ${q(name)}\ndescription = ${q(meta.description)}\ndeveloper_instructions = ${q(body)}\n`,
    };
  }
  const header = [`name: ${name}`, `description: ${q(meta.description)}`];
  if (meta.readonly === "true") {
    if (tool === "claude") header.push("tools: Read, Grep, Glob");
    if (tool === "gemini") header.push("tools:", "  - read_file", "  - grep_search");
    if (tool === "cursor") header.push("readonly: true");
    if (tool === "copilot") header.push("tools:", "  - read", "  - search");
  }
  return { file: `${name}.md`, text: `---\n${header.join("\n")}\n---\n\n${body}\n` };
}
