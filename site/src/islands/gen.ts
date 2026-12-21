// Shared by the generator page and the generated-question page.
import { pop } from './store';

export interface GenPref { group: string; fam: string; level: number }
export const genPref = (): GenPref => ({ group: 'Any', fam: 'any', level: 0, ...pop.get<Partial<GenPref>>('gen-pref', {}) });

/** Make a new question of this type, remember it (same history as the old site), and open it. */
export function openGenerated(key: string, base: string) {
  const id = `gen~${key}~${window.Generator.randomSeed()}`;
  const p = window.Generator.parseId(id)!;
  const hist = pop.get<{ id: string; title: string; at: number }[]>('gen-history', []).filter((h) => h.id !== id);
  hist.unshift({ id, title: p.title, at: Date.now() });
  pop.set('gen-history', hist.slice(0, 40));
  location.href = `${base}?id=${encodeURIComponent(id)}`;
}
