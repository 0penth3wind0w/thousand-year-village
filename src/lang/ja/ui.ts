/** Every word of the page around the paper, in Japanese. The parts that are not here yet show up as gaps: see `src/lang/en/ui.ts`. */
import type { Lie } from '../../island/shape.ts';
import type { End } from '../../talk/visits.ts';
import type { Ui } from '../language.ts';
import { unfinished } from '../missing.ts';
import { OBJECTS } from './objects.ts';

const COAST = ['東', '南東', '南', '南西', '西', '北西', '北', '北東'];
const the = (kind: string): string => OBJECTS[kind] ?? '何か';
/** On its own: "立体パズル（澄みの泉）". */
const left = (kind: string | null, place: string): string => (kind === null ? 'なし' : `${the(kind)}（${place}）`);

export const ui: Ui = unfinished<Ui>('ja', 'ui', {
  page: {
    title: '千年の村',
    description: '島の村、千年、新聞が十号。百年ごとに、わたしたちの世界の物を一つ置いてきて、村の人がそれを何だと思うかを読むゲームです。',
    skip: '選ぶところへ進む', wait: '新聞を刷っています。', centuries: '世紀', previous: '前へ', next: '次へ', sound: '音',
    noscript: 'この新聞はページ自身が書くので、JavaScriptが必要です。',
  },
  languages: { heading: 'ほかの言語', unfinished: 'この言語はまだ作りかけです。足りないところには印が付いています。ここでしたことは保存されません。' },
  turn: {
    lastPage: '最後の面', century: (n: number, of: number) => `第${n}世紀（全${of}世紀）`,
    toYear: (year: number) => `：${year}年`, choose: '選ぶ', whatToLeave: '：何を置いていくか', toCorrections: '：訂正',
    finaleTitle: (village: string) => `訂正：${village}`, issueTitle: (paper: string, year: number) => `${paper}　${year}年`, yearTitle: (year: number) => `${year}年`,
    lastPrinted: '最後の面が刷り上がりました。', yearPrinted: (year: number) => `${year}年の新聞が刷り上がりました。`, soFar: (year: number) => `${year}年`,
  },
  paper: {
    formerly: (name: string) => `旧『${name}』`, number: (n: number) => `第${n}号`, year: (n: number) => `${n}年`, beside: 'この号のほかの記事',
    editor: (name: string, village: string, island: string) => `編集　${name}。${island}島、${village}村のために。`,
    address: (seed: number) => `これは${seed}番の村です。このページのアドレスには、ここまでのすべてが入っています。そのまま人に渡せます。`,
    nobody: '新聞は出ませんでした。読む人が残っていなかったのです。', never: 'この村の新聞は、一度も出ませんでした。', wait: '新聞を刷っています。',
  },
  corrections: {
    motto: '島では刷られなかった面', years: (last: number) => `1年から${last}年まで`, copy: '一部かぎり', where: 'どこで起きたか', map: (island: string) => `${island}島の地図。印を付けたものは、このあとに並べてあります。`,
    row: (from: number, to: number) => (from === to ? `${from}年` : `${from}年から${to}年`), mark: '番号', afterMark: '。',
  },
  map: {
    north: '北',
    // Broken after a の near the middle, if the name is long.
    lines: (name: string): [string, string] => { const at = [...name].flatMap((c, i) => (c === 'の' && i > 0 && i < name.length - 1 ? [i + 1] : [])).sort((a, b) => Math.abs(a - name.length / 2) - Math.abs(b - name.length / 2))[0]; return name.length > 6 && at !== undefined ? [name.slice(0, at), name.slice(at)] : [name, '']; },
    lies: ({ where, wind }: Lie) => (where === 'reef' ? `${COAST[wind]!}の沖` : where === 'shore' ? `${COAST[wind]!}の岸` : where === 'middle' ? '島の真ん中' : `内陸の${COAST[wind]!}寄り`),
  },
  choice: {
    title: '次の百年の前に', intro: '島に物を一つ置いてくることができます。誰にも見られません。それが何なのか、島の人は誰も知りません。',
    what: '何を置いていきますか。', where: 'どこに置きますか。', object: the, place: (lies: string, sort: string) => `${lies}。${sort}`,
    map: (island: string) => `${island}島の地図。四つの場所は、一覧にもあります。`, leave: (year: number) => `置いて、${year}年を読む`, nothing: '何も置かない', missing: '先に三つのうちの一つを選んでください。何も置かないこともできます。',
    shore: '岸辺',
    soFar: 'これまでに島に置いてきたもの', soFarLine: (year: number, kind: string, place: string) => `${year}年：${left(kind, place)}`, soFarMap: (island: string) => `${island}島の地図。番号は、置いてきたものの順です。`,
    left: 'ここで置いてきたもの', youLeft: (kind: string | null, place: string) => (kind === null ? 'この号を読んだあと、何も置きませんでした。' : `この号を読んだあと、${place}に${the(kind)}を置きました。`), again: 'ここから選び直す',
    printAnew: (several: boolean) => (several ? 'これよりあとの新聞は、すべて刷り直されます。前のものも残してあり、ここから戻れます。' : '次の新聞は刷り直されます。前のものも残してあり、ここから戻れます。'),
    alsoLeft: (kind: string | null, place: string, year: number) => `${kind === null ? 'ここで何も置かずに' : `ここで${place}に${the(kind)}を置いて`}、${year}年まで読んだこともあります。`, goBack: 'そちらに戻る', goBackTo: (kind: string | null, place: string) => (kind === null ? '何も置かなかったときに戻る' : `${place}に${the(kind)}を置いたときに戻る`),
    frozen: '続きは刷られていません', frozenIntro: 'この村はゲームの別の版で刷られたもので、この版では続けられません。今あるものは、これからも読めます。',
    closing: 'もう一面', closingMissing: '最後の面はここにはありません。', closingOver: '新聞はもう出ません。あと一面だけ残っていますが、それは島で書かれたものではありません。',
    closingLast: 'これが最後の新聞でした。あと一面だけ残っていますが、それは島で書かれたものではありません。本当に起きたことが書いてあります。', toCorrections: '訂正を読む',
  },
  visit: {
    title: '村の人を訪ねる', tag: '試作中', asking: '誰が家にいるか訊いています。', see: '誰が家にいるか見る', intro: (year: number) => `${year}年の村で、一人を訪ねることができます。島のことも新聞のことも、それで変わることはありません。`,
    nobody: '客を迎えられる年の人は、もう残っていません。', who: '誰を訪ねますか。', option: (name: string, note: string) => `${name}（${note}）`, known: 'いやでも目に入る人たち', rest: 'そのほかの人たち', one: '一つの世紀に一人だけです。戸を叩いたら、その人に決まります。', knock: '戸を叩く',
    ask: (first: string) => `${first}に訊いてみる`, youAsked: 'あなたの質問：', said: (first: string) => `${first}の答え：`, answered: (first: string, text: string) => `${first}の答え：${text}`, thinking: (first: string) => `${first}は考えています。`, stop: '止める',
    after: { whole: '', cut: 'まだ続きがありましたが、一度の答えはここまでです。', stopped: 'ここで答えを止めました。', lost: '答えの残りは、途中で失われました。' } as Record<End, string>,
    fifth: (first: string) => `これで五つ目の質問でした。${first}には、することがあります。`,
    offline: 'オフラインなので、答える人がいません。上に書いてあることには接続がいりません。ゲームのほかの部分も同じです。',
    invite: 'お望みなら、この人の代わりに言語モデルが答えることもできます。それには提供元のアカウントか、ご自分のコンピューターで動くモデルが必要です。なくても、ゲームはすべて遊べます。',
    noRoom: 'このブラウザーには、この訪問を残しておく場所がもうありません。ページを閉じるまでの間だけ残ります。',
    question: (first: string) => `${first}への質問`, send: '訊く', left: (n: number, model: string, host: string) => `質問はあと${n}回できます。返ってくる言葉は、${host}の${model}が作ったものです。村の歴史の一部ではありません。`,
    first: '先に質問を書いてください。', notCounted: '答えが来る前に質問を止めました。回数には数えていません。それでも、提供元が料金を取ることはあります。',
  },
});
