// CO calculation drills: endless questions with full working. The generators are copied from the old app.js;
// the helpers they call (convertExplain, addTrace…) are functions in the old scripts. Saved data: co1:drill, co1:drillSel.
import { u } from '../lib/site';
import { DRILL_TYPES } from '../lib/drills';
import { esc } from './store';
import { movedTo, store } from './co-data';

interface Q { q: string; ans: string; kind: 'num' | 'bits' | 'int'; ovf?: boolean; sol: () => string }
interface Drill { gen(): Q }
interface Stats { n: number; c: number; streak: number; best: number }
declare function rnd(a: number, b: number): number;
declare function pick<T>(xs: T[]): T;
declare function toBase(v: number, b: number): string;
declare function bin(v: number, n: number): string;
declare function invert(s: string): string;
declare function convertExplain(v: string, from: number, to: number): { html: string };
declare function threeRepExplain(v: number, n: number): { html: string };
declare function twosSteps(v: number, n: number): string;
declare function addTrace(a: number, b: number, n: number, op: string): { html: string; res: string; ovf: boolean };

const DRILLS: Record<string, Drill> = {
  'dec-bin': { gen() { const v = rnd(9, 255); return { q: `Convert <b>${v}</b><sub>10</sub> to binary.`, ans: v.toString(2), kind: 'num', sol: () => convertExplain(String(v), 10, 2).html }; } },
  'bin-dec': { gen() { const v = rnd(9, 255); const s = v.toString(2); return { q: `Convert <b class="mono">${s}</b><sub>2</sub> to decimal.`, ans: String(v), kind: 'num', sol: () => convertExplain(s, 2, 10).html }; } },
  'frac': { gen() { const v = rnd(2, 63) + pick(FRACS); if (Math.random() < .5) return { q: `Convert <b>${v}</b><sub>10</sub> to binary.`, ans: toBase(v, 2), kind: 'num', sol: () => convertExplain(String(v), 10, 2).html }; const s = toBase(v, 2); return { q: `Convert <b class="mono">${s}</b><sub>2</sub> to decimal.`, ans: String(v), kind: 'num', sol: () => convertExplain(s, 2, 10).html }; } },
  'hex': { gen() {
    const v = rnd(20, 4095), h = v.toString(16).toUpperCase(), b = v.toString(2);
    return pick([
      { q: `Convert <b class="mono">${b}</b><sub>2</sub> to hexadecimal.`, ans: h, kind: 'num', sol: () => convertExplain(b, 2, 16).html },
      { q: `Convert <b class="mono">${h}</b><sub>16</sub> to binary.`, ans: b, kind: 'num', sol: () => convertExplain(h, 16, 2).html },
      { q: `Convert <b class="mono">${h}</b><sub>16</sub> to decimal.`, ans: String(v), kind: 'num', sol: () => convertExplain(h, 16, 10).html },
      { q: `Convert <b>${v}</b><sub>10</sub> to hexadecimal.`, ans: h, kind: 'num', sol: () => convertExplain(String(v), 10, 16).html }]);
  } },
  'oct': { gen() {
    const v = rnd(20, 4095), o = v.toString(8), h = v.toString(16).toUpperCase(), b = v.toString(2);
    return pick([
      { q: `Convert <b class="mono">${b}</b><sub>2</sub> to octal.`, ans: o, kind: 'num', sol: () => convertExplain(b, 2, 8).html },
      { q: `Convert <b class="mono">${o}</b><sub>8</sub> to hexadecimal.`, ans: h, kind: 'num', sol: () => convertExplain(o, 8, 16).html },
      { q: `Convert <b class="mono">${h}</b><sub>16</sub> to octal.`, ans: o, kind: 'num', sol: () => convertExplain(h, 16, 8).html },
      { q: `Convert <b class="mono">${o}</b><sub>8</sub> to decimal.`, ans: String(v), kind: 'num', sol: () => convertExplain(o, 8, 10).html }]);
  } },
  'twos': { gen() {
    const v = rnd(-128, -1);
    if (Math.random() < .5) return { q: `Write <b>${v}</b> in 8-bit 2's complement.`, ans: bin(v, 8), kind: 'bits', sol: () => twosSteps(v, 8) };
    const s = bin(v, 8); return { q: `What decimal value is <b class="mono">${s}</b> in 8-bit 2's complement?`, ans: String(v), kind: 'int', sol: () => `<p>MSB weight is −128: ${[...s].map((c, i) => c === '1' ? (i === 0 ? '−128' : '+ ' + 2 ** (7 - i)) : null).filter(Boolean).join(' ')} = <b>${v}</b></p>` };
  } },
  'reps': { gen() {
    const v = -rnd(1, 127), which = pick(['sm', 'one', 'two']);
    const ans = { sm: '1' + bin(-v, 7), one: invert(bin(-v, 8)), two: bin(v, 8) }[which]!;
    const name = { sm: 'sign-magnitude', one: "1's complement", two: "2's complement" }[which];
    return { q: `Write <b>${v}</b> in 8-bit <b>${name}</b>.`, ans, kind: 'bits', sol: () => threeRepExplain(v, 8).html };
  } },
  'addsub': { gen() {
    const op = pick(['+', '-']); let a = rnd(-128, 127), b = rnd(-127, 127);
    if (Math.random() < .6) { a = rnd(-100, 100); b = rnd(-100, 100); }
    const r = addTrace(a, b, 8, op);
    return { q: `Compute <b>${a} ${op === '-' ? '−' : '+'} ${b < 0 ? '(' + b + ')' : b}</b> in 8-bit 2's complement. Give the 8-bit result and say whether overflow occurs.`, ans: r.res, ovf: r.ovf, kind: 'bits', sol: () => r.html };
  } },
};
const FRACS = [0.5, 0.25, 0.75, 0.125, 0.375, 0.625, 0.875];

