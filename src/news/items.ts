/** The small print: deaths, notices, prices, weather, talk, and what is not yet settled. */
import type { Custom, Id, Person, TrueEvent } from '../engine/types.ts';
import { BAD, GOOD } from '../engine/memory/claims.ts';
import type { Speakers } from './chain.ts';
import { activeCustoms, childrenOf, slur, standing, type Belief, type Village } from './known.ts';
import type { Item, ItemKind, Paper, Source, Story } from './types.ts';
import { thingNotes, thingQuestions } from './things.ts';
import { mark, type Facts } from '../lang/facts.ts';
import { ageOf, claimFacts, count, customFact, customFacts, eventFacts, figure, headline, moralFacts, only, person, surname, year, years } from './vars.ts';
import { type Desk, Draft, hash, isNamed, nameAll } from './write.ts';

type Line = string | null | undefined;

export function writeItems(v: Village, desk: Desk, stories: Story[], paper: Paper, speakers: Speakers): Item[] {
  const items: Item[] = [], w = v.w;
  const item = (kind: ItemKind, make: (d: Draft) => Line[]): void => {
    const d = new Draft(desk, kind);
    const lines = make(d).filter((x): x is string => !!x);
    if (lines.length === 0) return;
    const heading = d.say(`head.${kind}`)!;
    if (d.sources.length === 0) d.cite({ kind: 'year', year: v.year });
    items.push({ kind, heading, lines: lines.map((l) => nameAll(v, [l])[0]!), sources: d.sources, fragments: d.fragments });
  };
  const roll = (n: number, salt: string): number => hash(w.seed, v.year, salt) % n;
  const printed = new Set(stories.map((s) => s.id));

  // What the paper last said about it, for when it is forgotten.
  const founding = [...v.beliefs.values()].find((b) => b.root.type === 'founding');
  const keep = (): void => { if (founding) desk.archive.founding = { year: v.year, story: v.L.news.story(v, founding.version.claim), quoted: false }; };
  // A faith can still have the story when no hearth has.
  const told = printed.has(`thread-${founding?.thread}`) || !founding && stories.some((s) => s.sources.some((x) => x.kind === 'belief' && w.versions[x.version]!.roots.includes(0)));
  if (told) keep();
  else item('founding', (d) => {
    if (!founding) {
      // Once nobody can tell it, the paper still has its own old pages.
      const old = desk.archive.founding;
      d.cite({ kind: 'event', event: 0 });
      const again = old && (!old.quoted || roll(3, 'began') === 0);
      if (again) old.quoted = true;
      return [d.say(again ? 'founding.once' : 'founding.lost', old ? { oldyear: year(old.year), story: old.story } : {})];
    }
    d.cite({ kind: 'belief', version: founding.version.id });
    const c = founding.version.claim;
    const line = d.say(c.marvel ? `founding.${c.marvel}` : 'founding.tell', claimFacts(v, c, founding.root));
    if (line) keep();
    return [line];
  });

  item('obituary', (d) => theDead(v, desk, stories).map((p) => obituary(v, d, p)));
  item('notice', (d) => {
    const all = activeCustoms(v).filter((c) => c.kind !== 'religion').sort((a, b) => hash(w.seed, v.year, a.id) - hash(w.seed, v.year, b.id)).slice(0, 3);
    return all.map((c: Custom) => { d.cite({ kind: 'custom', custom: c.id }); const gone = c.moral.kind === 'must-act' && c.moral.thing !== undefined && ['gone', 'buried', 'sunk'].includes(w.things[c.moral.thing]!.state);
      return d.say(gone ? 'rule.must-act.notice-gone' : `rule.${c.moral.kind}.notice`, { ...customFacts(v, c), ...moralFacts(v, c.moral) }); });
  });
  item('weather', (d) => {
    const near = w.events.filter((e) => ['storm', 'harvest-failure'].includes(e.type) && v.year - e.year <= 2).at(-1);
    if (near) { d.cite({ kind: 'event', event: near.id }); return [d.say(near.type === 'storm' ? 'weather.storm' : 'weather.failure', eventFacts(v, near))]; }
    return [d.say(w.climate < -0.25 ? 'weather.cold' : w.climate > 0.25 ? 'weather.warm' : 'weather.plain')];
  });
  item('prices', (d) => {
    const houses = Object.values(w.households), hunger = houses.reduce((n, h) => n + h.hunger, 0) / Math.max(1, houses.length);
    const store = houses.reduce((n, h) => n + h.food, 0) / Math.max(1, w.alive.length);
    const k = 2 + Math.max(0, Math.min(5, Math.round(store * 4)));
    const ban = activeCustoms(v).find((c) => c.moral.kind === 'shun-food');
    // One price readers can follow down the centuries, then whatever else is for sale.
    const row = ['herring', 'barley', 'boat', 'wood', 'wool', 'gravedig', 'teeth'].filter((x) => !(ban?.moral.food === 'herring' && x === 'herring')).sort((a, b) => hash(w.seed, v.year, a) - hash(w.seed, v.year, b))[0]!;
    return [d.say(w.famine || hunger > 0.18 ? 'prices.poor' : store > 0.6 ? 'prices.rich' : 'prices.fair'), d.say(`prices.line-${row}`, { k: count(row === 'barley' ? 9 - k : k) }), d.say('prices.any', { famone: surname(v, v.adults[roll(v.adults.length, 'broom')]!.family) }), d.say('prices.any'), ban ? d.say('prices.line-banned', { food: only({ is: 'food', name: ban.moral.food! }, ban.moral.food) }) : null];
  });
  item('rumor', (d) => {
    const lines: Line[] = [];
    const lie = slur(v);
    if (lie && lie.who.some((x) => x.role === 'elder' && x.person === w.elder) && !printed.has(`event-${lie.id}`)) { d.cite({ kind: 'event', event: lie.id }); lines.push(d.say('rumor.elder', { elder: person(w.elder!), slur: { is: 'slur', of: String(lie.data['lie']) } })); }
    // Only versions that differ in what happened, told by a few.
    const odd = [...v.beliefs.values()].flatMap((b) => (b.version.claim.lore ? [] : b.rivals).filter((r) => r.n <= Math.max(3, v.adults.length * 0.12) && v.L.news.story(v, r.version.claim) !== v.L.news.story(v, b.version.claim)).map((r) => ({ b, r })))
      .filter(({ b }) => !stories.some((s) => s.id === `thread-${b.thread}`)).sort((x, y) => (y.r.version.claim.marvel ? 1 : 0) - (x.r.version.claim.marvel ? 1 : 0) || hash(w.seed, v.year, x.r.version.id) - hash(w.seed, v.year, y.r.version.id));
    // Not the same tale twice with another number in it.
    for (const { r } of odd.filter((x, i) => odd.findIndex((y) => y.b.thread === x.b.thread) === i).slice(0, 2)) {
      const p = v.adults.find((x) => x.memory.some((m) => m.version === r.version.id));
      d.cite({ kind: 'belief', version: r.version.id });
      lines.push(d.say('rumor.frame', { story: v.L.news.story(v, r.version.claim), r: p && person(p.id), rage: p && ageOf(v, p) }));
    }
    return lines.length > 0 ? lines : roll(3, 'none') === 0 ? [d.say('rumor.none')] : [];
  });
  if (w.things.length > 0) item('things', (d) => thingNotes(v, d, desk, stories));
  item('wanted', (d) => {
    const vars = (p: Person): Facts => ({ p: person(p.id), page: ageOf(v, p), pfam: surname(v, p.family) });
    const lines: Line[] = [];
    const kinds = new Set<string>();
    for (let i = 0; i < 2; i++) {
      const p = speakers((x) => v.year - x.born >= 17 && v.year - x.born < 75 && !kinds.has(x.want.kind) && !(x.want.kind === 'love' && x.spouse !== null) && !(x.want.kind === 'children' && x.children.length > 0) && !(x.want.kind === 'lead' && x.id === w.elder), `want${i}`);
      if (!p) break;
      kinds.add(p.want.kind);
      d.cite({ kind: 'person', person: p.id });
      lines.push(d.say(`wanted.${p.want.kind}`, vars(p)));
    }
    const known = Object.keys(w.crafts).filter((c) => w.crafts[c]!.knowers.some((k) => w.alive.includes(k))).sort((a, b) => hash(w.seed, v.year, a) - hash(w.seed, v.year, b))[0];
    const house = Object.values(w.households).filter((h) => h.items.some((i) => i.thing === undefined)).sort((a, b) => hash(w.seed, v.year, 'item', a.id) - hash(w.seed, v.year, 'item', b.id))[0];
    if (house && roll(3, 'lost') === 0) lines.push(d.say('lost.item', { ...vars(w.people[house.head]!), item: { is: 'item', name: house.items.find((i) => i.thing === undefined)!.name } }));
    else if (known && roll(2, 'craft') === 0) lines.push(d.say('offered.craft', { ...vars(w.people[w.crafts[known]!.knowers.find((k) => w.alive.includes(k))!]!), craft: { is: 'craft', id: known } }));
    else { const p = speakers(() => true, 'step'); lines.push(d.say('offered.any', p ? vars(p) : {})); }
    return lines;
  });
  item('census', (d) => {
    const now = w.alive.length, before = v.year > 100 ? w.census[v.year - 101]! : 20;
    const vars: Facts = { now: count(now), before: count(before) };
    const size = new Map<Id, number>();
    for (const id of w.alive) size.set(w.people[id]!.family, (size.get(w.people[id]!.family) ?? 0) + 1);
    const [fam, k] = [...size].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]!;
    return [d.say(v.year <= 100 ? 'census.first' : now > before * 1.12 ? 'census.up' : now < before * 0.88 ? 'census.down' : 'census.same', vars), k > 7 ? d.say('census.largest', { famone: surname(v, fam), k: count(k) }) : null];
  });
  item('old-pages', (d) => {
    // An old headline, reprinted without comment, about something in this issue.
    const old = desk.archive.printed.filter((p) => p.issue < desk.issue);
    const related = old.filter((p) => stories.some((s) => s.id === p.id && s.headline !== p.headline)).concat(old.filter((p) => p.lead && p.issue === desk.issue - 1)).slice(0, 1);
    const text = stories.flatMap((s) => s.paragraphs).join(' ');
    return related.filter((p) => !v.L.news.cites(text, p.headline)).map((p) => {
      d.cite(p.version !== null && w.versions[p.version] ? { kind: 'belief', version: p.version } : { kind: 'year', year: p.year });
      return d.say('old-pages.frame', { oldyear: year(p.year), oldhead: headline(p.headline, true) });
    });
  });
  item('unsettled', (d) => unsettled(v, d, desk, speakers));
  item('editor', (d) => {
    d.cite({ kind: 'person', person: v.editor.id });
    if (desk.issue === 1) return [d.say('editor.first')];
    if (v.year === 1000) return [d.say('editor.last')];
    return [paper.formerly ? d.say('editor.new-name', { oldname: paper.formerly }) : d.say('editor.any')];
  });
  return items;
}

