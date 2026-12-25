/** The written profile: what the game itself can say about a villager. It needs no connection and is always there. */
import { capital, list, num } from '../report/words.ts';
import { TRAIT } from './bank.ts';
import { avoided, tieTo, turn, wanted } from './words.ts';
import type { Card, Kin, Tie } from './card.ts';

export interface Profile { name: string; line: string; paragraphs: string[]; stories: { heading: string; lines: string[] } | null }

const fill = (c: Card, text: string, whom = ''): string => {
  const f = c.sex === 'f', words: Record<string, string> = { n: c.first, whom, he: f ? 'she' : 'he', his: f ? 'her' : 'his', him: f ? 'her' : 'him', himself: f ? 'herself' : 'himself', He: f ? 'She' : 'He', His: f ? 'Her' : 'His' };
  return text.replace(/\{(\w+)\}/g, (_, k: string) => words[k] ?? '');
};
const MANY: Record<Tie, string> = { mother: 'mothers', father: 'fathers', wife: 'wives', husband: 'husbands', daughter: 'daughters', son: 'sons', sister: 'sisters', brother: 'brothers', grandmother: 'grandmothers', grandfather: 'grandfathers' };
const HOW = { deep: 'a deep grudge', firm: 'a firm grudge', small: 'a small grudge' };

function family(c: Card): string {
  const said: string[] = [], who = (tie: Tie, now: Kin['now']): string[] => c.kin.filter((k) => k.tie === tie && k.now === now).map((k) => k.name), spouse = c.kin.find((k) => k.tie === 'wife' || k.tie === 'husband');
  if (c.stranger === 'castaway') said.push(c.cameWith.length > 0 ? `{n} came to the island over the sea with ${list(c.cameWith)}, and nobody else here knew {him} before that.` : '{n} came to the island over the sea, and nobody here knew {him} before that.');
  if (c.stranger === 'returner') said.push('{n} was born over the sea, to somebody who had left the island, and came here grown.');
  if (spouse) said.push(`{He} is married to ${spouse.name}.`);
  const some = (ties: Tie[]): string => list(ties.flatMap((t) => { const n = who(t, 'here'); return n.length === 0 ? [] : [n.length === 1 ? `a ${t}, ${n[0]}` : `${num(n.length)} ${MANY[t]}, ${list(n)}`]; }).map((x, i, all) => (all.length > 1 && i > 0 ? `and ${x}` : x))).replace(/ and and /, ', and ');
  const children = some(['daughter', 'son']), others = some(['sister', 'brother']);
  if (children) said.push(`{He} has ${children}.`);
  if (children && !spouse) said.push('{He} is not married now.');
  if (others) said.push(`{He} ${children ? 'also has' : 'has'} ${others}.`);
  const parents = c.kin.filter((k) => k.tie === 'mother' || k.tie === 'father'), here = parents.filter((k) => k.now === 'here'), dead = parents.filter((k) => k.now === 'dead'), gone = parents.filter((k) => k.now === 'gone');
  if (here.length > 0) said.push(`{His} ${list(here.map((k) => `${k.tie}, ${k.name},`))} ${here.length > 1 ? 'are' : 'is'} still living.`);
  if (dead.length === 2) said.push('{His} parents are both dead.'); else if (dead[0]) said.push(`{His} ${dead[0].tie} is dead.`);
  if (c.stranger === 'returner') { /* that has been said */ } else if (gone.length === 2) said.push('{His} parents both left the island and did not come back.'); else if (gone[0]) said.push(`{His} ${gone[0].tie} left the island and did not come back.`);
  if (said.length === 0) said.push('{He} has no kin left on the island.');
  return said.join(' ');
}

function quarrels(c: Card): string | null {
  if (c.grudges.length === 0) return null;
  const named = (x: string): string => { const t = tieTo(c, x); return t ? `{his} own ${t}, ${x}` : x; };
  const [one, ...rest] = c.grudges, said = `{n} has ${HOW[one!.how]} against ${named(one!.against)}${one!.old ? ', and it was handed down to {him} with the furniture' : ''}.`;
  return rest.length === 0 ? said : `${said} There is also something between {him} and ${list(rest.map((g) => named(g.against)))}, and {he} is keeping count.`;
}

export function profileOf(c: Card): Profile {
  const say = (x: string, whom?: string | null): string => fill(c, x, whom ?? '');
  // The same villager is always described the same way.
  const pick = c.avoids.way;
  const told = c.beliefs.slice(0, 5), own = told.findIndex((b) => b.own);
  return {
    name: c.name,
    line: `${c.age} years old${c.office === 'elder' ? `, elder of ${c.era.village}` : c.office === 'editor' ? ', who prints the paper' : c.office === 'keeper' ? ', who keeps the faith' : ''}, year ${c.era.year}`,
    paragraphs: [
      c.traits.map((t, i) => { const line = turn(TRAIT[t].profile, pick); return i === 1 ? line.replace(/^\{n\}/, '{He}') : line; }).join(' '),
      family(c),
      [wanted(c).profile, quarrels(c)].filter(Boolean).join(' '),
      avoided(c).profile,
    ].map((x) => say(x, c.want.whom)),
    stories: told.length === 0 ? null : { heading: say('What {n} will tell you, if you let {him}'), lines: told.map((b, i) => [b.text, i === own ? say('{He} tells it as if it had been somebody else.') : '', b.faint ? say('{He} is no longer sure of all of it.') : ''].filter(Boolean).join(' ')) },
  };
}

/** Things worth asking, for somebody who sits there with nothing to say. */
export function openers(c: Card): string[] {
  const g = c.grudges[0];
  return [
    'What is the strangest thing that ever happened here?',
    g ? `What do you think of ${g.against}?` : 'Who here should I be polite to?',
    c.era.rules[0] ? 'Which rule here would you get rid of?' : capital('what do you want more than anything?'),
  ];
}
