import type { Report } from '../../language.ts';
import { unfinished } from '../../missing.ts';
import { names } from '../names.ts';
import { tell } from './tell.ts';

export const report: Report = unfinished<Report>('zh-hant', 'report', {
  name: (w, id) => { const p = w.people[id]!; return names.full(p.name, w.families[p.family]!.name, p.ord, null, p.sex); },
  belief: tell,
});
