/**
 * Prints the newspapers of one game. `--issue 3` for one century, `--notes 1` to name the fragments.
 * `--objects 1` lets the seed choose what is left. `--left umbrella.3,-,clock.7` says what was left, as in
 * the page's address. `--offers 1` shows what could be chosen after each issue. `--lang fr` prints in
 * another language, with a mark where a line is missing.
 */
import { objectKind } from '../engine/objects.ts';
import { offer, readChoices, seedChoice, writeChoices } from '../news/offer.ts';
import { playGame } from '../news/play.ts';
import { ISSUES } from '../news/press.ts';
import { issueText } from '../news/text.ts';
import { args } from './args.ts';
import { chosenLanguage } from './lang.ts';

const L = chosenLanguage(), at = process.argv.indexOf('--left'), left = at < 0 ? null : readChoices(process.argv.splice(at, 2)[1] ?? '', ISSUES - 1);
const { seed, issue, notes, objects, offers } = args({ seed: 42, issue: 0, notes: 0, objects: 0, offers: 0 });
const shown: string[] = [];
const { press, choices } = playGame(seed, L, (w, n) => {
  const o = offer(w, n), c = left ? left[n - 1] ?? null : objects ? seedChoice(w, n) : null;
  shown.push([`After issue ${n}: ${o.objects.map((x) => `${x.id} (${x.name})`).join(', ')}`, `Places: ${o.places.map((p) => `${p.id} ${p.name}`).join(', ')}`,
    `Left: ${c ? `${objectKind(c.object)!.name} at ${w.places[c.place]?.name ?? 'the shore'}` : 'nothing'}`].join('\n'));
  return c;
});
press.issues.forEach((x, i) => {
  if (issue !== 0 && issue !== i + 1) return;
  console.log(`${issueText(x, notes === 1)}\n`);
  if ((offers || left || objects) && shown[i]) console.log(`${shown[i]}\n`);
});
if (left || objects) console.log(`?seed=${seed}&left=${writeChoices(choices)}${L.about.code === 'en' ? '' : `&lang=${L.about.code}`}`);
