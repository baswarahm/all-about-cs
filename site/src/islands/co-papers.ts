// CO papers: the list, one paper in study or exam mode, and the results. Same rules and saved data as the old app.js.
import { u } from '../lib/site';
import { esc } from './store';
import { LETTERS, TOPIC, isArchived, mmss, movedTo, optOrder, papers, store, why, type Hist, type Paper, type Question, type Run } from './co-data';

const root = document.querySelector<HTMLElement>('[data-papers]')!;
const archive = root.dataset.papers === 'archive';
const list = root.querySelector<HTMLElement>('[data-list]')!;
const view = root.querySelector<HTMLElement>('[data-view]')!;
const $ = <T extends HTMLElement>(s: string) => view.querySelector<T>(s)!;
let cleanup: (() => void) | null = null;
const stop = () => { cleanup?.(); cleanup = null; };

function route() {
  const away = movedTo(u, ['tests', 'test', ...(archive ? ['archive'] : [])]);
  if (away) { location.replace(away); return; }
  stop();
  const [r, id] = location.hash.replace(/^#\/?/, '').split('/');
  const p = r === 'test' ? papers().find((x) => x.id === id) : undefined;
  list.hidden = !!p; view.hidden = !p;
  if (p) open(p); else drawList();
  scrollTo(0, 0);
}

function drawList() {
  root.querySelector('[data-rows]')!.innerHTML = papers().filter((p) => isArchived(p.id) === archive).map((p) => {
    const h = store.get<Hist[]>('hist:' + p.id, []), run = store.get<Run | null>('run:' + p.id, null);
    const going = !!run && !run.done, last = h[h.length - 1];
    const best = h.length ? Math.max(...h.map((x) => x.score / (x.n || 50))) : null;
    const facts = [`${p.minutes} minutes`, p.build ? 'New order every time' : `${p.qs.length} questions`];
    if (best !== null) facts.push(`Best ${Math.round(100 * best)}%`, `Last ${last.score} of ${last.n || 50}`);
    return `<li><div><h2><a href="#test/${p.id}">${esc(p.title)}</a></h2><p>${esc(p.blurb)}</p><ul class="facts">${facts.map((f) => `<li>${f}</li>`).join('')}</ul></div>
      <a class="btn" href="#test/${p.id}" aria-label="${going ? 'Continue' : 'Open'} ${esc(p.title)}">${going ? 'Continue' : 'Open'}</a></li>`;
  }).join('');
}

function open(base: Paper) {
  const run = store.get<Run | null>('run:' + base.id, null);
  // a paper with build() is made fresh; an attempt that is still going keeps its own questions
  const p: Paper = base.build ? { ...base, qs: run && !run.done && run.qs ? run.qs : base.build() } : base;
  if (run && !run.done && run.ans.length === p.qs.length) play(p, run); else intro(p, run?.done ? run : null);
}

const back = (p: Paper) => `<p class="back"><a href="${isArchived(p.id) ? u('co/archive/') : u('co/tests/')}#tests" data-back>${isArchived(p.id) ? 'Test 1 archive' : 'All papers'}</a></p>`;
const topicsIn = (p: Paper) => [...new Set(p.qs.map((q) => q.t))].sort((a, b) => a - b);

function intro(p: Paper, last: Run | null) {
  const t = topicsIn(p), seen = last && (!p.build || last.qs);
  view.innerHTML = `${back(p)}<h1 tabindex="-1">${esc(p.title)}</h1><p class="lede">${esc(p.blurb)}</p>
    <p>${p.qs.length} questions, ${p.minutes} minutes in exam mode.${t.length > 1 ? ' ' + t.map((x) => `Topic ${x}: ${p.qs.filter((q) => q.t === x).length}`).join(', ') + '.' : ''}</p>
    <div class="modes">
      <button type="button" data-mode="study"><b>Study mode</b><span>See the answer and the reason after each question. No time limit. Good for a first attempt.</span></button>
      <button type="button" data-mode="exam"><b>Exam mode</b><span>${p.minutes} minutes on the clock. Answers and reasons come after you submit.</span></button>
    </div>
    ${seen ? `<p><button type="button" class="btn" data-last>See your last result (${last.score} of ${last.qs?.length ?? last.ans.length})</button></p>` : ''}
    <p class="hint keys">Keyboard: <kbd>A</kbd> to <kbd>D</kbd> to answer, <kbd>←</kbd> <kbd>→</kbd> to move, <kbd>F</kbd> to flag.</p>`;
  view.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    const n = p.qs.length;
    const run: Run = { mode: b.dataset.mode as Run['mode'], seed: Date.now().toString(36), ans: Array(n).fill(null), flag: Array(n).fill(false), cur: 0, start: Date.now(), elapsed: 0, done: false };
    if (p.build) run.qs = p.qs;
    store.set('run:' + p.id, run);
    play(p, run);
    scrollTo(0, 0);
  }));
  view.querySelector('[data-last]')?.addEventListener('click', () => results(p.build ? { ...p, qs: last!.qs! } : p, last!));
}

