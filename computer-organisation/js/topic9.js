/* ============ topic9.js: Topic 9, Interfacing and Communication (+ Tutorials 7–9) ============
   Loaded after topic8.js and before app.js. Adds: notes (TOPICS), the RAID layout tool (EXTRA_TOOLS),
   worked answers for Tutorials 7, 8 and 9 (ANS / TUT_GROUPS), bank questions (BANK) and the Topic 9 paper (DYNAMIC). */
(function () {
  /* ───────── RAID layout and capacity ───────── */
  const RAID = {
    0: { name: 'RAID 0 (striping, no redundancy)', min: 2, data: n => n, fail: 0, note: 'Fastest and all space is usable, but one failed disk loses everything.' },
    1: { name: 'RAID 1 (mirroring)', min: 2, even: true, data: n => n / 2, fail: 1, note: 'Every strip is written twice. Reads can use either copy. Costs double the disks. Survives one failure per mirrored pair.' },
    3: { name: 'RAID 3 (bit-interleaved parity)', min: 3, data: n => n - 1, fail: 1, note: 'Tiny strips (bits/bytes) on all data disks at once, one parity disk. Very high transfer rate, but only one I/O request at a time.' },
    4: { name: 'RAID 4 (block-level parity)', min: 3, data: n => n - 1, fail: 1, note: 'Large blocks, one dedicated parity disk. Every write touches the parity disk, so it becomes the bottleneck.' },
    5: { name: 'RAID 5 (block-level distributed parity)', min: 3, data: n => n - 1, fail: 1, note: 'Like RAID 4 but the parity rotates over all disks, so there is no single parity bottleneck. Very common in servers.' },
    6: { name: 'RAID 6 (dual redundancy, P + Q)', min: 4, data: n => n - 2, fail: 2, note: 'Two different check blocks (P and Q) per stripe. Survives two failed disks; each write updates both checks (slower writes).' },
  };
  function raidReport(lv, n, size) {
    lv = Number(lv);   // the select gives a string
    const R = RAID[lv];
    if (n < R.min) return `<p class="err">${R.name} needs at least ${R.min} disks.</p>`;
    if (R.even && n % 2) return '<p class="err">RAID 1 needs an even number of disks (pairs).</p>';
    const rows = 4, grid = [];
    let blk = 0;
    for (let r = 0; r < rows; r++) {
      const row = new Array(n).fill('');
      if (lv === 0) for (let d = 0; d < n; d++) row[d] = 'strip ' + blk++;
      else if (lv === 1) for (let d = 0; d < n / 2; d++) { row[d] = row[d + n / 2] = 'strip ' + blk++; }
      else {
        const par = lv === 3 || lv === 4 ? [n - 1] : lv === 5 ? [((n - 1 - r) % n + n) % n] : [((n - 2 - r) % n + n) % n, ((n - 1 - r) % n + n) % n];
        const first = blk, cnt = n - par.length, unit = lv === 3 ? 'b' : 'block ';
        for (let d = 0; d < n; d++) if (!par.includes(d)) row[d] = unit + blk++;
        const range = lv === 3 ? `P(b${first}–b${blk - 1})` : `P(${first}–${first + cnt - 1})`;
        row[par[0]] = range; if (par[1] !== undefined) row[par[1]] = range.replace('P', 'Q');
      }
      grid.push(row);
    }
    const use = R.data(n) * size, raw = n * size;
    let out = `<p><b>${R.name}</b> with ${n} disks of ${size} GB.</p>`;
    out += T(['', 'Value'], [['Raw capacity', raw + ' GB'], ['Usable capacity', `${use} GB (${R.data(n)} disk${R.data(n) === 1 ? '' : 's'} of data)`], ['Space used for redundancy', `${raw - use} GB (${Math.round((raw - use) / raw * 100)}%)`], ['Disk failures it survives', R.fail === 0 ? 'none' : R.fail === 1 ? (lv === 1 ? '1 (one per mirrored pair)' : '1') : '2']]);
    out += '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + grid[0].map((_, d) => `<th>Disk ${d}</th>`).join('') + '</tr></thead><tbody>' +
      grid.map(row => '<tr>' + row.map(c => `<td class="mono${/^[PQ]\(/.test(c) ? ' chg' : ''}">${c}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
    out += `<p>${R.note}</p><p class="muted small">Highlighted cells hold parity (P) or the second check (Q). RAID 2 (Hamming code over bit strips, m ∝ log N check disks) is in the notes but is not used in practice.</p>`;
    return out;
  }
  window.EXTRA_TOOLS.push(['raid', 'RAID levels: layout and capacity', 'Topic 9',
    `<label>Level<select id="xRl">${Object.keys(RAID).map(k => `<option value="${k}"${k === '5' ? ' selected' : ''}>RAID ${k}</option>`).join('')}</select></label>` +
    `<label>Number of disks<input id="xRn" value="5" class="mono"></label><label>Size of each disk (GB)<input id="xRs" value="1000" class="mono"></label>`,
    () => {
      const n = parseInt(document.getElementById('xRn').value, 10), s = parseFloat(document.getElementById('xRs').value);
      if (!(n >= 1 && n <= 12) || !(s > 0)) return '<p class="err">Use 1 to 12 disks and a size above 0.</p>';
      return raidReport(document.getElementById('xRl').value, n, s);
    }]);

  /* ───────── notes ───────── */
  TOPICS.push(
    { id: 't9', num: 9, title: 'Interfacing and Communication', sub: 'I/O modules, programmed I/O, interrupt-driven I/O, DMA, I/O channels, parallel and serial interfaces (FireWire, USB), network devices and RAID', weight: 'After Test 1 · Test 2 material',
      sections: [
        { id: 'module', title: 'Why we need I/O modules', html: `
          <p>Peripherals are <b>not</b> connected straight to the system bus, because they work in many different ways, send different amounts of data, at different speeds and in different formats, and they are all slower than the CPU and RAM. An <b>I/O module</b> sits between them: one side talks to the CPU and memory over the system bus, the other side talks to one or more devices.</p>
          ${T(['I/O module function', 'Meaning'], [['Control and timing', 'coordinates traffic: CPU asks status → module answers → CPU asks for data → module gets it from the device → passes it to the CPU'], ['Processor communication', 'command decoding (e.g. READ SECTOR, SEEK), data, status reporting (BUSY / READY), address recognition'], ['Device communication', 'commands, status and data to and from the device'], ['Data buffering', 'holds data so a fast CPU/memory and a slow device can both run at their own speed'], ['Error detection', 'mechanical faults (paper jam, bad track) and bit errors, e.g. a parity bit as the 8th bit of a 7-bit IRA character']])}
          <p><b>External devices</b>: human readable (screen, printer, keyboard), machine readable (disks, sensors) and communication (modem, NIC). Each has control logic, a <b>transducer</b> (changes electrical energy to another form and back) and a buffer. Example: pressing <b>K</b> makes the transducer send the IRA code 1001011.</p>
          <p>A primitive module that leaves most work to the CPU is an <b>I/O controller</b> (PCs); one that takes over most of the work is an <b>I/O channel / I/O processor</b> (mainframes).</p>` },
        { id: 'tech', title: 'Three I/O techniques', html: `
          ${T(['', 'Programmed I/O', 'Interrupt-driven I/O', 'DMA'], [['Who moves the data', 'CPU', 'CPU', 'DMA controller'], ['Uses interrupts?', 'No', 'Yes, when the device is ready', 'Yes, once when the whole block is done'], ['CPU waits?', 'Yes: keeps checking the status bits (busy waiting)', 'No: does other work until interrupted', 'No: only pauses for single bus cycles (cycle stealing)'], ['Best for', 'very simple systems', 'slow devices, small transfers', 'large blocks (disk, network)']])}
          <p><b>Programmed I/O</b>: the CPU issues a command, then reads the status register again and again until the module is ready, then moves each word itself (I/O → CPU → memory). The module never interrupts. Four I/O command types: <b>control</b> (e.g. spin up the disk), <b>test</b> (status, errors), <b>read</b> and <b>write</b>.</p>
          <h4>Memory-mapped vs isolated I/O</h4>
          ${T(['Memory-mapped I/O', 'Isolated I/O'], [['one address space shared by memory and devices', 'separate address spaces, with I/O or memory select lines'], ['no special I/O instructions: any load/store works', 'special I/O instructions (a small set)'], ['uses up memory addresses', 'with 10 address lines: 2¹⁰ = 1024 memory locations <b>and</b> 1024 I/O addresses']])}
          ${check('Programmed I/O and interrupt-driven I/O both move every word through the CPU. What does interrupt-driven I/O fix?', 'The waiting. The CPU does not keep checking the status; it does other work and the module interrupts it when the data is ready.')}` },
        { id: 'interrupt', title: 'Interrupt-driven I/O and interrupt processing', html: `
          <p>The CPU issues a read command and goes on with other work. It checks for an interrupt at the end of every instruction cycle. When interrupted it saves the context, runs the interrupt service routine (fetch the data, store it in memory), restores the context and resumes.</p>
          <ol><li>A device raises an interrupt.</li><li>The CPU finishes the current instruction.</li><li>The CPU tests for the interrupt and sends an acknowledge.</li><li>The CPU pushes the <b>PSW and PC</b> onto the control stack.</li><li>The CPU loads the new PC (the handler address).</li><li>The handler saves the remaining registers, processes the interrupt, restores the registers.</li><li>The old PSW and PC are restored and the program continues.</li></ol>
          <h4>Which module interrupted?</h4>
          ${T(['Method', 'How it works', 'Note'], [['Different line per module', 'each device has its own interrupt pin', 'limits the number of devices'], ['Software poll', 'the handler asks each module in turn (TEST I/O) or reads each status register', 'slow; the polling order is the priority'], ['Daisy chain (hardware poll, vectored)', 'the acknowledge travels down a chain; the first module that requested puts its <b>vector</b> on the data bus', 'the nearest module has the highest priority'], ['Bus arbitration (vectored)', 'a module must win the bus before it raises the interrupt, then sends its vector', 'only the current bus master can interrupt']])}
          <p><b>Multiple interrupts:</b> each line has a priority; a higher-priority interrupt may interrupt a lower-priority handler. In the PC, the 8086 has one INTR line and an <b>82C59A</b> interrupt controller with 8 lines: it accepts the interrupts, decides the priority, raises INTR, receives the acknowledge and puts the vector on the data bus. The <b>82C55A</b> is a programmable peripheral interface (e.g. keyboard and display ports).</p>` },
        { id: 'dma', title: 'Direct memory access (DMA)', html: `
          <p>Programmed and interrupt-driven I/O both keep the CPU busy moving data, so the transfer rate is limited by the CPU. A <b>DMA controller</b> moves the data between the device and memory itself.</p>
          <ol><li>The CPU tells the DMA controller: read or write, the device address, the start address in memory, and the number of words.</li><li>The CPU carries on with other work.</li><li>The DMA controller transfers the whole block, taking the bus one cycle at a time.</li><li>It sends <b>one interrupt</b> when finished.</li></ol>
          <p><b>Cycle stealing:</b> the DMA controller takes the bus for one cycle to move one word. It is <b>not</b> an interrupt: the CPU does not save its context, it just pauses before its next bus access. DMA breakpoints can come after any processor cycle (fetch instruction, fetch operand, store result); the interrupt breakpoint is only at the end of the instruction cycle.</p>
          ${T(['DMA configuration', 'Bus uses per word', 'CPU suspended'], [['Single bus, detached DMA controller', '2 (I/O → DMA, DMA → memory)', 'twice: cheap but inefficient'], ['Single bus, integrated DMA and I/O', '1 (DMA → memory)', 'once'], ['Separate I/O bus', '1 (DMA → memory)', 'once']])}
          <p><b>I/O channels</b> extend DMA: the CPU only starts an I/O program stored in memory, and the channel (its own processor) runs it. A <b>selector</b> channel serves one high-speed device at a time; a <b>multiplexor</b> channel serves many slow devices at once (byte or block multiplexor).</p>` },
        { id: 'interface', title: 'Interfaces: parallel, serial, FireWire and USB', html: `
          ${T(['Parallel interface', 'Serial interface'], [['many lines, several bits at the same time', 'one line, one bit at a time'], ['high-speed devices: disk, printer', 'slower devices: terminal, mouse, joystick (and modern fast buses such as USB and FireWire)']])}
          <p><b>IEEE 1394 FireWire</b>: fast, cheap serial bus. Daisy chain of up to 63 devices per port; up to 1022 buses with bridges; automatic configuration; hot plugging. Three layers: <b>physical</b> (medium and signals, 25–400 Mbps, arbitration where the root is arbiter and the node nearest the root wins), <b>link</b> (asynchronous packets to an address with acknowledge, or <b>isochronous</b> fixed-size packets at regular times for audio/video) and <b>transaction</b> (request–response).</p>
          <p><b>USB</b>: simple, cheap, plug-and-play, tree structure. The root hub connects the tree to the host; hubs copy downstream messages to all ports; leaves are devices. Each device gets a <b>7-bit address</b> (a new device starts at 0). The host polls; devices only send when asked. Packets start with a 4-bit PID (sent with its complement, 8 bits); token packet = PID 8 + ADDR 7 + ENDP 4 + CRC5; data packet = PID + 0–8192 bits + CRC16. A <b>start-of-frame</b> packet every 1 ms carries an 11-bit frame number (for isochronous data).</p>` },
        { id: 'network', title: 'Introduction to networks', html: `
          ${T(['Device', 'Layer', 'Job'], [['Network interface card (NIC)', 'data link + physical', 'links a computer to the network: buffering, encapsulation, media access control (MAC), parallel ↔ serial conversion, signal encoding'], ['Hub / repeater / concentrator', 'physical', 'amplify and repeat signals to extend the network (10Base-T: 100 m per link, up to 4 hubs in a hierarchical star; Class II 100Base hub-to-hub ≤ 5 m)'], ['Router', 'network', 'connects similar or different LANs; strips and rebuilds the data link header, fragments packets, chooses the route'], ['Gateway', 'all seven OSI layers', 'connects different systems and protocols; translates and converts']])}` },
        { id: 'raid', title: 'RAID', html: `
          <p><b>RAID</b> (redundant array of independent disks): a set of physical disks that the OS sees as <b>one logical drive</b>; data is <b>striped</b> across the disks; redundant capacity stores parity so data can be recovered when a disk fails (except RAID 0). The levels are different designs, not a ranking.</p>
          ${T(['Level', 'Category', 'Disks needed (N data)', 'Idea'], [['0', 'striping', 'N', 'no redundancy; fastest'], ['1', 'mirroring', '2N', 'every strip on two disks'], ['2', 'parallel access', 'N + m (m ∝ log N)', 'Hamming code on bit strips; not used'], ['3', 'parallel access', 'N + 1', 'bit-interleaved parity, all disks work on every request'], ['4', 'independent access', 'N + 1', 'block parity on one dedicated disk (write bottleneck)'], ['5', 'independent access', 'N + 1', 'block parity distributed over all disks'], ['6', 'independent access', 'N + 2', 'two independent checks (P and Q); survives two failures']])}
          <p>Parity is the XOR of the data strips in a row, so any one lost strip = XOR of the others.</p>
          ${tip('The RAID solver draws the strip layout for any level and number of disks and works out the usable capacity.')}
          ${check('A RAID 5 array has 6 disks of 2 TB. How much can you store?', '(6 − 1) × 2 TB = 10 TB. One disk’s worth of space holds the parity, spread over all six disks.')}` },
      ] });

  /* ───────── Tutorials 7, 8, 9 (worked answers) ───────── */
  Object.assign(TUT_GROUPS, { T7: { name: 'Tutorial 7: Addressing modes and instruction format' }, T8: { name: 'Tutorial 8: Central processing unit' }, T9: { name: 'Tutorial 9: Control unit' } });
  const pre = s => `<pre class="mono">${s}</pre>`;
  add('T7', 'Q1. Direct addressing', () => ({ ans: 'EA = A (the address field)', html:
    `<p>In <b>direct addressing</b> the address field of the instruction holds the <b>effective address</b> of the operand: EA = A. The CPU reads memory once at address A to get the operand.</p><ul><li>Simple: only one memory reference, no calculation.</li><li>Limited: the address space is only as big as the address field.</li></ul><p>Example: <span class="mono">LOAD 14</span> loads the word stored at memory location 14.</p>` }));
  add('T7', 'Q2. y = x² + 2x + 3 with 3-, 2- and 1-address instructions', () => ({ ans: '4 / 6 / 6 instructions', html:
    `<p>X and Y are memory locations; T and U are temporary locations; THREE is a memory word holding 3 (or use #3 immediate).</p>
    <h4>(a) Three-address</h4>${pre('MPY T, X, X      ; T ← x·x\nADD U, X, X      ; U ← 2x\nADD T, T, U      ; T ← x² + 2x\nADD Y, T, THREE  ; Y ← x² + 2x + 3')}
    <h4>(b) Two-address</h4>${pre('MOVE T, X        ; T ← x\nMPY  T, X        ; T ← x²\nADD  T, X        ; T ← x² + x\nADD  T, X        ; T ← x² + 2x\nADD  T, THREE    ; T ← x² + 2x + 3\nMOVE Y, T        ; Y ← T')}
    <h4>(c) One-address (accumulator)</h4>${pre('LOAD  X          ; AC ← x\nMPY   X          ; AC ← x²\nADD   X          ; AC ← x² + x\nADD   X          ; AC ← x² + 2x\nADD   THREE      ; AC ← x² + 2x + 3\nSTORE Y          ; Y ← AC')}
    <p class="muted">Fewer addresses per instruction = shorter instructions but more of them.</p>` }));
  add('T7', 'Q3. Address field = 14: where is the operand?', () => ({ ans: 'imm: 14 itself · direct: M[14] · indirect: M[M[14]] · reg: R14 · reg ind: M[R14]', html:
    T(['Mode', 'Where the operand is'], [['Immediate', 'the operand <b>is</b> 14 (inside the instruction)'], ['Direct', 'in memory location 14'], ['Indirect', 'location 14 holds the address of the operand: operand = M[M[14]]'], ['Register', 'in register R14'], ['Register indirect', 'R14 holds the memory address of the operand: operand = M[R14]']]) }));
  add('T7', 'Q4. Load to AC at 200 (address word 500, R1 = 400, base = 100, M[n] = n + 600)', () => ({ ans: 'operands: 1100, 500, 1700, 1302, 1200, 400, 1000', html:
    `<p>Location 399 holds 999 and 400 holds 1000, so every location <b>n holds n + 600</b>. The instruction takes 2 words (200 and 201), so after fetching it the PC = 202.</p>` +
    T(['Mode', 'Effective address', 'Operand loaded'], [['(a) Direct', '500', '1100'], ['(b) Immediate', '201 (the operand is in the instruction)', '500'], ['(c) Indirect', 'M[500] = 1100', '1700'], ['(d) PC relative', 'PC + 500 = 202 + 500 = 702', '1302'], ['(e) Displacement (base)', 'base + 500 = 100 + 500 = 600', '1200'], ['(f) Register', 'R1 (no memory address)', '400'], ['(g) Register indirect', '(R1) = 400', '1000']]) +
    '<p class="muted">If your lecturer takes the PC as 201 for PC relative, EA = 701 and the operand = 1301. The usual (Stallings) answer uses 202.</p>' }));

  add('T8', 'Q1. Flags after A + B, A = 11111111₂, B = 00000001₂', () => ({ ans: 'C = 1, Z = 1, V = 0, S = 0, even parity = 1', html:
    `${pre('  1111 1111   (−1)\n+ 0000 0001   (+1)\n-----------\n1 0000 0000   → result 0000 0000, carry out 1')}` +
    T(['Flag', 'Value', 'Why'], [['Carry', '1', 'a 1 is carried out of the leftmost bit'], ['Zero', '1', 'the 8-bit result is 00000000'], ['Overflow', '0', 'a negative plus a positive can never overflow (−1 + 1 = 0 fits)'], ['Sign', '0', 'the leftmost bit of the result is 0'], ['Even parity', '1', 'the result has zero 1-bits, which is an even number']]) }));
  add('T8', 'Q2. Micro-operations: (a) fetch cycle (b) load accumulator', () => ({ ans: 'see the steps', html:
    `<h4>(a) Fetch</h4>${T(['Time', 'Micro-operation(s)'], [['t1', 'MAR ← (PC)'], ['t2', 'MBR ← Memory<br>PC ← (PC) + I'], ['t3', 'IR ← (MBR)']])}
    <h4>(b) LOAD AC, X (direct)</h4>${T(['Time', 'Micro-operation(s)'], [['t1', 'MAR ← (IR(address))'], ['t2', 'MBR ← Memory'], ['t3', 'AC ← (MBR)']])}` }));
  add('T8', 'Q3. 4-stage pipeline (FI, DA, FO, EX); I3 branches to I15', () => {
    const P = { I1: 1, I2: 2, I3: 3, I4: 4, I5: 5, I6: 6, I15: 7 }, S = ['FI', 'DA', 'FO', 'EX'], cut = { I4: 3, I5: 2, I6: 1 };
    const rows = Object.keys(P).map(k => [k].concat([...Array(10)].map((_, t) => { const s = t + 1 - P[k]; return s >= 0 && s < (cut[k] || 4) ? S[s] : ''; })));
    return { ans: '10 clock cycles; I4, I5, I6 are flushed', html: T(['Instr.'].concat([...Array(10)].map((_, i) => String(i + 1))), rows) +
      '<p>I3 is a branch. It is only known to be taken at the end of its EX stage (cycle 6). By then I4, I5 and I6 have entered the pipeline, so they are <b>flushed</b> (thrown away). I15 is fetched in cycle 7 and finishes in cycle 10. Without the branch, 7 instructions would take 4 + 7 − 1 = 10 cycles too, but 3 slots were wasted.</p>' };
  });
  add('T8', 'Q4. 50 ns task vs 6-segment pipeline at 10 ns', () => ({ ans: '(a) 4.76 (b) 5 (c) 3.23', html:
    `<p>t<sub>n</sub> = 50 ns (non-pipelined), k = 6 stages, t<sub>p</sub> = 10 ns, n = 100 tasks.</p>
    <p><b>(a)</b> S = n·t<sub>n</sub> / ((k + n − 1)·t<sub>p</sub>) = 100 × 50 / ((6 + 100 − 1) × 10) = 5000 / 1050 = <b>4.76</b></p>
    <p><b>(b)</b> As n → ∞, S → t<sub>n</sub> / t<sub>p</sub> = 50 / 10 = <b>5</b></p>
    <p><b>(c)</b> Branches = 20% × 100 = 20; taken = 50% × 20 = <b>10</b>. Assume each taken branch is decided in the last stage and flushes k − 1 = 5 stages (5 extra cycles).</p>
    <p>Pipelined time = (105 + 10 × 5) × 10 ns = 1550 ns, so S = 5000 / 1550 = <b>3.23</b></p>
    <p class="muted">The pipeline solver can check (a) and (b).</p>` }));
  add('T8', 'Q5. The 4-state branch prediction diagram', () => ({ ans: 'Two-bit prediction: change only after two wrong guesses in a row', html:
    `<p>This is a <b>two-bit</b> (4-state) predictor. There are two "Predict taken" states and two "Predict not taken" states.</p><ul><li>When the guess is correct, it moves to (or stays in) the strong state of that prediction.</li><li>One wrong guess only moves it to the weak state: the prediction does <b>not</b> change yet.</li><li>The prediction flips only after <b>two wrong guesses in a row</b>.</li></ul>
    <p><b>When it suits:</b> branches that usually go the same way, especially <b>loops</b>. A loop-closing branch is taken many times and not taken once at the exit. A one-bit predictor would then be wrong twice (at the exit and again when the loop is entered next time); the two-bit predictor is wrong only once.</p>` }));

  add('T9', 'Q1. Micro-operation, microinstruction, microprogram, microcode', () => ({ ans: 'see the definitions', html:
    T(['Term', 'Meaning'], [['Micro-operation', 'the smallest CPU step, done in one clock pulse, e.g. MAR ← (PC)'], ['Microinstruction', 'one word in control memory that says which micro-operations (control signals) happen together, plus how to find the next microinstruction'], ['Microprogram', 'a sequence of microinstructions, e.g. the routine for one machine instruction or for the fetch cycle'], ['Microcode', 'the set of all microprograms stored in control memory (firmware)']]) }));
  add('T9', 'Q2. Micro-operations: (a) indirect (b) add accumulator (c) push R1', () => ({ ans: 'see the steps', html:
    `<h4>(a) Indirect cycle</h4>${T(['Time', 'Micro-operation(s)'], [['t1', 'MAR ← (IR(address))'], ['t2', 'MBR ← Memory'], ['t3', 'IR(address) ← (MBR(address))']])}
    <h4>(b) ADD AC, X (direct)</h4>${T(['Time', 'Micro-operation(s)'], [['t1', 'MAR ← (IR(address))'], ['t2', 'MBR ← Memory'], ['t3', 'AC ← (AC) + (MBR)']])}
    <h4>(c) PUSH (R1)</h4>${T(['Time', 'Micro-operation(s)'], [['t1', 'SP ← (SP) − 1'], ['t2', 'MAR ← (SP)<br>MBR ← (R1)'], ['t3', 'Memory ← (MBR)']])}
    <p class="muted">Here the stack grows down and SP points to the top item. If your notes use a stack that grows up, use SP ← (SP) + 1.</p>` }));
  add('T9', 'Q3. Hardwired control unit: diagram, inputs and outputs', () => ({ ans: 'decoder + timing generator + logic → control signals', html:
    pre('            Instruction register (opcode)\n                      │\n                   Decoder ── I0 I1 … I(2ⁿ−1)   (one line per opcode)\n                      │\nClock → Timing generator ── T1 T2 … Tn       (one pulse per step,\n                      │                         restarts each cycle)\n   Flags ──────► ┌────────────────┐\n                 │ Control logic  │ ──► control signals inside the CPU\nControl bus ───► │ (AND/OR gates) │ ──► control signals to the control bus\n                 └────────────────┘')+
    `<ul><li><b>Inputs:</b> the <b>instruction register</b> (opcode, decoded so only one line is active), the <b>clock</b> (a counter turns it into timing pulses T1, T2, …), the <b>flags</b> (results of the ALU) and <b>control-bus</b> signals (e.g. interrupt requests).</li><li><b>Logic:</b> each control signal is a Boolean expression of these inputs, e.g. C5 = P̅·Q̅·T2 + P̅·Q·T2.</li><li><b>Outputs:</b> control signals inside the CPU (open register gates, choose the ALU operation) and control signals to the control bus (memory read/write, I/O, acknowledge).</li><li>Fast, but hard to design, test and change.</li></ul>` }));
  add('T9', 'Q4. 24-bit control memory: micro-op 10 bits, 16 flags', () => ({ ans: '(a) 4 bits (b) 10 bits (c) 2¹⁰ × 24 = 24,576 bits', html:
    `<p><b>(a)</b> 16 flags to choose from: log₂16 = <b>4 bits</b>.</p><p><b>(b)</b> 24 − 10 − 4 = <b>10 bits</b>.</p><p><b>(c)</b> A 10-bit address reaches 2¹⁰ = 1024 words, each 24 bits: 1024 × 24 = <b>24,576 bits</b> (3 KB).</p>
    ${T(['Micro-operation', 'Address selection', 'Address'], [['10', '4', '10']])}` }));
  add('T9', 'Q5. Control word: 16 registers, 32 ALU ops, 8 shifts', () => ({ ans: '20-bit word: SRC1 4 | SRC2 4 | DEST 4 | ALU 5 | SHIFT 3', html:
    `<p><b>(a, b)</b> All units share one bus, so one control word picks two source registers, the destination, the ALU operation and the shift.</p>
    ${T(['Field', 'SRC1', 'SRC2', 'DEST', 'ALU', 'SHIFT'], [['Bits', '4 (16 regs)', '4', '4', '5 (32 ops)', '3 (8 ops)']])}
    <p>Total = 4 + 4 + 4 + 5 + 3 = <b>20 bits</b>. Encoding: R0 = 0000 … R15 = 1111; ALU operations 00000 … 11111 (say ADD = 00010); shifts 000 = no shift, 001 = shift right, 010 = shift left, ….</p>
    <p><b>(c)</b> R4 ← R5 + R6 (no shift):</p>${T(['SRC1', 'SRC2', 'DEST', 'ALU', 'SHIFT'], [['0101 (R5)', '0110 (R6)', '0100 (R4)', '00010 (ADD)', '000']])}
    <p class="mono">0101 0110 0100 00010 000</p><p class="muted">The ALU code for ADD is whatever your encoding table says; 00010 follows the Mano textbook.</p>` }));
  add('T9', 'Q6. 9-bit F1 F2 F3 microinstructions from Table 1', () => ({ ans: '(a) 011 110 000 (b) 000 100 101 (c) 100 101 000', html:
    T(['', 'Micro-operations', 'F1', 'F2', 'F3'], [['(a)', 'AC ← AC + 1, DR ← DR + 1', '011 INCAC', '110 INCDR', '000 NOP'], ['(b)', 'PC ← PC + 1, DR ← M[AR]', '000 NOP', '100 READ', '101 INCPC'], ['(c)', 'DR ← AC, AC ← DR', '100 DRTAC', '101 ACTDR', '000 NOP']]) +
    '<p>Find each micro-operation in Table 1, note which field it belongs to, and put NOP (000) in the unused field. Two micro-operations from the <b>same</b> field cannot be in one microinstruction. In (c) both happen at the same clock edge, so AC and DR swap.</p>' }));

  /* ───────── bank ───────── */
  const Qs = [
    [9, 'Why are peripherals not connected directly to the system bus?', ['They differ in operation, speed, data amount and format, and are slower than CPU/RAM', 'The bus has no spare wires', 'The CPU cannot read binary from devices', 'They would use too much power'], ['Correct. The I/O module hides these differences.', 'Not the reason.', 'Devices do send binary.', 'Not the reason.']],
    [9, 'Which is NOT a function of an I/O module?', ['Executing the user program', 'Data buffering', 'Error detection', 'Control and timing'], ['Correct. The CPU runs programs.', 'Buffering is a function.', 'Error detection is a function.', 'Control and timing is a function.']],
    [9, 'In a keyboard, the part that turns the key press into an electrical code is the:', ['Transducer', 'Buffer', 'Control logic', 'DMA controller'], ['Correct.', 'The buffer holds data.', 'Control logic controls the device.', 'Not part of the device.']],
    [9, 'In programmed I/O, the CPU:', ['Checks the status bits again and again until the device is ready', 'Is interrupted when the device is ready', 'Gives the transfer to a DMA controller', 'Runs an I/O program in a channel'], ['Correct. This waiting wastes CPU time.', 'That is interrupt-driven I/O.', 'That is DMA.', 'That is an I/O channel.']],
    [9, 'With isolated I/O and 10 address lines, how many I/O addresses are possible?', ['1024, plus 1024 memory locations', '512 I/O and 512 memory', '1024 shared by memory and I/O', '10'], ['Correct. Separate address spaces.', 'No, each space gets the full 2¹⁰.', 'That is memory-mapped I/O.', 'No.']],
    [9, 'A disadvantage of memory-mapped I/O is that:', ['Device registers use up memory addresses', 'Special I/O instructions are needed', 'It cannot use load/store instructions', 'It needs extra I/O command lines'], ['Correct.', 'That is isolated I/O.', 'It uses ordinary load/store.', 'That is isolated I/O.']],
    [9, 'At what point does the CPU check for an interrupt?', ['At the end of each instruction cycle', 'After every clock pulse', 'Only after a HALT', 'Before each fetch of an operand'], ['Correct.', 'No.', 'No.', 'That is where DMA can steal cycles.']],
    [9, 'When an interrupt is accepted, the processor itself pushes which two items onto the control stack?', ['The PSW and the PC', 'All general registers', 'The MAR and MBR', 'The stack pointer and IR'], ['Correct. The handler saves the other registers.', 'The handler saves those.', 'No.', 'No.']],
    [9, 'In a daisy chain, which module has the highest priority?', ['The one nearest the CPU in the chain', 'The one with the lowest address', 'The last one in the chain', 'They are all equal'], ['Correct. It sees the acknowledge first.', 'No.', 'That has the lowest priority.', 'No.']],
    [9, 'A vectored interrupt means the module:', ['Puts an identifier (vector) on the data bus so the CPU jumps straight to its handler', 'Has its own interrupt pin', 'Is polled by software', 'Uses DMA'], ['Correct.', 'That is the multiple-line method.', 'Software poll is not vectored.', 'No.']],
    [9, 'The 82C59A in an 8086 PC is a:', ['Programmable interrupt controller with 8 lines', 'DMA controller', 'Programmable peripheral interface', 'USB hub'], ['Correct.', 'No.', 'That is the 82C55A.', 'No.']],
    [9, 'DMA cycle stealing is not an interrupt because:', ['The CPU only pauses for a bus cycle and does not save its context', 'It never uses the bus', 'It happens only at the end of an instruction', 'The CPU moves the data itself'], ['Correct.', 'It uses the bus.', 'It can happen inside an instruction cycle.', 'The DMA controller moves the data.']],
    [9, 'To start a DMA transfer, the CPU does NOT tell the DMA controller:', ['The value of every word to transfer', 'Read or write', 'The device address', 'The start address and number of words'], ['Correct. The data goes device ↔ memory without the CPU.', 'It does tell this.', 'It does tell this.', 'It does tell this.']],
    [9, 'In the single-bus, detached DMA configuration, each word uses the bus:', ['Twice', 'Once', 'Not at all', 'Four times'], ['Correct. I/O → DMA, then DMA → memory.', 'That is the integrated or separate-bus design.', 'No.', 'No.']],
    [9, 'A selector I/O channel:', ['Serves one high-speed device at a time', 'Serves many slow devices at once', 'Is a kind of hub', 'Is part of RAID'], ['Correct.', 'That is a multiplexor channel.', 'No.', 'No.']],
    [9, 'Which is true of a serial interface?', ['It sends one bit at a time over one line', 'It always needs more wires than parallel', 'It is only for disks', 'It cannot be used by USB'], ['Correct.', 'No.', 'No.', 'USB is serial.']],
    [9, 'In USB, a newly connected device starts with address:', ['0', '1', '127', 'The hub port number'], ['Correct. The host then gives it a unique 7-bit address.', 'No.', 'No.', 'No.']],
    [9, 'Isochronous transfer (FireWire, USB) is meant for:', ['Data that must flow at a steady rate, e.g. audio and video', 'Error-free file copies only', 'Interrupt vectors', 'Booting the computer'], ['Correct.', 'Not specially.', 'No.', 'No.']],
    [9, 'A router works at the:', ['Network layer', 'Physical layer', 'All seven OSI layers', 'Application layer only'], ['Correct.', 'That is a hub or repeater.', 'That is a gateway.', 'No.']],
    [9, 'Which RAID level stores parity spread over all disks?', ['RAID 5', 'RAID 4', 'RAID 1', 'RAID 0'], ['Correct.', 'RAID 4 uses one parity disk.', 'RAID 1 mirrors.', 'RAID 0 has no parity.']],
    [9, 'A RAID 6 array of 8 disks of 1 TB stores how much data?', ['6 TB', '7 TB', '4 TB', '8 TB'], ['Correct. Two disks’ worth hold P and Q.', 'That is RAID 5.', 'That is RAID 1.', 'That is RAID 0.']],
    [9, 'Which RAID level has no redundancy?', ['RAID 0', 'RAID 1', 'RAID 3', 'RAID 6'], ['Correct.', 'Mirroring is redundant.', 'It has a parity disk.', 'It has two checks.']],
  ];
  Qs.forEach(([t, q, o, w]) => BANK.push({ t, q, o, a: 0, w, e: w[0].replace(/^Correct\.\s*/, '') || 'See the notes.' }));
  DYNAMIC.push({ id: 'bank9', title: 'Topic 9 question bank', short: 'Topic 9 bank', minutes: 30, shuffle: true,
    build: () => shuffleArr(conceptPool(9)), blurb: 'I/O modules, programmed and interrupt-driven I/O, DMA, interrupt identification, channels, USB and FireWire, network devices and RAID.' });
})();
