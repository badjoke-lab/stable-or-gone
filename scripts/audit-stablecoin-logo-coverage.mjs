#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataDir = path.join(root, 'data');
const logoDir = path.join(root, 'public/stablecoin-logos');
const resolverPath = path.join(root, 'src/utils/stablecoinLogo.ts');
const decisionsPath = path.join(root, 'config/stablecoin-logo-decisions.json');
const decisionAdditionsPath = path.join(root, 'config/stablecoin-logo-decisions-additions.json');
const displayPolicyPath = path.join(root, 'config/stablecoin-logo-display-policy.json');
const outputPath = path.join(root, 'artifacts/stablecoin-logo-coverage.json');
// The audited set is derived from the canonical stablecoin data files
// themselves (data/stablecoins*.json), not from the import lists of
// individual runtime modules. Runtime modules import those files through
// several layers (registryBase, registry, stablecoinProfiles,
// batchAjRuntime), so import-based discovery silently misses canonical
// batches that a module happens not to import. Scanning the canonical
// data directory covers every canonical record and follows future
// record growth automatically.
const canonicalStablecoinFiles = new Set(
  fs.readdirSync(dataDir).filter((name) => /^stablecoins.*\.json$/.test(name))
);
const recordsBySlug = new Map();
for (const filename of [...canonicalStablecoinFiles].sort()) {
  const parsed = JSON.parse(fs.readFileSync(path.join(dataDir, filename), 'utf8'));
  for (const record of (Array.isArray(parsed) ? parsed : parsed.stablecoins ?? parsed.records ?? parsed.items ?? [])) {
    if (record && typeof record.slug === 'string') recordsBySlug.set(record.slug, { slug: record.slug, symbol: String(record.symbol ?? ''), name: String(record.name ?? record.slug) });
  }
}
const resolver = fs.readFileSync(resolverPath, 'utf8');
const mappingBlock = resolver.match(/const LOGOS_BY_SLUG:[\s\S]*?= \{([\s\S]*?)\n\};/)?.[1] ?? '';
const mappings = [...mappingBlock.matchAll(/^\s*'([^']+)':\s*'([^']+)'\s*,?$/gm)].map((match) => ({ slug: match[1], asset: match[2] }));
const decisions = JSON.parse(fs.readFileSync(decisionsPath, 'utf8'));
const decisionAdditions = fs.existsSync(decisionAdditionsPath)
  ? JSON.parse(fs.readFileSync(decisionAdditionsPath, 'utf8'))
  : { records: [] };
const decisionRecords = [...(decisions.records ?? []), ...(decisionAdditions.records ?? [])];
const displayPolicy = JSON.parse(fs.readFileSync(displayPolicyPath, 'utf8'));
const failures = [];
const localAssets = fs.readdirSync(logoDir).filter((name) => /\.(?:svg|png)$/.test(name)).sort();
const mappedAssets = new Set(mappings.map((mapping) => path.basename(mapping.asset)));
const decisionBySlug = new Map(decisionRecords.map((record) => [record.slug, record]));
const displayTypes = new Set(displayPolicy.display_logo_mark_types ?? []);
const fallbackTypes = new Set(displayPolicy.neutral_fallback_mark_types ?? []);
const fallbackSlugs = new Set(displayPolicy.neutral_fallback_slugs ?? []);
const researchOnlyAssets = new Set(decisionRecords.filter((record) => fallbackSlugs.has(record.slug) && record.asset_path).map((record) => path.basename(record.asset_path)));