const reasons = (q: Question, ord: number[], mine: number | null) => {
  const w = why(q);
  return w ? `<h3>Why each option</h3><ul class="reasons">${ord.map((k, j) => `<li class="${k === q.a ? 'ok' : ''}"><b>${LETTERS[j]}</b><span>${k === q.a ? '<strong>Correct.</strong> ' : ''}${w[k].replace(/^Correct\.\s*/, '')}${mine === k ? ' <em>(your answer)</em>' : ''}</span></li>`).join('')}</ul>` : '';
};

function play(p: Paper, run: Run) {
  stop();
  const N = p.qs.length, study = run.mode === 'study';
  const save = () => store.set('run:' + p.id, run);
  run.start = Date.now() - (run.elapsed || 0);
  view.innerHTML = `${back(p)}
    <div class="run-head"><h1>${esc(p.short)}</h1><p>${study ? 'Study mode' : 'Exam mode'}. <span data-count></span></p>
      <p class="time" data-time></p><button type="button" class="btn" data-submit>Submit</button></div>
    <div class="ask" data-ask hidden role="alertdialog" aria-label="Please confirm"></div>
    <div class="run-main"><section data-q aria-label="Question"></section>
      <details class="nums" data-nums><summary>All questions</summary><ol data-grid></ol>
        <button type="button" class="btn quiet" data-restart>Start again</button></details></div>`;
  const qBox = $('[data-q]'), grid = $('[data-grid]'), askBox = $('[data-ask]');
  const wide = matchMedia('(min-width: 900px)');
  $<HTMLDetailsElement>('[data-nums]').open = wide.matches;

  const ask = (text: string, yes: string, onYes: () => void, no: string, onNo?: () => void) => {
    askBox.innerHTML = `<p>${text}</p><p><button type="button" class="btn primary" data-yes>${yes}</button> <button type="button" class="btn" data-no>${no}</button></p>`;
    askBox.hidden = false;
    askBox.querySelector<HTMLButtonElement>('[data-yes]')!.onclick = () => { askBox.hidden = true; onYes(); };
    const n = askBox.querySelector<HTMLButtonElement>('[data-no]')!;
    n.onclick = () => { askBox.hidden = true; onNo?.(); };
    n.focus();
  };

  function drawGrid() {
    grid.innerHTML = p.qs.map((q, i) => {
      const a = run.ans[i], state = a === null ? '' : !study ? 'answered' : a === q.a ? 'right' : 'wrong';
      return `<li><button type="button" class="${state}${run.flag[i] ? ' flagged' : ''}" data-i="${i}" ${i === run.cur ? 'aria-current="true"' : ''}
        aria-label="Question ${i + 1}${state ? ', ' + state : ''}${run.flag[i] ? ', flagged' : ''}">${i + 1}</button></li>`;
    }).join('');
    const n = run.ans.filter((x) => x !== null).length;
    const c = p.qs.filter((q, i) => run.ans[i] === q.a).length;
    $('[data-count]').textContent = `${n} of ${N} answered` + (study && n ? `, ${c} right` : '');
  }

  function draw(focus?: string) {
    const i = run.cur, q = p.qs[i], ord = optOrder(p, i, run.seed), mine = run.ans[i], shown = study && mine !== null;
    qBox.innerHTML = `
      <div class="q-top"><h2 tabindex="-1">Question ${i + 1} <span>of ${N}</span></h2><p>Topic ${q.t}, ${TOPIC[q.t]}</p>
        <button type="button" class="btn quiet" data-flag aria-pressed="${run.flag[i]}">${run.flag[i] ? 'Flagged' : 'Flag'}</button>
        <button type="button" class="btn quiet" data-calc>Calculator</button></div>
      <div class="q-text co-legacy">${q.q}</div>
      <div class="opts co-legacy">${ord.map((k, j) => {
        const cls = shown ? (k === q.a ? 'right' : k === mine ? 'wrong' : '') : '';
        const note = shown && k === q.a ? '<em>Correct answer</em>' : shown && k === mine ? '<em>Your answer</em>' : '';
        return `<button type="button" class="${cls}" data-k="${k}" aria-pressed="${k === mine}" ${shown ? 'disabled' : ''}><b>${LETTERS[j]}</b><span>${q.o[k]}</span>${note}</button>`;
      }).join('')}</div>
      <div data-res aria-live="polite">${shown ? `<p class="banner ${mine === q.a ? 'ok' : 'bad'}">${mine === q.a ? 'Correct.' : `Not quite. The answer is ${LETTERS[ord.indexOf(q.a)]}.`}</p>
        <div class="why co-legacy"><p>${q.e}</p>${reasons(q, ord, mine)}</div>` : ''}</div>
      <p class="move"><button type="button" class="btn" data-prev ${i === 0 ? 'disabled' : ''}>Previous</button>
        <button type="button" class="btn primary" data-next>${i < N - 1 ? 'Next' : 'Finish and submit'}</button></p>`;
    qBox.querySelectorAll<HTMLButtonElement>('[data-k]').forEach((b) => (b.onclick = () => choose(+b.dataset.k!)));
    $('[data-flag]').onclick = flag;
    $('[data-prev]').onclick = () => go(i - 1);
    $('[data-next]').onclick = () => (i < N - 1 ? go(i + 1) : submit());
    drawGrid();
    if (focus) qBox.querySelector<HTMLElement>(focus)?.focus({ preventScroll: true });
  }
  let auto = 0;
  function choose(k: number) {
    const i = run.cur;
    if (k === undefined || (study && run.ans[i] !== null)) return;
    run.ans[i] = k; save();
    draw(study ? '[data-next]' : `[data-k="${k}"]`);
    clearTimeout(auto);
    if (!study && i < N - 1) auto = window.setTimeout(() => { if (run.cur === i && !run.done) go(i + 1); }, 220);
  }
  function flag() { run.flag[run.cur] = !run.flag[run.cur]; save(); draw('[data-flag]'); }
  function go(i: number) {
    if (i < 0 || i >= N) return;
    clearTimeout(auto);
    run.cur = i; save(); draw('h2');
    if (qBox.getBoundingClientRect().top < 60 || !wide.matches) qBox.scrollIntoView({ block: 'start' });
  }
  function submit() {
    const left = run.ans.filter((x) => x === null).length;
    if (!left) return finish();
    ask(`${left} ${left === 1 ? 'question has' : 'questions have'} no answer yet.`, 'Submit anyway', () => finish(), 'Go to the first one', () => go(run.ans.indexOf(null)));
    askBox.scrollIntoView({ block: 'center' });
  }
  function finish(timeUp = false) {
    stop();
    run.elapsed = Date.now() - run.start; run.done = true;
    run.score = p.qs.filter((q, i) => run.ans[i] === q.a).length;
    save();
    const h = store.get<Hist[]>('hist:' + p.id, []);
    h.push({ score: run.score, n: N, at: Date.now(), mode: run.mode, ms: run.elapsed });
    store.set('hist:' + p.id, h);
    results(p, run, timeUp);
  }
  grid.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]'); if (b) go(+b.dataset.i!); });
  $('[data-submit]').onclick = submit;
  $('[data-restart]').onclick = () => ask('Start this paper again? Your answers in this attempt will be cleared.', 'Start again', () => { stop(); store.del('run:' + p.id); open(papers().find((x) => x.id === p.id)!); }, 'Keep going');

  const time = $('[data-time]');
  let ticks = 0;
  const tick = () => {
    run.elapsed = Date.now() - run.start;
    if (study) { time.textContent = mmss(run.elapsed); return; }
    const left = p.minutes * 60000 - run.elapsed;
    if (left <= 0) { finish(true); return; }
    time.textContent = `${mmss(left)} left`;
    time.classList.toggle('low', left < 5 * 60000);
  };
  const onKey = (e: KeyboardEvent) => {
    const el = e.target as HTMLElement;
    if (e.ctrlKey || e.metaKey || e.altKey || el.closest('input, textarea, select, .calc') || !askBox.hidden) return;
    const k = e.key.toUpperCase(), ord = optOrder(p, run.cur, run.seed);
    if (/^[A-D]$/.test(k)) choose(ord[LETTERS.indexOf(k)]);
    else if (/^[1-4]$/.test(k)) choose(ord[+k - 1]);
    else if (k === 'ARROWRIGHT') go(run.cur + 1);
    else if (k === 'ARROWLEFT') go(run.cur - 1);
    else if (k === 'F') flag();
  };
  const iv = window.setInterval(() => { tick(); if (!run.done && ++ticks % 10 === 0) save(); }, 1000);
  document.addEventListener('keydown', onKey);
  addEventListener('pagehide', save);
  cleanup = () => { clearInterval(iv); clearTimeout(auto); document.removeEventListener('keydown', onKey); removeEventListener('pagehide', save); if (!run.done) save(); };
  draw();
  tick();
}

