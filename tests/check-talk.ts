/** Checks what may be sent about the villagers of one seed. Split over test files so that they run side by side. */
import { expect } from 'vitest';
import { save } from '../src/engine/index.ts';
import type { Id, SecretKind, WorldState } from '../src/engine/types.ts';
import { requestBody } from '../src/connect/ask.ts';
import { DEFAULT_MODEL, OPENROUTER } from '../src/connect/base.ts';
import { playWorld } from '../src/news/play.ts';
import type { Voice } from '../src/news/types.ts';
import { mayBeAsked, type Card, type Printed } from '../src/talk/card.ts';
import { MODERN } from './check-paper.ts';
import { cardOf, character, full, messagesFor, openers, profileOf, tell } from './en.ts';

const MOODS: Voice[] = ['plain', 'pious', 'fearful', 'legal', 'festive', 'mourning', 'feuding', 'hungry'];
/** The other sort of secret that is avoided in the same words. */
const TWIN: Record<SecretKind, SecretKind> = { fear: 'doubt', doubt: 'fear', love: 'affair', affair: 'child', child: 'love', theft: 'hoard', hoard: 'theft', saw: 'murder', murder: 'coward', coward: 'saw' };
/** These leave out other stories than their twins do, so only the subject they avoid can be compared. */
const OWN_WAY: SecretKind[] = ['hoard', 'theft', 'affair', 'love', 'child'];
const FIELDS = ['age', 'avoids', 'beliefs', 'cameWith', 'era', 'first', 'grudges', 'kin', 'name', 'named', 'office', 'sex', 'stranger', 'traits', 'want'];
const ERA = ['crafts', 'elder', 'feuds', 'hungry', 'island', 'mood', 'paper', 'people', 'rules', 'village', 'year'];

/**
 * The same village with everything falsified that a villager's words may not depend on: what truly happened, where stories
 * came from, what secrets are about, true fathers. If a request comes out the same, none of that can be in it.
 */
function falsify(w: WorldState): WorldState {
  const f = structuredClone(w), other = (id: Id): Id => (id * 7 + 13) % f.people.length;
  for (const e of f.events) { e.type = 'input'; e.year = 9999; e.season = 0; e.place = null; e.weight = 0; e.consequences = []; e.data = { deaths: 777, how: 'falsified', what: 'falsified', secret: 'murder', name: 'falsified' }; e.who = e.who.map((x) => ({ person: other(x.person), role: 'falsified' })); }
  for (const v of Object.values(f.versions)) { v.parents = []; v.teller = other(v.teller); v.year = 9999; v.change = null; v.depth = 99; v.peak = 0; v.peakYear = 9999; v.peakShare = 0; v.lastHeld = 9999; }
  for (const p of f.people) {
    p.father = p.father === null ? null : other(p.father); p.children = []; p.debts = []; p.immune = []; p.standing = 0;
    const s = p.secret, wanted = s.person !== undefined && s.person === p.want.person;
    if (!OWN_WAY.includes(s.kind)) s.kind = TWIN[s.kind];
    s.place = 0; s.paid = true;
    // Whom an affair is with decides which story stays untold, and is checked by itself below.
    if (!wanted && s.kind !== 'affair') { s.person = other(p.id); if (s.person === p.want.person) delete s.person; }
    for (const g of p.grudges) { g.event = 0; g.year = 9999; if (g.inheritedFrom !== undefined) g.inheritedFrom = 0; }
    for (const m of p.memory) { m.year = 9999; m.witness = true; }
  }
  for (const t of f.things) { t.left = 0; t.found = null; t.last = null; t.hidden = 0; t.holder = null; t.place = null; t.state = 'gone'; t.works = !t.works; t.since = 9999; t.years = { use: 0, awe: 0, dread: 0, delight: 0 }; }
  for (const c of f.customs) { c.event = 0; c.begun = 9999; c.breaches = 0; c.breach = null; }
  Object.assign(f, { rng: { a: 1, b: 2, c: 3, d: 4 }, inputs: [], climate: 0, lastFamine: 0, lastStorm: 0, lastPlague: 0, census: [] });
  return f;
}

const bodyOf = (c: Card): string => JSON.stringify(requestBody({ base: OPENROUTER, model: DEFAULT_MODEL, whole: false, messages: messagesFor(c, [{ q: 'Who are you?', a: 'Who is asking?', end: 'whole' }], openers(c)[0]!) }));

