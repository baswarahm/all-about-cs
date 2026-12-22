// CO solvers. The 8 below are copied from the old app.js viewTools (they live inside that function there);
// the others come from topic*.js as window.EXTRA_TOOLS. Each tool: [id, title, tag, form HTML, () => working HTML].
type Tool = [string, string, string, string, () => string];
// the old scripts declare some helpers with top-level const (not on window), so names are looked up by indirect eval
const g: any = new Proxy({}, { get: (_, k) => { try { return (0, eval)(String(k)); } catch { return undefined; } } });
const $ = (s: string) => document.querySelector(s) as HTMLInputElement;
const baseSel = (id: string, v: number) => `<select id="${id}">${[2, 3, 4, 5, 6, 7, 8, 9, 10, 16].map((b) => `<option value="${b}" ${b === v ? 'selected' : ''}>base ${b}</option>`).join('')}</select>`;
const bitsSel = (id: string, v: number, opts = [4, 5, 6, 8, 12, 16]) => `<select id="${id}">${opts.map((b) => `<option ${b === v ? 'selected' : ''}>${b}</option>`).join('')}</select>`;

export function allTools(): Tool[] {
  const base: Tool[] = [
    ['conv', 'Base conversion', 'Topic 2', `<label>Number<input id="cVal" value="25.625" class="mono"></label><label>From${baseSel('cFrom', 10)}</label><label>To${baseSel('cTo', 2)}</label>`,
      () => g.convertExplain($('#cVal').value, +$('#cFrom').value, +$('#cTo').value).html],
    ['rep', 'Signed representations', 'Topic 3', `<label>Decimal<input id="rVal" value="-58" class="mono"></label><label>Bits${bitsSel('rBits', 8)}</label>`,
      () => { const v = parseInt($('#rVal').value, 10), n = +$('#rBits').value; if (isNaN(v) || Math.abs(v) > 2 ** (n - 1)) return `<p class="err">Enter an integer that fits in ${n} bits.</p>`; return g.threeRepExplain(v, n).html + g.rangeHTML(n); }],
    ['add', 'Add / subtract (2’s complement)', 'Topic 3', `<label>A<input id="aA" value="-120" class="mono"></label><label>Op<select id="aOp"><option value="+">+</option><option value="-">−</option></select></label><label>B<input id="aB" value="-20" class="mono"></label><label>Bits${bitsSel('aBits', 8)}</label>`,
      () => g.addTrace(parseInt($('#aA').value, 10), parseInt($('#aB').value, 10), +$('#aBits').value, $('#aOp').value).html],
    ['mul', 'Add-shift multiplication (unsigned)', 'Topic 3', `<label>M (multiplicand)<input id="mM" value="13" class="mono"></label><label>Q (multiplier)<input id="mQ" value="11" class="mono"></label><label>Bits${bitsSel('mBits', 4, [3, 4, 5, 6, 8])}</label>`,
      () => g.addShiftTrace(+$('#mM').value, +$('#mQ').value, +$('#mBits').value).html],
    ['booth', 'Booth’s algorithm (signed)', 'Topic 3', `<label>M (multiplicand)<input id="bM" value="7" class="mono"></label><label>Q (multiplier)<input id="bQ" value="-6" class="mono"></label><label>Bits${bitsSel('bBits', 4, [4, 5, 6, 8])}</label>`,
      () => g.boothTrace(+$('#bM').value, +$('#bQ').value, +$('#bBits').value).html],
    ['div', 'Restoring division', 'Topic 3', `<label>Dividend (Q)<input id="dQ" value="7" class="mono"></label><label>Divisor (M)<input id="dM" value="3" class="mono"></label><label>Bits${bitsSel('dBits', 4, [4, 5, 6, 8])}</label>`,
      () => g.divTrace(+$('#dQ').value, +$('#dM').value, +$('#dBits').value).html],
    ['ieee', 'IEEE 754 (32-bit)', 'Topic 3', `<label>Decimal to bits<input id="fVal" value="-12.75" class="mono"></label><label>or bits to decimal<input id="fBits" placeholder="0 10000011 0110…" class="mono"></label>`,
      () => ($('#fBits').value.trim() ? g.ieeeDecodeExplain($('#fBits').value).html : g.ieeeEncodeExplain(parseFloat($('#fVal').value)).html)],
    ['mips', 'CPI / MIPS / time', 'Topic 1', `<label>Clock (MHz)<input id="pF" value="400" class="mono"></label><label>Instructions<input id="pIc" value="2000000" class="mono"></label><label class="wide">Mix: CPI:% pairs<input id="pMix" value="1:60, 2:18, 4:12, 8:10" class="mono"></label>`,
      () => { const mix = $('#pMix').value.split(',').map((p) => p.split(':').map(Number)); if (mix.some((m) => m.length !== 2 || m.some(isNaN))) return '<p class="err">Write pairs like 1:60, 2:40</p>'; return g.mipsExplain(+$('#pF').value, mix, +$('#pIc').value || 0).html; }],
  ];
  return [...base, ...(g.EXTRA_TOOLS || [])];
}

