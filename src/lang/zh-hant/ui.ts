/** Every word of the page around the paper, in Traditional Chinese. What each part is for is said in `src/lang/en/ui.ts`. */
import type { Failure, Trouble, Where, WrongAddress } from '../../connect/trouble.ts';
import type { Lie } from '../../island/shape.ts';
import type { End } from '../../talk/visits.ts';
import type { Ui } from '../language.ts';
import { OBJECTS } from './objects.ts';
import { count } from './words.ts';

const COAST = ['東', '東南', '南', '西南', '西', '西北', '北', '東北'];
const a = (kind: string): string => { const x = OBJECTS[kind]; return x ? `一${x[1]}${x[0]}` : '某樣東西'; };
/** On its own: "一個魔術方塊（清泉）". */
const left = (kind: string | null, place: string): string => (kind === null ? '什麼都沒有' : `${a(kind)}（${place}）`);

const TITLE = '千年之村';
/** What to set so that Ollama lets this page in. A page opened from a file has no address that could be allowed. */
const ollama = (origin: string): string => (/^(null$|file:)/.test(origin) ? '用檔案直接打開的網頁，Ollama 沒辦法放行。請從網址打開遊戲，或透過本機伺服器打開。' : /^https?:\/\/(localhost|127\.0\.0\.1)(:|$)/.test(origin)
  ? '從這臺電腦打開的網頁，Ollama 會直接放行。' : `啟動 Ollama 的時候，要把 OLLAMA_ORIGINS 設成 ${origin}。`);

