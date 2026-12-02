// Dev mode: a hidden settings panel (issue #6). Type "devmode" anywhere outside a text box,
// or press ↑ ↑ ↓ ↓ ← → ← → B A, to open it. Settings are saved in this browser only (localStorage "cca-dev").
//   clipboard  allow copy / cut / paste and right-click during the mock assessments
//   testMin    Test 1 mock time limit in minutes (empty = 60)
//   paMin      mock ProgrAss time limit in minutes (empty = 60)
//   seed       fixed generator seed, so "Generate question" always builds the same numbers
// Load after generator.js. app.js and lockdown.js read window.CCA_DEV when they need a value.
(function () {
  var KEY = 'cca-dev';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(window.CCA_DEV)); } catch (e) {} badge(); }
  window.CCA_DEV = load();

  // a fixed seed replaces the random one, only while dev mode is on
  if (window.Generator) {
    var real = window.Generator.randomSeed;
    window.Generator.randomSeed = function () {
      var d = window.CCA_DEV, s = parseInt(d.seed, 10);
      return d.on && s >= 100000 && s <= 999999 ? s : real();
    };
  }

  var panel = null, tag = null;
  function css() {
    if (document.getElementById('dev-css')) return;
    var st = document.createElement('style');
    st.id = 'dev-css';
    st.textContent =
      '.dev-panel{position:fixed;right:16px;bottom:16px;z-index:10001;width:min(320px,calc(100vw - 32px));background:#0d0d0c;color:#d7f7c2;border:2px solid #3ddc84;font:13px/1.5 var(--mono,monospace);padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.45)}' +
      '.dev-panel h3{margin:0 0 8px;font:700 14px var(--mono,monospace);color:#3ddc84}' +
      '.dev-panel label{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:7px 0}' +
      '.dev-panel input[type=number],.dev-panel input[type=text]{width:90px;background:#1b1b19;color:#d7f7c2;border:1px solid #3ddc84;padding:3px 6px;font:inherit}' +
      '.dev-panel .row{display:flex;gap:8px;margin-top:10px}.dev-panel button{font:inherit;background:#3ddc84;color:#0d0d0c;border:0;padding:4px 10px;cursor:pointer}' +
      '.dev-panel button.ghost{background:transparent;color:#3ddc84;border:1px solid #3ddc84}.dev-panel small{opacity:.7}' +
      '.dev-tag{position:fixed;left:12px;bottom:12px;z-index:10001;font:700 11px var(--mono,monospace);background:#3ddc84;color:#0d0d0c;padding:2px 7px;cursor:pointer}' +
      '@media (max-width:680px){.dev-tag{bottom:70px}}';
    document.head.appendChild(st);
  }
  function badge() {
    css();
    if (!tag) { tag = document.createElement('button'); tag.type = 'button'; tag.className = 'dev-tag'; tag.textContent = 'DEV'; tag.title = 'Dev mode is on (click for settings)'; tag.onclick = open; document.body.appendChild(tag); }
    tag.hidden = !window.CCA_DEV.on;
  }
  function open() {
    css();
    if (panel) panel.remove();
    var d = window.CCA_DEV;
    panel = document.createElement('div');
    panel.className = 'dev-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Dev mode settings');
    panel.innerHTML = '<h3>&gt; dev mode_</h3>' +
      '<label>Dev mode on <input type="checkbox" data-k="on"></label>' +
      '<label>Allow copy / paste in mocks <input type="checkbox" data-k="clipboard"></label>' +
      '<label>Test 1 mock minutes <input type="number" min="1" max="600" placeholder="60" data-k="testMin"></label>' +
      '<label>ProgrAss mock minutes <input type="number" min="1" max="600" placeholder="60" data-k="paMin"></label>' +
      '<label>Generator seed <input type="text" inputmode="numeric" placeholder="random" maxlength="6" data-k="seed"></label>' +
      '<small>Seed: 6 digits (100000 to 999999). Time limits apply to the next mock you start. Saved in this browser only.</small>' +
      '<div class="row"><button type="button" data-close>Close</button><button type="button" class="ghost" data-reset>Reset all</button></div>';
    panel.querySelectorAll('[data-k]').forEach(function (inp) {
      var k = inp.getAttribute('data-k');
      if (inp.type === 'checkbox') inp.checked = !!d[k]; else inp.value = d[k] || '';
      inp.addEventListener(inp.type === 'checkbox' ? 'change' : 'input', function () {
        d[k] = inp.type === 'checkbox' ? inp.checked : inp.value.trim();
        if (k !== 'on' && !d.on && (inp.checked || inp.value)) { d.on = true; panel.querySelector('[data-k="on"]').checked = true; }
        save();
      });
    });
    panel.querySelector('[data-close]').onclick = function () { panel.remove(); panel = null; };
    panel.querySelector('[data-reset]').onclick = function () { window.CCA_DEV = {}; save(); panel.remove(); panel = null; };
    document.body.appendChild(panel);
    panel.querySelector('[data-k="on"]').focus();
  }

  // the secret: "devmode" typed outside a text box, or the classic arrow-key code
  var typed = '', KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'], seq = [];
  document.addEventListener('keydown', function (e) {
    var t = e.target, inBox = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable || (t.closest && t.closest('.CodeMirror'));
    var k = (e.key || '').toLowerCase();
    seq.push(k); seq = seq.slice(-KONAMI.length);
    if (seq.join() === KONAMI.join()) { seq = []; window.CCA_DEV.on = true; save(); open(); return; }
    if (inBox || k.length !== 1) return;
    typed = (typed + k).slice(-7);
    if (typed === 'devmode') { typed = ''; window.CCA_DEV.on = true; save(); open(); }
  });
  if (document.body) badge(); else document.addEventListener('DOMContentLoaded', badge);
})();
