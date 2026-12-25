import type { Bank } from '../../../../news/types.ts';
import { ACTS } from './acts.ts';
import { CUSTOMS } from './customs.ts';
import { EVENTS } from './events.ts';
import { FACTS } from './facts.ts';
import { ITEMS } from './items.ts';
import { LEGENDS } from './legends.ts';
import { OBJECT_LINES } from './objects/index.ts';
import { QUOTES } from './quotes.ts';
import { VOICES } from './voices.ts';

/** Every hand-written fragment, by slot. Data only: no logic lives in this folder. */
export const BANK: Bank = { ...ACTS, ...LEGENDS, ...CUSTOMS, ...EVENTS, ...QUOTES, ...VOICES, ...ITEMS, ...FACTS, ...OBJECT_LINES };
