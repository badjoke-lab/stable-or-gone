import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCompleteRegistryStats, buildRegistryStats } from './generate-current-stats-r.mjs';

export { buildCompleteRegistryStats, buildRegistryStats };

const direct = process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);
if (direct) {
  // Write the complete file, not the base generation alone: writing the base
  // is what kept deleting the value_states, primary_display_relationships,
  // and evidence_source_identities sections from the committed output.
  const stats = buildCompleteRegistryStats();
  const outputPath = path.join(process.cwd(), 'data/generated/registry-stats.json');
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, `${JSON.stringify(stats, null, 2)}\n`);
  console.log(`Generated registry stats for ${stats.registry.stablecoins} assets.`);
}
