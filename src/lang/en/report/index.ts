/** The reports as shared code gets them: the same sentences, with the names turned back into marks. */
import type { Claim, Id, TrueEvent, WorldState } from '../../../engine/types.ts';
import { role } from '../../../report/look.ts';
import { mark } from '../../facts.ts';
import type { Report } from '../../language.ts';
import { num } from '../news/holes.ts';
import { tell } from './tell.ts';
import { describe, full, short } from './words.ts';

/** The reports write names out. Turn those of the people concerned back into marks. */
export function marked(w: WorldState, text: string, ids: readonly Id[], at?: TrueEvent): string {
  const names = ids.flatMap((id) => [full(w, id, at), full(w, id)].map((n) => ({ n, id }))).sort((a, b) => b.n.length - a.n.length);
  let out = text;
  for (const { n, id } of names) out = out.split(n).join(mark(id));
  return out;
}
/** Numbers in words, but not years, ages or the names of places. */
const spell = (s: string): string => s.replace(/(year |of |aged )?\b(\d{1,3})\b(?= (?:people|nights|deaths|years|others))/g, (all: string, before: string | undefined, n: string) => (before ? all : num(Number(n))));
const inClaim = (c: Claim): Id[] => [c.who, c.to, c.because?.who, c.moral?.figure, c.lore?.turn?.who].flatMap((f) => (f?.person === undefined ? [] : [f.person]));
const everyone = (e: TrueEvent): Id[] => e.who.map((x) => x.person);

export const report: Report = {
  name: (w, id) => full(w, id),
  event(w, e) {
    // Whose child it was is the half of it that people did talk about.
    if (e.type === 'secret-out' && e.data['secret'] === 'child' && role(e, 'father') !== null) return `It came out that ${mark(role(e, 'other')!)}, the child of ${mark(role(e, 'keeper')!)}, was really the child of ${mark(role(e, 'father')!)}.`;
    return marked(w, spell(describe(w, e)), everyone(e), e);
  },
  brief(w, e) { const text = short(w, e); return text === null ? null : marked(w, text, everyone(e), e); },
  belief: (w, c) => marked(w, spell(tell(w, c)), inClaim(c)),
};
