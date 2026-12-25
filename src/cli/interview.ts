/**
 * Prints one villager: the written profile, and the whole request that a language model would be sent. Nothing is sent.
 * `--issue 3` for the century, `--who 2` for the second on the list of neighbors, `--objects 0` for nothing left.
 */
import { DEFAULT_MODEL, OPENROUTER } from '../connect/base.ts';
import { requestBody } from '../connect/ask.ts';
import { seedChoice } from '../news/offer.ts';
import { leave } from '../news/play.ts';
import { ISSUES, nextIssue, openPress } from '../news/press.ts';
import { atHome, cardOf } from '../talk/card.ts';
import { openers, profileOf } from '../talk/profile.ts';
import { messagesFor } from '../talk/prompt.ts';
import { args } from './args.ts';

const { seed, issue, who, objects } = args({ seed: 42, issue: 3, who: 1, objects: 1 });
const press = openPress(seed);
for (let n = 1; n <= Math.min(issue, ISSUES); n++) {
  if (n > 1) leave(press.world, n - 1, objects ? seedChoice(press.world, n - 1) : null);
  nextIssue(press);
}
const paper = press.issues.at(-1)?.paper;
const home = paper ? atHome(press.world, issue * 100, paper.editor) : { known: [], rest: [] }, one = [...home.known, ...home.rest][who - 1];
if (!paper || !one) console.log('Nobody is at home.');
else {
  const card = cardOf(press.world, one.id, issue * 100, paper.voice, paper.editor), p = profileOf(card), ask = openers(card);
  console.log([`${p.name} (${p.line})`, ...p.paragraphs, ...(p.stories ? [p.stories.heading, ...p.stories.lines.map((l) => `- ${l}`)] : [])].join('\n\n'));
  const body = requestBody({ base: OPENROUTER, model: DEFAULT_MODEL, whole: false, messages: messagesFor(card, [], ask[seed % ask.length]!) }) as { messages: { role: string; content: string }[] };
  console.log(`\n${'='.repeat(40)}\nPOST ${OPENROUTER}/chat/completions\n${JSON.stringify({ ...body, messages: '(below)' })}\n`);
  for (const m of body.messages) console.log(`[${m.role}]\n${m.content}\n`);
}
