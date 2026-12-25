/** The written profile in French. */
import type { Card, Kin, Tie } from '../../../talk/card.ts';
import { tieTo, turn, wanted, type Avoided, type Profile, type Want } from '../../../talk/words.ts';
import { gap } from '../../missing.ts';
import { after, list, num } from '../words.ts';
import { TOPIC, TRAIT, WANT } from './bank.ts';

export const TIE: Record<Tie, readonly [one: string, many: string]> = {
  mother: ['mère', 'mères'], father: ['père', 'pères'], wife: ['femme', 'femmes'], husband: ['mari', 'maris'], daughter: ['fille', 'filles'], son: ['fils', 'fils'], sister: ['sœur', 'sœurs'], brother: ['frère', 'frères'], grandmother: ['grand-mère', 'grands-mères'], grandfather: ['grand-père', 'grands-pères'],
};
const SHE: readonly Tie[] = ['mother', 'wife', 'daughter', 'sister', 'grandmother'];
/** "sa mère", "ta sœur". */
export const own = (tie: Tie, of: 's' | 't'): string => `${of}${SHE.includes(tie) ? 'a' : 'on'} ${TIE[tie][0]}`;
export const HOW = { deep: 'une rancune tenace', firm: 'une vraie rancune', small: 'une petite rancune' };

/** What a language that is still being written lacks. */
const lines = (name: string): { profile: readonly string[]; plain: string; speech: string } => ({ profile: [gap('fr', name)], plain: gap('fr', name), speech: gap('fr', name) });
export const traitOf = (t: Card['traits'][number]): { profile: readonly string[]; speech: string } => TRAIT[t] ?? lines(`talk.trait.${t}`);
export const wantOf = (c: Card): { profile: string; plain: string } => wanted(c, { [c.want.kind]: WANT[c.want.kind] ?? lines(`talk.want.${c.want.kind}`) } as Record<Card['want']['kind'], Want>);
export const topicOf = (c: Card): Avoided => { const all = TOPIC[c.avoids.topic]; return all ? turn(all, c.avoids.way) : { profile: gap('fr', `talk.topic.${c.avoids.topic}`), plain: gap('fr', `talk.topic.${c.avoids.topic}`) }; };

const fill = (c: Card, text: string): string => text.replace(/\{([^{}]+)\}/g, (_, k: string) => {
  const f = c.sex === 'f', [m, w] = k.split('|'), before = /^(de|à|que) n$/.exec(k);
  if (before) return after(before[1] as 'de', c.first);
  return w !== undefined ? (f ? w : m!) : ({ n: c.first, whom: c.want.whom ?? '', il: f ? 'elle' : 'il', Il: f ? 'Elle' : 'Il', elle: f ? 'elle' : 'lui' } as Record<string, string>)[k] ?? '';
});

