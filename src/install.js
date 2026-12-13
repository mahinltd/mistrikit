import { createHash, randomUUID } from "node:crypto";
import { lstat, mkdir, readFile, rename, rm, rmdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { loadAgents, loadSkills, renderAgent } from "./content.js";
import { targets } from "./targets.js";

const hash = (text) => createHash("sha256").update(text.replaceAll("\r\n", "\n")).digest("hex");
const manifestPath = (base) => path.join(base, ".mistrikit", "manifest.json");
const manifestRelative = ".mistrikit/manifest.json";
const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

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

async function writeAtomic(file, text) {
  const temporary = path.join(path.dirname(file), `.mistrikit-${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, text, { flag: "wx" });
    await rename(temporary, file);
  } finally {
    await rm(temporary, { force: true });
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

export async function readManifest(base, scope = "project") {
  if (scope === "project") await assertNoSymlink(base, manifestRelative);
  const text = await readOptional(manifestPath(base));
  if (!text) return { files: {}, pending: {} };

  const manifest = JSON.parse(text);
  if (!isRecord(manifest) || !isRecord(manifest.files) || (manifest.pending !== undefined && !isRecord(manifest.pending))) {
    throw new Error("Invalid Mistrikit manifest.");
  }
  for (const [file, value] of Object.entries(manifest.files)) {
    if (typeof value !== "string") throw new Error(`Invalid Mistrikit manifest entry: ${file}`);
  }
  const pending = manifest.pending ?? {};
  for (const [file, value] of Object.entries(pending)) {
    if (!isRecord(value) || typeof value.hash !== "string" ||
      !(value.previousHash === null || typeof value.previousHash === "string")) {
      throw new Error(`Invalid pending Mistrikit manifest entry: ${file}`);
    }
  }
  return { ...manifest, files: manifest.files, pending };
}

async function saveManifest(base, manifest, scope) {
  if (scope === "project") await assertNoSymlink(base, manifestRelative);
  const file = manifestPath(base);
  await mkdir(path.dirname(file), { recursive: true });
  await writeAtomic(file, `${JSON.stringify(manifest, null, 2)}\n`);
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
  const manifest = await readManifest(base, scope);
  const plan = [];

  for (const [file, text] of await wantedFiles(tools, scope, skillNames)) {
    if (scope === "project") await assertNoSymlink(base, file);
    const current = await readOptional(path.join(base, file));
    const expectedHash = hash(text);
    const currentHash = current === null ? null : hash(current);
    const pending = manifest.pending[file];
    const ownedHash = manifest.files[file] ?? pending?.previousHash;
    let action = "create";
    if (current !== null) {
      if (currentHash === expectedHash) action = "same";
      else if (ownedHash === currentHash) action = "update";
      else action = force ? "replace" : "keep";
    }
    plan.push({ file, text, action, expectedHash });
  }

  if (dryRun) return plan;

  let manifestChanged = false;
  for (const { file, action, expectedHash } of plan) {
    if (action === "keep") continue;
    if (action === "same") {
      manifest.files[file] = expectedHash;
      delete manifest.pending[file];
    } else {
      manifest.pending[file] = {
        hash: expectedHash,
        previousHash: manifest.files[file] ?? null,
      };
    }
    manifestChanged = true;
  }
  if (manifestChanged) await saveManifest(base, manifest, scope);

  for (const { file, text, action, expectedHash } of plan) {
    if (action === "keep" || action === "same") continue;
    if (scope === "project") await assertNoSymlink(base, file);
    const destination = path.join(base, file);
    await mkdir(path.dirname(destination), { recursive: true });
    if (action === "replace") {
      // "wx" never overwrites an earlier backup.
      await writeFile(`${destination}.${Date.now()}.bak`, await readFile(destination), { flag: "wx" });
    }
    await writeAtomic(destination, text);
    manifest.files[file] = expectedHash;
    delete manifest.pending[file];
    await saveManifest(base, manifest, scope);
  }
  return plan;
}

export async function uninstall({ base, scope, dryRun = false }) {
  const manifest = await readManifest(base, scope);
  const plan = [];
  const files = new Set([...Object.keys(manifest.files), ...Object.keys(manifest.pending)]);

  for (const file of files) {
    if (!isManagedPath(file)) throw new Error(`Unsafe path in manifest: ${file}`);
    if (scope === "project") await assertNoSymlink(base, file);
    const current = await readOptional(path.join(base, file));
    const currentHash = current === null ? null : hash(current);
    const installed = manifest.files[file];
    const pending = manifest.pending[file];
    const owned = currentHash !== null &&
      [installed, pending?.hash, pending?.previousHash].includes(currentHash);
    const action = current === null ? "gone" : owned ? "remove" : "keep";
    plan.push({ file, action });
  }

  if (dryRun) return plan;

  for (const { file, action } of plan) {
    if (action === "keep") continue;
    if (action === "remove") await rm(path.join(base, file));
    delete manifest.files[file];
    delete manifest.pending[file];
    // Tidy up folders that are now empty; rmdir fails safely on non-empty ones.
    for (let dir = path.dirname(file); dir !== "."; dir = path.dirname(dir)) {
      await rmdir(path.join(base, dir)).catch(() => {});
    }
  }

  if (Object.keys(manifest.files).length || Object.keys(manifest.pending).length) {
    await saveManifest(base, manifest, scope);
  }
  else {
    if (scope === "project") await assertNoSymlink(base, manifestRelative);
    await rm(manifestPath(base), { force: true });
    await rmdir(path.dirname(manifestPath(base))).catch(() => {});
  }
  return plan;
}

export async function verifyInstallation({ base, scope = "project" }) {
  const manifest = await readManifest(base, scope);
  const files = new Set([...Object.keys(manifest.files), ...Object.keys(manifest.pending)]);
  const results = [];

  for (const file of files) {
    if (!isManagedPath(file)) throw new Error(`Unsafe path in manifest: ${file}`);
    if (scope === "project") await assertNoSymlink(base, file);
    const current = await readOptional(path.join(base, file));
    const currentHash = current === null ? null : hash(current);
    const installed = manifest.files[file];
    const pending = manifest.pending[file];
    let status = "modified";

    if (currentHash === null) status = "missing";
    else if (pending && [pending.hash, pending.previousHash].includes(currentHash)) status = "pending";
    else if (currentHash === installed) status = "ok";

    results.push({ file, status });
  }
  return results;
}
