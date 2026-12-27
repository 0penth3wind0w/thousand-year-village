/** Prints the finale of one game. `--left duck.4,-,clock.7` as in the page's address, `--objects 0` to leave nothing, `--lang fr` for another language. */
import { finaleOf } from '../finale/index.ts';
import { finaleText } from '../finale/text.ts';
import { writeChoices } from '../news/offer.ts';
import { playGame } from '../news/play.ts';
import { args } from './args.ts';
import { chosenLanguage } from './lang.ts';
import { leftBehind } from './left.ts';

const L = chosenLanguage(), left = leftBehind();
const { seed, objects } = args({ seed: 42, objects: 1 });
const { press, choices } = playGame(seed, L, left ? (_, n) => left[n - 1] ?? null : objects ? undefined : () => null);
console.log(finaleText(finaleOf(press, L), L));
console.log(`?seed=${seed}&left=${writeChoices(choices)}${L.about.code === 'en' ? '' : `&lang=${L.about.code}`}`);
