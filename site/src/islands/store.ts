// localStorage with the old site's keys and JSON format (PLAN.md: same keys, same data), so progress is shared.
export const pop = {
  get<T>(k: string, d: T): T {
    try { const v = localStorage.getItem('cca-' + k); return v == null ? d : (JSON.parse(v) as T); } catch { return d; }
  },
  set(k: string, v: unknown) { try { localStorage.setItem('cca-' + k, JSON.stringify(v)); } catch {} },
};

export interface ProgState { code: string; checks: number; best: number }
export const progState = (id: string): ProgState => pop.get('prog-' + id, { code: '', checks: 0, best: 0 });
export const saveProg = (id: string, s: ProgState) => pop.set('prog-' + id, s);

export interface PaMock {
  ids: string[]; start: number; end: number; finished: boolean; finishedAt?: number;
  codes: Record<string, string>; checks: Record<string, number>; best: Record<string, number>;
  /** false = relaxed mode (no lockdown). Missing (old saves) = strict. */
  strict?: boolean;
}
export function activeMock(): PaMock | null {
  const m = pop.get<PaMock | null>('pa-mock', null);
  return m && !m.finished ? m : null;
}

export function esc(s: unknown): string {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
