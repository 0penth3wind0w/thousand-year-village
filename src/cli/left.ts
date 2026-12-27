/** Reads `--left duck.4,-,clock.7`, before `args` reads the rest. Null if it is not there. What cannot be read is an error: left out in silence, it would print another history. */
import { readChoices, writeChoices, type Choice } from '../news/offer.ts';
import { ISSUES } from '../news/press.ts';

export function leftBehind(): Choice[] | null {
  const at = process.argv.indexOf('--left');
  if (at < 0) return null;
  const text = process.argv.splice(at, 2)[1] ?? '', left = readChoices(text, ISSUES - 1);
  if (text !== '' && writeChoices(left) === text) return left;
  console.error(`Cannot read --left ${text}${left.length > 0 ? ` after ${writeChoices(left)}` : ''}\nIt is up to ${ISSUES - 1} times object.place, or - for nothing: duck.4,-,clock.7. With --offers 1, \`npm run paper\` prints what can be left.`);
  process.exit(1);
}
