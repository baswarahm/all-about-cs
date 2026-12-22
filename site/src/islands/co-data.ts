// Shared by the CO papers and drills. The question data and helpers come from the old scripts in
// public/legacy/co/ (top-level const and function there). Saved data keeps the old co1: keys.
export interface Question { t: number; q: string; o: string[]; a: number; e: string; w?: string[] }
export interface Paper { id: string; title: string; short: string; blurb: string; minutes: number; shuffle?: boolean; qs: Question[]; build?: () => Question[] }
export interface Run {
  mode: 'study' | 'exam'; seed: string; ans: (number | null)[]; flag: boolean[]; cur: number;
  start: number; elapsed: number; done: boolean; score?: number; qs?: Question[];
}
export interface Hist { score: number; n?: number; at: number; mode: string; ms: number }

declare const TESTS: Paper[];
declare const DYNAMIC: Paper[];
declare const WHY: Record<string, string[]>;

export const store = {
  get<T>(k: string, d: T): T { try { const v = localStorage.getItem('co1:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k: string, v: unknown) { try { localStorage.setItem('co1:' + k, JSON.stringify(v)); } catch {} },
  del(k: string) { try { localStorage.removeItem('co1:' + k); } catch {} },
};

// Test 1 is over: its papers are on the archive page
const ARCHIVED = ['past', 'mock1', 'mock2', 'random', 'bank1', 'bank2', 'bank3'];
export const isArchived = (id: string) => ARCHIVED.includes(id);
export const papers = (): Paper[] => [...TESTS, ...DYNAMIC];
export const why = (q: Question): string[] | undefined => (typeof WHY !== 'undefined' && WHY[q.q]) || q.w;

export const LETTERS = 'ABCD';
export const TOPIC: Record<number, string> = { 1: 'Introduction', 2: 'Number systems', 3: 'Arithmetic', 4: 'Digital logic', 5: 'Memory and instructions',
  6: 'Addressing modes', 7: 'CPU', 8: 'Control unit', 9: 'I/O and RAID', 10: 'Memory', 11: 'Cache' };

export const mmss = (ms: number) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

// The option order must stay the same as on the old site, because an unfinished attempt can be opened on both.
function seeded(seed: string) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
export function optOrder(p: Paper, i: number, attempt: string): number[] {
  const q = p.qs[i], idx = q.o.map((_, k) => k);
  if (!p.shuffle) return idx;
  const fixed = idx.filter((k) => /above/i.test(q.o[k]));
  const free = idx.filter((k) => !fixed.includes(k));
  const r = seeded(p.id + ':' + i + ':' + attempt);
  for (let k = free.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [free[k], free[j]] = [free[j], free[k]]; }
  return [...free, ...fixed];
}

/** Old hash links (#learn/t3, #tools/booth…) that still appear in saved chats and in some explanations. */
export function movedTo(u: (p?: string) => string, own: string[]): string | null {
  const h = location.hash.replace(/^#\/?/, ''), [r, a] = h.split('/');
  if (!r || own.includes(r)) return null;
  if (r === 'learn') return u('co/topics/' + (a ? a.replace(/^t/, '') + '/' : ''));
  if (r === 'tools') return u('co/tools/' + (a ? a + '/' : ''));
  if (r === 'test' || r === 'tests') return u('co/tests/') + '#' + h;
  if (r === 'practice') return u('co/practice/') + '#' + h;
  if (r === 'archive') return u('co/archive/');
  if (r === 'tutorials') return u('co/tutorials/');
  if (r === 'cheat') return u('co/cheat-sheet/');
  return r === 'home' ? u('co/') : null;
}