function norm(s: string, kind: Q['kind']) {
  s = String(s).toUpperCase().replace(/[\s_]/g, '').replace(/^\+/, '');
  if (kind === 'bits') return s;
  if (kind === 'int') return String(parseInt(s, 10));
  let [i, f = ''] = s.split('.');
  i = i.replace(/^0+(?=.)/, ''); f = f.replace(/0+$/, '');
  return i + (f ? '.' + f : '');
}

const root = document.querySelector<HTMLElement>('[data-drills]')!;
const types = root.querySelector<HTMLElement>('[data-types]')!, box = root.querySelector<HTMLElement>('[data-box]')!, line = root.querySelector<HTMLElement>('[data-stats]')!;
const stats = () => store.get<Stats>('drill', { n: 0, c: 0, streak: 0, best: 0 });
const fromHash = () => location.hash.replace(/^#\/?practice\/?/, '');
let cur = '';

function drawStats() {
  const s = stats();
  line.textContent = s.n ? `${s.c} of ${s.n} right (${Math.round((100 * s.c) / s.n)}%). ${s.streak} in a row now, best ${s.best}.` : 'Your score shows here after the first answer.';
}
const press = () => types.querySelectorAll<HTMLElement>('[data-d]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.d === cur)));
function next(focus = true) {
  const q = DRILLS[cur].gen();
  box.innerHTML = `<div class="q-top"><h2>${esc(DRILL_TYPES.find((d) => d.id === cur)!.label)}</h2><button type="button" class="btn quiet" data-calc>Calculator</button></div>
    <p class="q-big co-legacy" id="dq">${q.q}</p>
    <form autocomplete="off"><label for="da">Your answer</label>
      <div class="row"><input id="da" class="field" spellcheck="false" autocapitalize="characters" aria-describedby="dq" ${q.kind === 'bits' ? 'placeholder="8 bits, like 11010011"' : ''}>
      ${q.ovf !== undefined ? '<label class="ovf"><input type="checkbox" data-ovf> Overflow</label>' : ''}
      <button class="btn primary">Check</button><button type="button" class="btn" data-show>Show answer</button></div></form>
    <div data-fb aria-live="polite"></div>`;
  const f = box.querySelector('form')!, inp = box.querySelector<HTMLInputElement>('#da')!;
  const end = (ok: boolean, tried: boolean) => {
    if (tried) {
      const s = stats();
      s.n++; if (ok) { s.c++; s.streak++; s.best = Math.max(s.best, s.streak); } else s.streak = 0;
      store.set('drill', s); drawStats();
    }
    f.querySelectorAll<HTMLInputElement | HTMLButtonElement>('input, button').forEach((x) => (x.disabled = true));
    box.querySelector('[data-fb]')!.innerHTML = `<p class="banner ${ok ? 'ok' : tried ? 'bad' : 'info'}">${ok ? 'Correct.' : tried ? 'Not quite.' : ''} The answer is <b class="code">${q.ans}</b>${q.ovf !== undefined ? `, ${q.ovf ? 'with overflow' : 'no overflow'}` : ''}.</p>
      <p><button type="button" class="btn primary" data-new>Next question</button></p><h3>Working</h3><div class="co-legacy work">${q.sol()}</div>`;
    const n = box.querySelector<HTMLButtonElement>('[data-new]')!;
    n.onclick = () => next(); n.focus({ preventScroll: true });
  };
  f.onsubmit = (e) => {
    e.preventDefault();
    const v = inp.value.trim();
    if (!v) { inp.focus(); return; }
    let ok = norm(v, q.kind) === norm(q.ans, q.kind);
    if (q.ovf !== undefined) ok = ok && box.querySelector<HTMLInputElement>('[data-ovf]')!.checked === q.ovf;
    end(ok, true);
  };
  box.querySelector<HTMLButtonElement>('[data-show]')!.onclick = () => end(false, false);
  if (focus) inp.focus({ preventScroll: true });
}
function start() {
  const away = movedTo(u, ['practice']);
  if (away) { location.replace(away); return; }
  const want = [fromHash(), store.get('drillSel', 'dec-bin'), 'dec-bin'].find((k) => k in DRILLS)!;
  if (want === cur) return;
  cur = want; press(); drawStats(); next(false);
}
types.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-d]');
  if (!b) return;
  cur = b.dataset.d!; store.set('drillSel', cur);
  press();
  next();
});
addEventListener('hashchange', start);
start();
