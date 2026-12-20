// Which lessons students can open. Edit with the "Release lessons" button on GitHub
// (Actions tab), which updates release.json and redeploys. A lesson code is the
// prefix of its page file: modules/r1-real-time-assets -> R1.
import release from './release.json';

const open = new Set((release.open as string[]).map((c) => c.toUpperCase()));

export function codeOf(slug?: string): string | undefined {
  const m = slug?.match(/modules\/([a-z]\d+)-/);
  return m ? m[1].toUpperCase() : undefined;
}

export function isOpen(slug?: string): boolean {
  const c = codeOf(slug);
  return c ? open.has(c) : true;
}
