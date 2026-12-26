/** Objects in Japanese: what each one truly is, which only the player is told, and what the village takes it for. */

export const OBJECTS: Readonly<Record<string, string>> = {
  umbrella: '折りたたみ傘', mirror: '手鏡', clock: '目覚まし時計', shoe: '左の靴', globe: 'スノードーム', duck: 'ゴムのあひる', glasses: '眼鏡', whistle: '審判の笛', lens: '虫眼鏡', musicbox: 'オルゴール',
  bear: 'テディベア', cards: 'トランプ', ball: 'ボウリングの球', gnome: '庭の小人の置物', teeth: '入れ歯', colander: '水切りざる', key: '家の鍵', cone: '工事用のコーン', compass: '方位磁石', cube: '立体パズル',
  photo: '額入りの結婚写真', sign: '一時停止の標識', suitcase: '鍵のかかったスーツケース', phone: '携帯電話', tape: '巻き尺', cushion: 'ブーブークッション', flower: '造花', plunger: 'ラバーカップ',
};

export interface Reading {
  /** What the village calls it. The finale looks for exactly these words in what was printed. */
  name: string;
  /** What it is taken for. "である" and "だと言った" follow it. */
  gloss: string;
  /** What nobody may do and what everybody must do, in the dictionary form, which `form` in words.ts bends. {それ} and {その} are the thing, and the paper may put its name there. */
  ban?: string; duty?: string;
  /** The feast, and what the village does at it, in the dictionary form: "年に一度、村は...". */
  feast?: { name: string; act: string };
}
/** By the keys of `src/engine/objects.ts`. */
export const READINGS: Readonly<Record<string, Readonly<Record<string, Reading>>>> = {
  umbrella: {
    wing: { name: '夜の翼', gloss: '持ち主の鳥がまだ取りに戻らない翼', duty: '家を出る前に空を見上げる', feast: { name: '翼びらき', act: '丘に立って両腕を広げる' } },
    house: { name: 'ちっぽけ屋敷', gloss: '床のない、一人用の家', duty: '下に立つ人に話しかける前に、{それ}を軽く叩く' },
    mouth: { name: '黒い大口', gloss: '持っている者に向かって閉じる口', ban: '屋根の下で{それ}を開く' },
    flower: { name: '雨降り花', gloss: '天気の悪いときにだけ開く花', feast: { name: '咲きぞめ', act: 'わざわざ雨の中へ出ていく' } },
  },
  mirror: {
    aunt: { name: '見守りのおば', gloss: '身内がのぞくと向こうからものぞく、亡くなったおば', duty: '朝飯の前に、名を呼んで{それ}に挨拶する', feast: { name: 'ご対面', act: '列を作って見てもらう' } },
    village: { name: '左利きの村', gloss: '左利きばかりが住む、うちとそっくりの村をのぞく窓', duty: 'こちらから先に手を振る', feast: { name: 'お隣の日', act: '何もかも左手でする' } },
    thief: { name: '顔取り', gloss: '人の顔を取り、左右をあべこべにして返すもの', ban: '{その}前であくびをする' },
    water: { name: '立ち水', gloss: 'こぼれない池のひときれ' },
  },
  clock: {
    heart: { name: 'やかまし心臓', gloss: '急いでいた誰かの心臓', duty: '{それ}が数えているあいだ、じっと立っている', feast: { name: '鼓動の夜', act: '朝まで机を指で叩く' } },
    elder: { name: 'ちび村おさ', gloss: '一度怒鳴ったら、あとは一日黙っている小さな村おさ', duty: '{それ}が怒鳴ったら口論をやめる' },
    counter: { name: '数え虫', gloss: '数えてはいるが、何を数えているのかは言わないもの', ban: '残りはいくつかと訊く' },
    cricket: { name: '丸こおろぎ', gloss: '脚が二本とも顔についているこおろぎ', feast: { name: 'こおろぎの朝', act: '早起きをして悔やむ' } },
  },
  shoe: {
    guest: { name: '片足のお客', gloss: 'どなたか偉い方の、今のところ着いた分', duty: '戸口で{その}隣を空けておく', feast: { name: 'もう片足の日', act: '泉まで片足で跳んでいく' } },
    boat: { name: '紐つき舟', gloss: '鼠くらいのものが乗る舟' },
    step: { name: '置き去りの一歩', gloss: '今も歩き続けている誰かの一歩', ban: '{それ}を人の家に向けて置く' },
    tongue: { name: '聞き上手', gloss: '全身が舌なのに、一度も口をはさまない生き物', duty: '悪い知らせは、まず{それ}に話す' },
  },
  globe: {
    winter: { name: '閉じこめた冬', gloss: '誰かが捕まえて蓋をした冬', duty: '{それ}をそっと下に置く', feast: { name: 'ひとゆすりの日', act: '{それ}を一度ゆすり、何が降ってくるかを待つ' } },
    held: { name: '手の上の村', gloss: '持っている者の側から見た、われわれの村', ban: '人の入っているものをゆする' },
    eye: { name: '天気魚', gloss: '雪を見たことのある魚の目玉', feast: { name: '目玉の日', act: '海が目をそらすまで海をにらむ' } },
    weather: { name: '小さな空模様', gloss: '今のところ中にしか効いたことのない、天気作りの道具' },
  },
  duck: {
    unsinkable: { name: '沈まずさま', gloss: '一度も沈んだことのない、たいへん小さな海の神', duty: '舟を出す前に{それ}を水に浮かべる', feast: { name: '浮かべの日', act: '{それ}を水に入れ、沈まなければ喝采する' } },
    smile: { name: '黄色い証人', gloss: '何か知っているのに、言わずにきゅうと鳴く鳥', ban: '水辺で笑う' },
    chick: { name: '気長なひよこ', gloss: '幸せだったので育つのをやめたひよこ', feast: { name: '孵る前の晩', act: 'じっと座って、そういう自分を誇りに思う' } },
    float: { name: 'ぷかり坊', gloss: '連れのほしい誰かがこしらえた、網の目印' },
  },
  glasses: {
    spare: { name: '替えの目', gloss: '目がくたびれたときに使う、もう一組の目' },
    stare: { name: 'むきだしのにらみ', gloss: '見ることのほかを全部はずした顔', ban: '{それ}を寝床に向けておく' },
    judge: { name: '賢い鼻', gloss: '下にある鼻を賢くするもの', duty: '意見を言うときは{それ}をかける', feast: { name: 'ご意見の日', act: '代わる代わる{それ}をかけて、しばらくのあいだ正しくなる' } },
    ponds: { name: '乾いた池', gloss: '草に火をつけることのある、脚のついた二つの池', feast: { name: '池の真昼', act: 'お日さまから煙管に火を一つもらって、拍手する' } },
  },
  whistle: {
    bird: { name: '鳥なしの声', gloss: '鳥が使い終わったあとに取っておいた、鳥の声', duty: '一人でいるときは{それ}に返事をする' },
    storm: { name: '嵐呼び', gloss: '嵐にわれわれの居場所を教えるもの', ban: '頼まれもしないものに息を吹きこむ' },
    judge: { name: '親指の裁き手', gloss: '意見を一つだけ持つ、親指ほどの裁き手', duty: '音がしたら立ち止まり、うしろめたい顔をする', feast: { name: 'ぴたりの日', act: 'その場で立ち止まり、なぜ止まったのかを言い争う' } },
    come: { name: 'おいでおいで', gloss: '山羊を呼ぶための、子どもにも効く手だて' },
  },
  lens: {
    thumb: { name: 'お日さまの親指', gloss: 'お日さまがじかに押してくる場所', duty: '何も焼かなくてよいときは{それ}に覆いをかけておく', feast: { name: '親指の真昼', act: '葉を一枚だけ焼く' } },
    large: { name: '蟻ふとらせ', gloss: '蟻を大きくする、早く止めなければならないもの', ban: '{それ}に蟻を見せる' },
    torch: { name: '冷たい松明', gloss: '日の光を食べさせてやる松明' },
    door: { name: '蟻の戸口', gloss: '小さすぎて使えない、蟻の国への戸口', feast: { name: '蟻の日', act: '腹ばいになって、蟻に礼をつくす' } },
  },
  musicbox: {
    choir: { name: '蓋の下の合唱', gloss: '歌を一つしか知らない、とても小さな人々の合唱', duty: '{それ}が歌い残す最後の音を、口ずさんで足す', feast: { name: '蓋の夜', act: '誰かがやめてくれと頼むまで、一つの歌を歌う' } },
    same: { name: 'また同じ歌', gloss: '何かを思い出そうとして、何度も何度もやり直している誰か', ban: '{それ}に合わせて口ずさむ' },
    sleep: { name: '寝かせ箱', gloss: '赤ん坊と、大人の一部を寝かせる箱' },
    bird: { name: '箱入り鳥', gloss: '箱が気に入って居ついた鳥', feast: { name: '一曲かぎり', act: '{それ}に合う、ただ一つの踊りを踊る' } },
  },
  bear: {
    child: { name: 'だんまりっ子', gloss: 'あんまり長くいい子にしていて、そのまま戻らなくなった子', duty: '{それ}におやすみを言う', feast: { name: '三つになる日', act: '{それ}の誕生日を祝い、毎年きまって三つにする' } },
    judge: { name: '詰め物の裁き手', gloss: '島でただ一人、嘘をついたことのない者', duty: '{それ}が机に置かれたら、正直に話す' },
    skin: { name: '中身ちがい', gloss: '何かの皮に、別の何かを詰めたもの', ban: '{それ}に背を向けて寝る' },
    guard: { name: '揺りかご番', gloss: '赤ん坊の布団を押さえておく重し' },
  },
  cards: {
    families: { name: 'ぺらぺら村', gloss: '何年も互いに口をきいていない四つの家族', duty: '四つの家族を一晩離しておく', feast: { name: '混ぜこぜの日', act: '我慢のならない相手の隣に座る' } },
    debts: { name: '貸し借り帳', gloss: '誰にも読めない字で書かれた、貸し借りの控え', duty: '借りるときは{それ}を一枚見せる' },
    halves: { name: '継ぎちがい', gloss: '半分に切られ、違う半分と継ぎ合わされた人々', ban: '伏せてあるものをめくる' },
    roofs: { name: '雨の日の村', gloss: '雨が降ったら家の中に建てる村', feast: { name: '長い息止め', act: '{それ}で塔を組み、そのあいだ息を止める' } },
  },
  ball: {
    moon: { name: '落とし月', gloss: '持っていた指の跡が残っている、落ちてきた月', duty: '月のない夜は{それ}に覆いをかける', feast: { name: '持ち上げの夜', act: '{それ}を去年より手のひら一つ高く持ち上げる' } },
    skull: { name: '三つ穴頭', gloss: '先の楽しみがほとんどなかった誰かの頭', ban: '自分で掘ったのでない穴に指を入れる' },
    door: { name: '戸決め石', gloss: '戸が開いているかどうかを決める石' },
    roller: { name: '下り好き', gloss: '行きたいところを自分で知っている石', feast: { name: '転がしの日', act: '丘の上で{それ}を放して、走る' } },
  },
  gnome: {
    founder: { name: '背の低いご先祖', gloss: '村を開いた人々の一人を、実物大で表したもの', duty: '畑へ行く道で{それ}に挨拶する', feast: { name: '小さな先祖の日', act: '敬意を表して膝で歩く' } },
    watcher: { name: '土のご近所', gloss: '人の庭をのぞいていて土にされた男', ban: '{それ}に背を向ける' },
    hand: { name: '飯いらずの作男', gloss: '食べるものをねだったことのない作男' },
    hat: { name: '赤帽子どの', gloss: '男が一人くっついている赤い帽子', feast: { name: '帽子の日', act: '頭に赤いものをのせ、水のない溝で釣りをする' } },
  },
  teeth: {
    smile: { name: '祖父の笑み', gloss: '先祖が家族に残していった笑顔', duty: '{それ}に笑い返す', feast: { name: '長い笑顔の日', act: '朝飯から、頬が痛くなるまで笑う' } },
    bite: { name: '最後のひとこと', gloss: '黙ろうとしなかった誰かの、残ったところ', ban: '{それ}に聞こえるところで、口に物を入れたまましゃべる' },
    edge: { name: 'ふち閉じ', gloss: 'パイの口を閉じる道具' },
    clap: { name: '桃色の拍手貝', gloss: '嬉しいと手を叩く、桃色の貝', feast: { name: '拍手の日', act: '{それ}にものを訊いて、拍手の数を数える' } },
  },
  colander: {
    stars: { name: '星の兜', gloss: 'かぶれるようにした夜空', duty: '{それ}をかぶっている人にお辞儀をする', feast: { name: '兜の下の灯り', act: '{その}下に灯りを入れて、星の名を間違えて呼ぶ' } },
    honest: { name: '正直な鉢', gloss: '自分の分でないものは取っておかない鉢' },
    eaten: { name: '食い破られ鉢', gloss: '何かが中から食い破って出ていった鉢', ban: '喪中の人に汁を出す' },
    rain: { name: '雨降らし鉢', gloss: '雨をほんの少しだけ降らせる鉢', feast: { name: '小さな雨の日', act: '一人ずつ{その}下に立ち、天気に文句を言う' } },
  },
  key: {
    hole: { name: '島の最後の歯', gloss: 'もとのところへ戻さなければならない、島の最後の歯', duty: '穴を見つけたら{それ}を差してみる', feast: { name: '穴の日', act: '島じゅうの穴に{それ}を差してみて、家に帰る' } },
    half: { name: '足りない片割れ', gloss: 'もう半分がこの島にない、何かの半分', ban: '中をのぞかずに穴をふさぐ' },
    spoon: { name: '耳さじ', gloss: '耳のための匙' },
    comb: { name: '出来の悪い櫛', gloss: '髪が三本しかない人のための櫛', feast: { name: '三本髪の日', act: '村でいちばん髪の薄い男の頭をとかす' } },
  },
  cone: {
    warning: { name: '用心じるし', gloss: '何に用心するのかを誰も知らない合図', ban: '{その}左側を通る' },
    hat: { name: '背高帽子', gloss: 'いずれ取りに来るはずの、偉い人の帽子', duty: '{それ}に向かって自分の帽子を脱ぐ', feast: { name: '帽子待ちの日', act: '夕飯まで浜で、持ち主が来るのを待つ' } },
    horn: { name: '怒鳴りらっぱ', gloss: '訊かれもしないことを人に知らせるらっぱ' },
    hill: { name: '橙の小山', gloss: '初めて登る人のための山', feast: { name: '楽々登り', act: '{それ}をまたいで、おめでとうと言われる' } },
  },
  compass: {
    homesick: { name: '里心の針', gloss: 'どこかを恋しがっているとげ', duty: '{それ}の指すほうへ足を向けて寝る', feast: { name: '傾きの日', act: '{それ}の指すほうへ身を傾け、島を出ることを考える' } },
    finger: { name: '名指しの指', gloss: 'いつも同じ家を指す指', ban: '{それ}の指す先に立つ' },
    boat: { name: '強情なとげ', gloss: '陸では役に立たず、言っても聞かないとげ' },
    shy: { name: '内気な矢', gloss: 'とうとう飛ぶ勇気の出なかった矢', feast: { name: '矢の日', act: '{それ}を励ます' } },
  },
  cube: {
    families: { name: '落ち着かぬ家', gloss: 'どうしても自分の家に納まらない六つの家族', duty: '{それ}を一度だけ回して隣へ渡す', feast: { name: 'ひとひねりの夜', act: '順に一度ずつ{それ}を回して、ますます悪くする' } },
    order: { name: 'ほどけもの', gloss: '誰かが触るまでは整っていたもの', ban: '自分で乱したのでないものを直す' },
    quiet: { name: '口ふさぎ', gloss: 'しゃべりすぎる者に持たせるもの' },
    fields: { name: 'ゆがみ絵図', gloss: '畑というものを話に聞いただけの者が描いた、畑の絵図', feast: { name: '屋根の下の畑祭り', act: 'どのます目が誰のものかで言い争う' } },
  },
  photo: {
    day: { name: '取っておいた一日', gloss: '誰かがどうにか取っておいた一日', duty: '{その}中の二人の幸せを祈る', feast: { name: 'いつもの婚礼', act: '二列に並び、息を殺して前を向く' } },
    waiting: { name: '長い待ちぼうけ', gloss: 'われわれの後ろにある何かを待っている十一人', ban: '大勢でじっと立つ' },
    witness: { name: '物言わぬ証人', gloss: 'どんな約束にも立ち会わせられる十一人の証人', duty: '約束は{その}前でする' },
    cousins: { name: 'いとこの板', gloss: 'どこか平らなところのいとこたち', feast: { name: 'いとこの夕飯', act: '小皿を十一枚並べ、残ったものを食べる' } },
  },
  sign: {
    sun: { name: '夕日の板', gloss: '空から下ろして棒の先につけた夕日', duty: '{その}前でいったん止まり、また歩きだす', feast: { name: '立ちん坊の日', act: '{その}前に立ち、左右を見て、家に帰る' } },
    order: { name: '赤い怒り顔', gloss: '歩き続ける者みなに腹を立てている顔', ban: '待たずに{その}前を通る' },
    table: { name: '一本脚の机', gloss: '脚が一本の、八人用の机' },
    leaf: { name: '鉄の葉', gloss: '務めをまじめに考えた木の、ただ一枚の葉', feast: { name: '落葉待ちの日', act: 'まだ散ったことのない{それ}が散るのを待つ' } },
  },
  suitcase: {
    house: { name: 'お留守の家', gloss: '今は出かけている、誰か小さな人の家', duty: '{それ}を叩いて声をかける', feast: { name: '戸叩きの夜', act: '{それ}を叩き、しばらく待って、満足して帰る' } },
    mouth: { name: '開かずのもの', gloss: '中を見た人たちが閉めたもの', ban: '{その}中身を訊く' },
    seat: { name: '取っ手つき腰掛け', gloss: 'これから発つ人のための腰掛け' },
    present: { name: '宛名なしの贈り物', gloss: '誰宛てかで話のまとまらない贈り物', feast: { name: 'まだまだの日', act: '{それ}をもう少しで開けそうになる' } },
  },
  phone: {
    night: { name: '夜のかけら', gloss: '手の大きさに切った夜', duty: '食事のあいだ、黙って{それ}をのぞきこむ', feast: { name: 'うつむきの日', act: '集まって座り、下を向いて、黙って過ごす' } },
    caller: { name: '返事待ち', gloss: '誰かを呼んで、返事をもらえなかったもの', ban: '日が暮れてから、訊かれたことに知らん顔をする' },
    pet: { name: 'ひんやり獣', gloss: '指一本でなでられるのが好きな生き物', duty: '寝る前に{それ}をなでる' },
    board: { name: '玉ねぎ板', gloss: '玉ねぎを一個切るのにたいへん向いた板' },
  },
  tape: {
    measurer: { name: '黄色い測り手', gloss: '何がどれだけ大きいかを知っている蛇', duty: '毎年の春、{それ}に測ってもらう', feast: { name: '長さの日', act: '背の順に寝転ぶ' } },
    snake: { name: '早帰りの蛇', gloss: '放したとたんに家へ帰る蛇', ban: '先に手を放す' },
    arm: { name: '公平な腕', gloss: '誰のものでも長さの変わらない腕', duty: '畑を分けるときは{それ}を使う' },
    tongue: { name: '黄色い舌', gloss: '蛙の残りを捜している舌', feast: { name: '舌の日', act: '舌を出して比べる' } },
  },
  cushion: {
    breath: { name: '取り置きの息', gloss: '袋に入れて取っておいた、誰かの最後の言葉', duty: 'ゆっくり腰を下ろす', feast: { name: '遺言の日', act: '頭を垂れて{それ}を聞く' } },
    insult: { name: '下からの声', gloss: '腰を下ろした者をどう思うか、口に出す声', ban: '村おさより先に座る' },
    answer: { name: '村おさの返事', gloss: '何を訊いても同じ答えをくれる相談役', feast: { name: 'ご相談の夜', act: '{それ}に難しいことを一つ訊き、答えに従う' } },
    chair: { name: '椅子の鈴', gloss: '誰がどこに座っているかを知るための鈴' },
  },
  flower: {
    stayed: { name: '散らない花', gloss: '死ぬのを免除された、ただ一輪の花', duty: '頼まれてはいないが、{それ}に水をやる', feast: { name: 'お目こぼしの日', act: '{それ}に、今年も来てくれた礼を言う' } },
    liar: { name: '嘘つき花', gloss: '何かについて嘘をついている花', ban: '人前で花のにおいを嗅ぐ' },
    sorry: { name: 'お詫びの花', gloss: '何度でも使えるお詫び', duty: '謝るときは{それ}を渡す', feast: { name: 'ごめんなさいの日', act: '何のお詫びか誰も思い出せなくなるまで、{それ}を順に回す' } },
    goats: { name: '山羊の食わぬ花', gloss: '山羊を飼う家に向いた花' },
  },
  plunger: {
    staff: { name: '役目の杖', gloss: '今はもう誰も務めていない役目の杖', duty: '{それ}が運びこまれたら立つ', feast: { name: 'お練りの日', act: '{それ}を担いで村を一周し、敬礼する' } },
    kiss: { name: '吸いつき口', gloss: '棒の先についた、離れたがらない口', ban: '{それ}を戸に押しつける' },
    puller: { name: '引き上げ棒', gloss: '穴に落ちたものを取り返す道具' },
    mushroom: { name: 'くっつき茸', gloss: '人になついて離れない茸', feast: { name: '茸引き', act: '{それ}を大石にくっつけ、二組に分かれて引く' } },
  },
};
/** The three uses the engine lists for each, in the dictionary form: "のに使う" and "のに都合がいい" follow. */
export const USES: Readonly<Record<string, readonly [string, string, string]>> = {
  umbrella: ['卵を運ぶ', '鶏に雨が当たらないようにする', '下に鰊を干す'], mirror: ['後ろの道を誰が来るか見る', 'カモメに日の光を投げつける', '顔が汚れていないか確かめる'], clock: ['漁師を起こす', '鼠をおどかす', '次に誰がしゃべる番かを決める'],
  shoe: ['麦をすくう', 'ひよこを育てる', '小舟の水をかい出す'], globe: ['雪のことを尋ねる', '風の日に布を押さえる', '赤ん坊を黙らせる'], duck: ['網の目印にする', '子どもを湯に入れておく', '池の深さを確かめる'], glasses: ['昼に火をおこす', 'とげを探す', '針に糸を通す'],
  whistle: ['山羊を呼ぶ', '霧の中で舟を捜す', '夕飯をおひらきにする'], lens: ['朝の火をつける', '虱を探す', '板の目を読む'], musicbox: ['赤ん坊を寝かしつける', '乳しぼりのあいだ山羊をじっとさせる', '客にもう遅いと知らせる'], bear: ['赤ん坊の布団を押さえる', 'すきま風をふさぐ', '食卓の席を取っておく'],
  cards: ['水汲みの番を決める', '貸し借りを覚えておく', '机の上に小さな家を建てる'], ball: ['戸を押さえる', '麦をつぶす', 'チーズの重しにする'], gnome: ['カラスをおどかす', '畑の終わりを示す', '木戸を閉めておく'], teeth: ['パイのふちを閉じる', '羊毛をすく', '木の実を割る'],
  colander: ['貽貝を洗う', '苗に水をやる', '凝乳の水を切る'], key: ['耳を掃除する', '蹄から小石を取る', '貽貝をこじ開ける'], cone: ['湾の向こうへ怒鳴る', '麦を袋に移す', '煙突に雨が入らないようにする'], compass: ['霧の中を帰る', '岸沿いのどちらを「上」と呼ぶかを決める', '新しい家の向きをそろえる'], cube: ['賢い子を黙らせる', '畑を選ぶ', '長い葬式をやり過ごす'],
  photo: ['取り決めに立ち会わせる', '火をあおぐ', '子どもに座り方を教える'], sign: ['上で魚をさばく', '豚小屋の戸にする', '上で平たいパンを焼く'], suitcase: ['腰を掛ける', '高い棚に手を届かせる', '平たい魚に重しをする'], phone: ['上で玉ねぎを一個切る', '小刀を研ぐ', '戸のがたつきを止める'],
  tape: ['畑を分ける', '魚を比べる', '誰の背が高いかを決める'], cushion: ['いい椅子に座ったのは誰かをつきとめる', '客を帰す', '寝床から猫を追い払う'], flower: ['山羊小屋を明るくする', '冬の墓に目印を立てる', 'お詫びに添える'], plunger: ['樽の底の漬物を取る', '甕の蓋を引き抜く', '染め汁をかき混ぜる'],
};
