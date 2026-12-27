# Japanese (ja)

**Finished.** Every line exists, as many as in English, slot by slot (`ev.exile` has one more). The page offers Japanese in its menu and saves. What follows is for whoever changes a line or adds one. The steps, the files and the
commands are in CLAUDE.md under "Translating a language". Decisions about Japanese go here, at the end, and not into DECISIONS.md. What a native reader should look at first is the last part.

The sample (village 910071, `--left cube.7`, issue 2, `--who 25`) sets the tone. Read it first:
`npm run paper -- --seed 910071 --left cube.7 --issue 2 --lang ja`.

## The rule above all others
Do not translate. Read the English line, close it, and write what a dry village editor would have written in Japanese. The fact in the line has to stay
(who, what, which hole), the joke may be another one. If a line still has the order of the English sentence, write it again.

## Glossary
| English | Japanese |
| --- | --- |
| the village, the island, the lane | 村、島、路地 |
| elder | 村おさ ; the office: 村おさの椅子 |
| the paper, issue, century | 新聞 (of itself: 本紙)、号、世紀 |
| the meeting, the meeting house | 寄り合い、寄り合い所 |
| the well, the pump | 井戸、水汲み場 (a spring that has a name is 泉) |
| the landing, the harbour | 船着き場、浜 |
| boat of the village, a large ship from elsewhere | 舟 (一艘)、船 (一隻) |
| family, house (kin) / house (building) | ～家、家の者 / 家 (一軒) |
| feud | 争い ; 口をきかない |
| quarrel, beating, killing, theft | 口論、殴り合い、殺し・人殺し、盗み |
| to banish | 追放する、追い出す |
| put to death | 死罪にする、死罪になる |
| law / taboo / habit | 掟 / 禁忌 (a food: ～断ち、a place: ～の立ち入り止め) / 決まり |
| feast | 祭り ; the day itself: ～の日 |
| faith, keeper of the faith, sermon | 教え、教えを守る人、説教 |
| famine (the event) / hunger (the state) | 飢饉 / 飢え |
| storm, sickness, landslide, bad harvest | 嵐、流行り病 (or its name)、崖崩れ、凶作 |
| harvest, field, strip of land | 穫り入れ、畑 (一枚)、細長い土地 |
| barley, bread, turnip, bean, herring, mussel | 麦、パン、蕪、豆、鰊、貽貝 |
| goat, hen, goose, gull, pig, whale | 山羊 (一頭)、鶏 (一羽)、鵞鳥、カモメ、豚、鯨 (一頭) |
| net, oar, sail, plough, hoe, spade | 網、櫂、帆、犂、鍬、鋤 |
| pot, bucket, basket, barrel, ladle, spoon | 鍋、桶、籠、樽、杓子、匙 |
| bench, stool, chair, shelf, hook | 長椅子、腰掛け、椅子、棚、釘 |
| coat, hat, shawl, boots, mitten | 上着、帽子、肩掛け、履物 or 草鞋 (no 靴 anywhere, 長靴 included)、手袋 |
| door, gate, fence, wall | 戸、木戸、垣根、塀 |
| fire, lamp, candle, soup, pie | 火、灯り、蝋燭、汁、パイ |
| grave, funeral, mourning, coffin | 墓、葬式、喪、棺 |
| knot records | 結び縄の帳簿 |
| year 195, winter of year 195 | 195年、195年の冬 |
| Corrections (last page) | 訂正 |
| visitor | 客 |
| leave (an object) | 置いていく、置いてくる |
| notice, doorstep, latch, shutter | 貼り紙、上がり段、掛け金、雨戸 |
| blanket, cover | 毛布、掛け物 |
| clothes | 服 (never 着物) |
| to lose somebody / something | 亡くす / 失くす |

What a village calls an object, its gloss, ban, duty and feast are in `src/lang/ja/objects.ts`. Use exactly these ideas: if the reading is 夜の翼, the text about it speaks of a wing. Do not use the name of any reading in a line where it is
not meant (最後のひとこと, 乾いた池), because the paper looks for these words.

