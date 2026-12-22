// Puts the old site into dist/old/ as a backup (phase 9). Only files that git already tracks are copied, so
// private/ can never get in. Every old page gets "noindex", so search engines show the new site.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';

const OLD = ['index.html', 'online.js', 'updates.js', 'favicon.ico', 'shared', 'principles-of-programming', 'computer-organisation', 'discrete-structures'];
const OK_EXT = new Set(['.html', '.js', '.css', '.svg', '.png', '.ico', '.woff2', '.txt', '.json', '.webp', '.jpg']);
if (!existsSync('dist/index.html')) throw new Error('Run the build first.');

const files = execFileSync('git', ['ls-files', '-z', '--', ...OLD], { cwd: '..', encoding: 'utf8' }).split('\0').filter((f) => f && !/\.md$|(^|\/)\.nojekyll$/.test(f));
let pages = 0;
for (const f of files) {
  if (!OK_EXT.has(extname(f).toLowerCase()) || /(^|\/)private\//i.test(f)) { console.error(`[old] BUILD STOPPED: ${f} may not be published.`); process.exit(1); }
  const to = join('dist/old', f);
  mkdirSync(dirname(to), { recursive: true });
  if (f.endsWith('.html')) {
    const html = readFileSync(join('..', f), 'utf8');
    const out = html.replace(/<head\b[^>]*>/i, (m) => `${m}<meta name="robots" content="noindex">`);
    if (out === html) { console.error(`[old] BUILD STOPPED: ${f} has no <head>.`); process.exit(1); }
    writeFileSync(to, out); pages++;
  } else cpSync(join('..', f), to);
}
console.log(`[old] ${files.length} files (${pages} pages) in dist/old/.`);
