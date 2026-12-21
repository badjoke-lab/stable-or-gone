// Parse every JSON file under the given roots and fail if any file is not
// valid JSON.
//
// Why this gate exists: in PR #712 a hand-edited share value in
// data/generated/registry-stats.json turned `0.0411` into `0411`, which is
// not valid JSON, and every CI workflow still passed. The reproducible-build
// audit only checks that the build does not change that file, the statistics
// workflow regenerates its own model instead of reading the committed file,
// and scripts/validate-registry-stats.mjs was not wired into any workflow
// (it is now, through build:site, once the committed file could pass it).
// Nothing in CI actually parsed the committed generated output, so the
// corruption was caught only by reading the diff.
//
// The fix is deliberately broader than that one file. With no arguments the
// script parses every JSON file in the repository tree (canonical data,
// generated output, config, checkpoints, schemas, and artifacts alike).
// `npm run build:site` runs it that way before it generates anything, then
// runs it again against `dist data/generated` after Astro finishes, so every
// JSON document the site publishes -- version, manifest, stats, timeline,
// access-regulation index, comparison, series, and each per-stablecoin
// record -- is parsed as emitted, not just the handful that the public-layer
// verifier happens to open. Attaching the gate to the build rather than to
// one workflow means every workflow that builds the site inherits it,
// including the production deploy, and no path filter can skip it.
//
// This gate only checks that the bytes are valid JSON. It does not replace,
// relax, or duplicate any schema, count, or consistency validator.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const targets = process.argv.slice(2);
const roots = targets.length ? targets : ['.'];

// Dependency, build-cache, and version-control directories are never ours to
// validate. `dist` is skipped only when scanning the whole tree, because the
// build passes it explicitly once Astro has produced it.
const alwaysSkipped = new Set(['node_modules', '.git', '.astro']);
const skippedWhenScanningTree = new Set(['dist']);

const files = [];
const missing = [];

function collect(absolute, relative, scanningTree) {
  const stat = fs.statSync(absolute);
  if (stat.isFile()) {
    if (absolute.endsWith('.json')) files.push({ absolute, relative });
    return;
  }
  if (!stat.isDirectory()) return;
  for (const entry of fs.readdirSync(absolute, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.isDirectory() && (alwaysSkipped.has(entry.name) || (scanningTree && skippedWhenScanningTree.has(entry.name)))) continue;
    // Symbolic links are not followed: a link would either duplicate a file
    // that is already scanned or point outside the tree being validated.
    if (entry.isSymbolicLink()) continue;
    collect(path.join(absolute, entry.name), relative ? `${relative}/${entry.name}` : entry.name, scanningTree);
  }
}

for (const target of roots) {
  const absolute = path.join(root, target);
  if (!fs.existsSync(absolute)) {
    missing.push(target);
    continue;
  }
  collect(absolute, target === '.' ? '' : target.replace(/\/+$/, ''), target === '.');
}

const failures = [];
for (const { absolute, relative } of files) {
  const text = fs.readFileSync(absolute, 'utf8');
  if (!text.trim()) {
    failures.push(`${relative}: file is empty`);
    continue;
  }
  try {
    JSON.parse(text);
  } catch (error) {
    failures.push(`${relative}: ${error.message}`);
  }
}

if (missing.length) {
  console.error(`JSON parse validation failed: requested root(s) do not exist: ${missing.join(', ')}`);
  process.exit(1);
}

if (!files.length) {
  console.error(`JSON parse validation failed: no JSON files found under ${roots.join(', ')}. An empty scan must not pass as a clean one.`);
  process.exit(1);
}

if (failures.length) {
  console.error(`JSON parse validation failed: ${failures.length} of ${files.length} JSON file(s) under ${roots.join(', ')} are not valid JSON:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`JSON parse validation passed: ${files.length} JSON file(s) under ${roots.join(', ')} parsed successfully.`);