const expectedCanonicalRecords = Number(displayPolicy.canonical_records);
const expectedDirectLogoRecords = Number(displayPolicy.direct_logo_records);
const expectedFallbackRecords = Number(displayPolicy.neutral_fallback_records);
if (canonicalStablecoinFiles.size === 0) failures.push('no canonical stablecoin source files discovered in data directory');
if (recordsBySlug.size !== expectedCanonicalRecords) failures.push(`expected ${expectedCanonicalRecords} canonical records, found ${recordsBySlug.size}`);
if (mappings.length !== expectedDirectLogoRecords) failures.push(`expected ${expectedDirectLogoRecords} direct Stablecoin/product logo mappings, found ${mappings.length}`);
if (fallbackSlugs.size !== expectedFallbackRecords) failures.push(`expected ${expectedFallbackRecords} neutral fallback records, found ${fallbackSlugs.size}`);
if (decisionRecords.length !== expectedCanonicalRecords) failures.push(`research decision ledger must contain ${expectedCanonicalRecords} records`);
if (decisionBySlug.size !== expectedCanonicalRecords) failures.push('research decision ledger contains duplicate slugs');

for (const [slug] of recordsBySlug) {
  const mapping = mappings.find((item) => item.slug === slug);
  const decision = decisionBySlug.get(slug);
  if (!decision) failures.push(`canonical record has no research decision: ${slug}`);
  if (decision && !decision.mark_type) failures.push(`research decision has no mark type: ${slug}`);
  const shouldDisplayLogo = decision && displayTypes.has(decision.mark_type);
  const shouldFallback = decision && fallbackTypes.has(decision.mark_type);
  if (shouldDisplayLogo && !mapping) failures.push(`direct logo record has no local mapping: ${slug}`);
  if (shouldFallback && mapping) failures.push(`issuer/project/directory mark must not render as Stablecoin logo: ${slug}`);
  if (shouldFallback && !fallbackSlugs.has(slug)) failures.push(`fallback policy missing slug: ${slug}`);
  if (!shouldDisplayLogo && !shouldFallback) failures.push(`unclassified display mark type for ${slug}: ${decision?.mark_type ?? 'missing'}`);
  if (mapping && decision && mapping.asset !== decision.asset_path) failures.push(`mapping/decision asset mismatch: ${slug}`);
}
for (const slug of fallbackSlugs) {
  if (!recordsBySlug.has(slug)) failures.push(`noncanonical fallback slug: ${slug}`);
  const decision = decisionBySlug.get(slug);
  if (!decision || !fallbackTypes.has(decision.mark_type)) failures.push(`fallback slug does not have a fallback mark type: ${slug}`);
}
for (const mapping of mappings) {
  if (!recordsBySlug.has(mapping.slug)) failures.push(`noncanonical mapping: ${mapping.slug}`);
  if (!mapping.asset.startsWith('/stablecoin-logos/')) failures.push(`nonlocal asset path: ${mapping.slug}`);
  if (!fs.existsSync(path.join(root, 'public', mapping.asset))) failures.push(`missing asset: ${mapping.slug}`);
}
for (const asset of localAssets) {
  if (!mappedAssets.has(asset) && !researchOnlyAssets.has(asset)) failures.push(`orphan local asset: ${asset}`);
  const absolute = path.join(logoDir, asset);
  if (asset.endsWith('.png')) {
    const bytes = fs.readFileSync(absolute);
    if (bytes.length < 24 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') failures.push(`invalid PNG: ${asset}`);
    else { const width = bytes.readUInt32BE(16); const height = bytes.readUInt32BE(20); if (width !== height || width < 32) failures.push(`invalid PNG geometry: ${asset} ${width}x${height}`); }
  } else if (!fs.readFileSync(absolute, 'utf8').includes('<svg')) failures.push(`invalid SVG: ${asset}`);
}
for (const collision of ['USX', 'USDX', 'USDN']) if (!resolver.includes(collision)) failures.push(`ambiguous symbol guard missing: ${collision}`);
// Symbol-fallback safety checks. The audited unique-symbol allow-list is only
// valid while each listed symbol is held by exactly one canonical asset — the
// asset the symbol maps to. These checks scan the full canonical corpus
// (every data/stablecoins*.json record), not only the audited subset derived
// above, because public detail pages render marks for every canonical record.
const normalizeLogoKey = (value) => String(value ?? '').trim().toLowerCase();
const symbolBlock = resolver.match(/const LOGOS_BY_AUDITED_UNIQUE_SYMBOL:[\s\S]*?= \{([\s\S]*?)\n\};/)?.[1] ?? '';
const symbolTargets = new Map();
for (const match of symbolBlock.matchAll(/^\s*'([^']+)':\s*LOGOS_BY_SLUG(?:\['([^']+)'\]|\.([A-Za-z0-9_]+))\s*,?$/gm)) {
  symbolTargets.set(normalizeLogoKey(match[1]), match[2] ?? match[3]);
}
if (symbolTargets.size === 0) failures.push('no audited unique-symbol entries parsed from resolver');
const fullRecordsBySlug = new Map();
for (const filename of fs.readdirSync(dataDir).filter((name) => /^stablecoins.*\.json$/.test(name)).sort()) {
  const parsed = JSON.parse(fs.readFileSync(path.join(dataDir, filename), 'utf8'));
  for (const record of (Array.isArray(parsed) ? parsed : parsed.stablecoins ?? parsed.records ?? parsed.items ?? [])) {
    if (record && typeof record.slug === 'string') fullRecordsBySlug.set(record.slug, { slug: record.slug, symbol: String(record.symbol ?? '') });
  }
}
if (fullRecordsBySlug.size === 0) failures.push('no canonical stablecoin records discovered in full corpus scan');
const assetBySlug = new Map(mappings.map((mapping) => [mapping.slug, mapping.asset]));
const resolveSimulated = (record) => {
  const bySlug = assetBySlug.get(normalizeLogoKey(record.slug));
  if (bySlug) return bySlug;
  const targetSlug = symbolTargets.get(normalizeLogoKey(record.symbol));
  return targetSlug ? assetBySlug.get(targetSlug) ?? null : null;
};
for (const [symbol, targetSlug] of symbolTargets) {
  const holders = [...fullRecordsBySlug.values()].filter((record) => normalizeLogoKey(record.symbol) === symbol);
  if (holders.length !== 1) failures.push(`audited unique symbol is not unique in the canonical corpus: ${symbol} held by ${holders.map((holder) => holder.slug).join(', ') || 'none'}`);
  else if (holders[0].slug !== targetSlug) failures.push(`audited unique symbol resolves to a different asset than its holder: ${symbol} -> ${targetSlug}, held by ${holders[0].slug}`);
}
for (const record of fullRecordsBySlug.values()) {
  const resolved = resolveSimulated(record);
  if (resolved === null) continue;
  const decision = decisionBySlug.get(record.slug);
  if (decision && fallbackTypes.has(decision.mark_type)) failures.push(`fallback-classified record resolves to a logo: ${record.slug} -> ${resolved}`);
  const targetSlug = symbolTargets.get(normalizeLogoKey(record.symbol));
  if (!assetBySlug.has(normalizeLogoKey(record.slug)) && targetSlug && targetSlug !== record.slug) failures.push(`record resolves to another asset's logo by symbol: ${record.slug} (symbol ${record.symbol}) -> ${resolved}`);
}
const report = {
  schema_version: '3.1',
  generated_at: new Date().toISOString(),
  canonical_source_files: [...canonicalStablecoinFiles].sort(),
  canonical_stablecoin_records: recordsBySlug.size,
  direct_logo_records: mappings.length,
  neutral_fallback_records: fallbackSlugs.size,
  direct_logo_coverage_percent: Number(((mappings.length / Math.max(recordsBySlug.size, 1)) * 100).toFixed(2)),
  research_decisions: decisionBySlug.size,
  decision_additions: decisionAdditions.records?.length ?? 0,
  display_logo_mark_types: [...displayTypes],
  neutral_fallback_mark_types: [...fallbackTypes],
  neutral_fallback_slugs: [...fallbackSlugs],
  local_logo_assets: localAssets.length,
  research_only_assets: [...researchOnlyAssets].sort(),
  orphan_assets: localAssets.filter((asset) => !mappedAssets.has(asset) && !researchOnlyAssets.has(asset)),
  failures
};
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(report, null, 2) + '\n');
if (failures.length) { console.error(JSON.stringify(report, null, 2)); process.exit(1); }
console.log(JSON.stringify(report, null, 2));
