/** The words sent to a language model. Made from a card, the questions so far and nothing else. */
import type { Language } from '../lang/language.ts';
import type { Card } from './card.ts';
import type { Exchange } from './visits.ts';

export interface Message { role: 'system' | 'user' | 'assistant'; content: string }
export const messagesFor = (c: Card, before: readonly Exchange[], question: string, L: Language): Message[] => [
  { role: 'system', content: L.talk.character(c) },
  ...before.flatMap((x): Message[] => [{ role: 'user', content: x.q }, { role: 'assistant', content: x.a }]),
  { role: 'user', content: question },
];
