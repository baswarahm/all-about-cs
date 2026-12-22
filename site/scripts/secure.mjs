// Runs last in `npm run build`. Two jobs:
//  1. Build guard: stop the build if a file that must never be public is in dist (lecturer slides, tutorials, labs).
//  2. Content Security Policy: GitHub Pages cannot send headers, so every page gets a <meta> policy. Inline
//     scripts are allowed by their hash, so a script that did not come from this build does not run.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';

const DIST = resolve(process.argv[2] || 'dist');
const BASE = process.env.SITE_BASE || '/';
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const files = walk(DIST);
const problems = [];

// ---- 1. build guard ----
// Only these file types may be published. Anything new (.pdf, .pptx, .docx, .zip, .map…) stops the build.
const OK_EXT = new Set(['.html', '.js', '.css', '.svg', '.png', '.ico', '.woff2', '.json', '.txt', '.pf_fragment', '.pf_index', '.pf_meta', '.pagefind']);
for (const f of files) {
  const rel = relative(DIST, f).replace(/\\/g, '/');
  if (!OK_EXT.has(extname(f).toLowerCase()) && rel !== 'CNAME') problems.push(`${rel}: this file type is not on the allowed list`);
  if (/(^|\/)private(\/|$)/i.test(rel)) problems.push(`${rel}: it is in a private folder`);
}
// The same bytes as a file in private/, even under a new name. private/ exists only on the owner's computer.
let checked = 0;
try {
  const git = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { encoding: 'utf8' }).trim();
  const root = dirname(git);
  const folders = readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => join(root, e.name, 'private')).filter(existsSync);
  const hash = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');
  const bySize = new Map();
  for (const f of files) { const n = statSync(f).size; if (n) bySize.set(n, [...(bySize.get(n) || []), f]); }
  for (const p of folders.flatMap(walk)) {
    checked++;
    for (const f of bySize.get(statSync(p).size) || []) if (hash(f) === hash(p)) problems.push(`${relative(DIST, f)}: the same file as private ${basename(p)}`);
  }
} catch (e) { console.warn('[guard] could not compare with private/:', e.message); }

// ---- 2. Content Security Policy ----
const EVAL = /\beval\b|new Function/;
const cache = new Map();
/** Does this script, or a script it imports, build code from text? (the solvers, the Discrete tools, offline C++) */
function usesEval(file) {
  if (cache.has(file)) return cache.get(file);
  cache.set(file, false);
  if (!existsSync(file)) return false;
  const s = readFileSync(file, 'utf8');
  const hit = EVAL.test(s) || [...s.matchAll(/(?:from|import)\s*\(?\s*["'`](\.[^"'`]+)["'`]/g)].some((m) => usesEval(resolve(dirname(file), m[1])));
  cache.set(file, hit);
  return hit;
}
let pages = 0, evalPages = 0;
for (const f of files.filter((x) => x.endsWith('.html'))) {
  let html = readFileSync(f, 'utf8');
  const rel = relative(DIST, f);
  if (/<meta http-equiv="Content-Security-Policy"/i.test(html)) { problems.push(`${rel}: already has a policy; run a full build`); continue; }
  if (/(?:href|src)="[^"]*\/?private\//i.test(html)) problems.push(`${rel}: links to a private folder`);
  const hashes = new Set();
  let needsEval = false;
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const src = /\bsrc="([^"]+)"/.exec(attrs)?.[1];
    if (src) {
      if (!src.startsWith(BASE)) { problems.push(`${rel}: loads a script from ${src}`); continue; }
      needsEval ||= usesEval(join(DIST, src.slice(BASE.length)));
    } else if (!/type="application\/(ld\+)?json"/.test(attrs)) {
      const code = body.replace(/\r\n?/g, '\n');   // browsers hash the text after changing line ends to \n
      hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
      needsEval ||= EVAL.test(code) || [...code.matchAll(/["'`](\/[^"'`\s]+\.js)["'`]/g)].some((m) => m[1].startsWith(BASE) && usesEval(join(DIST, m[1].slice(BASE.length))));
    }
  }
  // an inline handler would be blocked without any message to the reader, so find it now
  const noScripts = html.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<(pre|textarea)\b[\s\S]*?<\/\1>/gi, '');
  const handler = /<[a-z][^<>]*\son[a-z]+="[^"]*"/i.exec(noScripts);
  if (handler) problems.push(`${rel}: inline handler, use addEventListener: ${handler[0].slice(0, 90)}`);

  const search = html.includes('id="search"');   // Pagefind runs WebAssembly
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${[...hashes].join(' ')}${needsEval ? " 'unsafe-eval'" : search ? " 'wasm-unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",   // the old notes use style="…"
    "img-src 'self' data:",
    "font-src 'self' data:",   // the build puts one small font inside the CSS
    "connect-src 'self' https://godbolt.org https://docs.google.com wss://yjqdvdlwmlberfunhgvo.supabase.co",   // run C++; send feedback; people online
    "worker-src 'self'",
    "form-action 'self'",
    "base-uri 'none'",
  ].join('; ');
  const out = html.replace(/<head\b[^>]*>(\s*<meta charset="[^"]*"\s*\/?>)?/i, (m) => `${m}<meta http-equiv="Content-Security-Policy" content="${policy}">`);
  if (out === html) { problems.push(`${rel}: no <head>, so no policy`); continue; }
  writeFileSync(f, out);
  pages++; if (needsEval) evalPages++;
}

if (problems.length) {
  console.error(`\n[secure] BUILD STOPPED. ${problems.length} problem(s). Do not publish dist.\n` + problems.slice(0, 20).map((p) => '  - ' + p).join('\n'));
  process.exit(1);
}
console.log(`[secure] ${files.length} files allowed, compared with ${checked} private files. Policy on ${pages} pages (${evalPages} need eval).`);