## Names
- People, families, the village and the island are in katakana, by `kana.ts`. Every name comes out different, which a test tries on all of them. Never change
  the table for a nicer sound without running `npx vitest run tests/lang/ja`.
- `-ell` ends in ール (グレケール) and `-un` in ン (コウクン). A name that would be a Japanese word for oneself, for kin, a sweet or an insult gets a longer first vowel (`WORDS` in `kana.ts`).
- Given name first, then ・, then the family: ゼーン・レイーヌン. "the Second" is 二世 at the end. A byname stands in front: 早足のオロリア・レイーヌン. After the first time in a story the given name stands alone.
- A family is ～家. Places, sicknesses, heirlooms and food are translated in `names.ts`: a place is a Japanese name that says something (澄みの泉, カモメの船着き場), since a third sort of katakana beside people and families could not be told apart.
- What a village calls an object is short and has no quotation marks in the paper: ゆがみ絵図. It is always the same words, because the finale looks for them.

## Holes in the paper (`news/bank`)
A line is skipped when one of its holes has no value. That is how it is kept from saying something that is not so. So a hole may only be dropped if the line no longer rests on it.
- **Line n of a slot is line n of the English slot**, with the same facts. Order inside the line is free.
- A hole is the bare word. Particles stand in the line: `{a}が{place}で`.
- English pronoun holes (`{ahe}`, `{bhis}`, `{qhimself}`) are left out. No 彼, no 彼女. Leave the person out, use the name again, or 自分の, 当人, この人, 本人. `{a}` and `{b}` can be a whole family (レイーヌン家). If the English line has a pronoun hole for them it is only used for one person: keep that with `{?ahe}`,
  or write a line that is right for a house as well. No 本人 or この人 for `{a}` without `{?ahe}`.
- `{famA}`, `{afam}`, `{linkfam}`, `{figfam}` and their like are bare: write `{famA}家`. `{a}`, `{b}`, `{fig}` bring the 家 along if they are a family: never `{a}家`.
- **Words that are really conditions** print nothing. English `{shelf} {arm} {bundle} {stone} {flour} {coat} {cupboard} {nest} {basket} {bucket} {it} {home} {handy} {less} {two} {face} {loss} {inlaw} {carried} {stranger} {visit}` and every other hole whose value in English is only the word itself: write your own words, and put `{?shelf}` at
  the end of the line if it still speaks of a shelf (or of anything that is only right for a small thing). `{?it}` is needed whenever the line speaks of the thing as still being there.
