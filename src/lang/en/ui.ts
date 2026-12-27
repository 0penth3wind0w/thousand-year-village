/**
 * Every word of the page around the paper: buttons, notes, errors, the map, the shelf, and what is only read out. The shape of this
 * object is what every other language has to bring (`Ui` in `language.ts`).
 */
import type { Failure, Trouble, Where, WrongAddress } from '../../connect/trouble.ts';
import { objectKind } from '../../engine/objects.ts';
import type { Lie } from '../../island/shape.ts';
import type { End } from '../../talk/visits.ts';

const TITLE = 'The 1,000-Year Village';
const WINDS = ['east', 'southeast', 'south', 'southwest', 'west', 'northwest', 'north', 'northeast'];
const LEFT = ['no', 'one', 'two', 'three', 'four', 'five'];
const upper = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const object = (kind: string): string => (objectKind(kind)?.name ?? 'something').replace("'", '\u2019');
const left = (kind: string | null, place: string): string => (kind === null ? 'nothing' : `${object(kind)} at ${place}`);
/** What to set so that Ollama lets this page in. A page opened from a file has no address that could be allowed. */
const ollama = (origin: string): string => (/^(null$|file:)/.test(origin) ? 'Ollama cannot let in a page that was opened as a file. Open the game at its web address, or through a local server.' : /^https?:\/\/(localhost|127\.0\.0\.1)(:|$)/.test(origin)
  ? 'Ollama lets in pages from this computer without further ado.' : `Ollama has to be started with OLLAMA_ORIGINS set to ${origin}.`);