export interface Seen { requests: number; secrets: Partial<Record<SecretKind, number>>; fathers: number; dropped: number }
export function checkTalk(seed: number): Seen {
  const seen: Seen = { requests: 0, secrets: {}, fathers: 0, dropped: 0 };
  playWorld(seed, 1000, undefined, (w, n) => {
    const year = n * 100, mood = MOODS[(seed + n) % MOODS.length]!;
    const deep = (id: Id): boolean => !['fear', 'doubt'].includes(w.people[id]!.secret.kind) || w.people[id]!.father !== w.people[id]!.reputedFather;
    const all = w.alive.filter((id) => mayBeAsked(w, id, year)), some = all.filter((id, i) => deep(id) || (i + seed + n) % 6 === 0), paper: Printed = { name: 'The Morning Stone', voice: mood, editor: all[seed % all.length] ?? null };
    // A villager may well be called Krubik.
    const names = new Set([...w.people.map((p) => p.name), ...w.families.map((f) => f.name)]), nameless = (x: string): string => x.split(/(?<=\p{L})(?!\p{L})|(?<!\p{L})(?=\p{L})/u).filter((y) => !names.has(y)).join('');
    const twin = (seed + n) % 4 === 0 ? falsify(w) : null, was = twin ? save(w) : '';
    for (const id of some) {
      const p = w.people[id]!, s = p.secret, at = `seed ${seed}, year ${year}, ${full(w, id)}`, c = cardOf(w, id, year, paper), body = bodyOf(c), profile = JSON.stringify(profileOf(c));
      seen.requests++; seen.secrets[s.kind] = (seen.secrets[s.kind] ?? 0) + 1;
      if (twin) { expect(cardOf(twin, id, year, paper), at).toEqual(c); expect(bodyOf(cardOf(twin, id, year, paper)), at).toBe(body); twin.people[id]!.secret.kind = TWIN[s.kind]; expect(cardOf(twin, id, year, paper).avoids, at).toEqual(c.avoids); }

      // Only what is on the list.
      expect(Object.keys(c).sort(), at).toEqual(FIELDS);
      expect(Object.keys(c.era).sort(), at).toEqual(ERA);
      for (const k of c.kin) expect(Object.keys(k).sort(), at).toEqual(['name', 'now', 'small', 'tie']);
      for (const b of c.beliefs) expect(Object.keys(b).sort(), at).toEqual(['faint', 'own', 'text']);
      expect(Object.keys(JSON.parse(body) as object).sort(), at).toEqual(['max_completion_tokens', 'messages', 'model', 'reasoning', 'stream']);
      // Every story is one of this person's own, word for word as they hold it, and none is about what they hide.
      const own = p.memory.map((m) => w.versions[m.version]!), told = new Set(c.beliefs.map((b) => b.text));
      for (const t of told) expect(own.some((v) => tell(w, v.claim) === t), at).toBe(true);
      // A famine is known to everybody. Not to know of it would give a full cupboard away.
      const hides = (v: (typeof own)[number]): boolean => (s.kind === 'hoard' ? v.claim.act === 'hoarded' : s.event !== undefined && v.roots.includes(s.event));
      for (const v of own) if (hides(v) && !own.some((x) => !hides(x) && tell(w, x.claim) === tell(w, v.claim))) { seen.dropped++; expect(told.has(tell(w, v.claim)), at).toBe(false); }
      // Whom a secret is about is not in what they want, nor in what they avoid.
      if (s.kind === 'affair' && s.person !== undefined) for (const v of own) if (v.claim.act === 'betrayed' && [v.claim.who?.person, v.claim.to?.person].includes(s.person)) expect(told.has(tell(w, v.claim)), at).toBe(false);
      const text = character(c), part = (from: string, to: string): string => text.slice(text.indexOf(from), text.indexOf(to));
      // Who came in the same boat is known to everybody, and is said whether or not it is also whom the secret is about.
      const avoids = part('WHAT YOU DO NOT DISCUSS', 'HOW TO ANSWER'), wants = part('What you want most', 'HOW YOU TALK').replace(/^- You came to the island over the sea, together with .*$/m, '');
      // Whom somebody wants to get even with is among the grudges in any case.
      if (s.person !== undefined) for (const x of p.want.kind === 'revenge' ? [avoids] : [avoids, wants]) expect(x, at).not.toContain(full(w, s.person));
      if (s.place !== undefined) expect(avoids, at).not.toContain(w.places[s.place]!.name);
      expect(avoids, at).not.toMatch(/\d/);
      // A hidden father is hidden from his child, and the child from nobody's list but his own.
      const father = c.kin.find((k) => k.tie === 'father')?.name ?? null;
      expect(father, at).toBe(p.reputedFather === null ? null : full(w, p.reputedFather));
      if (p.father !== null && p.father !== p.reputedFather) { seen.fathers++; expect(c.kin.some((k) => k.tie === 'father' && k.name === full(w, p.father!)), at).toBe(false); }
      for (const k of w.people) if (k.father === id && k.reputedFather !== id) { seen.fathers++; expect(c.kin.some((x) => (x.tie === 'son' || x.tie === 'daughter') && x.name === full(w, k.id)), at).toBe(false); }
      // Nothing outside the stories so much as hints that a story could be otherwise.
      let rest = text;
      for (const t of [...told, ...c.era.rules.flatMap((r) => [r.name, r.rule])]) rest = rest.replace(t, '');
      expect(rest, at).not.toMatch(/\b(secret|truth|true|untrue|false|belie\w*|legend|myth|rumou?r|version|distort\w*|retold|origin\w*|simulation|seed|player|game)\b/);
      for (const [kind, word] of Object.entries(MODERN)) for (const x of [text, profile].map(nameless)) expect(x, `${at}: names the ${kind}`).not.toMatch(word);
      for (const x of [text, profile]) {
        expect(x, at).not.toMatch(/[{}\u0001\u0002]\w|undefined|NaN|\[object|\bnull\b/);
        expect(x, at).not.toMatch(/ {2}|\.\.(?!\.)| [,.]|,,|\b(the|a|of|is|and) \1\b/);
      }
    }
    if (twin) expect(save(w) === was, `seed ${seed}, year ${year}: the world was changed`).toBe(true);
  });
  return seen;
}
