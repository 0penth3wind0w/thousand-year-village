/** Finding the best legends and printing their whole path from truth to custom. */
import { BAD, BAD_DEEDS, DISASTER } from '../engine/memory/claims.ts';
import type { Custom, Id, TrueEvent, Version, WorldState } from '../engine/types.ts';
import { changeText, customEffect, customName, tell, who, whyText } from '../lang/en/report/tell.ts';
import { customKind } from './look.ts';
import { capital, causesText, describe, full, num, SEASONS, span, traitText } from '../lang/en/report/words.ts';

export interface Legend { version: Version; chain: Version[]; customs: Custom[]; effects: TrueEvent[]; score: number }

/** From the first account to this version, following the main line of the story. */
export function chainOf(w: WorldState, v: Version): Version[] {
  const out: Version[] = [];
  for (let x: Version | undefined = v; x; x = x.parents.length > 0 ? w.versions[x.parents[0]!] : undefined) out.unshift(x);
  return out;
}

/** True if every step back to the true events is still on record. */
export function traceable(w: WorldState, v: Version): boolean {
  if (v.roots.length === 0 || v.roots.some((r) => !w.events[r])) return false;
  if (v.parents.length === 0) return v.change === null;
  return v.change !== null && v.parents.every((p) => w.versions[p] !== undefined && traceable(w, w.versions[p]!));
}

export function legends(w: WorldState): Legend[] {
  const byStory = new Map<Id, TrueEvent[]>(), byCustom = new Map<Id, TrueEvent[]>();
  for (const e of w.events) for (const c of e.causes) {
    if (c.kind === 'belief') byStory.set(c.version, [...(byStory.get(c.version) ?? []), e]);
    if (c.kind === 'custom') byCustom.set(c.custom, [...(byCustom.get(c.custom) ?? []), e]);
  }
  const best = new Map<Id, Legend>();
  for (const v of Object.values(w.versions)) {
    if (v.depth < 2) continue;
    const chain = chainOf(w, v), ids = new Set(chain.map((x) => x.id));
    const customs = w.customs.filter((c) => ids.has(c.founding) || ids.has(c.story));
    const effects = new Map<Id, TrueEvent>();
    for (const x of chain) for (const e of byStory.get(x.id) ?? []) effects.set(e.id, e);
    for (const c of customs) for (const e of byCustom.get(c.id) ?? []) effects.set(e.id, e);
    const after = [...effects.values()].filter((e) => !['custom', 'custom-end', 'custom-changed', 'elder', 'religion'].includes(e.type)).sort((a, b) => a.id - b.id);
    const score = rate(w, v, chain, customs, after);
    const old = best.get(v.thread);
    if (!old || score > old.score) best.set(v.thread, { version: v, chain, customs, effects: after, score });
  }
  return [...best.values()].sort((a, b) => b.score - a.score || a.version.id - b.version.id);
}

function rate(w: WorldState, v: Version, chain: Version[], customs: Custom[], effects: TrueEvent[]): number {
  const kinds = new Set(chain.map((x) => x.change?.op).filter(Boolean)).size;
  const root = w.events[v.roots[0]!]!, first = chain[0]!.claim, last = v.claim;
  let s = kinds * 2 + Math.min(6, v.depth) * 0.6 + Math.min(0.7, Math.max(...chain.map((x) => x.peakShare))) * 6 + Math.min(7, root.weight) * 0.4;
  s += Math.min(3, customs.length) * 2.5 + Math.min(4, effects.reduce((n, e) => n + e.weight * 0.2, 0));
  s += Math.min(2, (v.year - root.year) / 100);
  // Real injustice: an innocent person is remembered as guilty.
  const truly = new Set(root.who.map((x) => x.person));
  if (BAD.has(last.act) && last.who?.person !== undefined && last.who.person !== first.who?.person) s += truly.has(last.who.person) ? 4 : 2.5;
  if (last.because) s += 2;
  // What happened matters more than how many it happened to.
  if (last.marvel) s += 3;
  if (chain.some((x) => x.change?.op === 'turnabout')) s += DISASTER.has(last.act) ? 3 : 5;
  if (DISASTER.has(last.act) && !last.marvel && customs.length === 0) s -= 2;
  // People make better legends than numbers.
  if (last.who?.person !== undefined && !DISASTER.has(last.act)) s += 3;
  if (verdict(w, v).length > 0) s += 3;
  if (chain.filter((x) => x.change?.op === 'swap-name').length > 2) s -= 2;
  return s;
}

