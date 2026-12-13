import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { loadAgents, loadSkills, parse, renderAgent } from "../src/content.js";
import { install, isManagedPath, uninstall } from "../src/install.js";

const run = promisify(execFile);
const cli = fileURLToPath(new URL("../bin/mistrikit.js", import.meta.url));

async function sandbox(t) {
  const base = await mkdtemp(path.join(os.tmpdir(), "mistrikit-"));
  t.after(() => rm(base, { recursive: true, force: true }));
  return base;
}
const options = (base, extra) => ({ base, scope: "project", tools: ["claude", "codex"], ...extra });
const skill = ".claude/skills/mistrikit-engineer/SKILL.md";

test("every skill and agent has valid frontmatter", async () => {
  for (const item of [...(await loadSkills()), ...(await loadAgents())]) {
    assert.equal(item.meta.name, item.name);
    assert.match(item.name, /^mistrikit-[a-z-]+$/);
    assert.ok(item.meta.description.length > 40 && item.meta.description.length <= 1024, item.name);
    // An unquoted ": " would break strict YAML parsers.
    assert.ok(!item.meta.description.includes(": "), item.name);
  }
});

test("installs skills and agents in each tool's folder", async (t) => {
  const base = await sandbox(t);
  await install(options(base));
  await readFile(path.join(base, skill));
  await readFile(path.join(base, ".agents/skills/mistrikit-security/SKILL.md"));
  await readFile(path.join(base, ".claude/agents/mistrikit-reviewer.md"));
  await readFile(path.join(base, ".codex/agents/mistrikit-reviewer.toml"));
});

test("running twice changes nothing", async (t) => {
  const base = await sandbox(t);
  await install(options(base));
  assert.ok((await install(options(base))).every((p) => p.action === "same"));
});

test("dry run writes nothing", async (t) => {
  const base = await sandbox(t);
  await install(options(base, { dryRun: true }));
  assert.deepEqual(await readdir(base), []);
});

test("keeps user edits, and --force saves a backup", async (t) => {
  const base = await sandbox(t);
  await install(options(base));
  await writeFile(path.join(base, skill), "mine");
  await install(options(base));
  assert.equal(await readFile(path.join(base, skill), "utf8"), "mine");
  await install(options(base, { force: true }));
  const names = await readdir(path.dirname(path.join(base, skill)));
  const backup = names.find((n) => n.endsWith(".bak"));
  assert.equal(await readFile(path.join(base, path.dirname(skill), backup), "utf8"), "mine");
});

test("remove deletes only untouched files", async (t) => {
  const base = await sandbox(t);
  await install(options(base));
  await writeFile(path.join(base, skill), "mine");
  await uninstall({ base, scope: "project" });
  assert.equal(await readFile(path.join(base, skill), "utf8"), "mine");
  await assert.rejects(readFile(path.join(base, ".codex/agents/mistrikit-reviewer.toml")));
});

test("remove refuses tampered manifest paths", async (t) => {
  const base = await sandbox(t);
  await mkdir(path.join(base, ".mistrikit"));
  await writeFile(path.join(base, ".mistrikit/manifest.json"), '{"files":{"../victim":"x"}}');
  await assert.rejects(uninstall({ base, scope: "project" }), /Unsafe path/);
  assert.equal(isManagedPath("src/index.js"), false);
});

test("refuses to write through a symlink in a project", async (t) => {
  const base = await sandbox(t);
  const outside = await sandbox(t);
  // "junction" works on Windows without administrator rights and is ignored elsewhere.
  await symlink(outside, path.join(base, ".claude"), "junction");
  await assert.rejects(install(options(base)), /symlink/);
  assert.deepEqual(await readdir(outside), []);
});

test("global scope uses global folders", async (t) => {
  const base = await sandbox(t);
  await install({ base, scope: "global", tools: ["antigravity"] });
  await readFile(path.join(base, ".gemini/config/skills/mistrikit-engineer/SKILL.md"));
});

test("--skill installs only that skill", async (t) => {
  const base = await sandbox(t);
  const plan = await install(options(base, { skillNames: ["mistrikit-testing"] }));
  assert.equal(plan.length, 2);
  await assert.rejects(install(options(base, { skillNames: ["nope"] })), /Unknown skill/);
});

test("read-only agents get each tool's restriction", async () => {
  const reviewer = (await loadAgents()).find((a) => a.name === "mistrikit-reviewer");
  assert.match(renderAgent("claude", reviewer).text, /tools: Read, Grep, Glob/);
  assert.match(renderAgent("cursor", reviewer).text, /readonly: true/);
  assert.match(renderAgent("copilot", reviewer).text, /tools:\n  - read\n  - search/);
  assert.match(renderAgent("codex", reviewer).text, /^developer_instructions = ".+"$/m);
});

test("parses Windows line endings", () => {
  assert.equal(parse("---\r\nname: a\r\n---\r\nbody").meta.name, "a");
});

test("CLI runs, and fails clearly on bad input", async (t) => {
  const cwd = await sandbox(t);
  const { stdout } = await run(process.execPath, [cli, "add", "-a", "all"], { cwd });
  assert.match(stdout, /Done/);
  await assert.rejects(run(process.execPath, [cli, "add", "-a", "toString"], { cwd }), /Unknown agent/);
  await assert.rejects(run(process.execPath, [cli, "remove", "-a", "claude"], { cwd }), /whole install/);
  const exported = await run(process.execPath, [cli, "export", "-s", "mistrikit-engineer"], { cwd });
  assert.match(exported.stdout, /# Mistrikit Engineer/);
});
