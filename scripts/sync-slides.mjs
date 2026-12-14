// Copies the self-contained HTML lecture decks from ../Spring 2027/ into public/slides/
// so the site can link to them. Decks are authored in Spring 2027/WeekNN/.
import { readdirSync, mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const src = join(root, '..', 'Spring 2027');
const dest = join(root, 'public', 'slides');
mkdirSync(dest, { recursive: true });
if (!existsSync(src)) { console.log('sync-slides: no Spring 2027 folder, skipping'); process.exit(0); }

let n = 0;
for (const week of readdirSync(src)) {
  const dir = join(src, week);
  if (!statSync(dir).isDirectory()) continue;
  for (const f of readdirSync(dir)) {
    // Deck files are named like "A1 Intro Slides.html" -> served as a1-intro.html
    const m = f.match(/^([A-Z]\d+)\s+(.+)\s+Slides\.html$/);
    if (!m) continue;
    const slug = `${m[1]}-${m[2]}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    copyFileSync(join(dir, f), join(dest, `${slug}.html`));
    n++;
  }
}
console.log(`sync-slides: copied ${n} deck(s)`);