/** Those the village would have missed most lately, whom no story here already buries. */
function theDead(v: Village, desk: Desk, stories: Story[]): Person[] {
  const text = stories.flatMap((s) => [s.headline, ...s.paragraphs]).join(' ');
  const names = v.w.people.map((p) => nameAll(v, [mark(p.id)])[0]!);
  const scored = v.w.people.filter((p) => p.died !== null && p.died > v.year - 45 && p.died - p.born >= 16 && !desk.archive.buried.includes(p.id) && p.id !== v.editor.id && !isNamed(text, names[p.id]!, names))
    .map((p) => ({ p, s: deathOf(v, p).weight + (deedsOf(v, p).length > 0 ? 1.6 : 0) + hash(v.w.seed, p.id) / 4294967296 + (v.year - p.died! < 12 ? 0.4 : 0) }));
  const out = scored.sort((a, b) => b.s - a.s || a.p.id - b.p.id).slice(0, 3).map((x) => x.p);
  desk.archive.buried.push(...out.map((p) => p.id));
  return out;
}
const deathOf = (v: Village, p: Person): TrueEvent => v.w.events.findLast((e) => e.type === 'death' && e.who[0]!.person === p.id)!;
/** A believed deed of this person, for the notice of their death. */
const deedsOf = (v: Village, p: Person): Belief[] => [...v.beliefs.values()].filter((b) => b.version.claim.who?.person === p.id && (GOOD.has(b.version.claim.act) || BAD.has(b.version.claim.act)) && b.share > 0.1).sort((a, b) => b.share - a.share || a.thread - b.thread);

