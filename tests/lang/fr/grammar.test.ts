/** What French does to words, apart from the lines themselves. */
import { describe, expect, it } from 'vitest';
import { OBJECTS } from '../../../src/engine/objects.ts';
import { mark, type Facts } from '../../../src/lang/facts.ts';
import { language as L } from '../../../src/lang/fr/index.ts';
import { nameOf, placeNoun, withArticle } from '../../../src/lang/fr/names.ts';
import { goods } from '../../../src/lang/fr/report/nouns.ts';
import { finish, num } from '../../../src/lang/fr/words.ts';
import type { Village } from '../../../src/news/known.ts';
import { openPress } from '../../../src/news/press.ts';

const w = openPress(910071).world, v = { w, L, year: 0 } as unknown as Village, hole = (name: string, f: Facts): string | null | undefined => L.news.hole(name, f, v);
const vowel = w.people.find((p) => /^[AEIOU]/.test(p.name))!.id, other = w.people.find((p) => /^[BDGKLMNPRSTVWZ]/.test(p.name))!.id;

describe('French words', () => {
  it('counts', () => {
    expect([21, 71, 80, 81, 91, 99, 100, 101, 200, 280].map((n) => num(n))).toEqual(['vingt et un', 'soixante et onze', 'quatre-vingts', 'quatre-vingt-un', 'quatre-vingt-onze', 'quatre-vingt-dix-neuf', 'cent', 'cent un', 'deux cents', 'deux cent quatre-vingts']);
    expect([1, 21, 61, 81, 101].map((n) => num(n, true))).toEqual(['une', 'vingt et une', 'soixante et une', 'quatre-vingt-une', 'cent une']);
  });
  it('melts the little words before a name, also where a story or a pair begins with it', () => {
    expect(hole('que a', { a: { is: 'person', id: vowel } })).toBe(`qu’${mark(vowel)}`);
    expect(hole('de a', { a: { is: 'pair', ids: [vowel, other] } })).toBe(`d’${mark(vowel)} et ${mark(other)}`);
    expect(hole('que story', { story: `${mark(vowel)} a tué quelqu’un` })).toBe(`qu’${mark(vowel)} a tué quelqu’un`);
    expect(hole('que story', { story: `${mark(other)} a tué quelqu’un` })).toBe(`que ${mark(other)} a tué quelqu’un`);
    expect(hole('que story', { story: 'une famine a emporté neuf personnes' })).toBe('qu’une famine a emporté neuf personnes');
  });
  it('makes words agree with a place, an heirloom, a sickness and what an object is called', () => {
    const f = w.places.find((p) => /Cove|Bay|Spring|Hill|Cliff|Stone|Fen$/.test(p.name))!.id;
    expect(hole('x:perdu|perdue', { x: { is: 'place', id: f } })).toBe('perdue');
    expect(hole('x:perdu|perdue', { x: { is: 'item', name: 'horn cup' } })).toBe('perdu');
    expect(hole('x:perdu|perdue', { x: { is: 'sickness', name: 'the grey cough' } })).toBe('perdue');
    expect(hole('x:perdu|perdue', { x: { is: 'reading', kind: 'cube', reading: 'families' } })).toBe('perdue');
    expect(hole('x:perdu|perdue', { x: { is: 'reading', kind: 'cube', reading: 'fields' } })).toBe('perdu');
  });
  it('puts a capital where a sentence begins, and not after a question that somebody is still asking', () => {
    expect(finish('il est tard. la mer monte.')).toBe('Il est tard. La mer monte.');
    expect(finish('« Rien. » la mer monte.')).toBe('«\u00a0Rien.\u00a0» La mer monte.');
    expect(finish('« Quoi ? » demanda Wod. Il attendit… et rien.')).toBe('«\u00a0Quoi\u202f?\u00a0» demanda Wod. Il attendit… et rien.');
    expect(finish('« Quoi ? demande Wod. encore ? il dort. »')).toBe('«\u00a0Quoi\u202f? demande Wod. Encore\u202f? Il dort.\u00a0»');
  });
  it('puts other marks around what is quoted inside a quotation', () => expect(finish('« Elle a dit « des chemises », et elle a ri. »')).toBe('«\u00a0Elle a dit “des chemises”, et elle a ri.\u00a0»'));
  it('knows an old headline again, and what a thing is called behind a melted article', () => {
    expect(L.news.cites('L’an 200 : «\u00a0On a dit “non”\u00a0», et c’était tout.', '«\u00a0Non\u00a0»')).toBe(false);
    expect(L.news.cites('L’an 200 : «\u00a0On a dit “non”\u00a0», et c’était tout.', 'On a dit «\u00a0non\u00a0»')).toBe(true);
    expect(L.news.uses('On parle beaucoup du petit coffre.', 'le petit coffre')).toBe(true);
  });
  it('keeps the name of a paper only as long as its faith is the same', () => {
    expect(L.news.keepsTitle('Le Témoin de l’Oreille', 'la Baleine')).toBe(false);
    expect(L.news.keepsTitle('Le Témoin du Phare', 'le Phare')).toBe(true);
  });
  it('knows a stolen object by what the village calls it, never by its name in English', () => {
    for (const o of OBJECTS) for (const r of o.readings) expect(goods(r.name), r.name).toBe(nameOf(o.id, r.key));
    expect(hole('x:perdu|perdue', { x: { is: 'goods', what: 'Chair Bell' } })).toBe('perdue');
    expect(goods('horn cup')).not.toMatch(/⟦/);
  });
  it('calls a stone by the place it stands at, and does not set up a stone that is set up already', () => {
    expect(withArticle(placeNoun('the stone at Whale Landing'))).toBe('la pierre dressée au débarcadère de la Baleine');
    expect(withArticle(placeNoun('the stone at Gull Shoals'))).toBe('la pierre dressée aux hauts-fonds aux Mouettes');
  });
});