const INJURED = ['victim', 'target', 'wronged', 'debtor'], GUILTY = ['killer', 'thief', 'aggressor', 'lender', 'keeper', 'guilty', 'breaker'], KIND = ['hero', 'giver', 'peacemaker', 'finder'];

/** Where the legend is unjust: the innocent blamed, the guilty praised, or credit taken. */
export function verdict(w: WorldState, v: Version): string[] {
  const c = v.claim, out: string[] = [];
  const events = v.roots.map((r) => w.events[r]!);
  const check = (id: Id, said: 'bad' | 'good'): void => {
    const name = full(w, id);
    const parts = events.flatMap((e) => e.who.filter((x) => x.person === id).map((x) => ({ e, role: x.role })));
    const hurt = parts.find((x) => INJURED.includes(x.role)), did = parts.find((x) => GUILTY.includes(x.role));
    const framed = events.find((e) => e.type === 'false-accusation' && e.who.some((x) => x.person === id && x.role === 'accused'));
    if (said === 'bad' && framed && !did) out.push(`${name} was innocent. The thief was ${full(w, framed.who.find((x) => x.role === 'thief')!.person)}.`);
    else if (said === 'bad' && hurt && !did) out.push(`${name} was the one who was wronged, not the one who did it.`);
    else if (said === 'bad' && !did && parts.some((x) => KIND.includes(x.role))) out.push(`${name} did a kindness, and is remembered for a crime.`);
    else if (said === 'bad' && parts.length === 0) out.push(`${name} had nothing to do with it.`);
    else if (said === 'good' && framed && !did && c.act === 'took-for-poor') out.push(`${name} never took anything, for the poor or otherwise. The thief was ${full(w, framed.who.find((x) => x.role === 'thief')!.person)}.`);
    else if (said === 'good' && did) out.push(`${name} did real harm, which the story leaves out.`);
    else if (said === 'good' && parts.length === 0) {
      const p = w.people[id]!, at = events[0]!.year;
      out.push(p.born > at ? `${name} was not yet born.` : p.died !== null && p.died < at ? `${name} was already dead.` : `${name} had no part in it.`);
    }
  };
  const bad = BAD.has(c.act);
  if (c.who?.person !== undefined && !DISASTER.has(c.act)) check(c.who.person, bad ? 'bad' : 'good');
  if (c.who === null && bad && v.depth > 0) {
    const lost = chainOf(w, v).find((x) => x.claim.who)?.claim.who;
    if (lost) out.push(`The story no longer knows it was ${who(w, lost)}.`);
  }
  if (c.act === 'plague' && c.to?.person !== undefined) check(c.to.person, 'bad');
  if (c.because && c.because.deed !== 'omen') {
    if (c.because.who.person !== undefined) check(c.because.who.person, BAD_DEEDS.has(c.because.deed) ? 'bad' : 'good');
    else out.push(`Nothing in the true record supports what is said of ${who(w, c.because.who)}.`);
  }
  return out;
}

const wrap = (text: string, indent: string, width = 96): string => {
  const out: string[] = [];
  let line = indent;
  for (const word of text.split(' ')) {
    if (line.length + word.length > width && line.trim() !== '') { out.push(line.trimEnd()); line = indent; }
    line += `${word} `;
  }
  out.push(line.trimEnd());
  return out.join('\n');
};

