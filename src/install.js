import { createHash } from "node:crypto";
import { lstat, mkdir, readFile, rm, rmdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { loadAgents, loadSkills, renderAgent } from "./content.js";
import { targets } from "./targets.js";

const hash = (text) => createHash("sha256").update(text.replaceAll("\r\n", "\n")).digest("hex");
const manifestPath = (base) => path.join(base, ".mistrikit", "manifest.json");

// Only files matching these may ever be written or removed, even if the manifest was tampered with.
const allowed = Object.values(targets)
  .flatMap((t) => [t.skills, t.agents].flatMap((kind) => Object.values(kind ?? {})))
  .map((dir) => `${dir}/`);

export const isManagedPath = (file) =>
  !file.includes("..") &&
  !file.includes("\\") &&
  allowed.some((dir) => file.startsWith(`${dir}mistrikit-`));

async function readOptional(file) {
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

/** Inside a project, a symlink could redirect a write elsewhere, so refuse it. */
async function assertNoSymlink(base, file) {
  let current = base;
  for (const part of file.split("/")) {
    current = path.join(current, part);
    try {
      if ((await lstat(current)).isSymbolicLink()) throw new Error(`Refusing to follow symlink: ${current}`);
    } catch (error) {
      if (error.code === "ENOENT") return;
      throw error;
    }
  }
}

export async function readManifest(base) {
  const text = await readOptional(manifestPath(base));
  return text ? JSON.parse(text) : { files: {} };
}

async function saveManifest(base, manifest) {
  await mkdir(path.dirname(manifestPath(base)), { recursive: true });
  await writeFile(manifestPath(base), `${JSON.stringify(manifest, null, 2)}\n`);
}

async function wantedFiles(tools, scope, skillNames) {
  const skills = await loadSkills();
  const unknown = skillNames?.filter((name) => !skills.some((s) => s.name === name));
  if (unknown?.length) throw new Error(`Unknown skill: ${unknown.join(", ")}`);

  const agents = await loadAgents();
  const files = new Map();
  for (const tool of tools) {
    const { skills: skillDir, agents: agentDir } = targets[tool];
    for (const skill of skills) {
      if (skillNames && !skillNames.includes(skill.name)) continue;
      files.set(`${skillDir[scope]}/${skill.name}/SKILL.md`, skill.text);
    }
    // Agents rely on the skills, so a hand-picked skill list installs skills only.
    if (skillNames || !agentDir?.[scope]) continue;
    for (const agent of agents) {
      const { file, text } = renderAgent(tool, agent);
      files.set(`${agentDir[scope]}/${file}`, text);
    }
  }
  return files;
}

export async function install({ base, scope, tools, skillNames, dryRun = false, force = false }) {
  const manifest = await readManifest(base);
  const plan = [];

  for (const [file, text] of await wantedFiles(tools, scope, skillNames)) {
    if (scope === "project") await assertNoSymlink(base, file);
    const current = await readOptional(path.join(base, file));
    let action = "create";
    if (current !== null) {
      if (hash(current) === hash(text)) action = "same";
      else if (manifest.files[file] === hash(current)) action = "update";
      else action = force ? "replace" : "keep";
    }
    plan.push({ file, text, action });
  }

  if (dryRun) return plan;

  for (const { file, text, action } of plan) {
    if (action === "keep") continue;
    const destination = path.join(base, file);
    if (action !== "same") {
      await mkdir(path.dirname(destination), { recursive: true });
      if (action === "replace") {
        // "wx" never overwrites an earlier backup.
        await writeFile(`${destination}.${Date.now()}.bak`, await readFile(destination), { flag: "wx" });
      }
      await writeFile(destination, text);
    }
    manifest.files[file] = hash(text);
  }
  await saveManifest(base, manifest);
  return plan;
}

export async function uninstall({ base, scope, dryRun = false }) {
  const manifest = await readManifest(base);
  const plan = [];

  for (const [file, installed] of Object.entries(manifest.files)) {
    if (!isManagedPath(file)) throw new Error(`Unsafe path in manifest: ${file}`);
    if (scope === "project") await assertNoSymlink(base, file);
    const current = await readOptional(path.join(base, file));
    const action = current === null ? "gone" : hash(current) === installed ? "remove" : "keep";
    plan.push({ file, action });
  }

  if (dryRun) return plan;

  for (const { file, action } of plan) {
    if (action === "keep") continue;
    if (action === "remove") await rm(path.join(base, file));
    delete manifest.files[file];
    // Tidy up folders that are now empty; rmdir fails safely on non-empty ones.
    for (let dir = path.dirname(file); dir !== "."; dir = path.dirname(dir)) {
      await rmdir(path.join(base, dir)).catch(() => {});
    }
  }

  if (Object.keys(manifest.files).length) await saveManifest(base, manifest);
  else {
    await rm(manifestPath(base), { force: true });
    await rmdir(path.dirname(manifestPath(base))).catch(() => {});
  }
  return plan;
}