- `{ahere}`, `{killerhere}` and so on are the same person as `{a}`, `{killer}`, but only while alive and on the island. Keep them wherever the line says something about today (今も, まだ).
- `{before}`, `{born}`, `{never}` (the speaker was not born yet) and `{wife} {husband} {children} {son}` (the speaker has one): if it only stands for its own word, write `{?wife}` and your own words.
- `{people}` is 九人, `{others}` ほか八人, `{deaths}` 三人, `{children}` 二人 (子が{children}). They bring the counter along. `{years}` 五年. Bare numbers (`{n}`, `{k}`, `{now}`, `{before}` in the census) are 三: **the counter has to follow** ({now}人, {k}羽).
- Ages (`{qage}`, `{dage}`) and years (`{year}`, `{oldyear}`) are figures without 歳 or 年.
- `{when}` is a time with everything it needs: 195年の冬, 去年の春, それから四年後, 翌年の冬, 同じ冬, その季節も終わらぬうちに. At the head of a clause with a comma: 「{when}、」. Never a particle after it.
- `{longago}` is 二百年ほど前 or 誰にも数えられないほど昔: `{longago}、` or `{longago}に` never both. `{longspan}` is 二百年 or 何百年も: no particle after it, best before a verb (`{longspan}続いた`).
- `{over}` is 借りのことで or 殴られたあとで: `{over}、`. `{origin}` is a clause that runs on, 船を岩で砕かれて: `{origin}、…上がった`.
- `{craft}` is a noun one can know, teach and lose: 網の結び方, 産婆の技, 覚え歌. {craft}を教える, {craft}を知っている. `{tool}` is the thing: 網, 犂. `{first}` follows the name and が. `{slur}` follows the elder's name and は or が: 食べ物を隠している (so 「…と言う」, 「…という」). `{omen}` is a noun, `{sign}` a sentence without its full stop.
- `{story}` is a clause in the past: レウェがロボルトを殺した. Then という, と言う, そうだ. `{deed}` is what somebody did, without them: ロボルトを殺した. It is preceded by {d}は or {d}が.
- `{act}` is a verb in the dictionary form: 海辺で口笛を吹く. It bends if the line asks: `{act:て}` 吹いて, `{act:ない}` 吹かない, `{act:た}` 吹いた, `{act:なければ}` 吹かなければ. So {act:て}はならない, {act:なければ}ならない, {act}こと. `{plainact}`, `{fullact}` and `{doit}` bend the same way.
- `{rule}` is a whole sentence without its full stop: 誰も…てはならない. After it 。or という, とある. `{custom}` is a name: 空席の夜, 盗人の掟, 海辺で口笛を吹かない決まり, 鯨の教え.
- `{crime}` 人殺し, 盗み: {crime}のかどで. `{how}` 霜, 日照り. `{blow}` 103年の飢饉. `{pest}` 鼠, 黴. `{use}` is a verb: {use}のに使う, {use}のにいい.
- `{name}` is the village's name for a thing, `{gloss}` a noun: それは{gloss}である. `{short}` is a noun as well.

## Holes in the finale (`finale/bank`)
As above, and: `{y}` and other years are figures without 年. `{gap}`, `{span}` are 三十年. `{true}`, `{the}` and `{it}` are 折りたたみ傘. `{errand}` is 水汲みの途中: {errand}に, {errand}で. `{passing}` stands before 人: 波打ち際を歩く人. `{died}` 嵐で死んだ.
`{cast}` 土に埋めた. `{trait}` 怖がり, 度胸がある. `{sort}` 教え, 祭り, 掟, 決まり. `{turned}` 殺しが捧げものになった. `{put}` 影がないこと. `{over}` {o}との仲 (である). `{lie}` 食べ物を隠している. A noun for a true event (`{cause}`, `{after}`, `{why}`) is 41年に誰それが盗んだ件 or 103年の飢饉.
Kinds of line, the same in every language: `true` lines may only say what the English one says, because they are checked against the engine.

## Traps in the grammar
- `{act}` has no subject of its own, but some acts bring one (「…人が」). So never 「誰もが{act}」 or 「{a}が{act}」 for a rule: 「{act}こと」, 「{act}決まり」, 「{act:ない}者はいない」.
- `{custom}` is a whole name. Nothing is hung on it: no 「{custom}の日」, since a feast may already end in の日.
- A standing stone is Xの立石. 「初め」 is the beginning, 「～しはじめる」 the verb.
- `join` in `words.ts` puts a 。 behind 」 when another sentence follows. Bank lines leave it out.
- Drowned is 溺れて死んだ in a report and 海と一緒になる nowhere but in marvels. A killing or an execution never has 死なされる, 死なせる.

## The eight voices
All of them are written in である／だ and the plain past, mottoes and prices too. です・ます is only for quotes of polite people, and for the page around the paper. What differs is the stance, the words and the length of a sentence.

| voice | how it sounds |
| --- | --- |
| plain | 隣の人が垣根ごしに話す調子。短く言い切る。{village}ありのまま新聞。 |
| pious | 静かに言い切る。「聞いたとおりに、お伝えする」。実在の宗教の言葉（アーメン、南無、神社、お経、神主）は使わない。 |
| fearful | 戸を閉めて書いた文。「たぶん、何でもない」。感嘆符は使わない。言いかけてやめる。 |
| legal | 寄り合い所の掲示。「～ものとする」「～の限りでない」「異議は認めない」。おかしさは細かさから出す。 |
| festive | 祭りの世話役の声。あたたかく、少し声が大きい。もう二杯目のことを考えている。 |
| mourning | 葬式の翌日の台所。椅子や上着のことだけを正確に言う。「永眠」「悲報」「ご冥福」は使わない。 |
| feuding | 公平だと言い張る新聞。ていねいな言葉ほど刺さる。「あちらのご家族」。 |
| hungry | 墨を惜しむ文。体言止め。何でも食べ物で量る。 |

