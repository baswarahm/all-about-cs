/* ============ topic8.js: Topic 8, Control Unit ============
   Loaded after topic7.js and before app.js. Adds: notes (TOPICS), the micro-operation tracer (EXTRA_TOOLS),
   bank questions with a reason per option (BANK) and the Topic 8 question-bank paper (DYNAMIC). */
(function () {
  const h = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ───────── micro-operation tracer ───────── */
  // A tiny machine: instructions are 1 word (I = 1). The instruction at PC has an address field;
  // with indirect addressing that field points to a word that holds the real operand address.
  function microTrace(op, o) {
    const mem = {}, val = x => (mem[x] === undefined ? 0 : mem[x]);
    const ind = !!o.indirect, X = o.X, P = o.P, I = 1;
    const field = ind ? P : X;
    const name = { add: 'ADD R1, ', bus: 'ADD AC, ', isz: 'ISZ ', bsa: 'BSA ' }[op] + (ind ? '@' + P : X);
    mem[o.PC] = name; mem[X] = o.MX; if (ind) mem[P] = X;
    if (op === 'bsa') mem[X] = 0;
    const r = { PC: o.PC, MAR: '', MBR: '', IR: '', R1: o.R1, AC: o.R1, Y: '', Z: '' };
    let irAddr = null;
    const rows = [], cols = op === 'bus' ? ['PC', 'MAR', 'MBR', 'IR', 'AC', 'Y', 'Z'] : op === 'add' ? ['PC', 'MAR', 'MBR', 'IR', 'R1'] : ['PC', 'MAR', 'MBR', 'IR'];
    const changed = new Set();
    const step = (icc, t, ops, note) => { rows.push({ icc, t, ops, note, snap: Object.assign({}, r), mem: Object.assign({}, mem), changed: new Set(changed) }); changed.clear(); };
    const set = (k, v) => { r[k] = v; changed.add(k); };
    // fetch
    set('MAR', r.PC); step('00 fetch', 't1', 'MAR ← (PC)', 'the address of the instruction goes to the address bus');
    set('MBR', val(r.MAR)); set('PC', r.PC + I); step('00 fetch', 't2', 'MBR ← Memory · PC ← (PC) + I', 'READ on the control bus; the PC is incremented at the same time');
    set('IR', r.MBR); irAddr = field; step('00 fetch', 't3', 'IR ← (MBR)', 'the instruction is now in the IR; the MBR is free again');
    if (ind) {
      set('MAR', irAddr); step('01 indirect', 't1', 'MAR ← (IR<sub>address</sub>)', 'the address field points to the operand address');
      set('MBR', val(r.MAR)); step('01 indirect', 't2', 'MBR ← Memory', 'the MBR now holds the effective address');
      irAddr = r.MBR; set('IR', name.replace('@' + P, String(irAddr))); step('01 indirect', 't3', 'IR<sub>address</sub> ← (MBR<sub>address</sub>)', 'the IR looks as if direct addressing had been used');
    }
    if (op === 'add') {
      set('MAR', irAddr); step('10 execute', 't1', 'MAR ← (IR<sub>address</sub>)', 'operand address to the address bus');
      set('MBR', val(r.MAR)); step('10 execute', 't2', 'MBR ← Memory', 'read the operand');
      set('R1', r.R1 + r.MBR); step('10 execute', 't3', 'R1 ← (R1) + (MBR)', 'the ALU adds; the result goes to R1');
    } else if (op === 'bus') {
      set('MAR', irAddr); step('10 execute', 't1', 'MAR ← (IR<sub>address</sub>)', '');
      set('MBR', val(r.MAR)); step('10 execute', 't2', 'MBR ← Memory', '');
      set('Y', r.MBR); step('10 execute', 't3', 'Y ← (MBR)', 'Y holds one ALU input (the other comes from the internal bus)');
      set('Z', r.AC + r.Y); step('10 execute', 't4', 'Z ← (AC) + (Y)', 'Z holds the ALU output');
      set('AC', r.Z); step('10 execute', 't5', 'AC ← (Z)', 'the result goes back over the bus to AC');
    } else if (op === 'isz') {
      set('MAR', irAddr); step('10 execute', 't1', 'MAR ← (IR<sub>address</sub>)', '');
      set('MBR', val(r.MAR)); step('10 execute', 't2', 'MBR ← Memory', '');
      set('MBR', r.MBR + 1); step('10 execute', 't3', 'MBR ← (MBR) + 1', 'increment');
      mem[irAddr] = r.MBR; const skip = r.MBR === 0; if (skip) set('PC', r.PC + I);
      step('10 execute', 't4', 'Memory ← (MBR) · IF ((MBR) = 0) THEN (PC ← (PC) + I)', skip ? 'the result is 0, so the next instruction is skipped' : 'the result is not 0, so no skip');
    } else {
      set('MAR', irAddr); set('MBR', r.PC); step('10 execute', 't1', 'MAR ← (IR<sub>address</sub>) · MBR ← (PC)', 'MBR holds the return address');
      set('PC', irAddr); mem[irAddr] = r.MBR; step('10 execute', 't2', 'PC ← (IR<sub>address</sub>) · Memory ← (MBR)', 'the return address is saved at X');
      set('PC', r.PC + I); step('10 execute', 't3', 'PC ← (PC) + I', 'execution continues at X + I');
    }
    if (o.interrupt) {
      set('MBR', r.PC); step('11 interrupt', 't1', 'MBR ← (PC)', 'save the return address');
      set('MAR', o.save); set('PC', o.routine); step('11 interrupt', 't2', 'MAR ← save-address · PC ← routine-address', '');
      mem[o.save] = r.MBR; step('11 interrupt', 't3', 'Memory ← (MBR)', 'the old PC is stored; the next fetch starts the interrupt handler');
    }
    const fmt = v => (v === '' ? '' : h(String(v)));
    let out = `<p>Instruction at address ${o.PC}: <b class="mono">${h(name)}</b>${ind ? ` (indirect: memory[${P}] = ${X})` : ''}. Memory[${X}] = ${o.MX}. One word per instruction, so I = 1.</p>`;
    out += `<div class="tbl-wrap"><table class="tbl micro"><thead><tr><th>ICC · cycle</th><th>Time</th><th>Micro-operation(s)</th>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>`;
    rows.forEach(x => {
      out += `<tr><td class="mono">${x.icc}</td><td>${x.t}</td><td><span class="mono">${x.ops}</span>${x.note ? `<br><small>${h(x.note)}</small>` : ''}</td>` +
        cols.map(c => `<td class="${x.changed.has(c) ? 'chg' : ''}">${fmt(x.snap[c])}</td>`).join('') + '</tr>';
    });
    out += '</tbody></table></div>';
    const memChanges = Object.keys(mem).filter(a => String(mem[a]) !== String(rows[0].mem[a])).map(a => `memory[${a}] = ${h(String(mem[a]))}`);
    out += `<p><b>Result:</b> ${op === 'add' ? 'R1 = ' + r.R1 : op === 'bus' ? 'AC = ' + r.AC : ''}${memChanges.length ? (op === 'add' || op === 'bus' ? '; ' : '') + memChanges.join(', ') : ''}; next fetch from PC = ${r.PC}.</p>`;
    out += '<p class="muted small">Highlighted cells changed in that step. The ICC (instruction cycle code) is the 2-bit state the control unit keeps: 00 fetch, 01 indirect, 10 execute, 11 interrupt.</p>';
    return out;
  }
  window.EXTRA_TOOLS.push(['micro', 'Micro-operations (fetch, indirect, execute, interrupt)', 'Topic 8',
    `<label>Instruction<select id="xUo"><option value="add">ADD R1, X</option><option value="bus">ADD AC, X (internal bus, Y and Z)</option><option value="isz">ISZ X</option><option value="bsa">BSA X</option></select></label>` +
    `<label>PC<input id="xUpc" value="100" class="mono"></label><label>Address X<input id="xUx" value="940" class="mono"></label><label>Memory[X]<input id="xUmx" value="2" class="mono"></label><label>R1 / AC<input id="xUr" value="3" class="mono"></label>` +
    `<label>Indirect via address<input id="xUp" value="0" class="mono" title="0 = direct addressing"></label><label>Interrupt pending?<select id="xUi"><option value="0">No</option><option value="1">Yes</option></select></label>` +
    `<label>Save address<input id="xUs" value="500" class="mono"></label><label>Handler address<input id="xUh" value="800" class="mono"></label>`,
    () => {
      const g = id => document.getElementById(id).value.trim(), n = id => parseInt(g(id), 10);
      const o = { PC: n('xUpc'), X: n('xUx'), MX: n('xUmx'), R1: n('xUr'), P: n('xUp'), indirect: n('xUp') > 0, interrupt: g('xUi') === '1', save: n('xUs'), routine: n('xUh') };
      if (['PC', 'X', 'MX', 'R1', 'save', 'routine'].some(k => isNaN(o[k]))) return '<p class="err">Type whole numbers.</p>';
      if (o.indirect && (o.P === o.X || o.P === o.PC)) return '<p class="err">The indirect address must be different from X and the PC.</p>';
      if (o.X === o.PC) return '<p class="err">X must be different from the PC (the instruction itself is stored there).</p>';
      return microTrace(g('xUo'), o);
    }]);

  /* ───────── notes ───────── */
  TOPICS.push(
    { id: 't8', num: 8, title: 'Control Unit', sub: 'Micro-operations for the fetch, indirect, execute and interrupt cycles, control signals, hardwired and microprogrammed control, microinstruction sequencing and encoding', weight: 'After Test 1 · Test 2 material',
      sections: [
        { id: 'micro', title: 'Micro-operations and the fetch cycle', html: `
          <p>A program runs instructions; each <b>instruction cycle</b> has subcycles (fetch, indirect, execute, interrupt); each subcycle is made of <b>micro-operations</b>: tiny, atomic CPU steps, one group per clock cycle (t1, t2, …).</p>
          <div class="example"><div class="ex-h">Fetch: 3 clock cycles, 4 micro-operations</div>
            ${T(['Time', 'Micro-operation(s)', 'What happens'], [['t1', 'MAR ← (PC)', 'the address of the next instruction goes to the MAR (connected to the address bus)'], ['t2', 'MBR ← Memory<br>PC ← (PC) + I', 'the CU sends READ; the instruction arrives on the data bus into the MBR; at the same time the PC moves on (I = instruction length)'], ['t3', 'IR ← (MBR)', 'the instruction moves to the IR; the MBR is free for more data']])}
            <p>Also valid: t3: PC ← (PC) + I and IR ← (MBR) together.</p></div>
          <p><b>Rules for grouping micro-operations into clock cycles:</b> keep the proper <b>sequence</b> (MAR ← (PC) before MBR ← Memory), and avoid <b>conflicts</b>: never read and write the same register in one cycle (MBR ← Memory and IR ← (MBR) cannot share a cycle). PC ← (PC) + I uses the ALU and may need extra micro-operations.</p>
          ${check('Why can MBR ← Memory and IR ← (MBR) not be in the same clock cycle?', 'The MBR would be written and read at the same time: a conflict. IR ← (MBR) must wait until the MBR holds the new instruction.')}` },
        { id: 'cycles', title: 'Indirect, interrupt and execute cycles', html: `
          ${T(['Cycle', 'Micro-operations'], [['Indirect', 't1: MAR ← (IR<sub>address</sub>) · t2: MBR ← Memory · t3: IR<sub>address</sub> ← (MBR<sub>address</sub>) (now the IR is as if direct addressing were used)'], ['Interrupt', 't1: MBR ← (PC) · t2: MAR ← save-address, PC ← routine-address · t3: Memory ← (MBR). Saving the rest of the context is done by the interrupt handler, not by micro-ops.'], ['Execute ADD R1, X', 't1: MAR ← (IR<sub>address</sub>) · t2: MBR ← Memory · t3: R1 ← (R1) + (MBR)'], ['Execute ISZ X (increment, skip if zero)', 't1: MAR ← (IR<sub>address</sub>) · t2: MBR ← Memory · t3: MBR ← (MBR) + 1 · t4: Memory ← (MBR), IF ((MBR) = 0) THEN (PC ← (PC) + I)'], ['Execute BSA X (branch and save address)', 't1: MAR ← (IR<sub>address</sub>), MBR ← (PC) · t2: PC ← (IR<sub>address</sub>), Memory ← (MBR) · t3: PC ← (PC) + I. The return address is saved at X and execution continues at X + I.']])}
          <p>The execute cycle is different for every opcode. The <b>instruction cycle code (ICC)</b>, a 2-bit register, ties the subcycles together: <b>00</b> fetch, <b>01</b> indirect, <b>10</b> execute, <b>11</b> interrupt.</p>
          ${tip('The micro-operations solver traces any of these with real numbers and shows which register changes at each step.')}` },
        { id: 'signals', title: 'What the control unit does: control signals', html: `
          <p>Basic elements of the processor: <b>ALU</b>, <b>registers</b>, <b>internal data paths</b> (between registers and the ALU), <b>external data paths</b> (system bus to memory and I/O) and the <b>control unit</b>. Micro-operations are of four kinds: register to register, register to bus, bus to register, and arithmetic/logic.</p>
          <p>The control unit has two tasks: <b>sequencing</b> (step through the micro-operations in the right order) and <b>execution</b> (cause each one to happen). It does both by producing <b>control signals</b>.</p>
          ${T(['Inputs to the CU', 'Outputs from the CU'], [['<b>Clock</b>: one micro-operation (or a set in parallel) per pulse<br><b>Instruction register</b>: the opcode decides which micro-operations run<br><b>Flags</b>: CPU status and results of earlier ALU operations (e.g. for ISZ)<br><b>Control bus</b>: interrupts and acknowledgements', 'Inside the CPU: signals that <b>move data between registers</b> (open gates) and signals that <b>activate ALU functions</b><br>To the control bus: signals to <b>memory</b> and to <b>I/O modules</b>']])}
          <div class="example"><div class="ex-h">Control signals for the fetch cycle</div><ul>
            <li>MAR ← (PC): open the gate between the PC and the MAR.</li>
            <li>MBR ← Memory, PC ← (PC) + 1: open the gates between the MAR and the address bus; send memory READ; open the gate between the data bus and the MBR; tell the ALU to add 1 to the PC.</li>
            <li>IR ← (MBR): open the gate between the MBR and the IR. Then check the IR for indirect addressing.</li></ul></div>
          <p>With a single <b>internal CPU bus</b>, the ALU needs temporary registers <b>Y</b> (an input) and <b>Z</b> (the output). ADD AC, X becomes: t1 MAR ← (IR<sub>address</sub>), t2 MBR ← Memory, t3 Y ← (MBR), t4 Z ← (AC) + (Y), t5 AC ← (Z).</p>` },
        { id: 'hard', title: 'Hardwired control', html: `
          <p>A <b>hardwired</b> control unit is a logic circuit. Its inputs are the IR (through a <b>decoder</b>: n input bits, 2ⁿ outputs, one line per opcode), the flags, the control bus, and the clock through a <b>timing generator</b> (a counter that gives T1, T2, …, reset to T1 at the end of each subcycle).</p>
          <p>Each control signal is a Boolean expression of these inputs. With two state bits P and Q (PQ = 00 fetch, 01 indirect, 10 execute, 11 interrupt), the signal C5 for MBR ← Memory, needed at T2 of the fetch and indirect cycles, is:</p>
          <p class="mono">C5 = P̅·Q̅·T2 + P̅·Q·T2 &nbsp; (which simplifies to P̅·T2)</p>
          <div class="callout"><b>Note on the slides:</b> the slide prints "C5 = P • Q • T2 + P • Q • T2"; the bars over P (and the first Q) were lost. Fetch is PQ = 00 and indirect is 01, so both terms need P̅.</div>
          <p><b>Problems:</b> complex sequencing and micro-operation logic, hard to design and test, inflexible, hard to add new instructions. In a modern processor the number of Boolean expressions is huge, which led to microprogramming.</p>` },
        { id: 'microprog', title: 'Microprogrammed control', html: `
          <p>Each control signal is just on or off, so a set of control signals is a binary <b>control word</b>. A line of a microprogram is a <b>microinstruction</b>; a sequence of them is a <b>microprogram</b> (also called <b>firmware</b>). Microprograms live in a <b>control memory</b>: routines for fetch, indirect, interrupt, and one per opcode, each ending with a jump to the next routine.</p>
          ${T(['', 'Vertical', 'Horizontal'], [['Width', 'narrow, about 16–40 bits', 'wide, about 40–100 bits'], ['Encoding', 'n signals encoded in log₂ n bits; needs a decoder', 'little or no encoding: one bit per control line'], ['Parallelism', 'limited (one or a few micro-ops)', 'many micro-ops in parallel'], ['Other names', 'packed, soft', 'unpacked, hard']])}
          <p>A compromise splits the control signals into disjoint groups, one field each. Word length depends on the maximum number of simultaneous micro-operations, how control information is encoded, and how the next address is given.</p>
          <div class="example"><div class="ex-h">One clock pulse of a microprogrammed control unit</div><ol>
            <li>The sequencing logic issues READ to the control memory.</li>
            <li>The word at the address in the <b>control address register (CAR)</b> (like a PC for microinstructions) goes into the <b>control buffer register (CBR)</b>.</li>
            <li>The CBR generates the control signals and the next-address information.</li>
            <li>The sequencing logic loads the next address into the CAR, using the CBR and the ALU flags: <b>next</b> (CAR + 1), <b>jump</b> to a new routine (address field of the CBR), or <b>jump to the machine-instruction routine</b> (mapped from the opcode in the IR).</li></ol></div>
          <p><b>Advantages:</b> simpler, cheaper, less error-prone design. <b>Disadvantage:</b> slower than hardwired. <b>CISC</b> processors usually use microprogramming; <b>RISC</b> prefer hardwired.</p>` },
        { id: 'seq', title: 'Microinstruction sequencing and encoding', html: `
          <p>Design considerations: the <b>size</b> of microinstructions (a small control memory is cheaper) and the <b>address generation time</b> (from the IR once per instruction, the next sequential address, or a branch).</p>
          ${T(['Address format', 'How the next address is chosen'], [['Two address fields', 'a multiplexer picks the opcode mapping or one of two addresses; simple, but needs more bits'], ['Single address field', 'choose the address field, the IR code, or the next sequential address'], ['Variable format', 'one bit chooses between two formats: control signals (next address sequential or from the IR) or branch control plus an address']])}
          ${T(['Explicit techniques', 'Implicit techniques'], [['<b>Two-field</b>: two alternative addresses in each microinstruction<br><b>Unconditional branch</b><br><b>Conditional branch</b>: on ALU flags, part of the opcode or address mode, part of a register (e.g. sign bit), or status bits in the CU', '<b>Mapping</b>: the opcode is mapped to a microinstruction address (almost every design)<br><b>Addition</b>: two parts combined into one address<br><b>Residual control</b>: a saved return address (register or stack) in the CU']])}
          <p><b>Execution</b> of a microinstruction generates the control signals: some go inside the CPU, the rest to the control bus. Taxonomy: vertical/horizontal, packed/unpacked, hard/soft, direct/indirect encoding. In <b>functional encoding</b> each field is a function type; in <b>resource encoding</b> each field controls one resource. In <b>indirect encoding</b> one field decides how another is read. Unencoded = many bits, fast, hard to program; highly encoded = few bits, slower, easy to program.</p>` },
        { id: 'watch', title: 'Watch: how a processor is made', html: `
          <p>Two short videos that show where the CPU, its registers and its control unit physically come from:</p>
          <ul>
            <li><a href="https://www.youtube.com/watch?v=Q5paWn7bFg4" target="_blank" rel="noopener">From Sand to Silicon: The Making of a Chip</a> (Intel)</li>
            <li><a href="https://www.youtube.com/watch?v=RHAso1yM-D4" target="_blank" rel="noopener">How to Make a Microprocessor</a> (ProfChrisBishop)</li>
          </ul>
          <p>While watching, look for: the silicon wafer, the transistors that make the gates of Topic 4, and the many identical chips cut from one wafer.</p>` },
      ] });

  /* ───────── bank questions (w = why each option, in order) ───────── */
  const Qs = [
    [8, 'In the fetch cycle, which micro-operation comes first?', ['MAR ← (PC)', 'IR ← (MBR)', 'MBR ← Memory', 'PC ← (PC) + I'], ['Correct. The address must reach the address bus before memory can be read.', 'That is the last step.', 'Needs the address in the MAR first.', 'Happens at t2 (in parallel with the read) or t3.']],
    [8, 'Why can MBR ← Memory and IR ← (MBR) not be in the same clock cycle?', ['The MBR would be written and read at once (a conflict)', 'The IR is too small', 'The PC must change first', 'Memory is too fast'], ['Correct. That breaks the rule against conflicts.', 'Not the reason.', 'Not related.', 'Not the reason.']],
    [8, 'The micro-operations of the indirect cycle end with:', ['IR(address) ← (MBR(address))', 'PC ← (PC) + I', 'Memory ← (MBR)', 'R1 ← (R1) + (MBR)'], ['Correct. Now the IR looks as if direct addressing were used.', 'That is part of fetch.', 'That is in interrupt or ISZ.', 'That is ADD execute.']],
    [8, 'In the interrupt cycle, MBR ← (PC) is done so that:', ['The program can return after the interrupt', 'The handler can be fetched', 'The PC is incremented', 'The flags are cleared'], ['Correct. The old PC is then written to memory.', 'The handler address goes to the PC.', 'Not an increment.', 'Not part of the slide cycle.']],
    [8, 'Who saves the rest of the context (registers) during an interrupt?', ['The interrupt handler routine', 'The interrupt-cycle micro-operations', 'The memory module', 'The ALU'], ['Correct. The micro-ops only save the PC.', 'They do the minimum: save the PC and jump.', 'Memory only stores data.', 'The ALU computes.']],
    [8, 'ISZ X means:', ['Increment the word at X and skip the next instruction if it becomes zero', 'Store zero at X', 'Jump to X if the accumulator is zero', 'Increment the PC by X'], ['Correct.', 'No.', 'That is a different branch.', 'No.']],
    [8, 'After BSA X, execution continues at:', ['X + I (the return address is saved at X)', 'X', 'The next instruction after BSA', 'Address 0'], ['Correct.', 'X holds the saved return address.', 'That is where it returns to later.', 'No.']],
    [8, 'The instruction cycle code (ICC) value 10 means:', ['Execute', 'Fetch', 'Indirect', 'Interrupt'], ['Correct. 00 fetch, 01 indirect, 10 execute, 11 interrupt.', 'Fetch is 00.', 'Indirect is 01.', 'Interrupt is 11.']],
    [8, 'The two basic tasks of the control unit are:', ['Sequencing and execution', 'Fetching and storing', 'Adding and shifting', 'Decoding and encoding'], ['Correct. It steps through micro-ops in order and causes each one.', 'Those are operations, not CU tasks.', 'ALU work.', 'Not the slide answer.']],
    [8, 'Which is NOT an input to the control unit?', ['The ALU result register Z', 'The clock', 'The instruction register', 'The flags'], ['Correct. Inputs: clock, IR, flags, control-bus signals.', 'The clock is an input.', 'The opcode is an input.', 'Flags are inputs.']],
    [8, 'With a single internal bus, the temporary registers Y and Z are needed because:', ['The ALU needs one input held (Y) and its output held (Z) while the bus carries other data', 'Memory is slow', 'The PC needs a backup', 'They store the opcode'], ['Correct.', 'Not the reason.', 'No.', 'No.']],
    [8, 'In a hardwired control unit, the decoder:', ['Turns the opcode into one active line per instruction', 'Stores microprograms', 'Generates clock pulses', 'Adds 1 to the PC'], ['Correct. n inputs, 2ⁿ outputs.', 'That is control memory.', 'That is the timing generator.', 'That is the ALU.']],
    [8, 'A main problem of hardwired control units is that they are:', ['Hard to design, test and change (adding instructions is difficult)', 'Always slower than microprogrammed ones', 'Unable to use a clock', 'Only used in CISC'], ['Correct.', 'Hardwired is usually faster.', 'They use a timing generator.', 'RISC prefers hardwired.']],
    [8, 'A sequence of microinstructions is called:', ['A microprogram (firmware)', 'A control signal', 'An opcode', 'A pipeline'], ['Correct.', 'A signal is one line.', 'An opcode is part of a machine instruction.', 'Not this.']],
    [8, 'Horizontal microinstructions are:', ['Wide, with little encoding and much parallelism', 'Narrow and highly encoded', 'Stored in main memory', 'Only 8 bits'], ['Correct. About 40–100 bits, one bit per control line.', 'That is vertical.', 'They are in control memory.', 'Far wider.']],
    [8, 'In a microprogrammed control unit, the register that holds the address of the next microinstruction is the:', ['Control address register (CAR)', 'Control buffer register (CBR)', 'Memory address register (MAR)', 'Instruction register (IR)'], ['Correct. It works like a PC for microinstructions.', 'The CBR holds the microinstruction itself.', 'The MAR addresses main memory.', 'The IR holds the machine instruction.']],
    [8, 'Which statement about microprogramming is true?', ['It is cheaper and simpler to design but slower than hardwired control', 'It is faster than hardwired control', 'RISC processors usually use it', 'It needs no control memory'], ['Correct.', 'It is slower.', 'CISC usually uses it; RISC prefers hardwired.', 'It needs control memory.']],
    [8, 'Mapping the opcode to a microinstruction address is an example of:', ['Implicit address generation', 'Explicit two-field addressing', 'Residual control only', 'Delayed branching'], ['Correct. Almost every design uses mapping.', 'Two-field is explicit.', 'Residual control uses a saved address.', 'That is a pipeline idea (Topic 7).']],
  ];
  Qs.forEach(([t, q, o, w]) => BANK.push({ t, q, o, a: 0, w, e: w[0].replace(/^Correct\.\s*/, '') || 'See the notes.' }));
  DYNAMIC.push({ id: 'bank8', title: 'Topic 8 question bank', short: 'Topic 8 bank', minutes: 30, shuffle: true,
    build: () => shuffleArr(conceptPool(8)), blurb: 'Micro-operations of the fetch, indirect, execute and interrupt cycles, the ICC, control signals, hardwired and microprogrammed control, sequencing and encoding.' });
})();
