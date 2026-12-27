/** Every word of the page around the paper, in Japanese. What each part is for is said in `src/lang/en/ui.ts`. */
import type { Failure, Trouble, Where, WrongAddress } from '../../connect/trouble.ts';
import type { Lie } from '../../island/shape.ts';
import type { End } from '../../talk/visits.ts';
import type { Ui } from '../language.ts';
import { OBJECTS } from './objects.ts';

const COAST = ['東', '南東', '南', '南西', '西', '北西', '北', '北東'];
const the = (kind: string): string => OBJECTS[kind] ?? '何か';
/** On its own: "立体パズル（澄みの泉）". */
const left = (kind: string | null, place: string): string => (kind === null ? 'なし' : `${the(kind)}（${place}）`);

const TITLE = '千年の村';
/** What to set so that Ollama lets this page in. A page opened from a file has no address that could be allowed. */
const ollama = (origin: string): string => (/^(null$|file:)/.test(origin) ? 'ファイルとして開いたページは、Ollamaが受け付けられません。ウェブのアドレスか、ローカルサーバーからゲームを開いてください。' : /^https?:\/\/(localhost|127\.0\.0\.1)(:|$)/.test(origin)
  ? 'このコンピューターから開いたページなら、Ollamaはそのまま受け付けます。' : `Ollamaを起動するとき、OLLAMA_ORIGINSを${origin}に設定してください。`);

