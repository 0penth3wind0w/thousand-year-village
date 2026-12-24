/** Prints the newspapers of one seed. `--issue 3` for one century, `--notes 1` to name the fragments. */
import { issueText } from '../news/text.ts';
import { printAll } from '../news/press.ts';
import { args } from './args.ts';

const { seed, issue, notes } = args({ seed: 42, issue: 0, notes: 0 });
printAll(seed).forEach((x, i) => { if (issue === 0 || issue === i + 1) console.log(`${issueText(x, notes === 1)}\n`); });
