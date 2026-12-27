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
/** Loads PoP notes and every problem file, in the same order as the old index.html (new files are picked up by themselves). */
function pop() {
  if (popCache) return popCache;
  const html = readFileSync(join(ROOT, 'principles-of-programming/index.html'), 'utf8');
  const files = [...html.matchAll(/src="(data\/(?:material|problems[^"?]*|expected|tests-more)\.js)/g)].map((m) => 'principles-of-programming/' + m[1]);
  return (popCache = load(files));
}

export function popNotes(): Note[] { return pop().MATERIAL; }

export interface Test { vars?: string; stdin?: string; files?: Record<string, string>; hidden: boolean; expected: string }
export interface Problem {
  id: string; title: string; level: number; desc: string; solution: string; set: string; topic: string; template: string;
  outFiles?: string[]; tests: Test[];
}

export const GROUPS = ['Sequence', 'Selection', 'Repetition', 'Files', 'Functions', 'Arrays', 'Pointers'];
export function groupOf(p: { topic: string }): string { return GROUPS.find((g) => p.topic.startsWith(g)) ?? 'Other'; }

let allCache: Problem[] | null = null;
/** Every bank problem, sorted like the old site (by topic group, then level), with expected output on each test. */
export function popAllProblems(): Problem[] {
  if (allCache) return allCache;
  const w = pop();
  const exp = w.PROBLEM_EXPECTED || {};
  const list: Problem[] = (w.PROBLEMS as any[]).map((p) => ({
    ...p,
    tests: p.tests.map((t: any, i: number) => ({ ...t, hidden: !!t.hidden, expected: t.expected ?? (exp[p.id] || [])[i] ?? '' })),
  }));
  // stable sort, same rule as the old app.js
  return (allCache = list.map((p, i) => [p, i] as const)
    .sort((a, b) => GROUPS.indexOf(groupOf(a[0])) - GROUPS.indexOf(groupOf(b[0])) || a[0].level - b[0].level || a[1] - b[1])
    .map((x) => x[0]));
}

export function popProblems(set: string): Problem[] { return popAllProblems().filter((p) => p.set === set); }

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

// ---------------- Computer Organisation ----------------
// The CO scripts declare their data with top-level const, so they run as one script with a line at the end
// that hands the data out. app.js (the old router and views) is not loaded.
export interface CoSection { id: string; title: string; html: string }
export interface CoTopic { id: string; num: number; title: string; sub: string; weight: string; sections: CoSection[] }
export interface CoAnswer { g: string; q: string; ans: string; html: string }
export interface CoTool { id: string; title: string; tag: string; topic: number }

let coCache: { topics: CoTopic[]; cheat: string; answers: CoAnswer[]; groups: Record<string, { name: string }>; extraTools: CoTool[] } | null = null;
export const CO_SCRIPTS = () => {
  const html = readFileSync(join(ROOT, 'computer-organisation/index.html'), 'utf8');
  return [...html.matchAll(/src="(js\/[a-z0-9]+\.js)/g)].map((m) => m[1]).filter((f) => f !== 'js/app.js');
};
export function co() {
  if (coCache) return coCache;
  const src = CO_SCRIPTS().map((f) => readFileSync(join(ROOT, 'computer-organisation', f), 'utf8')).join('\n;\n') +
    '\n;globalThis.__CO = { TOPICS, CHEAT, ANS, TUT_GROUPS, EXTRA_TOOLS: window.EXTRA_TOOLS || [] };';
  const noop = () => {};
  const el = () => ({ addEventListener: noop, appendChild: noop, setAttribute: noop, style: {}, classList: { add: noop, remove: noop, toggle: noop } });
  const ctx: any = vm.createContext({
    document: { addEventListener: noop, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: el, head: el(), body: el(), documentElement: el() },
    localStorage: { getItem: () => null, setItem: noop }, console,
  });
  ctx.window = ctx;
  vm.runInContext(src, ctx, { filename: 'co-scripts.js' });
  const d = ctx.__CO;
  coCache = {
    topics: d.TOPICS,
    cheat: d.CHEAT,
    groups: d.TUT_GROUPS,
    answers: d.ANS.map((a: any) => { const r = a.f(); return { g: a.g, q: a.q, ans: r.ans, html: r.html }; }),
    extraTools: d.EXTRA_TOOLS.map((t: any) => ({ id: t[0], title: t[1], tag: t[2], topic: +String(t[2]).match(/\d+/)![0] })),
  };
  return coCache;
}

/** Old CO hash links → new addresses; links to the lecturer's private files become plain text. */
export function coLinks(html: string, u: (p: string) => string): string {
  return html
    .replace(/<a\b[^>]*href="[^"]*private\/[^"]*"[^>]*>([\s\S]*?)<\/a>/g, '<span class="src">$1</span>')
    .replace(/href="#\/?([^"]*)"/g, (_, h: string) => {
      const [r, a] = h.split('/');
      if (r === 'learn') return `href="${u(`co/topics/${(a || 't1').replace(/^t/, '')}/`)}"`;
      if (r === 'tools') return `href="${u(a ? `co/tools/${a}/` : 'co/tools/')}"`;
      if (r === 'tutorials') return `href="${u('co/tutorials/')}"`;
      if (r === 'practice') return `href="${u('co/practice/')}"`;
      if (r === 'test' || r === 'tests') return `href="${u('co/tests/')}"`;
      if (r === 'cheat') return `href="${u('co/cheat-sheet/')}"`;
      return `href="${u('co/')}"`;
    });
}