export const ui: Ui = {
  page: {
    title: TITLE, how: '怎麼玩',
    description: '一座島上的村子，一千年，十份報紙。每過一百年，留下一樣我們這個世界的東西，看看村裡的人把它當成什麼。',
    skip: '跳到選擇的地方', wait: '報紙正在印。', centuries: '世紀', previous: '上一頁', next: '下一頁', sound: '聲音',
    noscript: '這份報紙是網頁自己寫出來的，所以需要 JavaScript。',
  },
  languages: { heading: '語言', unfinished: '這個語言還沒有做完，缺的地方都有標記。你在這裡做的事不會儲存。' },
  intro: {
    opening: '二十個人剛剛登上一座島。你會看著他們的村子過完一千年。',
    steps: [
      { title: '讀報紙', text: '村子每一百年印一份報紙。寫的都是村裡的人，事情發生的時候多半不在場。' },
      { title: '留下一樣東西', text: '每讀完一份報紙，你可以在島上留下一樣我們這個世界的普通東西。島上沒有人會知道那是什麼。' },
      { title: '看他們把它當成什麼', text: '下一份報紙要等一百年後才出。到那時候，他們也許已經找到它，也想好它是做什麼用的了。' },
    ],
    ending: '村子撐得下去的話，報紙一共有十份。最後還有一頁，不是在島上寫的。這裡沒有輸贏，人名也不用記。',
    saves: '遊戲會自動儲存在這個瀏覽器裡。', map: (island: string) => `${island}島的地圖。`, begin: '讀第一份報紙', back: '回到報紙',
  },
  turn: {
    lastPage: '最後一頁', century: (n: number, of: number) => `第${n}個世紀，共${of}個`,
    toYear: (year: number) => `：${year}年`, choose: '選擇', whatToLeave: '：要留下什麼', toCorrections: '：更正',
    finaleTitle: (village: string) => `更正：${village}`, issueTitle: (paper: string, year: number) => `${paper}，${year}年`, yearTitle: (year: number) => `${year}年`,
    lastPrinted: '最後一頁印好了。', yearPrinted: (year: number) => `${year}年的報紙印好了。`, soFar: (year: number) => `${year}年`,
  },
  notes: {
    misread: '這個網址有一部分讀不出來。這可能不是別人傳給你的那個村子，也可能不是那一期報紙。',
    mended: '你的村子清單壞了。已經根據村子本身重新做了一份。',
    otherEdition: '這個網址是用另一個版本的遊戲做的。村子是同一個，但它經歷的歷史，會跟別人傳給你的不一樣。',
    notSaved: '這個村子沒有儲存。', byLink: '這個村子是從連結打開的，沒有儲存。',
    blocked: '這個瀏覽器不讓遊戲儲存任何東西。你還是可以照玩。這一頁的網址裡有整局遊戲，想再回來的話，請把網址留著。',
    offer: (why: string, own: string | null) => `${why}${own ? `你自己的村子${own}還在原來的地方。` : ''}只要你在島上留下一樣東西，或是現在就決定留著，它就會儲存起來。`,
    keepIt: '留著', backTo: (village: string) => `回到${village}`,
    otherLife: (village: string) => `這是${village}的另一種過法，沒有儲存。`,
    earlier: (village: string, printed: boolean) => `${village}是用比較舊的版本印的。${printed ? '已經印好的都可以在這裡讀，但歷史沒辦法接下去。' : '它一份報紙都還沒印完，歷史也沒辦法接下去。'}同一座島可以在這個版本裡重新建村，過出另一段歷史。`,
    foundAgain: '重新建村',
    later: (village: string) => `${village}是用比較新的版本儲存的，這個版本讀不出來。它還在原處，沒有動過。`,
    unreadable: '有一個儲存的村子壞了，讀不出來。剩下的部分太少，沒辦法重印。',
    damaged: (village: string, whole: boolean) => `${village}的存檔壞了，打不開。${whole ? '你在那裡留下過什麼，還查得到，所以報紙正在從頭重印。歷史一樣，字句可能不同。' : '剩下的部分太少，沒辦法重印。'}`,
    keepCopy: '留下新印的', throwDamaged: '丟掉壞掉的', copyNotSaved: (village: string) => `${village}新印的這一份還沒有儲存。`, anotherNotSaved: '這是另一個村子，沒有儲存。',
    copied: (village: string) => `${village}在另一個分頁裡也玩過了。這一份現在獨立出來，兩邊都不會弄丟。`,
    full: (village: string) => `這個瀏覽器沒有空間了，所以${village}最新的報紙沒有儲存。請從下面丟掉一個村子，空出位置，或是把這一頁的網址留著，裡面有整局遊戲。`, tryAgain: '再試一次',
    thrownOut: (village: string) => `你把${village}丟掉了。這裡還讀得到，但不會再儲存。`, thrownElsewhere: (village: string) => `${village}在另一個分頁裡丟掉了。這裡還讀得到，但不會再儲存。`,
    stuck: (village: string) => `推算${village}的歷史時出了問題，沒辦法從這裡接下去。已經印好的都還在。重新載入這一頁，或是換一樣東西留下，也許有用。`,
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
  shelf: {
    title: '你的村子', kept: '它們只存在這個瀏覽器裡，別的地方都沒有。', empty: '這裡還沒有東西。', blocked: '這個瀏覽器不讓遊戲留下任何東西。這一頁的網址裡有整局遊戲，請把網址留著。',
    begin: '再建一個村子', unnamed: (seed: number) => `第${seed}號村子`, unreadable: '讀不出來的村子',
    line: (e: { seed: number; year: number; of: number; done: boolean; begun: number | null; other: boolean; language: string | null; which: string; here: boolean }) =>
      `，第${e.seed}號村子。${e.done ? '已經玩到最後' : e.year === 0 ? '一份報紙都還沒印' : `到了${e.year}年，共${e.of}年`}${e.begun === null ? '' : `，${new Date(e.begun).toLocaleDateString('zh-TW', { day: 'numeric', month: 'long', year: 'numeric' })}開始`}${e.other ? '，用另一個版本印的' : ''}${e.language === null ? '' : `，語言是${e.language}`}${e.which && `，${e.which}`}。${e.here ? '這一頁就是它。' : ''}`,
    broken: (here: boolean) => `。存檔壞了。${here ? '這一頁就是它。' : ''}`,
    apart: (what: readonly { year: number; left: { kind: string; place: string | null } | null | 'unread' }[]) => `${what.map(({ year, left: x }) =>
      (x === 'unread' ? `還沒過${year}年` : x ? `${year}年${x.place === null ? '' : `在${x.place}`}留下${a(x.kind)}` : `${year}年什麼都沒留`)).join('、')}的那一個`,
    open: '打開', copy: '複製網址', throwOut: '丟掉', sure: (village: string) => `真的要丟掉${village}嗎？丟了就沒有了。`, yes: '丟掉', no: '留著',
    named: (what: 'open' | 'copy' | 'throwOut', village: string, which: string, tongue: string) => `${{ open: `打開${village}`, copy: `複製${village}的網址`, throwOut: `丟掉${village}` }[what]}${which && `，${which}`}${tongue && `，${tongue}`}`,
    addressOf: (village: string) => `${village}的網址`, copied: '網址已經複製了，裡面有整局遊戲。', here: '網址在這裡，請自行複製：',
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
    question: (first: string) => `你想問${first}什麼`, send: '問', left: (n: number, model: string, host: string) => `你還可以問${count(n)}個問題。回答是 ${host} 的 ${model} 編出來的，不屬於村子的歷史。`,
    first: '請先寫下問題。', notCounted: '你在得到回答之前就停止了。這一題沒有算進去，不過服務商還是可能收費。',
  },
  connection: {
    connected: (host: string) => `已連到 ${host}`, connect: '連接語言模型', before: '開始之前：',
    where: (host: string) => `你的問題會從這個瀏覽器直接送到 ${host}。一起送去的，還有這位村民知道的事：姓名、年紀、個性、家人、願望、過節、會講的故事，還有村子的現況。服務商可能會保留收到的內容，所以請不要寫私人的事。`,
    freeHere: '用自己電腦上的模型，回答不用付費。', cost: (cheap: boolean, dollars: number) => `每一個回答都由你付費給服務商。${cheap ? '通常遠遠不到一美分，不過花的是你的錢，' : '費用多少，要看是哪個模型。'}請替金鑰設一個低的用量上限，例如${dollars}美元。`,
    keySent: '金鑰只會送到那個網址，不會送到別的地方。遊戲沒有伺服器，從頭到尾都看不到它。', agree: (host: string) => `我讀過了，我的問題可以送到 ${host}。`, tick: '請先勾選方框，表示你已經知道問題會送到哪裡。',
    signIn: '用 OpenRouter 登入', signInNote: (dollars: number, days: number, label: string) => `你會暫時離開這一頁，之後再回來。遊戲會向 OpenRouter 要一把金鑰，上限${dollars}美元，${days}天後失效。請在那邊確認寫的是這樣。在你的帳號裡，這把金鑰叫做「${label}」。`,
    label: TITLE,
    noSignIn: '要登入，必須從遊戲的 https 網址打開。在這裡可以自己輸入金鑰。', cannotSignIn: '這個瀏覽器不替網頁留任何東西，所以沒辦法登入。請自己輸入金鑰。',
    refused: '登入沒有完成，也沒有留下金鑰。你可以再試一次，或自己輸入金鑰。', finishing: '正在完成 OpenRouter 的登入。', signedIn: '你已經用 OpenRouter 登入了。',
    remember: '在這臺裝置上記住', key: (host: string | null) => (host === null ? '或者自己輸入 OpenRouter 的金鑰' : `${host} 的金鑰（如果它需要）`), notAKey: '這看起來不像金鑰。金鑰是一整串字，中間沒有空格。', noKey: '請先輸入金鑰。',
    saveFirst: '你改了「進階設定」裡的網址。請先儲存，金鑰才會送到對的地方。',
    keyKept: (host: string, device: boolean, needsModel: boolean) => `${host} 的金鑰會${device ? '留在這臺裝置上，直到你要它忘記' : '保留到你關掉這個分頁為止'}。${needsModel ? '現在請輸入那裡有的模型名稱，然後儲存。' : ''}`,
    aKeyIsKept: (host: string, device: boolean) => `${host} 的金鑰${device ? '留在這臺裝置上，直到你要它忘記' : '會保留到你關掉這個分頁為止'}。`, notRemembered: '沒有勾選記住的話，關掉這個分頁，金鑰就不見了。只有你一個人在用的裝置，才適合記住。',
    forgotten: '這裡已經忘記金鑰了。要讓它在哪裡都不能用，請到服務商那邊也刪掉。', forget: '忘記金鑰', use: '使用這把金鑰',
    advanced: '進階設定', any: '任何提供 /chat/completions 並與 OpenAI 相容的服務都可以。', base: '服務的網址', model: '模型',
    ollama: (origin: string) => `如果用這臺電腦上的 Ollama，網址是 http://localhost:11434/v1，模型是你已經下載的其中一個，不需要金鑰。${ollama(origin)}`, save: '儲存', toDefault: '改回 OpenRouter',
    saved: (o: { moved: string | null; forgotten: boolean; needsModel: boolean }) => `${o.moved === null ? '已儲存。' : `問題現在會送到 ${o.moved}。${o.forgotten ? '舊網址的金鑰已經忘記了。' : ''}請把上面的說明再讀一次，然後勾選方框。`}${o.needsModel ? '現在請輸入那裡有的模型名稱。' : ''}`,
    otherTab: (host: string) => `另一個分頁改了問題要送去的地方，現在是 ${host}。`,
  },

  wrongAddress: (w: WrongAddress) => ({
    incomplete: '這個網址不完整。它應該像 https://example.com/v1 或 http://localhost:11434/v1 這樣。',
    insecure: '網址必須以 https:// 開頭。只有這臺電腦上的伺服器可以用 http://，也就是 http://localhost 或 http://127.0.0.1。',
    extra: '請拿掉帳號、密碼，還有問號後面的全部內容。金鑰有自己的欄位。',
  })[w],
  /** What the provider said is in its own language, and is quoted. */
  trouble: (f: Failure, w: Where): string => {
    const { host, own } = w, said = f.detail ? `對方說：「${f.detail}${/[.!?\u2026。！？]$/.test(f.detail) ? '' : '。'}」` : '';
    const texts: Record<Trouble, () => string> = {
      key: () => (w.hasKey ? `${host} 不接受這把金鑰。可能打錯了，或已經失效。請在下面忘記它，再重新連接。` : `${host} 需要金鑰，但還沒有輸入。`),
      credit: () => `${host} 的額度用完了，或是金鑰到了用量上限。${own ? '你可以到 openrouter.ai 的帳號裡加值，或提高上限。' : '是哪一種，在你那邊的帳號裡看得到。'}${said}`,
      rate: () => `${host} 現在收到太多問題了，可能是你問的，也可能是大家問的。請等一分鐘再問。${said}`,
      model: () => `${host} 沒有聽過「${w.model}」這個模型。請到「進階設定」檢查模型名稱${own ? '' : '和網址'}。${own ? '名稱列在 openrouter.ai/models。' : '網址通常以 /v1 結尾。'}${said}`,
      blocked: () => `瀏覽器連不上 ${host}。${w.local ? `伺服器可能沒有在執行，也可能不讓這個網頁連線。${ollama(w.origin)}如果用 LM Studio，請打開「Enable CORS」。有些瀏覽器會先詢問，或直接拒絕讓網頁跟這臺電腦連線。` : '網址可能不對，伺服器可能停了，也可能不讓網頁連線。廣告攔截器也會造成這種情況。'}`,
      offline: () => '你現在離線。上面的村民介紹不需要連線，遊戲的其他部分也不需要。',
      timeout: () => `${host} 太久沒有回應，所以這個問題取消了。${w.local ? '自己電腦上的模型可能很慢，第一次最慢。換小一點的模型也許比較好。' : '你可以再問一次。'}`,
      busy: () => (w.local ? `你電腦上的伺服器沒辦法回答。${said || '模型可能還在載入。'}你可以再問一次，或換小一點的模型。` : `${host} 自己出了狀況。請晚一點再試。${said}`),
      refused: () => `${host} 不肯回答這一題。${said || '可能是問題的關係，也可能是這把金鑰不能用這個模型。'}`,
      stream: () => `${host} 沒辦法把回答一段一段送過來。這點已經記下了。請再問一次，回答會一次全部出現。`,
      empty: () => `${host} 送來的回答是空的。有些模型光是在心裡想，就把長度用完了。換一個模型也許比較好。`,
      garbled: () => `${host} 送來的內容讀不出來。這個網址可能不是給 chat completions 用的。`,
      other: () => `${host} 沒有收下這個問題。${said}`,
    };
    return texts[f.kind]();
  },
  signInTrouble: (f: Failure): string => {
    switch (f.kind) {
      case 'offline': return '你現在離線，所以登入沒有完成。連上線以後，請再登入一次。';
      case 'blocked': return '瀏覽器連不上 openrouter.ai，登入沒有完成。請再試一次，或自己輸入金鑰。';
      case 'timeout': case 'busy': case 'rate': return 'OpenRouter 太久沒有完成登入。請過一分鐘再試。';
      default: return 'OpenRouter 沒有完成登入。它給的代碼可能用過了，或已經過期。請再登入一次，或自己輸入金鑰。';
    }
  },
};
