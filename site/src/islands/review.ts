// Review queue (Leitner, 5 boxes: 1, 3, 7, 16, 35 days), stored in this browser only under review:v1.
// Also keeps the last 10 results per topic (tries:v1) for the progress page.
export type Outcome = 'wrong' | 'knew' | 'unsure' | 'guessed';
export interface RItem { id: string; course: 'pop' | 'co' | 'ds'; topic: string; title: string; url: string; kind: 'problem' | 'quiz' | 'section'; box: number; due: number }
const KEY = 'review:v1', TRIES = 'tries:v1', MASTERED = 'review:mastered';
export const DAYS = [1, 3, 7, 16, 35];
const read = <T>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const dayStart = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const inDays = (n: number) => dayStart() + n * 86400000;

function courseLink(url: string, course: string) {
  if (!['co','ds','pop'].includes(course) || typeof url !== 'string') return false;
  try {
    const target = new URL(url, location.href);
    return target.origin === location.origin && target.pathname.startsWith(import.meta.env.BASE_URL.replace(/\/?$/, '/') + course + '/');
  } catch { return false; }
}
export const queue = (): RItem[] => {
  const data = read<RItem[]>(KEY, []);
  return Array.isArray(data) ? data.filter(x => x && courseLink(x.url, x.course) &&
    [x.topic,x.title,x.id].every(v=>typeof v==='string') && Number.isFinite(x.due) &&
    Number.isInteger(x.box) && x.box>=1 && x.box<=5 && ['problem','section','quiz'].includes(x.kind)) : [];
};
export const dueNow = () => queue().filter((x) => x.due <= Date.now());
export const mastered = () => read<number>(MASTERED, 0);
export const tries = () => Object.fromEntries(Object.entries(read<Record<string, number[]>>(TRIES, {}))
  .filter(([k,v])=>/^(pop|ds|co):/.test(k) && Array.isArray(v) && v.every(n=>n===0||n===1)));

/** Record an answer. Wrong, unsure or guessed puts the item in the queue; "knew it" moves it up a box. */
export function rate(item: Omit<RItem, 'box' | 'due'>, outcome: Outcome) {
  const q = queue();
  const i = q.findIndex((x) => x.id === item.id);
  const cur = i >= 0 ? q[i] : null;
  let box: number | null;
  if (outcome === 'wrong' || outcome === 'guessed') box = 1;
  else if (outcome === 'unsure') box = cur ? cur.box : 1;
  else box = cur ? cur.box + 1 : null;          // knew it: not in the queue → stays out
  if (box !== null && box > DAYS.length) { box = null; write(MASTERED, mastered() + 1); }
  if (i >= 0) q.splice(i, 1);
  if (box !== null) q.push({ ...item, box, due: inDays(DAYS[box - 1]) });
  write(KEY, q);
  const t = tries(), k = `${item.course}:${item.topic}`;
  t[k] = [...(t[k] || []), outcome === 'wrong' ? 0 : 1].slice(-10);
  write(TRIES, t);
}

export function inQueue(id: string) { return queue().some((x) => x.id === id); }

/** "Knew it / Unsure / Guessed" buttons. Calls back once with the choice. */
export function confidence(host: HTMLElement, onPick: (o: Outcome) => void, prompt = 'How sure were you?') {
  host.innerHTML = `<div class="conf" role="group" aria-label="${prompt}"><span>${prompt}</span>
    <button type="button" class="btn" data-o="knew">Knew it</button><button type="button" class="btn" data-o="unsure">Unsure</button><button type="button" class="btn" data-o="guessed">Guessed</button></div>`;
  host.querySelectorAll<HTMLButtonElement>('[data-o]').forEach((b) => b.addEventListener('click', () => {
    const o = b.dataset.o as Outcome;
    onPick(o);
    host.innerHTML = `<p class="conf-done">${o === 'knew' ? 'Saved. If it was in your review, it comes back less often now.' : 'Saved. It comes back in your review tomorrow.'}</p>`;
  }));
}

/** A "Review later" button for each notes section (h2 inside section[id] or section > h2[id]). */
export function sectionButtons(root: ParentNode, course: RItem['course'], topic: string, page: string) {
  root.querySelectorAll<HTMLElement>('section').forEach((s) => {
    const h = s.querySelector<HTMLElement>(':scope > h2, :scope > .sec-h > h2');
    const id = s.id || h?.id;
    if (!h || !id || s.querySelector('.rv-later')) return;
    const item = { id: `${course}:${location.pathname}#${id}`, course, topic, title: `${page}: ${h.textContent!.trim()}`, url: `${location.pathname}#${id}`, kind: 'section' as const };
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'rv-later';
    const paint = () => { const on = inQueue(item.id); b.textContent = on ? 'In your review' : 'Review later'; b.setAttribute('aria-pressed', String(on)); };
    b.addEventListener('click', () => {
      if (inQueue(item.id)) { write(KEY, queue().filter((x) => x.id !== item.id)); } else rate(item, 'unsure');
      paint();
    });
    paint();
    h.insertAdjacentElement('afterend', b);
  });
}

/** Remember the last notes page per course, for "Continue" on the Today page. */
export function remember(course: RItem['course'], title: string) {
  const c = lastRead();
  c[course] = { url: location.pathname, title, at: Date.now() };
  write('continue:v1', c);
}
export const lastRead = () => Object.fromEntries(Object.entries(read<Record<string, { url: string; title: string; at: number }>>('continue:v1', {}))
  .filter(([c,x])=>x && courseLink(x.url,c) && typeof x.title==='string' && Number.isFinite(x.at)));

/** "Got it" ticks for Programming and Discrete notes (CO keeps its own old key, co1:read). */
const GOT = 'got:v1';
export const gotRead = () => read<Record<string, boolean>>(GOT, {});
/** Sections that are exercises, not reading, get no tick. The Progress page uses the same rule. */
export const NOT_READING = /-(recall|practice|checkpoint)$/;
export function gotTicks(root: ParentNode, page: string) {
  root.querySelectorAll<HTMLElement>('section').forEach((s) => {
    const h = s.querySelector<HTMLElement>(':scope > h2');
    const id = s.id || h?.id;
    if (!h || !id || NOT_READING.test(id) || s.querySelector('.got-it')) return;
    const key = `${page}#${id}`;
    const label = document.createElement('label'), box = document.createElement('input');
    label.className = 'got-it'; box.type = 'checkbox';
    box.setAttribute('aria-label', `Got it: ${h.textContent!.trim()}`);
    label.append(box, ' Got it');
    const mark = () => document.querySelector(`.toc a[href="#${CSS.escape(id)}"]`)?.classList.toggle('done', box.checked);
    box.checked = !!gotRead()[key]; mark();
    box.addEventListener('change', () => { const r = gotRead(); if (box.checked) r[key] = true; else delete r[key]; write(GOT, r); mark(); });
    const later = s.querySelector('.rv-later');
    const row = document.createElement('div'); row.className = 'sec-tools';
    h.after(row); row.append(label); if (later) row.append(later);
  });
}
