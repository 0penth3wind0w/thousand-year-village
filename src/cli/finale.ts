/** Prints the finale of one game. `--left duck.4,-,clock.7` as in the page's address, `--objects 0` to leave nothing, `--lang fr` for another language. */
import { finaleOf } from '../finale/index.ts';
import { finaleText } from '../finale/text.ts';
import { readChoices, writeChoices } from '../news/offer.ts';
import { playGame } from '../news/play.ts';
import { ISSUES } from '../news/press.ts';
import { args } from './args.ts';
import { chosenLanguage } from './lang.ts';

const L = chosenLanguage(), at = process.argv.indexOf('--left'), left = at < 0 ? null : readChoices(process.argv.splice(at, 2)[1] ?? '', ISSUES - 1);
const { seed, objects } = args({ seed: 42, objects: 1 });
const { press, choices } = playGame(seed, L, left ? (_, n) => left[n - 1] ?? null : objects ? undefined : () => null);
console.log(finaleText(finaleOf(press, L), L));
console.log(`?seed=${seed}&left=${writeChoices(choices)}${L.about.code === 'en' ? '' : `&lang=${L.about.code}`}`);
