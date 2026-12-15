import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { discoverSkills } from "../bin/cli.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CLI = path.join(ROOT, "bin", "cli.mjs");

function runCli(args) {
  return execFileSync(process.execPath, [CLI, ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
}

test("discovers all 8 bundled skills with valid SKILL.md frontmatter", () => {
  const skills = discoverSkills();
  assert.equal(skills.length, 8);
  for (const s of skills) {
    assert.ok(s.id.length > 0, "skill id must be non-empty");
    assert.ok(s.name.length > 0, `${s.id} must declare frontmatter name`);
    assert.ok(s.description.length > 20, `${s.id} must declare a meaningful description`);
  }
});

test("CLI list prints all 8 skill identifiers", () => {
  const out = runCli(["list"]);
  assert.match(out, /Available skills \(8\)/);
  assert.match(out, /fullstack-project-blueprint/);
  assert.match(out, /qgis-gis-workflow/);
  assert.match(out, /stop-slop-id/);
  assert.match(out, /web-design-archetypes/);
});

test("CLI info prints details and scripts for qgis-gis-workflow", () => {
  const out = runCli(["info", "qgis-gis-workflow"]);
  assert.match(out, /qgis-gis-workflow/);
  assert.match(out, /inspect_gpkg\.py/);
});

test("CLI install copies a single skill, guards overwrite, and allows --force", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rdhgstwn-skills-test-"));
  try {
    const out = runCli(["install", "qgis-gis-workflow", "--dir", tmp]);
    assert.match(out, /\[installed\] qgis-gis-workflow/);
    assert.ok(fs.existsSync(path.join(tmp, "qgis-gis-workflow", "SKILL.md")));
    assert.ok(
      fs.existsSync(path.join(tmp, "qgis-gis-workflow", "scripts", "inspect_gpkg.py"))
    );

    assert.throws(
      () => runCli(["install", "qgis-gis-workflow", "--dir", tmp]),
      /already exists/
    );

    const forced = runCli(["install", "qgis-gis-workflow", "--dir", tmp, "--force"]);
    assert.match(forced, /\[installed\] qgis-gis-workflow/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("CLI install --all installs all 8 skills", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rdhgstwn-skills-all-"));
  try {
    runCli(["install", "--all", "--dir", tmp]);
    const dirs = fs.readdirSync(tmp);
    assert.equal(dirs.length, 8);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("CLI rejects unknown skills and path traversal attempts", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rdhgstwn-skills-bad-"));
  try {
    assert.throws(
      () => runCli(["install", "../etc", "--dir", tmp]),
      /Invalid skill identifier/
    );
    assert.throws(
      () => runCli(["install", "nonexistent-skill", "--dir", tmp]),
      /Unknown skill/
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