function obituary(v: Village, d: Draft, p: Person): Line {
  const e = deathOf(v, p), kids = childrenOf(v, p).filter((c) => c.died === null || c.died > p.died!).length;
  d.cite({ kind: 'event', event: e.id });
  const who: Facts = { d: person(p.id) };
  const wasElder = v.w.events.some((x) => ['elder', 'elder-contest'].includes(x.type) && x.who[0]!.person === p.id);
  const trait = p.traits[hash(v.w.seed, p.id, 'obit') % 3]!;
  // Not every language can say every marvel without the name. Then the next deed will do.
  const remembered = (): string | null => {
    for (const { version: { id, claim } } of deedsOf(v, p)) {
      const line = d.say(BAD.has(claim.act) ? 'obit.deed-bad' : 'obit.deed-good', { ...who, deed: { is: 'deed', claim, person: p.id } });
      if (line) { d.cite({ kind: 'belief', version: id }); return line; }
    }
    return null;
  };
  return d.join([
    d.say('obit.open', { ...who, dage: { is: 'age', n: p.died! - p.born }, let: only(true, e.data['how'] !== 'executed') }),
    d.say(e.causes.some((c) => c.kind === 'event' && v.w.events[c.event]!.type === 'feat') ? 'obit.how-feat' : `obit.how-${e.data['how']}`, who), d.say(`obit.trait-${trait}`, who),
    remembered() ?? (wasElder && hash(p.id, 'elder') % 3 > 0 ? d.say('obit.elder', who) : null),
    hash(p.id, 'kin') % 3 > 0 ? (kids > 0 ? d.say(kids === 1 ? 'obit.kin-one' : 'obit.kin', { ...who, children: { is: 'children', n: kids } }) : d.say('obit.nokin', who)) : null,
  ]);
}

