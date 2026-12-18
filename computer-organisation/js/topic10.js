/* ============ topic10.js: Topic 10 Memory and Topic 11 Cache Memory (+ Tutorials 10–11) ============
   Loaded after topic9.js and before app.js. Adds: notes (TOPICS t10, t11), three tools (memory chip, Hamming code,
   cache mapping and trace), worked answers for Tutorials 10 and 11, bank questions and the Topic 10 / 11 papers. */
(function () {
  const $v = id => document.getElementById(id).value.trim();
  const log2 = n => Math.log2(n);
  const isPow2 = n => Number.isInteger(n) && n > 0 && (n & (n - 1)) === 0;
  // sizes like 16M, 64K, 512, 2G (bytes or words)
  function size(s) {
    const m = /^(\d+)\s*([KMG]?)/i.exec(String(s).replace(/B$/i, '').trim());
    if (!m) return NaN;
    return +m[1] * { '': 1, K: 1024, M: 1048576, G: 1073741824 }[m[2].toUpperCase()];
  }
  const nice = n => n >= 1073741824 && n % 1073741824 === 0 ? n / 1073741824 + 'G' : n >= 1048576 && n % 1048576 === 0 ? n / 1048576 + 'M' : n >= 1024 && n % 1024 === 0 ? n / 1024 + 'K' : String(n);
  const bin = (v, w) => w ? v.toString(2).padStart(w, '0') : '–';
  const hexw = (v, w) => w ? v.toString(16).toUpperCase().padStart(Math.ceil(w / 4), '0') : '–';

  /* ───────── 1. memory chip organisation ───────── */
  function chipReport(words, width, need) {
    const a = log2(words);
    let out = T(['', 'Value'], [
      ['Capacity', `${nice(words)} × ${width} = ${nice(words * width)} bits`],
      ['Address lines', `log₂(${nice(words)}) = <b>${a}</b>`],
      ['Data lines', `<b>${width}</b>`],
      ['Control lines', 'R/W and CS = 2'],
      ['Signal pins', `${a} + ${width} + 2 = <b>${a + width + 2}</b>`],
      ['Pins with power and ground', `<b>${a + width + 4}</b>`],
    ]);
    if (need) {
      const total = need.words * need.width, chips = total / (words * width);
      const across = need.width / width, deep = need.words / words;
      if (Number.isInteger(across) && Number.isInteger(deep) && across >= 1 && deep >= 1) {
        const extra = log2(deep);
        out += `<p><b>Building ${nice(need.words)} × ${need.width} from these chips:</b> ${across} chip${across > 1 ? 's' : ''} side by side for the ${need.width}-bit width × ${deep} row${deep > 1 ? 's' : ''} for the depth = <b>${chips} chips</b>.</p>
          <p>The memory needs log₂(${nice(need.words)}) = <b>${log2(need.words)}</b> address lines: ${a} go to every chip and the extra ${extra} line${extra === 1 ? ' feeds' : 's feed'} ${extra ? `a ${extra}-to-${deep} decoder that drives the CS (chip select) pins, so only one row of chips answers.` : 'are not needed (one row of chips).'}</p>`;
      } else out += '<p class="err">The memory to build must be a whole number of chips wide and deep.</p>';
    }
    return out;
  }
  window.EXTRA_TOOLS.push(['memchip', 'Memory chip: pins and number of chips', 'Topic 10',
    `<label>Chip words<input id="xMw" value="512" class="mono"></label><label>Bits per word<input id="xMb" value="8" class="mono"></label>` +
    `<label>Memory to build (words, optional)<input id="xMn" value="1K" class="mono"></label><label>Its word size<input id="xMnb" value="8" class="mono"></label>`,
    () => {
      const w = size($v('xMw')), b = +$v('xMb');
      if (!isPow2(w) || !(b >= 1 && b <= 64)) return '<p class="err">Chip words must be a power of 2 (e.g. 512, 1K, 4M) and bits per word 1–64.</p>';
      const nw = $v('xMn') ? size($v('xMn')) : 0, nb = +$v('xMnb') || b;
      if (nw && !isPow2(nw)) return '<p class="err">The memory to build must have a power-of-2 number of words.</p>';
      return chipReport(w, b, nw ? { words: nw, width: nb } : null);
    }]);

  /* ───────── 2. Hamming code (Stallings layout: check bits at positions 1, 2, 4, 8 …) ───────── */
  function hamLayout(M) {
    let K = 1; while ((1 << K) - 1 < M + K) K++;
    const pos = []; let d = 1;                       // pos[p] = 'C1' | 'D3' ...
    for (let p = 1; p <= M + K; p++) pos[p] = isPow2(p) ? 'C' + p : 'D' + d++;
    return { K, pos };
  }
  function hamCheck(bits, M) {   // bits: array of data bits D1..DM (index 1..M) → { c: {1:..,2:..}, rows }
    const { K, pos } = hamLayout(M), c = {}, rows = [];
    for (let k = 0; k < K; k++) {
      const cb = 1 << k, used = [];
      let v = 0;
      for (let p = 1; p < pos.length; p++) if (p & cb && pos[p][0] === 'D') { const i = +pos[p].slice(1); used.push(`${pos[p]}=${bits[i]}`); v ^= bits[i]; }
      c[cb] = v; rows.push([`C${cb}`, used.join(' ⊕ '), `<b>${v}</b>`]);
    }
    return { K, pos, c, rows };
  }
  const parseData = s => s.replace(/\s/g, '').split('').reverse().map(Number);  // typed MSB first → [D1..DM]
  function hamReport(dataStr, fetchedStr, storedStr) {
    const M = dataStr.length, D = [0].concat(parseData(dataStr));
    const r = hamCheck(D, M), keys = Object.keys(r.c).map(Number).sort((a, b) => b - a);
    const word = keys.map(k => r.c[k]).join('');
    let out = `<p><b>${M} data bits need K = ${r.K} check bits</b>, because 2<sup>K</sup> − 1 ≥ M + K: 2<sup>${r.K}</sup> − 1 = ${(1 << r.K) - 1} ≥ ${M + r.K}` + (r.K > 1 ? `, but 2<sup>${r.K - 1}</sup> − 1 = ${(1 << (r.K - 1)) - 1} &lt; ${M + r.K - 1}` : '') + '.</p>';
    out += '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Position</th>' + r.pos.slice(1).map((_, i) => `<th>${r.pos.length - 1 - i}</th>`).join('') + '</tr></thead><tbody>' +
      '<tr><td>Bit</td>' + r.pos.slice(1).reverse().map(n => `<td class="mono${n[0] === 'C' ? ' chg' : ''}">${n}</td>`).join('') + '</tr>' +
      '<tr><td>Value</td>' + r.pos.slice(1).reverse().map(n => `<td class="mono">${n[0] === 'C' ? r.c[+n.slice(1)] : D[+n.slice(1)]}</td>`).join('') + '</tr></tbody></table></div>';
    out += T(['Check bit', 'XOR of the data bits whose position has this bit set', 'Value'], r.rows);
    out += `<p>Check bits ${keys.map(k => 'C' + k).join(' ')} = <b class="mono">${word}</b>.</p>`;
    if (fetchedStr || storedStr) {
      const stored = storedStr || word;
      if (stored.length !== r.K) return out + `<p class="err">The stored check bits need ${r.K} bits.</p>`;
      const F = fetchedStr ? [0].concat(parseData(fetchedStr)) : D;
      if (fetchedStr && fetchedStr.length !== M) return out + '<p class="err">The fetched word must have the same length as the data word.</p>';
      const nr = hamCheck(F, M), nw = keys.map(k => nr.c[k]).join('');
      const syn = parseInt(stored, 2) ^ parseInt(nw, 2), sb = bin(syn, r.K);
      out += `<h4>Reading it back</h4>` + T(['', keys.map(k => 'C' + k).join(' ')], [['Stored (old) check bits', `<span class="mono">${stored}</span>`], ['Check bits of the fetched data (new)', `<span class="mono">${nw}</span>`], ['Syndrome = old ⊕ new', `<span class="mono"><b>${sb}</b></span> = ${syn}`]]);
      if (!syn) out += '<p><b>Syndrome 0: no error.</b></p>';
      else if (syn >= r.pos.length) out += '<p class="err">The syndrome points outside the word: more than one bit is wrong (Hamming SEC cannot correct this).</p>';
      else if (isPow2(syn)) out += `<p>Only one syndrome bit is 1, so the error is in check bit <b>C${syn}</b>. The data is fine.</p>`;
      else {
        const di = +r.pos[syn].slice(1), fixed = F.slice(); fixed[di] ^= 1;
        out += `<p>Syndrome ${syn} → position ${syn} = <b>${r.pos[syn]}</b> is wrong. Flip it: fetched <span class="mono">${F.slice(1).reverse().join('')}</span> → corrected <b class="mono">${fixed.slice(1).reverse().join('')}</b>.</p>`;
      }
    }
    return out;
  }
  window.EXTRA_TOOLS.push(['hamming', 'Hamming SEC code: check bits and syndrome', 'Topic 10',
    `<label>Data word (MSB first)<input id="xHd" value="00111001" class="mono"></label><label>Fetched data (optional)<input id="xHf" value="00111101" class="mono"></label>` +
    `<label>Stored check bits (optional)<input id="xHs" value="" class="mono" placeholder="worked out from the data word"></label>`,
    () => {
      const d = $v('xHd'), f = $v('xHf'), s = $v('xHs');
      if (!/^[01]{1,16}$/.test(d) || (f && !/^[01]+$/.test(f)) || (s && !/^[01]+$/.test(s))) return '<p class="err">Use binary digits only (data up to 16 bits).</p>';
      return hamReport(d, f, s);
    }]);

  /* ───────── 3. cache mapping: address fields and an access trace ───────── */
  function cacheReport(mem, unit, cache, block, map, k, addrs, repl) {
    const n = log2(mem), w = log2(block), lines = cache / block, s = n - w;
    const ways = map === 'direct' ? 1 : map === 'assoc' ? lines : k, sets = lines / ways, d = log2(sets);
    const tagw = s - d, field = map === 'direct' ? 'Line' : 'Set';
    let out = T(['', 'Value'], [
      ['Address length n', `log₂(${nice(mem)}) = <b>${n}</b> bits`],
      ['Blocks in main memory', `${nice(mem)} / ${block} = ${nice(mem / block)} = 2<sup>${s}</sup>`],
      ['Lines in cache', `${nice(cache)} / ${block} = <b>${nice(lines)}</b>`],
      [map === 'direct' ? 'Mapping' : 'Sets', map === 'direct' ? 'line = block mod ' + nice(lines) : map === 'assoc' ? 'one set holding every line (any block → any line)' : `${nice(sets)} sets of ${k} lines: set = block mod ${nice(sets)}`],
    ]);
    out += '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tag</th>' + (d ? `<th>${field}</th>` : '') + '<th>Word</th></tr></thead><tbody><tr>' +
      `<td class="mono">${tagw} bits</td>` + (d ? `<td class="mono">${d} bits</td>` : '') + `<td class="mono">${w} bits</td></tr></tbody></table></div>`;
    out += `<p class="muted small">Tag = s − ${map === 'direct' ? 'r' : 'd'} = ${s} − ${d} = ${tagw}. Each line also stores its ${tagw}-bit tag, so tag memory = ${nice(lines)} × ${tagw} bits.</p>`;
    if (!addrs.length) return out;
    const store = Array.from({ length: sets }, () => []);   // per set: [{tag, block, t}]
    let hits = 0, clock = 0;
    const rows = addrs.map(a => {
      clock++;
      const blk = Math.floor(a / block), set = d ? blk % sets : 0, tag = Math.floor(blk / sets), wd = a % block, S = store[set];
      const f = S.find(e => e.tag === tag);
      let res, note = '';
      if (f) { hits++; res = 'hit'; if (repl === 'LRU') f.t = clock; }
      else {
        res = 'miss';
        if (S.length < ways) { S.push({ tag, blk, t: clock }); note = 'loaded into an empty line'; }
        else { const v = S.reduce((x, y) => (y.t < x.t ? y : x)); note = `replaces block ${v.blk} (${repl})`; Object.assign(v, { tag, blk, t: clock }); }
      }
      return [`<span class="mono">${hexw(a, n)}</span>`, `<span class="mono">${bin(tag, tagw)}${d ? ' | ' + bin(set, d) : ''} | ${bin(wd, w)}</span>`, `${blk} (${blk.toString(16).toUpperCase()}h)`, d ? `${set} (${set.toString(16).toUpperCase()}h)` : '–', `<b class="${res === 'hit' ? 'ok' : 'err'}">${res}</b>`, note];
    });
    out += '<h4>Access trace</h4>' + T(['Address', `Tag${d ? ' | ' + field : ''} | Word`, 'Block', field, 'Result', ''], rows);
    out += `<p><b>Hits ${hits} / ${addrs.length}</b>: hit ratio = ${(hits / addrs.length * 100).toFixed(1)}%.</p>`;
    return out;
  }
  window.EXTRA_TOOLS.push(['cache', 'Cache mapping: address fields and hit/miss trace', 'Topic 11',
    `<label>Main memory size<input id="xCm" value="16M" class="mono"></label><label>Cache size<input id="xCc" value="64K" class="mono"></label><label>Block (line) size<input id="xCb" value="4" class="mono"></label>` +
    `<label>Mapping<select id="xCt"><option value="direct">Direct</option><option value="assoc">Fully associative</option><option value="set">Set associative</option></select></label>` +
    `<label>Lines per set (k-way)<input id="xCk" value="2" class="mono"></label><label>Replacement<select id="xCr"><option>LRU</option><option>FIFO</option></select></label>` +
    `<label>Addresses to trace, hex (optional)<input id="xCa" value="16339C 16339D 00FFF8 16339F" class="mono"></label>`,
    () => {
      const m = size($v('xCm')), c = size($v('xCc')), b = size($v('xCb')), t = $v('xCt'), k = +$v('xCk');
      if (![m, c, b].every(isPow2)) return '<p class="err">Memory, cache and block sizes must be powers of 2 (e.g. 16M, 64K, 4).</p>';
      if (!(b < c && c < m)) return '<p class="err">Need block &lt; cache &lt; main memory.</p>';
      if (m > 1073741824 * 4) return '<p class="err">Keep main memory at 4G or less.</p>';
      if (t === 'set' && (!isPow2(k) || k > c / b)) return '<p class="err">k must be a power of 2 and not more than the number of lines.</p>';
      const raw = $v('xCa').split(/[\s,]+/).filter(Boolean);
      if (raw.length > 40) return '<p class="err">Trace at most 40 addresses.</p>';
      const addrs = raw.map(h => parseInt(h, 16));
      if (addrs.some(a => !(a >= 0 && a < m))) return `<p class="err">Each address must be hex and less than ${nice(m)} (${m.toString(16).toUpperCase()}).</p>`;
      return cacheReport(m, 'bytes', c, b, t, k, addrs, $v('xCr'));
    }]);

  /* ───────── notes ───────── */
  TOPICS.push(
    { id: 't10', num: 10, title: 'Memory', sub: 'Characteristics of memory, the memory hierarchy, RAM (SRAM, DRAM) and ROM types, memory chip organisation and pins, Hamming error-correcting code and advanced DRAM', weight: 'Test 2 material',
      sections: [
        { id: 'char', title: 'Characteristics of memory', html: `
          ${T(['Characteristic', 'Meaning'], [
            ['Location', 'CPU (registers), internal (cache, main memory), external (disk, tape: secondary memory)'],
            ['Capacity', 'in bytes or words; word size is the natural unit (8, 16, 32 bits)'],
            ['Unit of transfer', 'internal: usually the data bus width (one word, or 64/128/256 bits); external: a block, much larger than a word. Addressable unit: 2<sup>A</sup> = N (A address bits, N units)'],
            ['Access method', '<b>sequential</b> (tape: read in order), <b>direct</b> (disk: jump near, then search), <b>random</b> (RAM: time does not depend on location), <b>associative</b> (cache: find by comparing part of the content)'],
            ['Performance', 'access time, memory cycle time (access + recovery), transfer rate'],
            ['Physical type', 'semiconductor (RAM), magnetic (disk, tape), optical (CD, DVD)'],
            ['Physical characteristics', 'volatile (lost without power, RAM) / non-volatile (disk) / non-erasable (ROM)'],
            ['Organisation', 'how bits are arranged into words, e.g. interleaved'],
          ])}
          <p><b>Transfer rate:</b> for RAM it is 1 / cycle time. For non-RAM, the time to read N bits is <b>T<sub>N</sub> = T<sub>A</sub> + N / R</b> (T<sub>A</sub> = average access time, R = transfer rate in bps).</p>
          <div class="tip"><b>Example (Tutorial 11 Q2):</b> access 50 ns + recharge 30 ns → cycle time 80 ns. With a 1-bit output the maximum rate is 1 / 80 ns = 12.5 million bits/s = <b>12.5 Mbps</b>.</div>` },
        { id: 'hier', title: 'The memory hierarchy', html: `
          <p>Three goals fight each other: <b>capacity</b>, <b>access time</b> and <b>cost</b>. Faster access → higher cost per bit; bigger capacity → lower cost per bit but slower access. The answer is not one memory but a <b>hierarchy</b>.</p>
          <pre class="mono">  Registers          ↑ faster, smaller, more expensive per bit
  L1 cache           │ accessed more often by the CPU
  L2 cache           │
  Main memory (RAM)  │
  Disk cache         │
  Magnetic disk      │
  Optical disc       ↓ slower, bigger, cheaper per bit
  Magnetic tape        accessed less often</pre>
          <p>Going <b>down</b>: cost per bit decreases, capacity increases, access time increases, and the CPU uses that level less often. It works because of <b>locality of reference</b>: programs use the same small area of memory for a while, so keeping that area in the fast levels gives most of the speed at a low average cost.</p>` },
        { id: 'ram', title: 'Semiconductor RAM: SRAM and DRAM', html: `
          <p>A memory cell has two stable states (1 and 0), can be written (at least once) and can be read. <b>RAM</b> can be read and written; both kinds are <b>volatile</b>.</p>
          ${T(['', 'SRAM (static)', 'DRAM (dynamic)'], [
            ['Stores a bit as', 'a flip-flop (6 transistors, T1–T6)', 'charge on a capacitor (1 transistor + 1 capacitor)'],
            ['Refresh', 'not needed while power is on', 'needed: the charge leaks in tens of ms, and a read empties it'],
            ['Size and cost', 'bigger cell, more expensive', 'simpler, smaller, denser, cheaper'],
            ['Speed', 'faster', 'slower'],
            ['Used for', '<b>cache</b>', '<b>main memory</b>'],
          ])}
          <p><b>SRAM:</b> state 1 = X high, Y low (T3, T6 on; T4, T5 off). The word line turns on T1 and T2 to read or write through bit lines b and b′.</p>
          <p><b>DRAM write:</b> put the voltage on the bit line, raise the word line, charge flows into the capacitor. <b>Read:</b> raise the word line, the charge flows onto the bit line, a <b>sense amplifier</b> compares it with a threshold. Reading discharges the capacitor, so the bit must be written back. A <b>refresh circuit</b> on the chip steps through every row (read and write back), which takes time and slows the chip a little.</p>` },
        { id: 'rom', title: 'ROM and its types', html: `
          <p><b>ROM</b> is non-volatile and read-only. Uses: microprograms, library subroutines, system programs (BIOS), function tables. The data is wired in at manufacture: large fixed cost and no room for error.</p>
          ${T(['Type', 'How it is written', 'How it is erased'], [
            ['Mask ROM', 'at the factory', 'never'],
            ['PROM', 'once, electrically, with special equipment (blow the fuse at P to get a 1)', 'never'],
            ['EPROM', 'electrically', 'whole chip by <b>UV light</b> (all cells first)'],
            ['EEPROM', 'electrically, byte by byte (writing is much slower than reading)', 'electrically, only the selected byte(s); more expensive and less dense'],
            ['Flash', 'electrically', 'electrically, a block or the whole chip at once (no byte-level erase); dense, cost between EPROM and EEPROM'],
          ])}
          <p>EPROM, EEPROM and flash are called <b>read-mostly</b> memories.</p>` },
        { id: 'chip', title: 'Organisation of a memory chip and its pins', html: `
          <p>Cells sit in an array: each row is a word, connected to a <b>word line</b> (W0, W1, …) from the <b>address decoder</b>. Each column has a sense/write circuit. <b>R/W</b> chooses read or write and <b>CS</b> (chip select) picks the chip in a multi-chip memory.</p>
          <p><b>Pins = address lines + data lines + R/W + CS (+ power + ground).</b> Example 16 × 8 (128 bits): 4 + 8 + 2 = 14 signals, 16 pins.</p>
          ${T(['1K bits organised as', 'Address', 'Data', 'Control', 'Pins'], [['128 × 8', '7', '8', '2', '17 + 2 = 19'], ['1024 × 1', '10', '1', '2', '13 + 2 = 15']])}
          <p>A 1K × 1 chip uses a 32 × 32 array: 5 address bits pick the row, the other 5 pick the column through a 32-to-1 multiplexer. Big DRAMs <b>multiplex</b> the row and column address on the same pins (RAS, CAS): a 16 Mbit chip as 2048 × 2048 × 4 needs only 11 address pins, and one more pin gives 4× the capacity.</p>
          <p><b>Building bigger memories:</b> put chips <b>side by side</b> to make the word wider, and in <b>rows</b> to get more words. Extra address bits go to a decoder that selects the row of chips through CS. E.g. 256K × 8 from 512 × 512-bit chips: 8 chips, each giving 1 bit of every word, and 18 address bits.</p>
          <p class="muted small">Try the <a href="#tools/memchip">memory chip tool</a>.</p>` },
        { id: 'ecc', title: 'Error correction: Hamming code', html: `
          <p><b>Hard failure</b>: a permanent physical defect. <b>Soft error</b>: random and not destructive (power supply problems, alpha particles). When a word (M bits) is written, a function f makes a K-bit code that is stored with it. On a read, f is computed again from the data and the two codes are compared: no error, error that can be corrected, or error that can only be reported.</p>
          <p><b>How many check bits?</b> The syndrome (old ⊕ new check bits) must name every bit position or "no error": <b>2<sup>K</sup> − 1 ≥ M + K</b>. M = 8 → K = 4 (15 ≥ 12; K = 3 gives 7 &lt; 11). M = 4 → K = 3.</p>
          <p><b>Layout:</b> check bits go in positions 1, 2, 4, 8 (powers of 2), data bits fill the rest in order: for 8 bits, positions 12…1 hold D8 D7 D6 D5 <b>C8</b> D4 D3 D2 <b>C4</b> D1 <b>C2 C1</b>.</p>
          <pre class="mono">C1 = D1 ⊕ D2 ⊕ D4 ⊕ D5 ⊕ D7      (positions with bit 1 set: 3 5 7 9 11)
C2 = D1 ⊕ D3 ⊕ D4 ⊕ D6 ⊕ D7      (3 6 7 10 11)
C4 = D2 ⊕ D3 ⊕ D4 ⊕ D8           (5 6 7 12)
C8 = D5 ⊕ D6 ⊕ D7 ⊕ D8           (9 10 11 12)</pre>
          <p><b>Slide example:</b> data 00111001 → C8 C4 C2 C1 = 0111. It is fetched as 00111101: new check bits 0001. Syndrome 0111 ⊕ 0001 = <b>0110 = 6</b> → position 6 = D3 is wrong; flip it back.</p>
          ${T(['Syndrome', 'Meaning'], [['all 0', 'no error'], ['exactly one 1 bit', 'the error is in a check bit: no correction of the data needed'], ['more than one 1 bit', 'its value is the position of the wrong data bit: invert it']])}
          <p class="muted small">Check your answers with the <a href="#tools/hamming">Hamming tool</a>.</p>` },
        { id: 'adv', title: 'Advanced DRAM organisation', html: `
          <p>Plain DRAM is asynchronous and slow compared with the CPU. Faster designs:</p>
          ${T(['Type', 'Idea'], [
            ['SDRAM (synchronous)', 'works with the system clock, so the CPU knows exactly when data is ready and does not wait; burst mode sends a block of data quickly'],
            ['DDR SDRAM', 'sends data on both the rising and the falling edge of the clock: twice the data rate'],
            ['RDRAM (Rambus)', 'a fast, narrow bus with block transfers and asynchronous, packet-based requests'],
            ['Cache DRAM (CDRAM)', 'a small SRAM cache on the DRAM chip'],
          ])}` },
      ] },
    { id: 't11', num: 11, title: 'Cache Memory', sub: 'Cache principles, cache read operation, direct, associative and set-associative mapping, replacement algorithms, write policies, line size, multilevel and split caches, Pentium 4 caches', weight: 'Test 2 material',
      sections: [
        { id: 'principle', title: 'What a cache does', html: `
          <p>A <b>cache</b> is a small, fast memory (SRAM) between the CPU and the large, slow main memory. It holds copies of parts of main memory.</p>
          <ol><li>The CPU asks for the word at address RA.</li><li>If the block holding RA is in the cache: <b>hit</b>, deliver the word fast.</li><li>If not: <b>miss</b>, read the whole block from main memory into a cache line, then deliver the word.</li></ol>
          <p>It works because of <b>locality of reference</b>: after one word is used, the same and nearby words are likely to be used soon.</p>
          <p><b>Structure:</b> main memory has 2<sup>n</sup> words in M = 2<sup>n</sup>/K blocks of K words. The cache has C lines of K words, with C ≪ M. A line cannot belong to one block for ever, so each line keeps a <b>tag</b> saying which block it holds.</p>` },
        { id: 'design', title: 'Elements of cache design', html: `
          <p>Size, mapping function, replacement algorithm, write policy, line size and number of caches.</p>
          <p><b>Size:</b> small enough that the average cost per bit is close to main memory, large enough that the average access time is close to the cache alone. Bigger is faster only up to a point (checking a big cache takes time). Examples: 80486 L1 8 KB; Pentium L1 8 KB + L2 256–512 KB.</p>
          <p><b>Running example:</b> cache 64 KB, blocks of 4 bytes → 16K = 2<sup>14</sup> lines; main memory 16 MB → 24-bit address, 4M blocks.</p>` },
        { id: 'direct', title: 'Direct mapping', html: `
          <p>Each block goes to <b>exactly one</b> line: <b>i = j mod m</b> (i line, j block number, m lines).</p>
          <pre class="mono">| Tag (s − r) | Line r | Word w |      example:  8 | 14 | 2   (24-bit address)</pre>
          ${T(['Item', 'Formula'], [['Address length', 's + w bits'], ['Block size = line size', '2<sup>w</sup>'], ['Blocks in main memory', '2<sup>s</sup>'], ['Lines in cache', 'm = 2<sup>r</sup>'], ['Tag size', 's − r bits']])}
          <p>With 4 lines: line 0 holds blocks 0, 4, 8, 12…; line 1 holds 1, 5, 9, 13… No two blocks in the same line have the same tag. To check: go to the line, compare its tag.</p>
          <p><b>Example:</b> address 16339C = 0001 0110 | 0011 0011 1001 11 | 00 → tag 16, line 0CE7, word 0.</p>
          <p><b>Pros:</b> simple, cheap. <b>Con:</b> a fixed place for each block. If a program keeps using two blocks that share a line, they keep throwing each other out (<b>thrashing</b>): very many misses.</p>
          <div class="tip"><b>Lecturer's small example</b> (32 words, 16 blocks of 2 words, 4 lines): address = T(2) L(2) W(1). Blocks 0–3 load into lines 0–3; block 4 replaces block 0 (both line 0); block 8 replaces block 4; block 15 replaces block 3.</div>` },
        { id: 'assoc', title: 'Associative mapping', html: `
          <p>A block can go into <b>any</b> line. The address is just <b>Tag (s bits) | Word (w bits)</b>: the tag is the whole block number. Every line's tag must be compared (in parallel), so the search hardware is expensive.</p>
          <pre class="mono">| Tag 22 | Word 2 |     FFFFFC → tag 3FFFFF, word 0</pre>
          <p>Lines in cache: not fixed by the address. Tag = s bits. <b>Best hit ratio</b> (no thrashing) but most expensive.</p>
          <div class="tip"><b>Lecturer's example:</b> address = T(4) W(1). Blocks 0, 3, 8, 15 fill lines 0–3 in any order; block 1 then replaces block 0, chosen by the replacement algorithm.</div>` },
        { id: 'set', title: 'Set-associative mapping', html: `
          <p>The cache is split into <b>v sets</b> of <b>k lines</b>. A block goes to one set, <b>i = j mod v</b>, but to any line inside it (<b>k-way</b>).</p>
          <pre class="mono">| Tag (s − d) | Set d | Word w |      example 2-way: 9 | 13 | 2</pre>
          ${T(['Item', 'Formula'], [['Lines per set', 'k'], ['Number of sets', 'v = 2<sup>d</sup>'], ['Lines in cache', 'k × v'], ['Tag size', 's − d bits']])}
          <p><b>Extremes:</b> k = 1, v = m is direct mapping; v = 1, k = m is fully associative. Popular: 2-way (v = m/2) and 4-way (a little better, at higher cost). Beyond about 4-way the hit ratio hardly improves.</p>
          <div class="tip"><b>Lecturer's example</b> (2-way, 4 lines → 2 sets): address = T(3) S(1) W(1). Even blocks go to set 0 (lines 0–1), odd blocks to set 1 (lines 2–3). Blocks 0 and 2 share set 0; block 8 then replaces block 0.</div>
          <p class="muted small">Work out the fields and trace hits and misses with the <a href="#tools/cache">cache mapping tool</a>.</p>` },
        { id: 'replace', title: 'Replacement algorithms', html: `
          <p><b>Direct:</b> no choice, the one line is replaced. <b>Associative and set-associative</b> (done in hardware for speed):</p>
          ${T(['Algorithm', 'Replaces', 'How'], [['LRU (least recently used)', 'the line not used for the longest time', 'a USE bit per line in 2-way: set to 1 when used, the other line to 0'], ['FIFO', 'the line that has been in the cache longest', 'round-robin / circular buffer'], ['LFU (least frequently used)', 'the line with the fewest hits', 'a counter per line'], ['Random', 'any line', 'only slightly worse than the others']])}` },
        { id: 'write', title: 'Write policy', html: `
          <p>A changed cache block must not be thrown away until main memory is up to date. Problems: other devices (I/O) use main memory, and several CPUs may each have a cache.</p>
          ${T(['', 'Write through', 'Write back'], [['Writes go to', 'cache <b>and</b> main memory every time', 'cache only; an <b>update (dirty) bit</b> is set'], ['Main memory', 'always valid', 'out of date until the block is written back on replacement'], ['Cost', 'lots of bus traffic, slow writes', 'less traffic; I/O must go through the cache'], ])}
          <p>About 15% of memory references are writes. With several caches, write through alone is not enough: <b>cache coherency</b> needs bus watching (snooping: a cache invalidates its copy when another controller writes that address), hardware transparency (extra hardware updates every copy) or non-cacheable memory (shared memory is never cached).</p>` },
        { id: 'line', title: 'Line size and number of caches', html: `
          <p><b>Line size:</b> a bigger block brings in more useful neighbours, so the hit ratio first goes up. Then it falls: fewer blocks fit in the cache (they get overwritten soon) and the extra words are farther from the one asked for.</p>
          <p><b>Multilevel caches:</b> an on-chip L1 avoids the bus and is very fast. An L2 (SRAM) still helps: without it, an L1 miss goes over the slow bus to DRAM. Modern L2 has its own data path and is now on the chip too; some CPUs add L3.</p>
          <p><b>Unified vs split:</b> a unified cache (instructions + data together) has a higher hit rate and balances the load itself, and only one cache is designed. The trend is to <b>split</b> L1 (instruction cache + data cache), because it stops the instruction prefetcher and the execution unit fighting over the cache, which matters for pipelines and superscalar CPUs.</p>
          ${T(['CPU', 'Cache'], [['80386', 'no on-chip cache'], ['80486', '8 KB, 16-byte lines, 4-way set associative'], ['Pentium', 'two L1 caches: data and instructions (split)'], ['Pentium III', 'adds an off-chip L3'], ['Pentium 4', 'L1 8 KB, 64-byte lines, 4-way; L2 256 KB, 128-byte lines, 8-way, feeding both L1s; L3 on chip']])}` },
      ] }
  );

  /* ───────── tutorials 10 and 11 ───────── */
  Object.assign(TUT_GROUPS, { T10: { name: 'Tutorial 10: Interfacing and communication' }, T11: { name: 'Tutorial 11: Memory' } });

  add('T10', 'Q1. Three peripherals whose output a person can understand', () => ({ ans: 'monitor (display), printer, speakers', html:
    '<p>Human-readable output devices: a <b>monitor / display screen</b>, a <b>printer</b> and <b>speakers / headphones</b> (also a projector or plotter). Disks and sensors are machine-readable, not human-readable.</p>' }));
  add('T10', 'Q2. Function of an I/O module and how it is connected', () => ({ ans: '(a) interface between CPU/memory and devices (b) system bus ↔ I/O module ↔ devices', html:
    '<p><b>(a)</b> It is the interface between the CPU and memory (system bus) and one or more peripherals, hiding their different speeds, formats and ways of working. Functions: <b>control and timing</b>, <b>processor communication</b> (command decoding, data, status reporting, address recognition), <b>device communication</b>, <b>data buffering</b> and <b>error detection</b>.</p>' +
    '<p><b>(b)</b></p><pre class="mono">        System bus\n  ──┬──────── Address lines ────────\n  ──┼──────── Data lines ───────────\n  ──┼──────── Control lines ────────\n    │\n ┌──┴──────────────────────────┐\n │ I/O module                  │\n │  data registers             │\n │  status/control registers   │\n │  I/O logic                  │\n │  external device interface ─┼── data, status, control ──► device 1\n │  external device interface ─┼── data, status, control ──► device 2\n └─────────────────────────────┘</pre>' }));
  add('T10', 'Q3. Programmed I/O vs interrupt-driven I/O', () => ({ ans: 'programmed: CPU keeps polling status; interrupt-driven: CPU does other work until the module interrupts', html:
    '<p><b>Programmed I/O:</b> the CPU sends the I/O command, then keeps <b>reading the status</b> of the module in a loop until the device is ready, then moves each word itself (I/O → CPU → memory). The CPU wastes its time waiting.</p>' +
    '<p><b>Interrupt-driven I/O:</b> the CPU sends the command and goes on with other work. When the module is ready it raises an <b>interrupt</b>; at the end of the current instruction the CPU saves its context (PC, PSW), runs the interrupt handler to move the data, then continues.</p>' +
    '<p><b>Key difference:</b> in programmed I/O the CPU <b>busy-waits</b> (polls) for the device; in interrupt-driven I/O the <b>device tells the CPU</b> when it is ready, so no waiting. (In both, every word still passes through the CPU, unlike DMA.)</p>' }));
  add('T10', 'Q4. Control, status or data transfer command?', () => ({ ans: '(a) status (b) control (c) status (d) control (e) status', html:
    T(['Command', 'Type', 'Why'], [['(a) Skip next instruction if flag is set', '<b>Status</b> (test)', 'tests a status flag'], ['(b) Seek a given record on a magnetic disk', '<b>Control</b>', 'tells the device to do an action'], ['(c) Check if I/O device is ready', '<b>Status</b> (test)', 'asks for the device state'], ['(d) Move printer paper to the beginning of the next page', '<b>Control</b>', 'a device action, no data moved'], ['(e) Read interface status register', '<b>Status</b>', 'reads status information, not data']]) }));
  add('T10', 'Q5. DMA cycle stealing: 4800 char/s into 32-bit words, CPU at 1 MIPS', () => ({ ans: 'about 0.12%', html:
    '<p>One 32-bit word holds 4 characters (1 byte each), so the DMA controller needs 4800 / 4 = <b>1200 words per second</b> = 1200 stolen bus cycles per second.</p>' +
    '<p>The CPU runs 10<sup>6</sup> instructions per second. Taking one memory cycle per instruction, each stolen cycle delays the CPU by one of those cycles:</p>' +
    '<p>slow-down = 1200 / 10<sup>6</sup> × 100% = <b>0.12%</b></p>' }));
  add('T10', 'Q6. 256 words from disk to memory at address 1780 by DMA', () => ({ ans: 'address 1780, count 256, read from disk (write to memory), disk device address', html:
    '<p>The CPU gives the DMA controller:</p>' + T(['Register / information', 'Initial value'], [['Address register (start address in memory)', '<b>1780</b>'], ['Word count (data count) register', '<b>256</b>'], ['Control: direction', '<b>read from the device</b> (disk → memory, i.e. write into memory)'], ['Device address', 'the address of the <b>magnetic disk</b> (I/O device)']]) +
    '<p>After each word the address goes up by 1 and the count goes down by 1. When the count reaches 0 the DMA controller interrupts the CPU.</p>' }));

  add('T11', 'Q1. The memory hierarchy and its trade-offs', () => ({ ans: 'registers → cache → main memory → disk → optical → tape', html:
    '<pre class="mono">Registers → L1/L2 cache → Main memory → Disk cache → Magnetic disk → Optical → Tape</pre>' +
    '<p><b>Going down:</b> cost per bit decreases, capacity increases, access time increases, and the CPU uses the level less often.</p><p><b>Going up:</b> faster and more expensive per bit, smaller capacity, used more often.</p>' +
    '<p>The designer wants large capacity, fast access and low cost at once, which no single technology gives. The hierarchy gets close to the speed of the top and the cost of the bottom because of <b>locality of reference</b>: most accesses hit the small fast levels.</p>' }));
  add('T11', 'Q2. DRAM: access 50 ns, recharge 30 ns', () => ({ ans: '(a) 80 ns (b) 12.5 Mbps', html:
    '<p><b>(a)</b> cycle time = access + recharge = 50 + 30 = <b>80 ns</b>.</p><p><b>(b)</b> one access per cycle, 1 bit per access: 1 / (80 × 10<sup>−9</sup>) = 12.5 × 10<sup>6</sup> bits/s = <b>12.5 Mbps</b>.</p>' }));
  add('T11', 'Q3. 512 × 8 RAM chips', () => ({ ans: '(a) 9 (b) 2 chips (c) 10; the extra bit selects the chip', html:
    '<p><b>(a)</b> 512 = 2<sup>9</sup> → <b>9 address lines</b>.</p><p><b>(b)</b> 1 KB / 512 B = <b>2 chips</b>.</p>' +
    '<p><b>(c)</b> 1K = 2<sup>10</sup> → <b>10 address lines</b>. The lower 9 lines go to both chips (the byte inside a chip). The extra (highest) bit chooses <b>which chip</b>: through a 1-to-2 decoder or an inverter it drives the <b>CS</b> (chip select) pins, so 0 selects chip 0 (addresses 0–511) and 1 selects chip 1 (512–1023).</p>' }));
  add('T11', 'Q4. Two ways to organise a 2 Kbit chip', () => ({ ans: 'e.g. 2048 × 1 (16 pins) or 256 × 8 (20 pins)', html:
    '<p>2 Kbit = 2048 bits. Pins = address + data + R/W + CS + power + ground.</p>' +
    T(['Organisation', 'Address', 'Data', 'Control', 'Power, ground', 'Total pins'], [['2048 × 1', '11 (A0–A10)', '1', '2', '2', '<b>16</b>'], ['256 × 8', '8 (A0–A7)', '8 (D0–D7)', '2', '2', '<b>20</b>'], ['512 × 4 (also fine)', '9', '4', '2', '2', '17']]) +
    '<p>Draw each as a chip package with the pins labelled: A lines, D lines, R/W, CS, Vcc and GND. The 2048 × 1 chip needs fewer pins but gives 1 bit at a time; the 256 × 8 chip gives a whole byte per access.</p>' }));
  add('T11', 'Q5. Hamming check bits for the 4-bit word 0110', () => ({ ans: '(a) 3 (b) C4 C2 C1 = 011, code word 0110011', html:
    '<p><b>(a)</b> 2<sup>K</sup> − 1 ≥ M + K with M = 4: K = 3 gives 7 ≥ 7 ✓ (K = 2 gives 3 &lt; 6). <b>3 check bits</b>.</p>' +
    '<p><b>(b)</b> Positions 7…1 = D4 D3 D2 C4 D1 C2 C1. Data 0110 → D4 = 0, D3 = 1, D2 = 1, D1 = 0.</p>' +
    '<pre class="mono">C1 = D1 ⊕ D2 ⊕ D4 = 0 ⊕ 1 ⊕ 0 = 1   (positions 3, 5, 7)\nC2 = D1 ⊕ D3 ⊕ D4 = 0 ⊕ 1 ⊕ 0 = 1   (positions 3, 6, 7)\nC4 = D2 ⊕ D3 ⊕ D4 = 1 ⊕ 1 ⊕ 0 = 0   (positions 5, 6, 7)</pre>' +
    '<p>Check bits C4 C2 C1 = <b>011</b>. Stored 7-bit word (positions 7…1): 0 1 1 <b>0</b> 0 <b>1 1</b> = <b>0110011</b>.</p>' }));
  add('T11', 'Q6. 8-bit word 00111001, stored check 0111, recalculated 1101', () => ({ ans: 'syndrome 1010 = position 10 = D6; word read = 00011001 (correct 00111001)', html:
    '<p>Syndrome = old ⊕ new = 0111 ⊕ 1101 = <b>1010 = 10</b>. More than one bit is 1, so a <b>data</b> bit is wrong: position 10 = <b>D6</b>.</p>' +
    '<p>The stored word was 00111001 (D8…D1), where D6 = 1. The word read from memory had D6 flipped to 0: <b>00011001</b>.</p>' +
    '<p>Check: for 00011001, C1 = D1⊕D2⊕D4⊕D5⊕D7 = 1⊕0⊕1⊕1⊕0 = 1, C2 = D1⊕D3⊕D4⊕D6⊕D7 = 1⊕0⊕1⊕0⊕0 = 0, C4 = D2⊕D3⊕D4⊕D8 = 0⊕0⊕1⊕0 = 1, C8 = D5⊕D6⊕D7⊕D8 = 1⊕0⊕0⊕0 = 1 → C8C4C2C1 = 1101 ✓. Inverting D6 corrects it back to <b>00111001</b>.</p>' }));

  /* ───────── bank ───────── */
  const Qs = [
    [10, 'Which access method does a magnetic disk use?', ['Direct', 'Sequential', 'Random', 'Associative'], ['Correct. Jump near, then search.', 'That is tape.', 'That is RAM.', 'That is cache.']],
    [10, 'Access time does not depend on the location or the previous access for:', ['Random access memory', 'Tape', 'Disk', 'None of these'], ['Correct.', 'Tape depends on position.', 'Disk depends on position.', 'RAM is like this.']],
    [10, 'Memory cycle time is:', ['Access time plus the time to recover before the next access', 'Only the access time', 'The transfer rate', '1 / access time'], ['Correct.', 'It includes recovery.', 'No.', 'Transfer rate for RAM is 1 / cycle time.']],
    [10, 'Going down the memory hierarchy:', ['Cost per bit falls and access time rises', 'Cost per bit rises', 'Capacity falls', 'Access by the CPU becomes more frequent'], ['Correct.', 'It falls.', 'It rises.', 'Less frequent.']],
    [10, 'The memory hierarchy works well mainly because of:', ['Locality of reference', 'DMA', 'Interrupts', 'Parity bits'], ['Correct.', 'No.', 'No.', 'No.']],
    [10, 'Which is true of DRAM compared with SRAM?', ['DRAM is denser and cheaper but needs refreshing', 'DRAM is faster', 'DRAM stores bits in flip-flops', 'DRAM is used for cache'], ['Correct.', 'SRAM is faster.', 'SRAM uses flip-flops.', 'Cache uses SRAM.']],
    [10, 'Why must a DRAM cell be written back after a read?', ['The read discharges the capacitor', 'The flip-flop changes state', 'Because it is ROM', 'To update the cache'], ['Correct.', 'DRAM has no flip-flop.', 'No.', 'No.']],
    [10, 'Which ROM type is erased by ultraviolet light?', ['EPROM', 'EEPROM', 'Flash', 'PROM'], ['Correct.', 'Erased electrically, byte by byte.', 'Erased electrically by block.', 'Cannot be erased.']],
    [10, 'Which memory can be erased electrically in blocks but not byte by byte?', ['Flash memory', 'EEPROM', 'EPROM', 'Mask ROM'], ['Correct.', 'EEPROM erases single bytes.', 'UV erase.', 'Never erased.']],
    [10, 'How many pins does a 1024 × 1 chip need, including power and ground?', ['15', '13', '17', '19'], ['Correct. 10 + 1 + 2 + 2.', 'Without power and ground.', 'No.', 'That is 128 × 8.']],
    [10, 'How many address lines does a 16 × 8 memory chip need?', ['4', '8', '16', '3'], ['Correct. 2⁴ = 16 words.', 'That is the data width.', 'No.', 'No.']],
    [10, 'How many Hamming check bits are needed for an 8-bit data word?', ['4', '3', '8', '2'], ['Correct. 2⁴ − 1 = 15 ≥ 12.', '2³ − 1 = 7 < 11.', 'No.', 'No.']],
    [10, 'A Hamming syndrome of 0100 (only one bit set) means:', ['A check bit is wrong; the data is fine', 'Data bit 4 is wrong', 'No error', 'Two bits are wrong'], ['Correct.', 'A single 1 bit points at a check bit.', 'That is 0000.', 'No.']],
    [10, 'A soft error is:', ['Random and causes no permanent damage', 'A permanent physical defect', 'A wrong address', 'A program bug'], ['Correct.', 'That is a hard failure.', 'No.', 'No.']],
    [10, 'DDR SDRAM doubles the data rate by:', ['Sending data on both clock edges', 'Using two capacitors per bit', 'Adding an L2 cache', 'Using a wider address bus'], ['Correct.', 'No.', 'No.', 'No.']],
    [11, 'A cache is usually built from:', ['SRAM', 'DRAM', 'Flash', 'EPROM'], ['Correct.', 'Main memory uses DRAM.', 'No.', 'No.']],
    [11, 'In direct mapping, block j goes to line:', ['j mod m (m = number of lines)', 'Any line', 'j mod v in any line of the set', 'j div m'], ['Correct.', 'That is associative.', 'That is set associative.', 'No.']],
    [11, '64 KB cache, 4-byte blocks, 16 MB memory, direct mapped. The address fields are:', ['Tag 8, line 14, word 2', 'Tag 22, word 2', 'Tag 9, set 13, word 2', 'Tag 10, line 12, word 2'], ['Correct.', 'That is associative.', 'That is 2-way set associative.', 'No.']],
    [11, 'The same cache made fully associative has a tag of:', ['22 bits', '8 bits', '14 bits', '24 bits'], ['Correct. The whole block number.', 'That is direct.', 'No.', 'No.']],
    [11, 'Thrashing in a direct-mapped cache happens when:', ['Two blocks that share a line are used again and again', 'The cache is fully associative', 'Write back is used', 'The block size is 1 word'], ['Correct.', 'Associative cannot thrash this way.', 'No.', 'No.']],
    [11, 'A set-associative cache with k = 1 (one line per set) is the same as:', ['Direct mapping', 'Fully associative mapping', 'Write through', 'A split cache'], ['Correct.', 'That is v = 1.', 'No.', 'No.']],
    [11, 'Which mapping must compare the tag of every line?', ['Fully associative', 'Direct', '2-way set associative', 'None'], ['Correct.', 'Only one line.', 'Only the lines of one set.', 'Associative does.']],
    [11, 'LRU replacement throws out:', ['The line not used for the longest time', 'The oldest line loaded', 'The line with the fewest hits', 'A random line'], ['Correct.', 'That is FIFO.', 'That is LFU.', 'That is random.']],
    [11, 'Why does direct mapping need no replacement algorithm?', ['Each block can go to only one line', 'It never misses', 'It uses LRU in hardware', 'It has no tags'], ['Correct.', 'It misses.', 'No.', 'It has tags.']],
    [11, 'In write back, main memory is updated:', ['Only when a changed (dirty) block is replaced', 'On every write', 'Never', 'On every read'], ['Correct.', 'That is write through.', 'No.', 'No.']],
    [11, 'A disadvantage of write through is:', ['Heavy memory traffic and slow writes', 'Main memory is out of date', 'It needs a dirty bit', 'It cannot be used with DMA'], ['Correct.', 'That is write back.', 'That is write back.', 'No.']],
    [11, 'Making the line size much larger eventually lowers the hit ratio because:', ['Fewer blocks fit and extra words are less likely to be needed', 'Tags become longer', 'The cache becomes slower to search', 'Locality stops working'], ['Correct.', 'Tags get shorter, not the reason.', 'No.', 'No.']],
    [11, 'The main reason for split L1 caches is:', ['No contention between instruction fetch and the execution unit', 'Higher hit rate than unified', 'Only one cache to design', 'Cheaper SRAM'], ['Correct.', 'Unified has the higher hit rate.', 'That is unified.', 'No.']],
    [11, 'Pentium 4 L1 caches are:', ['8 KB, 64-byte lines, 4-way set associative', '256 KB, 8-way', 'Direct mapped, 16-byte lines', 'Fully associative'], ['Correct.', 'That is the L2.', 'No.', 'No.']],
    [11, 'Bus watching (snooping) is used for:', ['Cache coherency between several caches', 'Error correction', 'Replacing lines', 'Refreshing DRAM'], ['Correct.', 'No.', 'No.', 'No.']],
  ];
  Qs.forEach(([t, q, o, w]) => BANK.push({ t, q, o, a: 0, w, e: w[0].replace(/^Correct\.\s*/, '') || 'See the notes.' }));
  DYNAMIC.push(
    { id: 'bank10', title: 'Topic 10 question bank', short: 'Topic 10 bank', minutes: 30, shuffle: true,
      build: () => shuffleArr(conceptPool(10)), blurb: 'Memory characteristics, hierarchy, SRAM and DRAM, ROM types, chip pins and Hamming code.' },
    { id: 'bank11', title: 'Topic 11 question bank', short: 'Topic 11 bank', minutes: 30, shuffle: true,
      build: () => shuffleArr(conceptPool(11)), blurb: 'Cache principles, direct, associative and set-associative mapping, replacement, write policy, line size and multilevel caches.' });
})();
