#!/usr/bin/env node
// Regression test: an asset must never render another asset's logo through
// symbol-based resolution in src/utils/stablecoinLogo.ts.
//
// Symbol fallback (LOGOS_BY_AUDITED_UNIQUE_SYMBOL) is only safe while the
// symbol is held by exactly one canonical asset. When two different assets
// share a symbol, an asset without its own slug mapping would silently
// inherit the other asset's logo. This test scans the full canonical corpus
// (every data/stablecoins*.json record), groups records by normalized
// symbol, and fails if any record in a multi-asset symbol group resolves to
// a logo owned by a different asset.
//
// Dedicated regression case: mUSD is shared by mStable USD (slug `musd`,
// which owns /stablecoin-logos/musd.svg) and MetaMask USD (slug
// `metamask-musd`, which has no logo of its own and must render the neutral
// monogram fallback).
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataDir = path.join(root, 'data');
const resolverPath = path.join(root, 'src/utils/stablecoinLogo.ts');

const normalize = (value) => String(value ?? '').trim().toLowerCase();

// Full canonical corpus: every data/stablecoins*.json record.
const records = [];
for (const filename of fs.readdirSync(dataDir).filter((name) => /^stablecoins.*\.json$/.test(name)).sort()) {
  const parsed = JSON.parse(fs.readFileSync(path.join(dataDir, filename), 'utf8'));
  for (const record of (Array.isArray(parsed) ? parsed : parsed.stablecoins ?? parsed.records ?? parsed.items ?? [])) {
    if (record && typeof record.slug === 'string') records.push({ slug: record.slug, symbol: String(record.symbol ?? '') });
  }
}

// Parse the resolver maps from source (same approach as the logo coverage audit).
const resolver = fs.readFileSync(resolverPath, 'utf8');
const slugBlock = resolver.match(/const LOGOS_BY_SLUG:[\s\S]*?= \{([\s\S]*?)\n\};/)?.[1] ?? '';
const logosBySlug = new Map([...slugBlock.matchAll(/^\s*'([^']+)':\s*'([^']+)'\s*,?$/gm)].map((match) => [match[1], match[2]]));
const symbolBlock = resolver.match(/const LOGOS_BY_AUDITED_UNIQUE_SYMBOL:[\s\S]*?= \{([\s\S]*?)\n\};/)?.[1] ?? '';
const symbolTargets = new Map(); // normalized symbol -> { targetSlug, asset }
for (const match of symbolBlock.matchAll(/^\s*'([^']+)':\s*LOGOS_BY_SLUG(?:\['([^']+)'\]|\.([A-Za-z0-9_]+))\s*,?$/gm)) {
  const targetSlug = match[2] ?? match[3];
  symbolTargets.set(normalize(match[1]), { targetSlug, asset: logosBySlug.get(targetSlug) });
}

// Mirror of resolveStablecoinLogo, plus which asset owns the resolved logo.
const resolveAsset = ({ slug, symbol }) => logosBySlug.get(normalize(slug)) ?? symbolTargets.get(normalize(symbol))?.asset ?? null;
const resolveOwner = ({ slug, symbol }) => {
  if (logosBySlug.has(normalize(slug))) return normalize(slug);
  return symbolTargets.get(normalize(symbol))?.targetSlug ?? null;
};

const failures = [];
if (records.length === 0) failures.push('no canonical stablecoin records discovered');
if (logosBySlug.size === 0) failures.push('no LOGOS_BY_SLUG entries parsed from resolver');
if (symbolTargets.size === 0) failures.push('no LOGOS_BY_AUDITED_UNIQUE_SYMBOL entries parsed from resolver');

// Group records by normalized symbol; only multi-asset groups can collide.
const bySymbol = new Map();
for (const record of records) {
  const key = normalize(record.symbol);
  if (!bySymbol.has(key)) bySymbol.set(key, []);
  bySymbol.get(key).push(record);
}
let collisionGroups = 0;
for (const [symbol, group] of bySymbol) {
  if (group.length < 2) continue;
  collisionGroups += 1;
  for (const record of group) {
    const owner = resolveOwner(record);
    if (owner !== null && owner !== record.slug) {
      failures.push(`symbol collision: ${record.slug} (symbol ${record.symbol}) resolves to the logo of ${owner} (${resolveAsset(record)})`);
    }
  }
}
if (collisionGroups === 0) failures.push('no multi-asset symbol groups found; corpus scan is suspect');

// Dedicated regression case for the mUSD collision.
const metamaskResolved = resolveAsset({ slug: 'metamask-musd', symbol: 'mUSD' });
if (metamaskResolved !== null) failures.push(`regression: metamask-musd must not resolve to any logo, got ${metamaskResolved}`);
if (resolveAsset({ slug: 'musd', symbol: 'mUSD' }) !== '/stablecoin-logos/musd.svg') failures.push('regression: musd must keep resolving to /stablecoin-logos/musd.svg');
if (symbolTargets.has('musd')) failures.push('regression: musd must not be allow-listed in LOGOS_BY_AUDITED_UNIQUE_SYMBOL while two canonical assets share the symbol');

const summary = {
  canonical_records: records.length,
  multi_asset_symbol_groups: collisionGroups,
  audited_unique_symbols: symbolTargets.size,
  failures
};
if (failures.length) {
  console.error(JSON.stringify(summary, null, 2));
  process.exit(1);
}
console.log(JSON.stringify(summary, null, 2));
