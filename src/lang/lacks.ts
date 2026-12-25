/**
 * What a language still lacks. `lacks` compares it with English part by part. `gapsIn` plays a whole game in it and collects every gap
 * that a reader would come across, which also finds what only shows in some histories. For `npm run lacks` and the tests.
 */
import { OBJECTS } from '../engine/objects.ts';
import { TRAITS, type WantKind } from '../engine/types.ts';
import { finaleOf } from '../finale/index.ts';
import { finaleText } from '../finale/text.ts';
import { playGame, type Choose } from '../news/play.ts';
import { YEARS_PER_ISSUE } from '../news/press.ts';
import { issueText } from '../news/text.ts';
import { atHome, cardOf, type Card, type Topic } from '../talk/card.ts';
import { messagesFor } from '../talk/prompt.ts';
import type { Language } from './language.ts';
import { GAP } from './missing.ts';

/** The names of all parts of a record, down to the words. */
function parts(x: unknown, at: string): string[] {
  return typeof x !== 'object' || x === null || Array.isArray(x) ? [at] : Object.entries(x).flatMap(([k, v]) => parts(v, `${at}.${k}`));
}
/** What a language that is written in full would have, and this one has not. `en` is the pattern. */
export function lacks(L: Language, en: Language): string[] {
  const shape = (l: Language): string[] => [
    ...parts(l.news.bank, 'bank'), ...parts(l.news.hints, 'hint'), ...parts(l.news.spots, 'spot'), ...parts(l.finale.lines, 'finale'),
    ...parts(l.finale.objects, 'truth'), ...parts(l.finale.marvels, 'marvel'), ...parts(l.finale.parts, 'part'), ...parts(l.finale.page, 'page'), ...parts(l.ui, 'ui'),
  ];
  const has = new Set(shape(L)), empty = Object.entries(L.news.bank).filter(([, lines]) => lines.length === 0).map(([slot]) => `bank.${slot}`);
  // A name for every reading of every object, whether or not a village has come to it.
  const readings = OBJECTS.flatMap((o) => o.readings.map((r) => [`reading.${o.id}.${r.key}`, L.names.reading(o.id, r.key)] as const)).filter(([, name]) => GAP.test(name)).map(([k]) => k);
  return [...new Set([...shape(en).filter((k) => !has.has(k)), ...empty, ...readings])];
}

const WANTS: readonly WantKind[] = ['land', 'wealth', 'love', 'revenge', 'lead', 'children', 'knowledge', 'leave', 'remembered', 'peace'];
/** Everything a game says from the first issue to the last page, with one visit for each century. */
export function wholeGame(seed: number, L: Language, choose?: Choose): string[] {
  const { press } = playGame(seed, L, choose), said = [...press.issues.map((i) => issueText(i)), finaleText(finaleOf(press, L), L)];
  const last = press.issues.at(-1), w = press.world;
  if (!last) return said;
  const year = press.issues.length * YEARS_PER_ISSUE, home = atHome(w, year, last.paper.editor, L), all = [...home.known, ...home.rest];
  const visit = (c: Card): string => { const p = L.talk.profile(c), ask = L.talk.openers(c); return [p.line, ...p.paragraphs, p.stories?.heading ?? '', ...(p.stories?.lines ?? []), ...ask, ...messagesFor(c, [], ask[0]!, L).map((m) => m.content)].join('\n'); };
  for (const x of all.slice(0, 6)) said.push(x.note, visit(cardOf(w, x.id, year, last.paper, L)));
  // One villager with every nature, wish and thing not to be spoken of in turn.
  if (all[0]) {
    const c = cardOf(w, all[0].id, year, last.paper, L), topics: readonly Topic[] = ['nights', 'heart', 'house', 'troubles'];
    for (let i = 0; i < TRAITS.length; i++) said.push(visit({ ...c, traits: [TRAITS[i]!], want: { kind: WANTS[i % WANTS.length]!, whom: i % 2 ? c.name : null }, avoids: { topic: topics[i % 4]!, way: seed + i } }));
  }
  return said;
}
/** Every gap in it, with how often it came. */
export function gapsIn(seed: number, L: Language, choose?: Choose): Map<string, number> {
  const found = new Map<string, number>();
  for (const text of wholeGame(seed, L, choose)) for (const [gap] of text.matchAll(new RegExp(GAP, 'g'))) { const name = gap.slice(1, -1).replace(/^[\w-]+:\s*/, ''); found.set(name, (found.get(name) ?? 0) + 1); }
  return found;
}