/** Draw one solver into host: the form, "All steps / One step at a time", and the working (same as the old site). */
export function mountTool(host: HTMLElement, id: string) {
  const tool = allTools().find((t) => t[0] === id);
  if (!tool) { host.innerHTML = '<p>Solver not found.</p>'; return; }
  const [, , , form, fn] = tool;
  try { localStorage.setItem('co1:tool', id); } catch {}
  host.innerHTML = `
    <form class="tool-form" id="svForm">${form}</form>
    <div class="sv-bar"><span>Working</span><div class="sv-mode" role="group" aria-label="How to show the working">
      <button type="button" data-mode="all" aria-pressed="true">All steps</button><button type="button" data-mode="step" aria-pressed="false">One step at a time</button></div></div>
    <div class="tool-out" id="svOut" aria-live="polite"></div>
    <div class="sv-stepper" id="svStep" hidden><button type="button" class="btn" id="svNext">Next step</button><button type="button" class="btn ghost" id="svAll">Show all</button><span id="svCount"></span></div>`;
  const q = <T extends HTMLElement>(s: string) => host.querySelector<T>(s)!;
  const out = q('#svOut'), stepper = q('#svStep');
  let mode = 'all', shown = 0;
  // a step is one block of the working; inside a table, each row (a cycle) is its own step
  const steps = () => {
    const st: { el: HTMLElement; box?: Element }[] = [];
    [...out.children].forEach((el) => {
      const rows = [...el.querySelectorAll('tr')].filter((tr) => !tr.querySelector('th'));
      if (rows.length > 1) rows.forEach((r) => st.push({ el: r, box: el })); else st.push({ el: el as HTMLElement });
    });
    return st;
  };
  const paint = () => {
    const st = steps(), step = mode === 'step';
    st.forEach((x, k) => { x.el.hidden = step && k >= shown; });
    [...out.children].forEach((el) => { if (st.some((x) => x.box === el)) (el as HTMLElement).hidden = step && !st.some((x, k) => x.box === el && k < shown); });
    stepper.hidden = !step || shown >= st.length;
    q('#svCount').textContent = step ? `Step ${Math.min(shown, st.length)} of ${st.length}` : '';
  };
  const run = () => { try { out.innerHTML = fn(); } catch { out.innerHTML = '<p class="err">Check your input.</p>'; } shown = 1; paint(); };
  q('#svForm').addEventListener('submit', (e) => e.preventDefault());
  q('#svForm').addEventListener('input', run);
  q('#svForm').addEventListener('change', run);
  run();
  host.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((b) => b.addEventListener('click', () => {
    mode = b.dataset.mode!; shown = 1;
    host.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    paint();
  }));
  q('#svNext').addEventListener('click', () => { shown++; paint(); steps()[shown - 1]?.el.scrollIntoView({ block: 'nearest' }); });
  q('#svAll').addEventListener('click', () => { shown = steps().length; paint(); });
}