Quotes: an old person is short and sure, a child asks or boasts, an elder half says it, the pious are calm, the frightened look round first. です・ます towards the paper for polite, young or careful people; plain forms for the rest. At most one of ね, よ, さ, な in a sentence.
わたし where a word for oneself is needed, うち for one's house. No わし, じゃ, のう, だべ, ～なのだ, ～かしら more than once in an issue.

## Style
- No space between sentences. Full-width marks, no Latin letters in the paper. A question ends in か and a full stop. ？ only where the tone would be lost.
- 「」 for speech, 『』 for an old headline and for the name of a paper. The comma is 、 and the full stop 。, and there is no 。 before 」.
- An age stands behind the name in full-width brackets with a figure: ゼーン・レイーヌン（46）は言う. In a notice of death 、72歳。
- Headlines: no full stop, short (best under 18 characters without the names). A comma after the person may take the place of the verb's particle: {a}、{ground}に石を立てる. Present tense or a noun at the end. Not every one of a slot the same way.
- It must be clear who did it: 殺した人 が, 殺された人 を. Never two が for two people in one clause where either could be the one who did it. After a long subject put a comma.
- Passive only where the one who did it is unknown or of no interest. No ～することができる, ～という事実, ～的, ～性, ～化, 一つの for "a", 多くの, いくつかの (more than rarely), ～によって, ～において outside the legal voice. No それは…だった。それは… twice running. そして and しかし rarely.
- No long clause before a noun with a second one inside it. Break the sentence.
- Vary the ends of sentences: past, present, a noun, ～という, ～そうだ, ～らしい. Not three た。 with the same verb in a row. である only now and then, for weight.
- 祖父母, 両親, 娘, 息子, 叔父・叔母 for uncles and aunts in general. 姉, 妹, 兄, 弟 only where the ages are known, otherwise きょうだい, 女きょうだい, 男きょうだい. いとこ.
- Kanji a secondary school pupil can read. 訊く for asking, 聞く for hearing. 言う, 皆, 誰, 何, 子ども, 一つ, ～していく, ～てくる, こと, とき, もの, ため, ところ, ほど in the way they stand here.
- Counters: 人, 歳, 頭 (山羊, 鯨, 豚), 匹 (犬, 猫, 魚, 蛙), 羽 (鶏, 鵞鳥, カモメ), 艘 (舟), 隻 (船), 軒 (家), 枚 (畑, 板, 皿, 葉, 布), 本 (木, 櫂, 指), 個 (卵, 石, 玉ねぎ), 脚 (椅子), 着 (上着), 足 (履物), 膳・杯 (飯, 汁), 晩, 度・回.
- Do not write 実は, 本当は, 実際には, 真相, 伝説, 作り話: the paper never hints at the truth and never doubts a story.
- Nothing modern in the village: no 分 or 時間 as a measure (汁が冷めるほどのあいだ, 半日), no メートル, 警察, 医者 (薬草のわかる人), 学校, 郵便. Eggs, fish and barley pay for things, not 円 or 銭. 金 only as a word for wealth.
- Nothing from the Japan of today or of old that would make the island a Japanese one: no 畳, 箸, 味噌, 着物, 神社, 寺, 侍, 殿様. 飯, 汁, 鍋, 草鞋, 縄 are fine.
- Modern names of the objects are in `tests/lang/ja/rules.ts`. Add to it. 傘, 鏡, 靴, 時計 (鐘 is fine), 眼鏡, 笛 (口笛 is fine), 熊, 笊 or ざる, 鍵 (錠 and かんぬき are fine), 小人, 電池, ゴム are among them, also in other stories.
- No face is built in. `page.css` names the reader's own fonts. There are no italics.

