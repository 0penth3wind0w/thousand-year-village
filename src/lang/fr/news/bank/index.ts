import type { Bank } from '../../../../news/types.ts';
import { ACTS } from './acts.ts';
import { CUSTOMS } from './customs.ts';
import { EVENTS } from './events.ts';
import { FACTS } from './facts.ts';
import { ITEMS } from './items.ts';
import { LEGENDS } from './legends.ts';
import { QUOTES } from './quotes.ts';
import { VOICES } from './voices.ts';
import { OBJECT_LINES } from './objects/index.ts';

/** Every fragment, by slot. Data only. */
export const BANK: Bank = { ...ACTS, ...CUSTOMS, ...EVENTS, ...FACTS, ...ITEMS, ...LEGENDS, ...QUOTES, ...VOICES, ...OBJECT_LINES };
