// Reads the old site's data files at build time, so main stays the one place where content is written
// during the move. Each file sets window.X; we run it in a sandbox with a fake window and read X back.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';


const ROOT = process.env.LEGACY_ROOT!;   // set in astro.config.mjs: the old site's folder

function load(files: string[]): Record<string, any> {
  const win: Record<string, any> = { PROBLEMS: [] };
  const ctx = vm.createContext({ window: win, document: { getElementById: () => null } });
  for (const f of files) vm.runInContext(readFileSync(join(ROOT, f), 'utf8'), ctx, { filename: f });
  return win;
}

export interface Deadline {
  course: 'co' | 'ds' | 'pop' | 'all';
  kind: string;
  title: string;
  detail: string;
  start: string;   // ISO
  end: string;
  exact: boolean;
}

export function deadlines(): Deadline[] {
  const w = load(['shared/deadlines.js']);
  return (w.CS_DEADLINES as any[]).map((x) => ({
    course: x.c, kind: x.kind, title: x.t, detail: x.d,
    start: new Date(x.start.getTime()).toISOString(), end: new Date(x.end.getTime()).toISOString(),
    exact: !!x.exact,
  }));
}

export interface NoteSection { h: string; html: string }
export interface Note { id: string; week: string; title: string; test: string[]; sections: NoteSection[] }

let popCache: Record<string, any> | null = null;
function pop() {
  return (popCache ??= load(['principles-of-programming/data/material.js', 'principles-of-programming/data/problems-pointers.js']));
}

export function popNotes(): Note[] { return pop().MATERIAL; }

export interface Problem {
  id: string; title: string; level: number; desc: string; solution: string; set: string; topic: string; template: string;
  tests: { vars: string; hidden: boolean; expected: string }[];
}

export function popProblems(set: string): Problem[] {
  const w = pop();
  return (w.PROBLEMS as any[]).filter((p) => p.set === set).map((p) => ({
    ...p,
    tests: p.tests.map((t: any, i: number) => ({ ...t, expected: (w.PROBLEM_EXPECTED[p.id] || [])[i] ?? '' })),
  }));
}

/** A heading's id: "Pointers as function parameters" → "pointers-as-function-parameters". */
export function slug(s: string): string {
  return s.toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Old hash links inside PoP notes → new addresses (base-less; pass through u()). */
export function popLinks(html: string, u: (p: string) => string): string {
  return html.replace(/href="#\/([^"]*)"/g, (_, h: string) => {
    const [route, arg] = h.split('/');
    if (route === 'progass') return `href="${u('pop/practice/')}${arg?.startsWith('f:') ? '?topic=' + encodeURIComponent(arg.slice(2)) : ''}"`;
    if (route === 'generator') return `href="${u('pop/generator/')}"`;
    if (route === 'archive') return `href="${u('pop/archive/')}"`;
    if (route === 'material') return `href="${u('pop/notes/' + (arg ? arg + '/' : ''))}"`;
    if (route === 'playground') return `href="${u('pop/code/')}"`;
    return `href="${u('pop/')}"`;
  });
}
