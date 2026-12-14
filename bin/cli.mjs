#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(ROOT_DIR, "skills");
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "package.json"), "utf8"));

export function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { name: "", description: "" };
  const raw = match[1];
  const lines = raw.split(/\r?\n/);
  const data = {};
  let activeKey = null;
  let blockLines = [];

  const flush = () => {
    if (activeKey) {
      data[activeKey] = blockLines.join(" ").replace(/\s+/g, " ").trim();
      activeKey = null;
      blockLines = [];
    }
  };

  for (const line of lines) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kv && !line.startsWith(" ") && !line.startsWith("\t")) {
      flush();
      const [, key, val] = kv;
      if (val === ">" || val === ">-" || val === "|" || val === "|-") {
        activeKey = key;
        blockLines = [];
      } else {
        data[key] = val.replace(/^["']|["']$/g, "").trim();
      }
    } else if (activeKey) {
      blockLines.push(line.trim());
    }
  }
  flush();
  return { name: data.name || "", description: data.description || "" };
}

export function discoverSkills(skillsRoot = SKILLS_DIR) {
  if (!fs.existsSync(skillsRoot)) return [];
  const entries = fs.readdirSync(skillsRoot, { withFileTypes: true });
  const result = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const skillDir = path.join(skillsRoot, entry.name);
    const skillFile = path.join(skillDir, "SKILL.md");
    if (!fs.existsSync(skillFile)) continue;

    const meta = parseFrontmatter(fs.readFileSync(skillFile, "utf8"));
    const scriptsDir = path.join(skillDir, "scripts");
    const refsDir = path.join(skillDir, "references");
    const scripts = fs.existsSync(scriptsDir)
      ? fs.readdirSync(scriptsDir).filter((f) => !f.startsWith(".")).sort()
      : [];
    const references = fs.existsSync(refsDir)
      ? fs.readdirSync(refsDir).filter((f) => !f.startsWith(".")).sort()
      : [];

    result.push({
      id: entry.name,
      name: meta.name || entry.name,
      description: meta.description || "",
      dir: skillDir,
      scripts,
      references,
    });
  }

  return result.sort((a, b) => a.id.localeCompare(b.id));
}

export function installSkills({ names, all = false, targetDir, force = false }) {
  const catalog = discoverSkills();
  const byId = new Map(catalog.map((s) => [s.id, s]));

  let selected;
  if (all) {
    selected = catalog;
  } else {
    if (!names || names.length === 0) {
      throw new Error("Specify at least one skill name or pass --all.");
    }
    selected = names.map((raw) => {
      if (!/^[a-z0-9-]+$/i.test(raw)) {
        throw new Error(`Invalid skill identifier: "${raw}"`);
      }
      const match = byId.get(raw);
      if (!match) {
        const available = catalog.map((s) => s.id).join(", ");
        throw new Error(`Unknown skill "${raw}". Available: ${available}`);
      }
      return match;
    });
  }

  const resolvedTarget = path.resolve(targetDir);
  fs.mkdirSync(resolvedTarget, { recursive: true });

  const installed = [];
  for (const skill of selected) {
    const dest = path.join(resolvedTarget, skill.id);
    if (fs.existsSync(dest)) {
      if (!force) {
        throw new Error(
          `Destination already exists: ${dest}. Pass --force to overwrite.`
        );
      }
      fs.rmSync(dest, { recursive: true, force: true });
    }
    fs.cpSync(skill.dir, dest, { recursive: true });
    installed.push({ id: skill.id, dest });
  }
  return installed;
}

function printHelp() {
  console.log(`${PKG.name} v${PKG.version}
Zero-dependency CLI installer for Ridho Gustiawan's modular AI coding agent skills.

Usage:
  rdhgstwn-skills list
  rdhgstwn-skills info <skill>
  rdhgstwn-skills install <skill...> [--dir <path>] [--force]
  rdhgstwn-skills install --all [--dir <path>] [--force]

Options:
  --dir <path>   Destination skills directory (default: ./.agents/skills)
  --all          Install all bundled skills
  --force        Overwrite existing skill directories
  -v, --version  Show CLI version
  -h, --help     Show this help message
`);
}

function runCli(argv) {
  const args = argv.slice(2);
  if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
    printHelp();
    return 0;
  }
  if (args.includes("-v") || args.includes("--version")) {
    console.log(PKG.version);
    return 0;
  }

  const command = args[0];

  if (command === "list") {
    const skills = discoverSkills();
    console.log(`\nAvailable skills (${skills.length}):\n`);
    for (const s of skills) {
      const shortDesc =
        s.description.length > 96
          ? `${s.description.slice(0, 93)}...`
          : s.description;
      console.log(`  - ${s.id.padEnd(28)} ${shortDesc}`);
    }
    console.log(`\nRun "rdhgstwn-skills install <skill>" to copy into ./.agents/skills\n`);
    return 0;
  }

  if (command === "info") {
    const id = args[1];
    if (!id) {
      console.error("Error: Missing skill name. Usage: rdhgstwn-skills info <skill>");
      return 1;
    }
    const skill = discoverSkills().find((s) => s.id === id);
    if (!skill) {
      console.error(`Error: Unknown skill "${id}". Run "rdhgstwn-skills list" to see available skills.`);
      return 1;
    }
    console.log(`\n${skill.id} (${skill.name})`);
    console.log(`${"-".repeat(skill.id.length + skill.name.length + 3)}`);
    console.log(skill.description);
    console.log(`\nReferences (${skill.references.length}): ${skill.references.join(", ") || "none"}`);
    console.log(`Scripts (${skill.scripts.length}):    ${skill.scripts.join(", ") || "none"}`);
    console.log(`\nInstall:\n  rdhgstwn-skills install ${skill.id}\n`);
    return 0;
  }

  if (command === "install") {
    let targetDir = path.join(process.cwd(), ".agents", "skills");
    let all = false;
    let force = false;
    const names = [];

    for (let i = 1; i < args.length; i++) {
      const tok = args[i];
      if (tok === "--all") {
        all = true;
      } else if (tok === "--force") {
        force = true;
      } else if (tok === "--dir") {
        const next = args[i + 1];
        if (!next || next.startsWith("-")) {
          console.error("Error: --dir requires a path argument.");
          return 1;
        }
        targetDir = next;
        i++;
      } else if (tok.startsWith("-")) {
        console.error(`Error: Unknown flag "${tok}".`);
        return 1;
      } else {
        names.push(tok);
      }
    }

    try {
      const installed = installSkills({ names, all, targetDir, force });
      for (const item of installed) {
        console.log(`[installed] ${item.id} -> ${item.dest}`);
      }
      return 0;
    } catch (err) {
      console.error(`Error: ${err.message}`);
      return 1;
    }
  }

  console.error(`Error: Unknown command "${command}". Run "rdhgstwn-skills --help".`);
  return 1;
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  process.exitCode = runCli(process.argv);
}
