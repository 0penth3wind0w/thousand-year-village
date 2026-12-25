/**
 * Prints one villager: the written profile, and the whole request that a language model would be sent. Nothing is sent.
 * `--issue 3` for the century, `--who 2` for the second on the list of neighbors, `--objects 0` for nothing left, `--left duck.4,-` for what was
 * left (as in the page's address), `--lang fr` for another language. The list is always the English one, so that a number is the same person
 * in every language.
 */
import { DEFAULT_MODEL, OPENROUTER } from '../connect/base.ts';
import { requestBody } from '../connect/ask.ts';
import { EVERY } from '../lang/every.ts';
import { readChoices, seedChoice } from '../news/offer.ts';
import { leave } from '../news/play.ts';
import { ISSUES, nextIssue, openPress, YEARS_PER_ISSUE } from '../news/press.ts';
import { atHome, cardOf } from '../talk/card.ts';
import { messagesFor } from '../talk/prompt.ts';
import { args } from './args.ts';
import { chosenLanguage } from './lang.ts';

const L = chosenLanguage(), at = process.argv.indexOf('--left'), left = at < 0 ? null : readChoices(process.argv.splice(at, 2)[1] ?? '', ISSUES - 1);
const { seed, issue, who, objects } = args({ seed: 42, issue: 3, who: 1, objects: 1 });
const press = openPress(seed);
for (let n = 1; n <= Math.min(issue, ISSUES); n++) {
  if (n > 1) leave(press.world, n - 1, left ? left[n - 2] ?? null : objects ? seedChoice(press.world, n - 1) : null);
  nextIssue(press, L);
}
// A village may have died out before.
const paper = press.issues.at(-1)?.paper, year = press.issues.length * YEARS_PER_ISSUE;
const home = paper ? atHome(press.world, year, paper.editor, EVERY.en) : { known: [], rest: [] }, all = [...home.known, ...home.rest], one = all[who - 1];
if (!paper || !one) console.log(all.length > 0 ? `There are ${all.length} to choose from: --who 1 to --who ${all.length}.` : 'Nobody is at home.');
else {
  const card = cardOf(press.world, one.id, year, paper, L), p = L.talk.profile(card), ask = L.talk.openers(card);
  console.log([`${p.name} (${p.line})`, ...p.paragraphs, ...(p.stories ? [p.stories.heading, ...p.stories.lines.map((l) => `- ${l}`)] : [])].join('\n\n'));
  const body = requestBody({ base: OPENROUTER, model: DEFAULT_MODEL, whole: false, messages: messagesFor(card, [], ask[seed % ask.length]!, L) }) as { messages: { role: string; content: string }[] };
  console.log(`\n${'='.repeat(40)}\nPOST ${OPENROUTER}/chat/completions\n${JSON.stringify({ ...body, messages: '(below)' })}\n`);
  for (const m of body.messages) console.log(`[${m.role}]\n${m.content}\n`);
}
