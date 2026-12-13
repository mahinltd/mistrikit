#!/usr/bin/env node
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import { loadAgents, loadSkills } from "../src/content.js";
import { install, readManifest, uninstall, verifyInstallation } from "../src/install.js";
import { targets } from "../src/targets.js";

const help = `
Mistrikit - skills and agents for AI coding tools

Usage: mistrikit <command> [options]

Commands:
  add       Install or update skills and agents (alias: init)
  list      Show available skills, agents, and tools
  doctor    Show runtime, package-manager, and project-marker detection
  status    Show installed files
  verify    Check installed files against the Mistrikit manifest
  remove    Remove files Mistrikit installed and you did not edit
  export    Print skills as one prompt (for Google AI Studio and similar)

Options:
  -a, --agent <names>   ${Object.keys(targets).join(", ")}, or all (comma-separated)
  -s, --skill <names>   Only these skills (comma-separated)
  -g, --global          Use your home folder instead of this project
      --dry-run         Show what would change, write nothing
      --force           Replace edited files, keeping a .bak copy
  -h, --help            Show help
  -v, --version         Show version
`;

const split = (value) => value?.split(",").map((v) => v.trim()).filter(Boolean);

function detectTools(base) {
  return Object.keys(targets).filter((name) =>
    targets[name].detect.some((marker) => existsSync(path.join(base, marker))),
  );
}

function chooseTools(requested, base) {
  if (requested?.includes("all")) return Object.keys(targets);
  if (requested) {
    const unknown = requested.filter((name) => !Object.hasOwn(targets, name));
    if (unknown.length) throw new Error(`Unknown agent: ${unknown.join(", ")}`);
    return requested;
  }
  const found = detectTools(base);
  return found.length ? found : ["claude", "codex"];
}

function packageManager() {
  const userAgent = process.env.npm_config_user_agent;
  return userAgent?.split(" ")[0] ?? "unknown (not launched by a package manager)";
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      agent: { type: "string", short: "a" },
      skill: { type: "string", short: "s" },
      global: { type: "boolean", short: "g" },
      "dry-run": { type: "boolean" },
      force: { type: "boolean" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });

  if (values.version) {
    const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
    return console.log(pkg.version);
  }
  const [command, ...extra] = positionals;
  if (values.help || !command) return console.log(help);
  if (extra.length) throw new Error(`Unexpected argument: ${extra.join(" ")}`);

  const scope = values.global ? "global" : "project";
  const base = values.global ? os.homedir() : process.cwd();
  const dryRun = values["dry-run"];
  const skillNames = split(values.skill);

  if (command === "doctor") {
    const detected = detectTools(base);
    const selected = detected.length ? detected : ["claude", "codex"];
    console.log(`Node.js: ${process.version} (requires 22+)`);
    console.log(`Operating system: ${os.platform()} ${os.release()}`);
    console.log(`Package manager: ${packageManager()}`);
    console.log(`Project markers: ${detected.length ? detected.map((t) => targets[t].label).join(", ") : "none"}`);
    console.log(`Default install targets: ${selected.map((t) => targets[t].label).join(", ")}`);
    console.log("Detection checks project markers; it does not scan installed applications.");
    return;
  }

  if (command === "add" || command === "init") {
    const tools = chooseTools(split(values.agent), base);
    const plan = await install({ base, scope, tools, skillNames, dryRun, force: values.force });
    for (const { action, file } of plan) console.log(`${action.padEnd(8)}${file}`);
    console.log(`\nTools: ${tools.map((t) => targets[t].label).join(", ")}`);
    if (plan.some((p) => p.action === "keep")) {
      console.log("Files marked 'keep' differ from Mistrikit and were left alone (use --force to replace).");
    }
    return console.log(dryRun ? "Dry run: nothing was written." : "Done. Restart your AI tool to load them.");
  }
  if (command === "remove") {
    // Partial removal is not supported; refuse rather than silently removing everything.
    if (values.agent || values.skill) throw new Error("remove takes no --agent or --skill; it removes the whole install.");
    const plan = await uninstall({ base, scope, dryRun });
    for (const { action, file } of plan) console.log(`${action.padEnd(8)}${file}`);
    return console.log(plan.length ? (dryRun ? "Dry run: nothing was removed." : "Done.") : "Nothing installed.");
  }
  if (command === "status") {
    const files = Object.keys((await readManifest(base, scope)).files);
    return console.log(files.length ? files.join("\n") : "Nothing installed.");
  }
  if (command === "verify") {
    const results = await verifyInstallation({ base, scope });
    if (!results.length) {
      process.exitCode = 1;
      return console.log("Nothing installed to verify.");
    }
    for (const { status, file } of results) console.log(`${status.padEnd(8)}${file}`);
    const failed = results.some(({ status }) => status !== "ok");
    if (failed) process.exitCode = 1;
    return console.log(failed ? "Verification found missing, modified, or incomplete files." : "All files match.");
  }
  if (command === "list") {
    const show = (title, items) =>
      console.log(`\n${title}\n${items.map((i) => `  ${i.name}\n      ${i.meta.description}`).join("\n")}`);
    show("Skills", await loadSkills());
    show("Agents", await loadAgents());
    return console.log(`\nTools: ${Object.keys(targets).join(", ")}`);
  }
  if (command === "export") {
    const skills = await loadSkills();
    const unknown = skillNames?.filter((name) => !skills.some((s) => s.name === name));
    if (unknown?.length) throw new Error(`Unknown skill: ${unknown.join(", ")}`);
    const chosen = skills.filter((s) => !skillNames || skillNames.includes(s.name));
    return console.log(chosen.map((s) => s.body).join("\n\n---\n\n"));
  }
  throw new Error(`Unknown command: ${command}`);
}

main().catch((error) => {
  console.error(`Error: ${error.message}\nRun 'mistrikit --help' for usage.`);
  process.exitCode = 1;
});