// ---------- DS: the old site is one page with a panel per week; each panel becomes its own page ----------
export interface DsWeek { key: number; slug: string; name: string; title: string; desc: string; html: string; sections: { id: string; title: string }[] }
/** Old panel number → new address. 6 is the Exam Lab, 7 the archived Test 1 paper, 0 the old home. */
export const DS_SLUG: Record<number, string> = { 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 8: '6', 9: '7', 10: '9', 11: '10', 12: '11', 13: '13' };
let dsCache: { weeks: DsWeek[]; lab: DsWeek; test1: DsWeek; how: string } | null = null;
export function ds() {
  if (dsCache) return dsCache;
  const html = readFileSync(join(ROOT, 'discrete-structures/index.html'), 'utf8');
  const main = html.slice(html.indexOf('<main id="main">') + 16, html.indexOf('</main>'));
  const re = /<div class="week w(\d+)" data-week="\d+" id="week\d+" role="tabpanel"( hidden)?>/g;
  const marks = [...main.matchAll(re)];
  const blocks: Record<number, string> = {};
  marks.forEach((m, i) => {
    const end = i + 1 < marks.length ? marks[i + 1].index! : main.length;
    let body = main.slice(m.index! + m[0].length, end);
    body = body.slice(0, body.lastIndexOf('</div>'));
    blocks[+m[1]] = body;
  });
  const cards: Record<number, { name: string; title: string; desc: string }> = {};
  for (const m of blocks[0].matchAll(/data-open-week="(\d+)"><span class="wnum">([^<]*)<\/span><b>([^<]*)<\/b><span class="wdesc">([^<]*)<\/span>/g)) {
    cards[+m[1]] ??= { name: m[2], title: m[3], desc: m[4] };
  }
  const make = (key: number, slug: string): DsWeek => {
    const body = blocks[key];
    const sections = [...body.matchAll(/<section[^>]*id="([^"]+)"[^>]*>\s*<h2>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], title: m[2].replace(/<[^>]+>/g, '') }));
    return { key, slug, ...cards[key], html: body, sections };
  };
  const how = (blocks[0].match(/<section id="w0-how">([\s\S]*?)<\/section>/) || ['', ''])[1];
  dsCache = {
    weeks: Object.entries(DS_SLUG).map(([k, s]) => make(+k, s)),
    lab: make(6, 'practice'),
    test1: { ...make(7, 'test-1'), name: 'Test 1 archive', title: 'Test 1 mock paper', desc: 'The timed mock paper on Chapters 1 to 3 and its marking scheme.' },
    how,
  };
  return dsCache;
}

// ---------- PoP Test 1 quiz (archived): the Moodle-style question bank ----------
export interface QuizQ { i: number; t: string; q: string; o: string[]; a: number[]; m: boolean; e: string; why?: string[]; past?: boolean }
export function popQuiz(): QuizQ[] {
  const d = 'principles-of-programming/data/';
  const w = load(['material', 'quiz', 'quiz-more', 'quiz-test1', 'quiz-extra', 'quiz-past', 'quiz-why'].map((f) => `${d}${f}.js`));
  const why = w.QUIZ_WHY || {};
  return (w.QUIZ as any[]).map((x, i) => ({ i, t: x.t, q: x.q, o: x.o, a: x.a, m: !!x.m || x.a.length > 1, e: x.e || '', why: x.w || why[x.q + '\u0001' + x.o[0]], past: !!x.p }));
}
