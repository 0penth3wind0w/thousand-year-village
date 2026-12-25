/** Every word of the page around the paper, in Traditional Chinese. The parts that are not here yet show up as gaps: see `src/lang/en/ui.ts`. */
import type { Lie } from '../../island/shape.ts';
import type { End } from '../../talk/visits.ts';
import type { Ui } from '../language.ts';
import { unfinished } from '../missing.ts';
import { OBJECTS } from './objects.ts';
import { count } from './words.ts';

const COAST = ['東', '東南', '南', '西南', '西', '西北', '北', '東北'];
const a = (kind: string): string => { const x = OBJECTS[kind]; return x ? `一${x[1]}${x[0]}` : '某樣東西'; };
/** On its own: "一個魔術方塊（清泉）". */
const left = (kind: string | null, place: string): string => (kind === null ? '什麼都沒有' : `${a(kind)}（${place}）`);

export const ui: Ui = unfinished<Ui>('zh-hant', 'ui', {
  page: {
    title: '千年之村',
    description: '一座島上的村子，一千年，十份報紙。每過一百年，留下一樣我們這個世界的東西，看看村裡的人把它當成什麼。',
    skip: '跳到選擇的地方', wait: '報紙正在印。', centuries: '世紀', previous: '上一頁', next: '下一頁', sound: '聲音',
    noscript: '這份報紙是網頁自己寫出來的，所以需要 JavaScript。',
  },
  languages: { heading: '其他語言', unfinished: '這個語言還沒有做完，缺的地方都有標記。你在這裡做的事不會儲存。' },
  turn: {
    lastPage: '最後一頁', century: (n: number, of: number) => `第${n}個世紀，共${of}個`,
    toYear: (year: number) => `：${year}年`, choose: '選擇', whatToLeave: '：要留下什麼', toCorrections: '：更正',
    finaleTitle: (village: string) => `更正：${village}`, issueTitle: (paper: string, year: number) => `${paper}，${year}年`, yearTitle: (year: number) => `${year}年`,
    lastPrinted: '最後一頁印好了。', yearPrinted: (year: number) => `${year}年的報紙印好了。`, soFar: (year: number) => `${year}年`,
  },
  paper: {
    formerly: (name: string) => `原名《${name}》`, number: (n: number) => `第${n}期`, year: (n: number) => `${n}年`, beside: '本期其他消息',
    editor: (name: string, village: string, island: string) => `編輯：${name}。為${island}島${village}村而印。`,
    address: (seed: number) => `這是第${seed}號村子。這一頁的網址裡有整局遊戲，可以直接傳給別人。`,
    nobody: '沒有報紙。已經沒有人可以讀了。', never: '這個村子從來沒有印過報紙。', wait: '報紙正在印。',
  },
  corrections: {
    motto: '不是在島上印的', years: (last: number) => `1年到${last}年`, copy: '僅此一份', where: '事情發生的地方', map: (island: string) => `${island}島的地圖。上面標的東西，後面都有列出來。`,
    row: (from: number, to: number) => (from === to ? `${from}年` : `${from}年到${to}年`), mark: '編號', afterMark: '。',
  },
  map: {
    north: '北',
    // Names are short. One of more than six signs is broken in the middle.
    lines: (name: string): [string, string] => (name.length > 6 ? [name.slice(0, Math.ceil(name.length / 2)), name.slice(Math.ceil(name.length / 2))] : [name, '']),
    lies: ({ where, wind }: Lie) => (where === 'reef' ? `${COAST[wind]!}岸外海` : where === 'shore' ? `${COAST[wind]!}岸` : where === 'middle' ? '島中央' : `內陸偏${COAST[wind]!}`),
  },
  choice: {
    title: '在下一個一百年之前', intro: '你可以在島上留下一樣東西。沒有人會看見你，島上也沒有人會知道那是什麼。',
    what: '你要留下什麼？', where: '放在哪裡？', object: a, place: (lies: string, sort: string) => `${lies}。${sort}`,
    map: (island: string) => `${island}島的地圖。四個地點在清單裡也有。`, leave: (year: number) => `留下，去讀${year}年`, nothing: '什麼都不留', missing: '請先從三樣裡選一樣，或者什麼都不留。',
    shore: '岸邊',
    soFar: '到目前為止你留在島上的東西', soFarLine: (year: number, kind: string, place: string) => `${year}年：${left(kind, place)}`, soFarMap: (island: string) => `${island}島的地圖。號碼是你留下東西的順序。`,
    left: '你在這裡留下的東西', youLeft: (kind: string | null, place: string) => (kind === null ? '讀完這一期，你什麼都沒有留下。' : `讀完這一期，你在${place}留下了${a(kind)}。`), again: '從這裡重新選',
    printAnew: (several: boolean) => (several ? '這一期之後的報紙都會重印。舊的會留著，你可以從這裡回去看。' : '下一期報紙會重印。舊的會留著，你可以從這裡回去看。'),
    alsoLeft: (kind: string | null, place: string, year: number) => `你也曾經${kind === null ? '在這時什麼都沒留' : `在${place}留下${a(kind)}`}，讀到了${year}年。`, goBack: '回到那一次', goBackTo: (kind: string | null, place: string) => (kind === null ? '回到什麼都沒留的那一次' : `回到在${place}留下${a(kind)}的那一次`),
    frozen: '後面的從來沒有印過', frozenIntro: '這個村子是用另一個版本的遊戲印的，這個版本沒辦法接下去。已經有的還是可以讀。',
    closing: '還有一頁', closingMissing: '最後一頁不在這裡。', closingOver: '不會再有報紙了。還剩一頁，不是在島上寫的。',
    closingLast: '這是最後一份報紙。還剩一頁，不是在島上寫的。上面寫的是真正發生過的事。', toCorrections: '讀更正',
  },
  visit: {
    title: '拜訪村民', tag: '實驗中', asking: '正在打聽誰在家。', see: '看看誰在家', intro: (year: number) => `你可以在${year}年拜訪一個人。島上的事不會因此改變，報紙也不會。`,
    nobody: '能招待客人的大人，一個也不剩了。', who: '你要拜訪誰？', option: (name: string, note: string) => `${name}（${note}）`, known: '很難不注意到的人', rest: '其他人', one: '每個世紀只能拜訪一個人。敲了門，就是這個人了。', knock: '敲門',
    ask: (first: string) => `問${first}一件事`, youAsked: '你問：', said: (first: string) => `${first}說：`, answered: (first: string, text: string) => `${first}說：${text}`, thinking: (first: string) => `${first}在想。`, stop: '停止',
    after: { whole: '', cut: '後面還有，不過一次回答最多就這麼長。', stopped: '你在這裡打斷了回答。', lost: '後半段回答在路上弄丟了。' } as Record<End, string>,
    fifth: (first: string) => `這是第五個問題了。${first}還有事要忙。`,
    offline: '你現在離線，所以沒有人能回答。上面寫的內容不需要連線，遊戲的其他部分也不需要。',
    invite: '如果你願意，可以讓語言模型代替這位村民回答。你需要一個服務商的帳號，或是在自己電腦上執行的模型。不用它，遊戲也是完整的。',
    noRoom: '這個瀏覽器已經沒有空間可以留下這次拜訪，所以它只會保留到你關掉這一頁為止。',
    question: (first: string) => `你想問${first}的事`, send: '問', left: (n: number, model: string, host: string) => `你還可以問${count(n)}個問題。回答是${host}的${model}編出來的，不屬於村子的歷史。`,
    first: '請先寫下問題。', notCounted: '你在得到回答之前就停止了。這一題沒有算進去，不過服務商還是可能收費。',
  },
});
