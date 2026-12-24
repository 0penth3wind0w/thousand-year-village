/** Finding the best legends and printing their whole path from truth to custom. */
import { BAD, familyOf } from '../engine/memory/claims.ts';
import type { Custom, Id, TrueEvent, Version, WorldState } from '../engine/types.ts';
import { changeText, customEffect, customKind, customName, tell, who, whyText } from './tell.ts';
import { capital, causesText, describe, full, num, SEASONS, traitText } from './words.ts';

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
    const after = [...effects.values()].filter((e) => !['custom', 'custom-end', 'custom-changed', 'elder'].includes(e.type)).sort((a, b) => a.id - b.id);
    const score = rate(w, v, chain, customs, after);
    const old = best.get(v.thread);
    if (!old || score > old.score) best.set(v.thread, { version: v, chain, customs, effects: after, score });
  }
  return [...best.values()].sort((a, b) => b.score - a.score || a.version.id - b.version.id);
}

function rate(w: WorldState, v: Version, chain: Version[], customs: Custom[], effects: TrueEvent[]): number {
  const kinds = new Set(chain.map((x) => x.change?.op).filter(Boolean)).size;
  const root = w.events[v.roots[0]!]!, first = chain[0]!.claim, last = v.claim;
  let s = kinds * 2 + Math.min(6, v.depth) * 0.6 + Math.max(...chain.map((x) => x.peakShare)) * 5 + root.weight * 0.4;
  s += Math.min(3, customs.length) * 2.5 + Math.min(4, effects.reduce((n, e) => n + e.weight * 0.2, 0));
  s += Math.min(2, (v.year - root.year) / 100);
  // Real injustice: an innocent person is remembered as guilty.
  const truly = new Set(root.who.map((x) => x.person));
  if (BAD.has(last.act) && last.who?.person !== undefined && last.who.person !== first.who?.person) s += truly.has(last.who.person) ? 4 : 2.5;
  if (last.because) s += 2;
  // People make better legends than numbers.
  if (last.who?.person !== undefined) s += 2;
  if (chain.filter((x) => x.change?.op === 'swap-name').length > 2) s -= 2;
  return s;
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
      out.push(`  Year ${x.year}, ${num(x.year - root.year)} years after. Retold by ${about}: ${t.traits.map(traitText).join(', ')}.`);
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
    out.push(wrap(`${capital(customName(w, c))}, a ${customKind(c)} from year ${c.begun}, ${ended}. ${customEffect(c)}`, '  '));
  }
  const seen: Record<string, number> = {};
  const varied = [...l.effects].sort((a, b) => b.weight - a.weight || a.id - b.id).filter((e) => (seen[e.type] = (seen[e.type] ?? 0) + 1) <= 2);
  const top = varied.slice(0, 7).sort((a, b) => a.id - b.id);
  if (top.length > 0) {
    out.push('  What followed from it:');
    for (const e of top) {
      const ban = e.type === 'famine' ? e.causes.find((c) => c.kind === 'custom' && customs.some((x) => x.id === c.custom)) : undefined;
      out.push(wrap(`Year ${e.year}: ${describe(w, e)}${ban && ban.kind === 'custom' ? ` ${capital(customName(w, w.customs[ban.custom]!, e.year))} had put food out of reach.` : ''}`, '    '));
    }
  }
  out.push('', 'TRUTH AND LEGEND');
  const other = v.roots.slice(1).map((r) => describe(w, w.events[r]!));
  out.push(wrap(`Truth:  ${describe(w, root)}${other.length > 0 ? ` Separately: ${other.join(' ')}` : ''}`, '  '));
  out.push(wrap(`Legend: ${tell(w, v.claim)}`, '  '));
  const wronged = familyOf(w, v.claim.because?.who ?? null);
  if (wronged !== null && v.claim.because?.year === null) out.push(wrap(`Nothing in the true record supports what is said of ${who(w, v.claim.because!.who)}.`, '  '));
  return out.join('\n');
}