/** Questions the next issue may answer. The press gives them extra weight next time. */
function unsettled(v: Village, d: Draft, desk: Desk, speakers: Speakers): Line[] {
  const w = v.w, opts: { s: number; source: Source; line: () => Line; id: string | null }[] = [];
  const add = (s: number, source: Source, line: () => Line, id: string | null = null): void => { opts.push({ s: s + hash(w.seed, v.year, opts.length) / 4294967296, source, line, id }); };
  for (const f of w.feuds) add(3 + f.deaths * 0.3, { kind: 'event', event: f.event }, () => d.say('unsettled.feud', { famA: surname(v, f.a), famB: surname(v, f.b), feudspan: only(years(v.year - f.start), v.year - f.start > 1) }), `feud-${Math.min(f.a, f.b)}-${Math.max(f.a, f.b)}`);
  for (const b of v.beliefs.values()) {
    const c = b.version.claim, r = b.rivals[0];
    if (c.lore) continue;
    if (r && c.who?.person !== undefined && r.version.claim.who?.person !== undefined && r.version.claim.who.person !== c.who.person && r.n >= v.adults.length * 0.08) {
      add(2.6, { kind: 'belief', version: b.version.id }, () => d.say('unsettled.rival', { a: figure(c.who), ra: figure(r.version.claim.who) }), `thread-${b.thread}`);
    }
    // Some tell it with a name in it. Then it is not a question. Nor is it one when it has once come out, however long ago.
    if (c.act === 'killed' && !c.who && v.year - b.root.year < 40 && ![...v.beliefs.values()].some((o) => o.version.claim.act === 'killed' && o.version.claim.who && o.version.claim.to?.person === c.to?.person)
      && !w.events.some((e) => e.type === 'secret-out' && e.data['secret'] === 'murder' && e.who.some((x) => x.role === 'other' && x.person === c.to?.person))) add(3.2, { kind: 'belief', version: b.version.id }, () => d.say('unsettled.killer', { b: figure(c.to) }), `thread-${b.thread}`);
    if (c.act === 'left' && b.share > 0.04) add(c.marvel === 'sleeper' ? 2.8 : 1.8, { kind: 'belief', version: b.version.id }, () => d.say(c.marvel === 'sleeper' ? 'unsettled.sleeper' : 'unsettled.left', claimFacts(v, c, b.root)), `thread-${b.thread}`);
  }
  for (const c of activeCustoms(v)) if (c.kind === 'religion' && c.keeper !== null) add(2.4, { kind: 'custom', custom: c.id }, () => d.say('unsettled.faith', { custom: customFact(c, c.begun), keeper: person(c.keeper!), keeperage: ageOf(v, w.people[c.keeper!]!) }), `faith-${c.id}`);
  thingQuestions(v, d, speakers, add);
  if (w.famine) add(3.4, { kind: 'event', event: w.famine.event }, () => d.say('unsettled.hunger'));
  if (w.elder !== null && v.year - w.people[w.elder]!.born > 66) add(1.9, { kind: 'person', person: w.elder }, () => d.say('unsettled.elder', { elder: person(w.elder!), elderage: ageOf(v, w.people[w.elder!]!) }));
  for (const [id, c] of Object.entries(w.crafts)) {
    const alive = c.knowers.filter((k) => w.alive.includes(k));
    if (alive.length === 1 && alive[0] !== w.elder && v.year - w.people[alive[0]!]!.born > 45) { add(2, { kind: 'person', person: alive[0]! }, () => d.say('unsettled.craft', { p: person(alive[0]!), page: ageOf(v, w.people[alive[0]!]!), craft: { is: 'craft', id } })); break; }
  }
  // An open quarrel between two living people, if the reason for it is no secret.
  const sore = speakers((p) => p.grudges.some((g) => g.weight > 5 && w.alive.includes(g.against) && standing(v, w.events[g.event]!) === 'known'), 'sore');
  if (sore) {
    const g = sore.grudges.filter((x) => x.weight > 5 && w.alive.includes(x.against) && standing(v, w.events[x.event]!) === 'known')[0]!;
    add(2.2, { kind: 'person', person: sore.id }, () => d.say('unsettled.grudge', { p: person(sore.id), page: ageOf(v, sore), p2: person(g.against) }));
  }
  return opts.sort((a, b) => b.s - a.s).slice(0, 3).map((o) => { const l = o.line(); if (l) { d.cite(o.source); if (o.id) desk.archive.open.push({ id: o.id, year: v.year }); } return l; });
}
