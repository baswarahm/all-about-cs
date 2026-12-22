// "N online" in the top bar, with Supabase Realtime Presence (no database table).
// Same channel and visitor id as the old site's online.js, so people on /old/ are counted too.
// One browser counts once, even with several tabs. Only a random id and the course are shared.
import { RealtimeClient } from '@supabase/realtime-js';
import { ONLINE } from '../lib/site';

type Seen = Record<string, { course?: unknown }[]>;
const el = document.querySelector<HTMLElement>('[data-online]')!;
const course = document.documentElement.dataset.course || 'hub';
const OLD_NAME: Record<string, string> = { pop: 'principles-of-programming', co: 'computer-organisation', ds: 'discrete-structures' };
const here = OLD_NAME[course] || 'hub';   // the names the old site sends

function visitorId(): string {
  const fresh = () => crypto.randomUUID().replace(/-/g, '').slice(0, 20);
  try {
    const id = localStorage.getItem('online:id') || fresh();
    localStorage.setItem('online:id', id);
    return id;
  } catch { return fresh(); }
}

function show(state: Seen) {
  const people = Object.values(state);
  const total = people.length;
  if (!total) return;
  const mine = people.filter((tabs) => tabs.some((t) => t.course === here)).length;
  el.querySelector('[data-online-n]')!.textContent = String(total);
  const text = `${total} ${total === 1 ? 'person' : 'people'} on the site now` + (here !== 'hub' ? `, ${mine} on this course` : '');
  el.title = text;
  el.querySelector('[data-online-text]')!.textContent = text;
  el.hidden = false;
  try { sessionStorage.setItem('online:last', JSON.stringify({ n: total, at: Date.now() })); } catch {}
}

const client = new RealtimeClient(ONLINE.url, { params: { apikey: ONLINE.key } });
const channel = client.channel('site-online', { config: { presence: { key: visitorId() } } });
channel
  .on('presence', { event: 'sync' }, () => show(channel.presenceState() as Seen))
  .subscribe((status) => {
    if (status === 'SUBSCRIBED') channel.track({ course: here, at: Date.now() });
    else el.hidden = true;   // no connection: show nothing instead of a wrong number
  });
