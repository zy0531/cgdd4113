// Copies the self-contained HTML lecture decks from ../Spring 2027/ into public/slides/,
// encrypted with the class password (StatiCrypt, AES-256) so only enrolled students can open them.
// Decks are authored in Spring 2027/WeekNN/. The password comes from STATICRYPT_PASSWORD or the
// file ../.slides-password, which sits outside this repo and is never committed.
// On CI there is no Spring 2027 folder: the committed (already encrypted) files are used as they are.
import { readdirSync, mkdirSync, copyFileSync, existsSync, statSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const src = join(root, '..', 'Spring 2027');
const dest = join(root, 'public', 'slides');
mkdirSync(dest, { recursive: true });
if (!existsSync(src)) { console.log('sync-slides: no Spring 2027 folder, using committed encrypted decks'); process.exit(0); }

const pwFile = join(root, '..', '.slides-password');
const password = process.env.STATICRYPT_PASSWORD || (existsSync(pwFile) ? readFileSync(pwFile, 'utf8').trim() : '');
if (!password) { console.error('sync-slides: no class password (set STATICRYPT_PASSWORD or create ../.slides-password). Refusing to publish unencrypted slides.'); process.exit(1); }

const tmp = mkdtempSync(join(tmpdir(), 'cgdd-slides-'));
const files = [];
for (const week of readdirSync(src)) {
  const dir = join(src, week);
  if (!statSync(dir).isDirectory()) continue;
  for (const f of readdirSync(dir)) {
    // Deck files are named like "A1 Intro Slides.html" -> served as a1-intro.html
    const m = f.match(/^([A-Z]\d+)\s+(.+)\s+Slides\.html$/);
    if (!m) continue;
    const slug = `${m[1]}-${m[2]}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const out = join(tmp, `${slug}.html`);
    copyFileSync(join(dir, f), out);
    files.push(out);
  }
}
if (files.length) {
  execFileSync(join(root, 'node_modules', '.bin', 'staticrypt'), [
    ...files, '-d', dest, '-c', '.staticrypt.json', '--remember', '150', '--short',
    '--template-title', 'CGDD 4113 Slides',
    '--template-instructions', 'Enter the class password. It is posted in D2L.',
    '--template-button', 'Open slides',
    '--template-placeholder', 'Class password',
    '--template-remember', 'Remember me on this device',
    '--template-error', 'That password did not work.',
    '--template-color-primary', '#231F20',
    '--template-color-secondary', '#FFC629',
  ], { cwd: root, env: { ...process.env, STATICRYPT_PASSWORD: password }, stdio: ['ignore', 'ignore', 'inherit'] });
}
rmSync(tmp, { recursive: true, force: true });
console.log(`sync-slides: encrypted ${files.length} deck(s)`);
