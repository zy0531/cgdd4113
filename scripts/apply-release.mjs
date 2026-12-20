// Hides lessons that are not open yet (see src/data/release.json).
// For each closed lesson: the page keeps its title but its body becomes a short
// "opens in class" note, its slide deck is removed, and download folders used only
// by closed lessons are removed. This edits the build checkout only, so it runs on
// CI (GitHub Actions) or with --force. Never run it with --force in the real repo.
import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

if (!process.env.CI && !process.argv.includes('--force')) {
  console.log('apply-release: skipped (local build shows every lesson)');
  process.exit(0);
}
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const open = new Set(JSON.parse(readFileSync(join(root, 'src/data/release.json'), 'utf8')).open.map((c) => c.toUpperCase()));
const modDir = join(root, 'src/content/docs/modules');
const closed = [];
for (const f of readdirSync(modDir)) {
  const m = f.match(/^([a-z]\d+)-.*\.mdx?$/);
  if (!m) continue;
  const code = m[1].toUpperCase();
  if (open.has(code)) continue;
  closed.push(code);
  const p = join(modDir, f);
  const src = readFileSync(p, 'utf8');
  const fm = src.match(/^---\n[\s\S]*?\n---\n/)[0];
  writeFileSync(p, fm + `\nimport { Aside } from '@astrojs/starlight/components';\n\n<Aside type="note" title="Not open yet">\nThis lesson opens in class. Check the [schedule](../../schedule/) for the date.\n</Aside>\n`);
  // Decks are named <code>-<title>.html, e.g. e2-inverse-kinematics-controls.html
  for (const d of readdirSync(join(root, 'public/slides'))) {
    if (d.startsWith(m[1] + '-')) rmSync(join(root, 'public/slides', d));
  }
}
// Download folders and the lessons that use them. A folder stays if any of its lessons is open.
const downloads = {
  a2: ['A2'], b3: ['B3', 'R3'], r2: ['R1'], c3: ['C3'], c4: ['C4'], d1: ['D1', 'D2'],
  e1: ['E1', 'E2', 'E3', 'E4', 'F1'], e5: ['E5'], f2: ['F2'], r4: ['R4'], refs: ['B2', 'B4'],
};
for (const [dir, codes] of Object.entries(downloads)) {
  if (!codes.some((c) => open.has(c))) rmSync(join(root, 'public/downloads', dir), { recursive: true, force: true });
}
console.log(`apply-release: open ${[...open].join(' ') || '(none)'}; closed ${closed.join(' ')}`);
