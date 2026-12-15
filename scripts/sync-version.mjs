#!/usr/bin/env node
// Copies the version in package.json into every platform manifest.
// With --check it changes nothing and exits 1 if any manifest differs.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifests = [
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".antigravity-plugin/plugin.json",
  "gemini-extension.json",
];
const check = process.argv.includes("--check");
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
let stale = 0;

for (const manifest of manifests) {
  const path = join(root, manifest);
  const source = readFileSync(path, "utf8");
  const current = JSON.parse(source).version;
  if (current === version) continue;
  stale++;
  if (check) {
    console.error(`${manifest} has ${current}, package.json has ${version}`);
    continue;
  }
  // Rewrite only the version line, to keep key order and formatting.
  const updated = source.replace(/("version"\s*:\s*")[^"]*(")/, `$1${version}$2`);
  if (JSON.parse(updated).version !== version) {
    console.error(`${manifest} has no top-level version field to update`);
    process.exit(1);
  }
  writeFileSync(path, updated);
  console.log(`${manifest}: ${current} -> ${version}`);
}

if (check && stale) {
  console.error("Run: node scripts/sync-version.mjs");
  process.exit(1);
}
if (!stale) console.log(`All manifests are at ${version}`);