## Decisions
- 女きょうだい and 男きょうだい for sister and brother: the card does not say who is older.
- No first letter over three lines: stories begin with a year or a long name.
- "Lost Boot" is 片わらじ, one straw sandal. 靴 is what a village would call the shoe the player leaves, so no place may have it in its name.
- The name of a paper stands in 『』 wherever it is mentioned, and bare at its own head.
- A name that would be a modern word (ゴム, ザル) gets a longer vowel. キー and コーン as parts of longer names stay.
- `Sour` is 渋 (渋沼, 渋の湿地). 酸い looked like a mistake on the map.
- The road cone taken for a warning is 用心じるし. ご用心 alone read like a greeting in the middle of a sentence.
- Large letters are broken between phrases, not between any two characters: `pieces.ts`, with the browser's own word list, the names, and the words that list takes apart. Without the list a browser breaks as it likes.
  Mottoes, prices and notices are balanced and, in Chromium, broken between phrases as well.
- Fonts: the reader's own. Mincho for the text, Gothic for the feuding, festive and fearful papers, a schoolbook hand for the name of the pious one where the device has it. `lang="ja"` keeps the Japanese forms of the characters.
- An interview: people of sixty and more, an elder, and the proud, stern or wrathful (unless they are humble too) speak plainly. All others say です・ます. All say わたし. No old man's dialect: models reach for じゃ and のう by themselves, so the request forbids it.
- A pin on the map may touch the name of the next place if several stand at one spot. It is so in English too, and the drawing is shared, so it was left.

- The keeper of the faith gives the pious paper its name, 『守り人のひととき』, and the feuding one protests in its own: 『えこひいきなし』.
- `{short}` in `news/bank/objects` stacks what a thing looks like before one noun. Join the parts with て (「大きさのわりに重すぎて上に穴が三つある丸い石」), or each part hangs on to the nearest noun instead of the last one.
- English phrases that have to go, and came back most often: "the other sort", "neither one nor the other", "went without", "was remembered for", "the rest". Say who and what.
- The whole text was read line by line against the English by a second pair of eyes after it was finished, and what stumbled was written again.
- No name of a reading, a place or a feast begins with の, or it prints ののっぽ帽子. That is why the Tall Hat is 背高帽子 and Beacon Hill 狼煙の丘 in characters.
- A line of a bank never knows what stands before it. It names its own subject, and does not begin with それ, そこ, そのうち, しかも or 向こう unless its own slot always follows the same kind of line.

## For a native reader
None of this was read by a Japanese reader yet. Doubtful on purpose, in this order:
1. Jokes that rest on one word: 「食べずにいた。それから、いなくなった。」, 「もっとも、棒も一味なら、話は別である。」, 「最後の袋を開けた。中身はほとんど袋だった。」, 「口の数が増えすぎて、畑は返事に困っていた。」, 「村じゅうが同じ耳になった冬があったのである。」
2. Killings and deaths, where the tone is easily too light: 「あれは、人を殺した{f}に宛ててよこされたものである。宛て先は、あまりよく確かめなかったらしい。」, 「海は{b}を、生きたままこの島に上げた。残りは島がやった。」, 「人は一人も死ななかった。皿は大勢死んだ。」, 「どうしたって、ならないね。だからといって、遠慮はいらないよ」
3. Dry lines that may be too short to be understood: 「正義の話として語る。誰の正義かと訊くと、天気の話になる。」, 「静けさの寸法が、この村に合わなかった」
4. Names of papers: 『従前のとおり』, 『守り人のひととき』, 『えこひいきなし』.
5. The joint 「村をあげて{act}」, and how often これ opens a sentence in the stories about an object.
6. The page "How to play" (`intro` in `ui.ts`), which everybody reads first. Is it clear, and is this still funny: 書いているのは村の人たちですが、ほとんどはその場にいませんでした。
