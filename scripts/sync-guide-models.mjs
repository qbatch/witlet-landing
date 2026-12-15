/**
 * Copies the facts the guide pages need from the Mac app's catalog into
 * src/guides/models.json: names, sizes, licences, specs and the starred picks per memory size.
 *
 *   node scripts/sync-guide-models.mjs <path to Headroom/Headroom/Resources/catalog.json> <YYYY-MM-DD>
 *
 * Use the catalog of the version that is live on the Mac App Store, and the date you checked
 * it. The guide pages show that date. Checksums and file lists are left out.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [source, checked] = process.argv.slice(2);
if (!source || !/^\d{4}-\d{2}-\d{2}$/.test(checked || '')) {
  console.error('usage: node scripts/sync-guide-models.mjs <catalog.json> <YYYY-MM-DD>');
  process.exit(1);
}
const catalog = JSON.parse(readFileSync(source, 'utf8'));
const models = Object.entries(catalog.models).map(([id, model]) => ({
  id,
  name: model.name,
  repo: model.repo,
  revision: model.revision,
  license: model.license,
  bytes: model.files.reduce((sum, file) => sum + file.size, 0),
  specs: model.specs || {},
}));
const out = { checked, serial: catalog.serial, tiers: catalog.tiers, models };
writeFileSync(new URL('../src/guides/models.json', import.meta.url), `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${models.length} models (catalog serial ${catalog.serial}).`);