export function legendText(w: WorldState, l: Legend): string {
  const { version: v, chain, customs } = l;
  const root = w.events[v.roots[0]!]!;
  const out: string[] = [];
  out.push(`A LEGEND OF ${w.village.toUpperCase()}  (seed ${w.seed})`, '');
  out.push(`WHAT REALLY HAPPENED, ${SEASONS[root.season]} of year ${root.year}`);
  out.push(wrap(describe(w, root), '  '));
  const causes = causesText(w, root).slice(0, 3);
  if (causes.length > 0) out.push(wrap(`Why: ${causes.join('; ')}.`, '  '));
  out.push('', 'HOW THE STORY CHANGED');
  chain.forEach((x, i) => {
    const t = w.people[x.teller]!;
    const about = `${full(w, t.id)}, aged ${x.year - t.born}`;
    if (i === 0) out.push(`  Year ${x.year}. First told by those who were there, among them ${about}.`);
    else {
      out.push(`  Year ${x.year}, ${x.year === root.year ? 'the same year' : `${span(x.year - root.year)} after`}. Retold by ${about}: ${t.traits.map(traitText).join(', ')}.`);
      out.push(wrap(`Changed: ${changeText(w, x)}.`, '    '));
      out.push(wrap(`Why: ${x.change!.why.map((y) => whyText(w, x, y)).join('; ')}.`, '    '));
      if (x.change!.op === 'merge') {
        const other = w.versions[x.parents[1]!]!;
        out.push(wrap(`The other story was true once: ${describe(w, w.events[other.roots[0]!]!)}${other.depth > 0 ? ` (already retold with ${num(other.depth)} change${other.depth === 1 ? '' : 's'})` : ''}`, '    '));
      }
    }
    out.push(wrap(`"${tell(w, x.claim)}"`, '    '));
    if (x.peak > 0) out.push(`    At its height ${num(x.peak)} adult${x.peak === 1 ? '' : 's'} believed this (${Math.round(x.peakShare * 100)}%, year ${x.peakYear}).`);
  });
  out.push('', 'WHAT IT BECAME');
  if (customs.length === 0) out.push('  Only a story. It never became a custom.');
  for (const c of customs) {
    const ended = c.ended === null ? `still kept in year ${w.census.length}` : `ended in year ${c.ended}`;
    out.push(wrap(`${capital(customName(w, c))}, a ${customKind(c)} from year ${c.begun}, ${ended}. ${customEffect(w, c)}`, '  '));
  }
  const seen: Record<string, number> = {};
  const varied = [...l.effects].sort((a, b) => b.weight - a.weight || a.id - b.id).filter((e) => (seen[e.type] = (seen[e.type] ?? 0) + 1) <= (e.type === 'slander' ? 1 : 2));
  const top = varied.slice(0, 7).sort((a, b) => a.id - b.id);
  if (top.length > 0) {
    out.push('  What followed from it:');
    for (const e of top) {
      const ban = e.type === 'famine' ? e.causes.find((c) => c.kind === 'custom' && customs.some((x) => x.id === c.custom)) : undefined;
      out.push(wrap(`Year ${e.year}: ${describe(w, e)}${ban && ban.kind === 'custom' ? ` ${capital(customName(w, w.customs[ban.custom]!, e.year))} had put food out of reach.` : ''}`, '    '));
    }
  }
  out.push('', 'TRUTH AND LEGEND');
  // Stories mixed in directly, and any older one about a person the legend names.
  const mixed = new Set(chain.filter((x) => x.change?.op === 'merge').map((x) => w.versions[x.parents[1]!]!.roots[0]!));
  const named = [v.claim.who?.person, v.claim.to?.person, v.claim.because?.who.person].filter((x) => x !== undefined);
  for (const r of v.roots) if (w.events[r]!.who.some((x) => named.includes(x.person))) mixed.add(r);
  mixed.delete(root.id);
  const other = [...mixed].map((r) => describe(w, w.events[r]!));
  out.push(wrap(`Truth:  ${describe(w, root)}${other.length > 0 ? ` Separately: ${other.join(' ')}` : ''}`, '  '));
  out.push(wrap(`Legend: ${tell(w, v.claim)}`, '  '));
  const judged = verdict(w, v);
  if (judged.length > 0) out.push(wrap(`Verdict: ${judged.join(' ')}`, '  '));
  return out.join('\n');
}
