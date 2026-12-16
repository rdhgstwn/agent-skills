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

const EXPECTED_SKILLS = [
  "app-security",
  "clean-copy",
  "db-core",
  "deploy-ops",
  "doc-studio",
  "figcraft",
  "gis-spatial",
  "mobile-flutter",
  "product-ops",
  "python-ops",
  "web-3d",
  "web-craft",
  "web-stack",
];

function runCli(args) {
  return execFileSync(process.execPath, [CLI, ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
}

test("discovers all 13 compact bundled skills with matching frontmatter names", () => {
  const skills = discoverSkills();
  assert.deepEqual(
    skills.map((s) => s.id),
    EXPECTED_SKILLS
  );
  for (const s of skills) {
    assert.equal(s.name, s.id, `${s.id} frontmatter name must match folder id`);
    assert.ok(s.description.length > 20, `${s.id} must declare a meaningful description`);
  }
});

test("CLI list prints all 13 compact skill identifiers", () => {
  const out = runCli(["list"]);
  assert.match(out, /Available skills \(13\)/);
  for (const id of EXPECTED_SKILLS) {
    assert.match(out, new RegExp(`\\b${id}\\b`));
  }
});

test("CLI info prints details, references, and scripts for gis-spatial and new skills", () => {
  const gis = runCli(["info", "gis-spatial"]);
  assert.match(gis, /gis-spatial/);
  assert.match(gis, /inspect_gpkg\.py/);

  const db = runCli(["info", "db-core"]);
  assert.match(db, /postgis-and-operations\.md/);

  const sec = runCli(["info", "app-security"]);
  assert.match(sec, /secrets-uupdp-and-infra-hardening\.md/);

  const web3d = runCli(["info", "web-3d"]);
  assert.match(web3d, /r3f-threejs-architecture\.md/);

  const product = runCli(["info", "product-ops"]);
  assert.match(product, /discovery-prd-and-mvp\.md/);
  assert.match(product, /qa-and-uat-matrix\.md/);

  const craft = runCli(["info", "web-craft"]);
  assert.match(craft, /brand-strategy-and-rebranding\.md/);
  assert.match(craft, /ai-product-ux\.md/);
});

test("CLI install copies a single skill, guards overwrite, and allows --force", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rdhgstwn-skills-test-"));
  try {
    const out = runCli(["install", "gis-spatial", "--dir", tmp]);
    assert.match(out, /\[installed\] gis-spatial/);
    assert.ok(fs.existsSync(path.join(tmp, "gis-spatial", "SKILL.md")));
    assert.ok(
      fs.existsSync(path.join(tmp, "gis-spatial", "scripts", "inspect_gpkg.py"))
    );

    assert.throws(
      () => runCli(["install", "gis-spatial", "--dir", tmp]),
      /already exists/
    );

    const forced = runCli(["install", "gis-spatial", "--dir", tmp, "--force"]);
    assert.match(forced, /\[installed\] gis-spatial/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("CLI install --all installs all 13 skills", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rdhgstwn-skills-all-"));
  try {
    runCli(["install", "--all", "--dir", tmp]);
    const dirs = fs.readdirSync(tmp).sort();
    assert.deepEqual(dirs, EXPECTED_SKILLS);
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
