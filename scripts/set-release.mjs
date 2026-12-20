// Opens or closes lessons in src/data/release.json.
// Usage: node scripts/set-release.mjs open "A1 A2"   (lesson codes)
//        node scripts/set-release.mjs open "B"       (a whole module: every B lesson)
//        node scripts/set-release.mjs close all
// Used by the "Release lessons" button (.github/workflows/release.yml).
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const [action, list = ''] = process.argv.slice(2);
if (!['open', 'close'].includes(action)) { console.error('First argument must be open or close'); process.exit(1); }
const all = readdirSync(join(root, 'src/content/docs/modules'))
  .map((f) => f.match(/^([a-z]\d+)-/)?.[1]?.toUpperCase()).filter(Boolean).sort();
const wanted = new Set();
for (const tok of list.toUpperCase().split(/[\s,]+/).filter(Boolean)) {
  if (tok === 'ALL') all.forEach((c) => wanted.add(c));
  else if (/^[A-Z]$/.test(tok)) all.filter((c) => c[0] === tok).forEach((c) => wanted.add(c));
  else if (all.includes(tok)) wanted.add(tok);
  else { console.error(`Unknown lesson or module: ${tok}. Lessons: ${all.join(' ')}`); process.exit(1); }
}
if (!wanted.size) { console.error('No lessons given'); process.exit(1); }
const p = join(root, 'src/data/release.json');
const data = JSON.parse(readFileSync(p, 'utf8'));
const open = new Set(data.open);
for (const c of wanted) action === 'open' ? open.add(c) : open.delete(c);
data.open = all.filter((c) => open.has(c));
writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
console.log(`${action}: ${[...wanted].join(' ')}`);
console.log(`Now open: ${data.open.join(' ') || '(none)'}`);
console.log(`Still closed: ${all.filter((c) => !open.has(c)).join(' ') || '(none)'}`);
