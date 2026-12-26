import type { Report } from '../../language.ts';
import { names } from '../names.ts';
import { brief, event } from './events.ts';
import { tell } from './tell.ts';

export const report: Report = {
  name: (w, id) => { const p = w.people[id]!; return names.full(p.name, w.families[p.family]!.name, p.ord, null, p.sex); },
  event, brief, belief: tell,
};