function results(p: Paper, run: Run, timeUp = false) {
  stop();
  const N = p.qs.length, score = run.score ?? 0, pct = Math.round((100 * score) / N);
  const topics = topicsIn(p).map((t) => { const ids = p.qs.map((_, i) => i).filter((i) => p.qs[i].t === t); return { t, n: ids.length, c: ids.filter((i) => run.ans[i] === p.qs[i].a).length }; });
  const weak = [...topics].sort((a, b) => a.c / a.n - b.c / b.n)[0];
  const text = pct >= 85 ? 'You know this well.' : pct >= 70 ? 'Good. Go through the mistakes below.' : pct >= 50 ? 'About half right. Read the weak topic again, then try once more.' : 'Read the notes first, then try again.';
  view.innerHTML = `${back(p)}<h1 tabindex="-1">${score} of ${N} right (${pct}%)</h1>
    <p class="lede">${timeUp ? 'Time is up, so your answers were submitted. ' : ''}${text}</p>
    <p>${esc(p.title)}, ${run.mode === 'exam' ? 'exam mode' : 'study mode'}, ${mmss(run.elapsed)}.</p>
    <p class="move"><button type="button" class="btn primary" data-again>Try again</button>${weak.c < weak.n ? ` <a class="btn" href="${u(`co/topics/${weak.t}/`)}">Read Topic ${weak.t} again</a>` : ''}</p>
    ${topics.length > 1 ? `<h2>By topic</h2><ul class="bars">${topics.map((x) => `<li><span>Topic ${x.t}, ${TOPIC[x.t]}</span><span class="bar" aria-hidden="true"><i style="width:${(100 * x.c) / x.n}%"></i></span><span>${x.c} of ${x.n}</span></li>`).join('')}</ul>` : ''}
    <h2>Check your answers</h2>
    <div class="seg" role="group" aria-label="Which questions to show"><button type="button" data-f="wrong">Wrong (${N - score})</button><button type="button" data-f="flag">Flagged (${run.flag.filter(Boolean).length})</button><button type="button" data-f="all">All (${N})</button></div>
    <ol class="review" data-rev></ol>`;
  const show = (f: string) => {
    view.querySelectorAll<HTMLElement>('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
    const rows = p.qs.map((q, i) => ({ q, i })).filter(({ q, i }) => f === 'all' || (f === 'wrong' ? run.ans[i] !== q.a : run.flag[i]));
    $('[data-rev]').innerHTML = rows.map(({ q, i }) => {
      const ord = optOrder(p, i, run.seed), mine = run.ans[i], ok = mine === q.a;
      return `<li><p class="mark ${ok ? 'ok' : 'bad'}">Question ${i + 1}. ${ok ? 'Correct' : mine === null ? 'No answer' : 'Wrong'}</p>
        <div class="q-text co-legacy">${q.q}</div>
        <ul class="opts co-legacy">${ord.map((k, j) => `<li class="${k === q.a ? 'right' : k === mine ? 'wrong' : ''}"><b>${LETTERS[j]}</b><span>${q.o[k]}</span>${k === q.a ? '<em>Correct answer</em>' : k === mine ? '<em>Your answer</em>' : ''}</li>`).join('')}</ul>
        <details class="why-more"${ok ? '' : ' open'}><summary>Why</summary><div class="why co-legacy"><p>${q.e}</p>${reasons(q, ord, mine)}</div></details></li>`;
    }).join('') || `<li>${f === 'wrong' ? 'No mistakes.' : 'You did not flag any question.'}</li>`;
  };
  view.querySelectorAll<HTMLElement>('[data-f]').forEach((b) => (b.onclick = () => show(b.dataset.f!)));
  $('[data-again]').onclick = () => { store.del('run:' + p.id); open(papers().find((x) => x.id === p.id)!); scrollTo(0, 0); };
  show(score === N ? 'all' : 'wrong');
  scrollTo(0, 0);
  $('h1').focus({ preventScroll: true });
}

addEventListener('hashchange', route);
route();