function family(c: Card): string {
  const said: string[] = [], who = (tie: Tie): string[] => c.kin.filter((k) => k.tie === tie && k.now === 'here').map((k) => k.name), spouse = c.kin.find((k) => k.tie === 'wife' || k.tie === 'husband');
  if (c.stranger === 'castaway') said.push(c.cameWith.length > 0 ? `{n} est {venu|venue} par la mer avec ${list(c.cameWith)}, et personne d’autre ici ne {le|la} connaissait avant.` : '{n} est {venu|venue} par la mer, et personne ici ne {le|la} connaissait avant.');
  if (c.stranger === 'returner') said.push('{n} est {né|née} de l’autre côté de la mer, de quelqu’un qui avait quitté l’île, et est {arrivé|arrivée} ici déjà {grand|grande}.');
  if (spouse) said.push(`{Il} est {marié|mariée} à ${spouse.name}.`);
  const some = (ties: readonly Tie[]): string => ties.flatMap((t) => { const n = who(t); return n.length === 0 ? [] : [n.length === 1 ? `${num(1, SHE.includes(t))} ${TIE[t][0]}, ${n[0]!}` : `${num(n.length)} ${TIE[t][1]}, ${list(n)}`]; }).join(', et ');
  const children = some(['daughter', 'son']), others = some(['sister', 'brother']);
  if (children) said.push(`{Il} a ${children}.`);
  if (children && !spouse) said.push('{Il} n’est pas {marié|mariée} à présent.');
  if (others) said.push(`{Il} a ${children ? 'aussi ' : ''}${others}.`);
  const parents = c.kin.filter((k) => k.tie === 'mother' || k.tie === 'father'), of = (now: Kin['now']): Kin[] => parents.filter((k) => k.now === now), here = of('here'), dead = of('dead'), gone = of('gone');
  if (here.length === 2) said.push(`Ses parents, ${list(here.map((k) => k.name))}, vivent encore.`); else if (here[0]) said.push(`${own(here[0].tie, 's').replace('s', 'S')}, ${here[0].name}, vit encore.`);
  if (dead.length === 2) said.push('Ses parents sont morts tous les deux.'); else if (dead[0]) said.push(`${own(dead[0].tie, 's').replace('s', 'S')} est ${dead[0].tie === 'mother' ? 'morte' : 'mort'}.`);
  if (c.stranger !== 'returner') { if (gone.length === 2) said.push('Ses parents ont quitté l’île tous les deux et ne sont pas revenus.'); else if (gone[0]) said.push(`${own(gone[0].tie, 's').replace('s', 'S')} a quitté l’île et n’est pas ${gone[0].tie === 'mother' ? 'revenue' : 'revenu'}.`); }
  return said.length === 0 ? '{Il} n’a plus de famille sur l’île.' : said.join(' ');
}
function quarrels(c: Card): string | null {
  const [one, ...rest] = c.grudges, named = (x: string): string => { const t = tieTo(c, x); return t ? `${own(t, 's')}, ${x}` : x; };
  if (!one) return null;
  return `{n} garde ${HOW[one.how]} contre ${named(one.against)}${one.old ? ', reçue en héritage avec les meubles' : ''}.${rest.length === 0 ? '' : ` Il y a aussi quelque chose entre {elle} et ${list(rest.map((g) => named(g.against)))}, et {il} tient les comptes.`}`;
}

export function profileOf(c: Card): Profile {
  const told = c.beliefs.slice(0, 5), mine = told.findIndex((b) => b.own), say = (x: string): string => fill(c, x);
  return {
    name: c.name,
    line: `${c.age}\u00a0ans${c.office === 'elder' ? say(`, {l’ancien|l’ancienne} ${after('de', c.era.village)}`) : c.office === 'editor' ? ', qui imprime le journal' : c.office === 'keeper' ? ', qui garde la foi' : ''}, en l’an ${c.era.year}`,
    paragraphs: [
      c.traits.map((t, i) => { const line = turn(traitOf(t).profile, c.avoids.way); return i === 1 ? line.replace(/^\{n\}/, '{Il}') : line; }).join(' '),
      family(c), [wantOf(c).profile, quarrels(c)].filter(Boolean).join(' '), topicOf(c).profile,
    ].map(say),
    stories: told.length === 0 ? null : { heading: say('Ce {que n} vous racontera, si vous {le|la} laissez faire'), lines: told.map((b, i) => [b.text, i === mine ? say('{Il} le raconte comme s’il s’agissait de quelqu’un d’autre.') : '', b.faint ? say('{Il} n’est plus {sûr|sûre} de tout.') : ''].filter(Boolean).join(' ')) },
  };
}
/** Things worth asking, for somebody who sits there with nothing to say. */
export const openers = (c: Card): string[] => [
  'Quelle est la chose la plus étrange qui soit jamais arrivée ici ?',
  c.grudges[0] ? `Que pensez-vous ${after('de', c.grudges[0].against)} ?` : 'Avec qui vaut-il mieux être poli, ici ?',
  c.era.rules[0] ? 'Quelle règle supprimeriez-vous, si on vous laissait faire ?' : 'Que voudriez-vous plus que tout ?',
];