export const ui: Ui = {
  page: {
    title: TITLE, how: '遊び方',
    description: '島の村、千年、新聞が十号。百年ごとに、わたしたちの世界の物を一つ置いてきて、村の人がそれを何だと思うかを読むゲームです。',
    skip: '選ぶところへ進む', wait: '新聞を刷っています。', centuries: '世紀', previous: '前へ', next: '次へ', sound: '音',
    noscript: 'この新聞はページ自身が書くので、JavaScriptが必要です。',
  },
  languages: { heading: '言語', unfinished: 'この言語はまだ作りかけです。足りないところには印が付いています。ここでしたことは保存されません。' },
  intro: {
    opening: '二十人が、ある島に上がったばかりです。その人たちの村を、これから千年にわたって見ていきます。',
    steps: [
      { title: '新聞を読む', text: '村では百年に一度、新聞を刷ります。書いているのは村の人たちですが、ほとんどはその場にいませんでした。' },
      { title: '物を一つ置いてくる', text: '新聞を読み終えるたびに、わたしたちの世界のありふれた物を一つ、島に置いてくることができます。それが何なのか、島の人は誰も知りません。' },
      { title: '何だと思われたかを見る', text: '次の新聞が出るのは百年後です。そのころには誰かが見つけて、何に使う物なのかも決まっているかもしれません。' },
    ],
    ending: '村がそれまで続けば、新聞は十号まで出ます。そのあとに一面だけ、島で書かれたものではない面があります。勝ち負けはなく、名前を覚える必要もありません。',
    saves: 'ゲームはこのブラウザーに自動で保存されます。', map: (island: string) => `${island}島の地図。`, begin: '最初の新聞を読む', back: '新聞に戻る',
  },
  turn: {
    lastPage: '最後の面', century: (n: number, of: number) => `第${n}世紀（全${of}世紀）`,
    toYear: (year: number) => `：${year}年`, choose: '選ぶ', whatToLeave: '：何を置いていくか', toCorrections: '：訂正',
    finaleTitle: (village: string) => `訂正：${village}`, issueTitle: (paper: string, year: number) => `${paper}・${year}年`, yearTitle: (year: number) => `${year}年`,
    lastPrinted: '最後の面が刷り上がりました。', yearPrinted: (year: number) => `${year}年の新聞が刷り上がりました。`, soFar: (year: number) => `${year}年`,
  },
  notes: {
    misread: 'このアドレスには、読み取れないところがありました。送られてきたのとは別の村、別の新聞かもしれません。',
    mended: '村の一覧が壊れていました。村そのものをもとに、作り直してあります。',
    otherEdition: 'このアドレスは、ゲームの別の版で作られたものです。村は同じですが、送った人の見た歴史とは違う歴史をたどります。',
    notSaved: 'この村は保存されていません。', byLink: 'この村はリンクから開いたもので、保存されていません。',
    blocked: 'このブラウザーでは、ゲームが何も保存できません。それでも遊ぶことはできます。このページのアドレスにはゲームのすべてが入っているので、また戻ってきたいときは、アドレスを控えておいてください。',
    offer: (why: string, own: string | null) => `${why}${own ? `ご自分の村、${own}は、もとのところにそのままあります。` : ''}島に何かを置くか、今ここで残すことにすれば、この村も保存されます。`,
    keepIt: '残す', backTo: (village: string) => `${village}に戻る`,
    otherLife: (village: string) => `これは${village}のもう一つの歩みで、保存されていません。`,
    earlier: (village: string, printed: boolean) => `${village}は、ゲームの前の版で刷られた村です。${printed ? '刷られたものはすべてここで読めますが、歴史の続きは進められません。' : '新聞はまだ一号も刷り上がっておらず、歴史の続きも進められません。'}同じ島に、この版でもう一度村を開くことができます。たどる歴史は別のものになります。`,
    foundAgain: 'もう一度村を開く',
    later: (village: string) => `${village}はゲームの新しい版で保存されたもので、この版では読めません。何も手を加えていません。`,
    unreadable: '保存した村の一つが壊れていて、読めません。残っている部分が少なすぎて、刷り直すこともできません。',
    damaged: (village: string, whole: boolean) => `${village}の保存データが壊れていて、開けません。${whole ? 'あなたが置いてきたものの控えは残っているので、新聞を初めから刷り直しています。歴史は同じですが、言い回しは変わるかもしれません。' : '残っている部分が少なすぎて、刷り直すこともできません。'}`,
    keepCopy: '刷り直したほうを残す', throwDamaged: '壊れたほうを捨てる', copyNotSaved: (village: string) => `刷り直した${village}は、まだ保存されていません。`, anotherNotSaved: 'これは別の村で、保存されていません。',
    copied: (village: string) => `${village}は、別のタブでも続きが遊ばれています。どちらも失われないよう、こちらは独立した写しになりました。`,
    full: (village: string) => `このブラウザーにはもう空きがなく、${village}の新しい新聞が保存されていません。下の一覧から村を一つ捨てて空きを作るか、このページのアドレスを控えておいてください。アドレスにはゲームのすべてが入っています。`, tryAgain: 'もう一度試す',
    thrownOut: (village: string) => `${village}を捨てました。ここではまだ読めますが、もう保存されていません。`, thrownElsewhere: (village: string) => `${village}は、別のタブで捨てられました。ここではまだ読めますが、もう保存されていません。`,
    stuck: (village: string) => `${village}の歴史を進めている途中で問題が起き、ここから先へ進めなくなりました。すでに刷られたものは無事です。ページを読み込み直すか、別のものを置くと、うまくいくかもしれません。`,
  },
  paper: {
    formerly: (name: string) => `旧『${name}』`, number: (n: number) => `第${n}号`, year: (n: number) => `${n}年`, beside: 'この号のほかの記事',
    editor: (name: string, village: string, island: string) => `編集：${name}。${island}島、${village}村のために。`,
    address: (seed: number) => `これは${seed}番の村です。このページのアドレスには、ここまでのすべてが入っています。そのまま人に渡せます。`,
    nobody: '新聞は出ませんでした。読む人が残っていなかったのです。', never: 'この村の新聞は、一度も出ませんでした。', wait: '新聞を刷っています。',
  },
  corrections: {
    motto: '島では刷られなかった面', years: (last: number) => `1年から${last}年まで`, copy: '一部かぎり', where: 'どこで起きたか', map: (island: string) => `${island}島の地図。印を付けたものは、このあとに並べてあります。`,
    row: (from: number, to: number) => (from === to ? `${from}年` : `${from}～${to}年`), mark: '番号', afterMark: '。',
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
    nobody: '客を迎えられる年の人は、もう残っていません。', who: '誰を訪ねますか。', option: (name: string, note: string) => `${name}（${note}）`, known: '村で目立つ人たち', rest: 'そのほかの人たち', one: '一つの世紀に一人だけです。戸を叩いたら、その人に決まります。', knock: '戸を叩く',
    ask: (first: string) => `${first}に訊いてみる`, youAsked: 'あなたの質問：', said: (first: string) => `${first}の答え：`, answered: (first: string, text: string) => `${first}の答え：${text}`, thinking: (first: string) => `${first}は考えています。`, stop: '止める',
    after: { whole: '', cut: 'まだ続きがありましたが、一度の答えはここまでです。', stopped: 'ここで答えを止めました。', lost: '答えの残りは、途中で失われました。' } as Record<End, string>,
    fifth: (first: string) => `これで五つ目の質問でした。${first}にも用事があります。`,
    offline: 'オフラインなので、答える人がいません。上に書いてあることには接続がいりません。ゲームのほかの部分も同じです。',
    invite: 'お望みなら、この人の代わりに言語モデルが答えることもできます。それには提供元のアカウントか、ご自分のコンピューターで動くモデルが必要です。なくても、ゲームはすべて遊べます。',
    noRoom: 'このブラウザーには、この訪問を残しておく場所がもうありません。ページを閉じるまでの間だけ残ります。',
    question: (first: string) => `${first}への質問`, send: '訊く', left: (n: number, model: string, host: string) => `質問はあと${n}回できます。返ってくる言葉は、${host}の${model}が作ったものです。村の歴史の一部ではありません。`,
    first: '先に質問を書いてください。', notCounted: '答えが来る前に質問を止めました。回数には数えていません。それでも、提供元が料金を取ることはあります。',
  },
  shelf: {
    title: 'あなたの村', kept: '村はこのブラウザーの中だけに残されています。ほかの場所にはありません。', empty: 'まだ何もありません。', blocked: 'このブラウザーでは、ゲームが何も残せません。このページのアドレスにはゲームのすべてが入っているので、アドレスを控えておいてください。',
    begin: '別の村を始める', unnamed: (seed: number) => `${seed}番の村`, unreadable: '読めない村',
    line: (e: { seed: number; year: number; of: number; done: boolean; begun: number | null; other: boolean; language: string | null; which: string; here: boolean }) =>
      `、${e.seed}番の村。${e.done ? '最後まで読み終えました' : e.year === 0 ? '新聞はまだ一号も刷られていません' : `${e.of}年のうち${e.year}年まで進みました`}。${e.begun === null ? '' : `始めた日：${new Date(e.begun).toLocaleDateString('ja-JP', { day: 'numeric', month: 'long', year: 'numeric' })}。`}${e.other ? 'ゲームの別の版で刷られたものです。' : ''}${e.language === null ? '' : `言語：${e.language}。`}${e.which && `${e.which}です。`}${e.here ? '今このページで開いています。' : ''}`,
    broken: (here: boolean) => `。保存データが壊れています。${here ? '今このページで開いています。' : ''}`,
    apart: (what: readonly { year: number; left: { kind: string; place: string | null } | null | 'unread' }[]) => `${what.map(({ year, left: x }) =>
      (x === 'unread' ? `${year}年より先へ進んでいない` : x ? `${year}年に${x.place === null ? '' : `${x.place}に`}${the(x.kind)}を置いた` : `${year}年に何も置かなかった`)).join('、')}ほう`,
    open: '開く', copy: 'アドレスをコピー', throwOut: '捨てる', sure: (village: string) => `${village}を捨てますか。もとには戻せません。`, yes: '捨てる', no: '残す',
    named: (what: 'open' | 'copy' | 'throwOut', village: string, which: string, tongue: string) => `${village}${which || tongue ? `（${[which, tongue].filter(Boolean).join('、')}）` : ''}${{ open: 'を開く', copy: 'のアドレスをコピーする', throwOut: 'を捨てる' }[what]}`,
    addressOf: (village: string) => `${village}のアドレス`, copied: 'アドレスをコピーしました。ゲームのすべてが入っています。', here: 'アドレスはこちらです。選んでコピーしてください：',
  },
  connection: {
    connected: (host: string) => `${host}に接続しています`, connect: '言語モデルに接続する', before: '始める前に。',
    where: (host: string) => `質問は、このブラウザーから直接${host}へ送られます。この村人の知っていることも一緒に送られます。名前、年齢、性分、家族、望み、恨み、村の様子、そして村人の語る昔の出来事です。提供元は受け取ったものを保管するかもしれないので、個人的なことは書かないでください。`,
    freeHere: 'ご自分のコンピューターで動くモデルなら、答えに料金はかかりません。', cost: (cheap: boolean, dollars: number) => `答え一つごとに、提供元への料金がかかります。${cheap ? 'たいていは一セントにもずっと足りない額ですが、払うのはあなたです。' : 'いくらになるかは、モデルによって違います。'}キーには、${dollars}ドルのような低い利用上限を付けてください。`,
    keySent: 'キーは、そのアドレスだけに送られます。このゲームにはサーバーがなく、キーを見ることはありません。', agree: (host: string) => `これを読みました。質問が${host}へ送られることに同意します。`, tick: '先にチェックを入れて、質問がどこへ送られるかを読んだことを示してください。',
    signIn: 'OpenRouterでサインイン', signInNote: (dollars: number, days: number, label: string) => `いったんこのページを離れ、また戻ってきます。ゲームはOpenRouterに、上限${dollars}ドル、${days}日で切れるキーを求めます。そのとおりに書いてあるか、向こうで確かめてください。あなたのアカウントでは、キーの名前は「${label}」になります。`,
    label: TITLE,
    noSignIn: 'サインインするには、ゲームをhttpsのアドレスで開く必要があります。ここでは、キーを手で入力できます。', cannotSignIn: 'このブラウザーではページが何も残せないので、サインインできません。キーを手で入力してください。',
    refused: 'サインインは完了せず、キーも残していません。もう一度試すか、キーを手で入力してください。', finishing: 'OpenRouterへのサインインを仕上げています。', signedIn: 'OpenRouterにサインインしました。',
    remember: 'この端末に記憶する', key: (host: string | null) => (host === null ? 'または、OpenRouterのキーを手で入力する' : `${host}のキー（必要な場合）`), notAKey: 'キーではないようです。キーは空白のない、ひと続きの文字です。', noKey: '先にキーを入力してください。',
    saveFirst: '「詳しい設定」のアドレスが変わっています。キーが正しいところへ送られるように、先に設定を保存してください。',
    keyKept: (host: string, device: boolean, needsModel: boolean) => `${host}のキーは${device ? '消すまでこの端末に残ります' : 'このタブを閉じるまで残ります'}。${needsModel ? '次に、そこで使えるモデルの名前を入力して、保存してください。' : ''}`,
    aKeyIsKept: (host: string, device: boolean) => `${host}のキーが${device ? 'この端末に残っています。消すまで残ります' : 'あります。このタブを閉じると消えます'}。`, notRemembered: '記憶しなければ、キーはこのタブを閉じたときに消えます。記憶するのは、自分だけが使う端末にかぎってください。',
    forgotten: 'ここにあったキーを消しました。どこでも使えないようにするには、提供元のほうでも削除してください。', forget: 'キーを消す', use: 'このキーを使う',
    advanced: '詳しい設定', any: 'OpenAI互換の/chat/completionsを備えたサービスなら、どれでも使えます。', base: 'サービスのアドレス', model: 'モデル',
    ollama: (origin: string) => `このコンピューターのOllamaを使うなら、アドレスはhttp://localhost:11434/v1、モデルは取得済みのものを指定します。キーはいりません。${ollama(origin)}`, save: '保存', toDefault: 'OpenRouterに戻す',
    saved: (o: { moved: string | null; forgotten: boolean; needsModel: boolean }) => `${o.moved === null ? '保存しました。' : `これからは、質問が${o.moved}へ送られます。${o.forgotten ? '前のアドレスのキーは消しました。' : ''}上の説明をもう一度読んで、チェックを入れてください。`}${o.needsModel ? '次に、そこで使えるモデルの名前を入力してください。' : ''}`,
    otherTab: (host: string) => `別のタブで、質問の送り先が変わりました。今は${host}です。`,
  },

  wrongAddress: (w: WrongAddress) => ({
    incomplete: 'アドレスが途中で切れているようです。https://example.com/v1やhttp://localhost:11434/v1のような形にしてください。',
    insecure: 'アドレスはhttps://で始めてください。http://を使えるのは、このコンピューターのサーバーだけです。http://localhostかhttp://127.0.0.1になります。',
    extra: '名前やパスワード、疑問符からあとの部分は入れないでください。キーには専用の欄があります。',
  })[w],
  /** What the provider said is in its own language, and is quoted. */
  trouble: (f: Failure, w: Where): string => {
    const { host, own } = w, said = f.detail ? `返ってきた言葉：「${f.detail}」` : '';
    const texts: Record<Trouble, () => string> = {
      key: () => (w.hasKey ? `${host}がキーを受け付けませんでした。打ち間違いか、もう使えないキーかもしれません。下でキーを消して、接続し直してください。` : `${host}にはキーが必要ですが、まだ入力されていません。`),
      credit: () => `${host}の残高が足りないか、キーが利用上限に達しています。${own ? 'openrouter.aiのアカウントで、残高を足すか、上限を上げられます。' : 'どちらなのかは、提供元のアカウントで確かめられます。'}${said}`,
      rate: () => `${host}に今、質問が集まりすぎています。あなたの質問か、皆の質問かはわかりません。一分ほど待って、もう一度訊いてください。${said}`,
      model: () => `${host}に「${w.model}」というモデルは見当たりません。「詳しい設定」で、モデルの名前${own ? '' : 'とアドレス'}を確かめてください。${own ? '名前はopenrouter.ai/modelsに載っています。' : 'アドレスは、たいてい/v1で終わります。'}${said}`,
      blocked: () => `ブラウザーが${host}につながりませんでした。${w.local ? `サーバーが動いていないか、このページを受け付けていないのかもしれません。${ollama(w.origin)}LM Studioでは「Enable CORS」をオンにしてください。ページがこのコンピューターと通信する前に、確認を求めたり、断ったりするブラウザーもあります。` : 'アドレスが違うか、サーバーが止まっているか、ウェブページからの通信を受け付けていないのかもしれません。広告ブロッカーが原因のこともあります。'}`,
      offline: () => 'オフラインです。上に書いてある紹介には接続がいりません。ゲームのほかの部分も同じです。',
      timeout: () => `${host}の返事が遅すぎたので、質問を取りやめました。${w.local ? 'ご自分のコンピューターのモデルは、とくに初めの一回に時間がかかることがあります。小さめのモデルのほうがうまくいくかもしれません。' : 'もう一度訊くことができます。'}`,
      busy: () => (w.local ? `お使いのコンピューターのサーバーが答えられませんでした。${said ? `${said}。` : 'まだモデルを読み込んでいるのかもしれません。'}もう一度訊くか、小さめのモデルを試してください。` : `${host}の側で問題が起きています。時間をおいて、もう一度試してください。${said}`),
      refused: () => `${host}は、この質問に答えようとしませんでした。${said || '質問のせいか、このキーではこのモデルを使えないのかもしれません。'}`,
      stream: () => `${host}は、答えを少しずつ送ることができません。一度に受け取る設定に切り替えました。もう一度訊いてください。`,
      empty: () => `${host}からの答えは空でした。考えているうちに、使える長さを使い切ってしまうモデルがあります。別のモデルのほうがうまくいくかもしれません。`,
      garbled: () => `${host}からの返事を読み取れませんでした。chat completions用のアドレスではないのかもしれません。`,
      other: () => `${host}は質問を受け付けませんでした。${said}`,
    };
    return texts[f.kind]();
  },
  signInTrouble: (f: Failure): string => {
    switch (f.kind) {
      case 'offline': return 'オフラインなので、サインインを完了できませんでした。つながったら、もう一度サインインしてください。';
      case 'blocked': return 'ブラウザーがopenrouter.aiにつながらず、サインインを完了できませんでした。もう一度試すか、キーを手で入力してください。';
      case 'timeout': case 'busy': case 'rate': return 'OpenRouterの返事が遅すぎて、サインインを完了できませんでした。一分ほど待って、もう一度試してください。';
      default: return 'OpenRouterでサインインを完了できませんでした。渡されたコードが使用済みか、期限切れかもしれません。もう一度サインインするか、キーを手で入力してください。';
    }
  },
};