export const ui = {
  /** What stands in the page before any of the script has run. */
  page: {
    title: TITLE, how: 'How to play',
    description: 'An island village, a thousand years, ten newspapers. Leave one object from our world behind each century, and read what they make of it.',
    skip: 'Go to the choice', wait: 'The paper is being printed.', centuries: 'Centuries', previous: 'Previous', next: 'Next', sound: 'Sound',
    noscript: 'This paper is written by the page itself, so it needs JavaScript.',
  },
  /** The language link. The names of the languages stand beside it, each in its own words. */
  languages: { heading: 'Language', unfinished: 'This language is not finished. What is missing is marked. Nothing you do here is saved.' },
  /** The page before the first paper. It names no object, and says of the last page only that it was not written on the island. */
  intro: {
    opening: 'Twenty people have just landed on an island. You will follow their village for a thousand years.',
    steps: [
      { title: 'Read the paper', text: 'The village prints one every hundred years. It is written by the villagers, most of whom were not there.' },
      { title: 'Leave one thing behind', text: 'After each paper you may leave an ordinary thing from our world on the island. Nobody there will know what it is.' },
      { title: 'See what they make of it', text: 'The next paper comes out a hundred years later. By then they may have found it, and decided what it is for.' },
    ],
    ending: 'There are ten papers, if the village lasts that long, and one last page that was not written on the island. There is nothing to win, and you need not remember the names.',
    saves: 'The game saves itself in this browser.', map: (island: string) => `Map of ${island}.`, begin: 'Read the first paper', back: 'Back to the paper',
  },

  turn: {
    lastPage: 'The last page', century: (n: number, of: number) => `Century ${n}\u00a0of\u00a0${of}`,
    /** What follows the word on the button is left out on a narrow screen. */
    toYear: (year: number) => `: year ${year}`, choose: 'Choose', whatToLeave: ' what to leave', toCorrections: ': corrections',
    finaleTitle: (village: string) => `Corrections: ${village}`, issueTitle: (paper: string, year: number) => `${paper}, year ${year}`, yearTitle: (year: number) => `Year ${year}`,
    lastPrinted: 'The last page is printed.', yearPrinted: (year: number) => `Year ${year} is printed.`, soFar: (year: number) => `Year ${year}`,
  },

  notes: {
    misread: 'Part of this address could not be read. This may not be the village, or the paper, that you were sent.',
    mended: 'The list of your villages was damaged. It has been made again from the villages themselves.',
    otherEdition: 'This address was made with another edition of the game. The village is the same, but it will have lived a different history from the one you were sent.',
    notSaved: 'This village is not saved.', byLink: 'This village came by a link, and it is not saved.',
    blocked: 'This browser does not let the game save anything. You can play all the same. The address of the page holds the whole game, so keep that if you want to come back.',
    /** `why` is one of the other notes. `own` is the reader's own village. */
    offer: (why: string, own: string | null) => `${why}${own ? ` Your own village, ${own}, is where you left it.` : ''} It will be saved if you leave something on the island, or if you keep it now.`,
    keepIt: 'Keep it', backTo: (village: string) => `Back to ${village}`,
    otherLife: (village: string) => `This is another life of ${village}, and it is not saved.`,
    earlier: (village: string, printed: boolean) => `${village} was printed by an earlier edition of the game. ${printed ? 'You can read all of it here, but its' : 'Not one of its papers was finished, and its'} history cannot go on. The same island can be founded again in this edition, and will live another history.`,
    foundAgain: 'Found it again',
    later: (village: string) => `${village} was saved by a newer edition of the game, and this one cannot read it. It has been left alone.`,
    unreadable: 'One saved village is damaged and cannot be read. Too little of it is left to print it again.',
    damaged: (village: string, whole: boolean) => `The saved copy of ${village} is damaged and cannot be opened. ${whole ? 'What you left there is still known, so its papers are being printed again from the beginning. The history is the same. The wording may not be.' : 'Too little of it is left to print it again.'}`,
    keepCopy: 'Keep the new copy', throwDamaged: 'Throw out the damaged one', copyNotSaved: (village: string) => `The new copy of ${village} is not saved yet.`, anotherNotSaved: 'This is another village, and it is not saved.',
    copied: (village: string) => `${village} has been played in another tab as well. This one is now a copy of its own, so that neither is lost.`,
    full: (village: string) => `There is no room left in this browser, so the newest papers of ${village} are not saved. Throw out a village below to make room, or keep the address of this page, which holds the whole game.`, tryAgain: 'Try again',
    thrownOut: (village: string) => `You have thrown out ${village}. It is still here to be read, and it is not saved any more.`, thrownElsewhere: (village: string) => `${village} was thrown out in another tab. It is still here to be read, and it is not saved any more.`,
    stuck: (village: string) => `Something went wrong while ${village} was being worked out, and it cannot go on from here. What has been printed is safe. Loading the page again may help, and so may choosing something else.`,
  },

  paper: {
    formerly: (name: string) => `Formerly ${name.replace(/^The /, 'the ')}`, number: (n: number) => `Number ${n}`, year: (n: number) => `Year ${n}`, beside: 'Also in this number',
    editor: (name: string, village: string, island: string) => `Edited by ${name} for the village of ${village}, on the island of ${island}.`,
    address: (seed: number) => `This is village ${seed}. The address of this page holds the whole game, for passing on.`,
    nobody: 'No paper was printed. There was nobody left to read it.', never: 'No paper of this village was ever printed.', wait: 'The paper is being printed.',
  },

  /** The page after the last issue. Its small headings are in `finale.page`. */
  corrections: {
    motto: 'Not printed on the island', years: (last: number) => `Years 1 to ${last}`, copy: 'One copy', where: 'Where it happened', map: (island: string) => `Map of ${island}. What is marked on it is listed after it.`,
    row: (from: number, to: number) => (from === to ? `Year ${from}` : `${from} to ${to}`),
    /** Read out around the number of an entry. */
    mark: 'Number ', afterMark: '. ',
  },

  map: {
    north: 'N',
    /** The name of a place in two lines, or in one and an empty one. */
    lines: (name: string): [string, string] => { const i = name.lastIndexOf(' '); return i < 0 ? [name, ''] : [name.slice(0, i), name.slice(i + 1)]; },
    /** Where a place lies, for people who do not look at the map. */
    lies: ({ where, wind }: Lie) => (where === 'reef' ? `Off the ${WINDS[wind]} shore` : where === 'shore' ? `On the ${WINDS[wind]} shore` : where === 'middle' ? 'In the middle of the island' : `Inland, to the ${WINDS[wind]}`),
  },

  choice: {
    title: 'Before the next hundred years', intro: 'You may leave one thing on the island. Nobody will see you do it, and nobody there will know what it is.',
    what: 'What will you leave?', where: 'Where?', object: (kind: string) => upper(object(kind)), place: (lies: string, sort: string) => `${lies}. ${sort}`,
    map: (island: string) => `Map of ${island}. The four places are in the list as well.`, leave: (year: number) => `Leave it, and read year ${year}`, nothing: 'Leave nothing', missing: 'Choose one of the three first, or leave nothing.',
    shore: 'the shore',
    soFar: 'What you have left on the island so far', soFarLine: (year: number, kind: string, place: string) => `Year ${year}: ${left(kind, place)}`, soFarMap: (island: string) => `Map of ${island}. The numbers are what you left, in order.`,
    left: 'What you left here', youLeft: (kind: string | null, place: string) => `After reading this number you left ${left(kind, place)}.`, again: 'Choose again from here',
    printAnew: (several: boolean) => (several ? 'Every paper after this one will be printed anew. The old ones are kept, and you can go back to them from here.' : 'The next paper will be printed anew. The old one is kept, and you can go back to it from here.'),
    alsoLeft: (kind: string | null, place: string, year: number) => `You have also left ${left(kind, place)} here, and read as far as year ${year}.`, goBack: 'Go back to that', goBackTo: (kind: string | null, place: string) => `Go back to when you left ${left(kind, place)}`,
    frozen: 'The rest was never printed', frozenIntro: 'This village was printed by another edition of the game, and this one cannot go on with it. What you have can still be read.',
    closing: 'One more page', closingMissing: 'The last page is not here.', closingOver: 'There will be no more papers. There is one page left, and it was not written on the island.',
    closingLast: 'That was the last paper. There is one page left, and it was not written on the island. It says what truly happened.', toCorrections: 'Read the corrections',
  },

  shelf: {
    title: 'Your villages', kept: 'They are kept in this browser, and nowhere else.', empty: 'There is nothing here yet.', blocked: 'This browser does not let the game keep anything. The address of the page holds the whole game, so keep that.',
    begin: 'Begin another village', unnamed: (seed: number) => `Village ${seed}`, unreadable: 'A village that cannot be read',
    /** Follows the name of the village. `begun` is a moment. `language` is given for a village of an older edition that has no papers in this one. `which` is made by `apart`. */
    line: (e: { seed: number; year: number; of: number; done: boolean; begun: number | null; other: boolean; language: string | null; which: string; here: boolean }) =>
      `, village ${e.seed}. ${e.done ? 'Played to the end' : e.year === 0 ? 'Not a paper printed yet' : `Year ${e.year} of ${e.of}`}${e.begun === null ? '' : `, begun ${new Date(e.begun).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`}${e.other ? ', printed by another edition' : ''}${e.language === null ? '' : `, in ${e.language}`}${e.which && `, ${e.which}`}.${e.here ? ' It is the one on this page.' : ''}`,
    broken: (here: boolean) => `. The saved copy is damaged.${here ? ' It is the one on this page.' : ''}`,
    /** The same village with another life, told apart by what was left: an object, nothing (null), or a year it has not come past. */
    apart: (what: readonly { year: number; left: { kind: string; place: string | null } | null | 'unread' }[]) => `the one ${what.map(({ year, left: x }) =>
      x === 'unread' ? `that has not come past year ${year}` : x ? `with ${object(x.kind)} left ${x.place === null ? '' : `at ${x.place} `}in year ${year}` : `with nothing left in year ${year}`).join(' and ')}`,
    open: 'Open', copy: 'Copy the address', throwOut: 'Throw out', sure: (village: string) => `Throw out ${village} for good?`, yes: 'Throw it out', no: 'Keep it',
    /** Read out instead of the words on the button. */
    /** `which` and `tongue` may be empty: what was left there, and the language, if another village has the same name. */
    named: (what: 'open' | 'copy' | 'throwOut', village: string, which: string, tongue: string) => `${{ open: 'Open', copy: 'Copy the address of', throwOut: 'Throw out' }[what]} ${village}${which && `, ${which}`}${tongue && `, ${tongue}`}`,
    addressOf: (village: string) => `The address of ${village}`, copied: 'The address has been copied. It holds the whole game.', here: 'Here it is, to be copied: ',
  },

  visit: {
    title: 'Visit a villager', tag: 'Experimental', asking: 'Asking who is at home.', see: 'See who is at home', intro: (year: number) => `You may call on one person in year ${year}. It changes nothing on the island, and nothing in the papers.`,
    nobody: 'Nobody of an age to receive visitors is left.', who: 'Who will you call on?', option: (name: string, note: string) => `${name}, ${note}`, known: 'People you cannot miss', rest: 'Everybody else', one: 'One person for each century. Once you have knocked, that is who it is.', knock: 'Knock',
    ask: (first: string) => `Ask ${first} something`, youAsked: 'You asked: ', said: (first: string) => `${first} said: `, answered: (first: string, text: string) => `${first} said: ${text}`, thinking: (first: string) => `${first} is thinking.`, stop: 'Stop',
    after: { whole: '', cut: 'There was more, but that is as long as an answer gets.', stopped: 'You stopped the answer here.', lost: 'The rest of the answer was lost on the way.' } as Record<End, string>,
    fifth: (first: string) => `That was the fifth question. ${first} has things to do.`,
    offline: 'You are offline, so there is nobody to answer. What is written above needs no connection, and neither does the rest of the game.',
    invite: 'If you like, a language model can answer in this villager\u2019s place. You need an account with a provider, or a model on your own computer. The game is complete without it.',
    noRoom: 'There is no room left in this browser to keep this visit, so it lasts only until you close the page.',
    question: (first: string) => `Your question to ${first}`, send: 'Ask', left: (n: number, model: string, host: string) => `You have ${LEFT[n]} ${n === 1 ? 'question' : 'questions'} left. What comes back is made up by ${model} at ${host}. It is not part of the history.`,
    first: 'Write a question first.', notCounted: 'You stopped the question before there was an answer. It has not been counted. The provider may charge for it all the same.',
  },

  connection: {
    connected: (host: string) => `Connected to ${host}`, connect: 'Connect a language model', before: 'Before you begin. ',
    where: (host: string) => `Your questions go from this browser straight to ${host}. With them goes what this villager knows: name, age, nature, family, wishes, grudges, the state of the village, and the stories they tell. The provider may keep what it is sent, so write nothing private.`,
    freeHere: 'A model on your own computer costs nothing for each answer.', cost: (cheap: boolean, dollars: number) => `You pay the provider for every answer. ${cheap ? 'That is usually far less than a cent, but it is your money: give' : 'What that comes to depends on the model. Give'} the key a low spending limit, such as ${dollars} dollars.`,
    keySent: 'The key is sent to that address and nowhere else. The game has no server and never sees it.', agree: (host: string) => `I have read this, and my questions may go to ${host}.`, tick: 'Tick the box first, to say that you have read where your questions go.',
    signIn: 'Sign in with OpenRouter', signInNote: (dollars: number, days: number, label: string) => `You leave this page for a moment and come back to it. The game asks OpenRouter for a key with a limit of ${dollars} dollars that ends after ${days} days. Check there that it says so. In your account the key is called \u201c${label}\u201d.`,
    /** What the key is called in the reader's account, so that it can be found there and thrown out. */
    label: TITLE,
    noSignIn: 'Signing in needs the game at its https address. Here you can enter a key by hand.', cannotSignIn: 'This browser keeps nothing for the page, so it cannot sign in. Enter a key by hand.',
    refused: 'The sign-in was not finished, and no key was kept. You can try again, or enter a key by hand.', finishing: 'Finishing the sign-in with OpenRouter.', signedIn: 'You are signed in with OpenRouter.',
    remember: 'Remember on this device', key: (host: string | null) => (host === null ? 'Or enter an OpenRouter key by hand' : `Key for ${host}, if it wants one`), notAKey: 'That does not look like a key. A key is one word without spaces.', noKey: 'Enter a key first.',
    saveFirst: 'You have changed the address under Advanced settings. Save that first, so that the key goes to the right place.',
    /** `device`: until it is forgotten. If not, until the tab is closed. */
    keyKept: (host: string, device: boolean, needsModel: boolean) => `The key for ${host} is kept ${device ? 'on this device until you forget it' : 'until you close this tab'}.${needsModel ? ' Now enter the name of a model that it has, and save it.' : ''}`,
    aKeyIsKept: (host: string, device: boolean) => `A key for ${host} is kept ${device ? 'on this device, until you forget it' : 'until you close this tab'}.`, notRemembered: 'If it is not remembered, the key is gone when you close this tab. Remember it only on a device that is yours alone.',
    forgotten: 'The key is forgotten here. To make it useless everywhere, delete it at your provider as well.', forget: 'Forget key', use: 'Use this key',
    advanced: 'Advanced settings', any: 'Any service with an OpenAI-compatible /chat/completions will do.', base: 'Address of the service', model: 'Model',
    ollama: (origin: string) => `For Ollama on this computer the address is http://localhost:11434/v1, the model is one you have pulled, and no key is needed. ${ollama(origin)}`, save: 'Save', toDefault: 'Back to OpenRouter',
    saved: (o: { /** The new address, if it is one. */ moved: string | null; forgotten: boolean; needsModel: boolean }) => `${o.moved === null ? 'Saved.' : `Questions now go to ${o.moved}.${o.forgotten ? ' The key for the old address has been forgotten.' : ''} Read the note above again, and tick the box.`}${o.needsModel ? ' Now enter the name of a model that it has.' : ''}`,
    otherTab: (host: string) => `Another tab has changed where questions go. It is ${host} now.`,
  },

  /** An address that cannot be used. */
  wrongAddress: (w: WrongAddress) => ({
    incomplete: 'That is not a whole address. It should look like https://example.com/v1, or http://localhost:11434/v1.',
    insecure: 'The address has to begin with https://. Only a server on this computer may use http://, as http://localhost or http://127.0.0.1.',
    extra: 'Leave out names, passwords and anything after a question mark. The key has a box of its own.',
  })[w],
  /** What went wrong with a question. What the provider said is in its own language, and is quoted. */
  trouble: (f: Failure, w: Where): string => {
    const { host, own } = w, said = f.detail ? ` It said: \u201c${f.detail}${/[.!?\u2026]$/.test(f.detail) ? '' : '.'}\u201d` : '';
    const texts: Record<Trouble, () => string> = {
      key: () => (w.hasKey ? `${host} did not accept the key. It may be mistyped, or no longer valid. Forget it below, and connect again.` : `${host} wants a key, and none has been entered.`),
      credit: () => `There is no credit left for this at ${host}, or the key has reached its spending limit. ${own ? 'You can add credit or raise the limit in your account at openrouter.ai.' : 'Your account there will say which.'}${said}`,
      rate: () => `${host} is getting too many questions at the moment, from you or from everybody. Wait a minute, then ask again.${said}`,
      model: () => `${host} does not know the model \u201c${w.model}\u201d. Check the name of the model${own ? '' : ' and the address'} under Advanced settings.${own ? ' The names are listed at openrouter.ai/models.' : ' The address usually ends in /v1.'}${said}`,
      blocked: () => `The browser could not get through to ${host}. ${w.local ? `The server may not be running, or it may not allow this page. ${ollama(w.origin)} In LM Studio, turn on \u201cEnable CORS\u201d. Some browsers also ask first, or refuse, before a page may talk to this computer.` : 'The address may be wrong, the server may be down, or it may not let web pages talk to it. An ad blocker can also do this.'}`,
      offline: () => 'You are offline. The profile above needs no connection, and neither does the rest of the game.',
      timeout: () => `${host} took too long, so the question was dropped.${w.local ? ' A model on your own computer can be slow, above all the first time. A smaller one may do better.' : ' You can ask again.'}`,
      busy: () => (w.local ? `The server on your computer could not answer.${said || ' It may still be loading the model.'} You can ask again, or try a smaller model.` : `${host} is having trouble of its own. Try again later.${said}`),
      refused: () => `${host} would not answer this.${said || ' It may be the question, or the key may not be allowed to use this model.'}`,
      stream: () => `${host} cannot send an answer piece by piece. That has been noted. Ask again, and the answer will come all at once.`,
      empty: () => `The answer from ${host} was empty. Some models use up all the length allowed on thinking to themselves. Another model may do better.`,
      garbled: () => `${host} answered with something that could not be read. The address may not be one for chat completions.`,
      other: () => `${host} did not take the question.${said}`,
    };
    return texts[f.kind]();
  },
  signInTrouble: (f: Failure): string => {
    switch (f.kind) {
      case 'offline': return 'You are offline, so the sign-in could not be finished. Sign in again when you are back.';
      case 'blocked': return 'The browser could not get through to openrouter.ai to finish the sign-in. Try again, or enter a key by hand.';
      case 'timeout': case 'busy': case 'rate': return 'OpenRouter took too long to finish the sign-in. Try again in a minute.';
      default: return 'OpenRouter did not finish the sign-in. The code it gave may have been used or have expired. Sign in once more, or enter a key by hand.';
    }
  },
};
