// A plain textarea that behaves enough like a code editor: Tab indents, Enter keeps the indent
// (one more level after "{"), "}" on an empty line steps back. Esc then Tab leaves the box (keyboard users).
export function codeEditor(ta: HTMLTextAreaElement, onChange: (v: string) => void, keys: Record<string, () => void> = {}) {
  let escaped = false;
  const put = (text: string, from = ta.selectionStart, to = ta.selectionEnd) => {
    ta.setRangeText(text, from, to, 'end');
    onChange(ta.value);
  };
  ta.addEventListener('input', () => onChange(ta.value));
  ta.addEventListener('keydown', (e) => {
    const combo = (e.ctrlKey || e.metaKey ? 'Ctrl-' : '') + (e.shiftKey ? 'Shift-' : '') + e.key;
    if (keys[combo]) { e.preventDefault(); keys[combo](); return; }
    if (e.key === 'Escape') { escaped = true; return; }
    const wasEscaped = escaped;
    escaped = false;
    const pos = ta.selectionStart, v = ta.value;
    const lineStart = v.lastIndexOf('\n', pos - 1) + 1;
    const indent = /^[ \t]*/.exec(v.slice(lineStart))![0];
    if (e.key === 'Tab' && !e.shiftKey && !wasEscaped && !e.ctrlKey) {
      e.preventDefault();
      put('    ');
    } else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      const before = v.slice(lineStart, pos).trimEnd();
      put('\n' + indent + (before.endsWith('{') ? '    ' : ''));
    } else if (e.key === '}' && v.slice(lineStart, pos).trim() === '' && indent.length >= 4 && pos === ta.selectionEnd) {
      e.preventDefault();
      put(indent.slice(4) + '}', lineStart, pos);
    }
  });
  return {
    get: () => ta.value,
    set: (s: string) => { ta.value = s; onChange(s); },
  };
}
