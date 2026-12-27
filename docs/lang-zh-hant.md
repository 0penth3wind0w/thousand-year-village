# Traditional Chinese for Taiwan (zh-Hant)

**Finished.** Every line exists, as many as in English, slot by slot, the page offers it, and it saves. What follows is for whoever
changes or adds a line. What a native reader should look at first is at the end.

For whoever writes the Chinese game. The steps, the files and the commands are in CLAUDE.md under "Translating a language". Decisions about
Chinese go here, at the end, and not into DECISIONS.md, because three languages were written at the same time.

The sample (village 910071, `--left cube.7`, issue 2, `--who 25`) sets the tone. Read it first:
`npm run paper -- --seed 910071 --left cube.7 --issue 2 --lang zh-hant`.

## The rule above all others
Do not translate. Read the English line, close it, and write what a dry village editor in Taiwan would have written. The fact in the line has to stay
(who, what, which hole), the joke may be another one. If a line needs three 的 or a 被, write it again.

A joke works in Chinese when it is short, comes last, and is said with a straight face. Cut the explanation. Where English leans on a word with two
meanings, find another joke about the same thing, and one that claims nothing the English does not.

## Glossary
| English | Chinese |
| --- | --- |
| the village, the island, the lane | 村子、島、巷子 |
| elder | 頭人 ; the office: 頭人的椅子 |
| the paper, issue, century | 報紙 (of itself: 本報)、期、世紀 |
| neighbor, stranger, guest | 鄰居、陌生人、客人 |
| the founders, ancestor | 最早那批人、祖先 |
| feud | 結仇、不再跟對方說話 |
| feast | 節 ; of somebody: 瑞魏‧哲爾南節 |
| rule, law, taboo | 規矩 (all three, in the paper) ; 禁忌 only where something is dreaded |
| faith of the whale, believers, keeper of the faith | 鯨魚信仰、信的人、守信仰的人 |
| famine, storm, sickness, failed harvest, landslide, boat lost | 飢荒、風暴、疫病、歉收、山崩、船難 |
| year 195, winter of year 195 | 195年、195年冬天 |
| knot records, stone fish-traps, ditches, terraces | 結繩記事、石滬、水圳、梯田 |
| standing stone, boundary stone | 立石、界石 |
| married | 成親 ; the wedding: 喜事、婚禮 ; in-laws: 親家 |
| mother-in-law | 婆婆 or 岳母 only if the line knows which, otherwise 親家 |
| grandmother, grandfather | 祖母、祖父 in reports; 阿嬤、阿公 in quotes |
| meeting, storehouse, hearth, boat shed | 村裡開會、糧倉、爐火（火邊）、船屋 |
| well, spring, bench, fence, gate, shed | 井、泉水、長凳、籬笆、柵門、棚子 |
| hen, goat, gull, dog, ox, goose | 母雞、山羊、海鷗、狗、牛、鵝 |
| turnip, barley, beans, onion, grain, flour | 蕪菁、大麥、豆子、洋蔥、穀子、麵粉 |
| stew, soup, porridge, bread, pie, cheese, beer | 燉菜、湯、粥、麵包、餡餅、乳酪、麥酒 |
| herring, mussels, eel, crab, seaweed | 鯡魚、淡菜、鰻魚、螃蟹、海藻 |
| pot, bucket, basket, barrel, ladle, spoon | 鍋子、水桶、籃子、桶子、杓子、湯匙 |
| net, oar, sail, plough, hoe, spade | 漁網、槳、帆、犁、鋤頭、鏟子 |
| coat, hat, shawl, boots, mitten | 外套、帽子、披肩、靴子、手套 |
| grave, funeral, mourning | 墳、喪禮、服喪 |
| Corrections (last page) | 更正 |
| visitor | 客人 |
| leave (an object) | 留下 |

What a village calls an object, its gloss, ban, duty and feast are in `src/lang/zh-hant/objects.ts`. Use exactly these ideas: if the reading is 黑夜翅膀, the text about it speaks of a wing. Do not use
the name of any reading in a line where it is not meant (亂掉的東西, 紅臉, 小天氣), because the paper looks for these words.

## Names
- People, families, the village and the island are written by sound with `hanzi.ts`: one syllable is one character, also for ai, ei and ou, so most names have two or three. Every name comes out different, which a test
  tries on all of them. Never change the table for a nicer sound without running `npx vitest run tests/lang/zh-hant`.
- Women's names end in 娜, 菈, 麗, 亞 and the like, since the engine lets only them end in a vowel. Families often begin with a real surname (翟, 薛, 魏, 羅).
- Given name first, then ‧ (U+2027, and no other dot), then the family: 澤爾恩‧芮爾農. "the Second" is 二世 at the end. A byname stands in front: 快腳歐羅麗亞‧芮爾農.
- After the first time a story uses the given name alone: 歐羅麗亞.
- A family is ～家. Places, sicknesses, heirlooms and food are translated in `names.ts`.
- What a village calls an object is short and has no quotation marks in the paper: 歪田圖. It is always the same words, because the finale looks for them.

## Holes in the paper (`news/bank`)
A line is skipped when one of its holes has no value. That is how it is kept from saying something that is not so. So a hole may only be dropped if the line no longer rests on it.
- **Line n of a slot is line n of the English slot**, with the same facts. Order inside the line is free.
- A hole is the bare word. English pronoun holes (`{ahe}`, `{bhis}`, `{qhimself}`) become `{他 a}`, `{他 b}`, `{他 q}`: 他 or 她. **Leave them out wherever Chinese does without**, which is nearly always. An animal is 牠, a thing 它, a god or the whale of the faith 祂.
  `{他 a}` has no value when `a` is a whole family, and then the line is skipped. `{a}` and `{b}` can be 芮爾農家: a line without 他 has to be right for a house as well as for one person, so no 這個人.
- `{famA}`, `{afam}`, `{linkfam}`, `{figfam}` and their like are bare: write `{famA}家`. `{a}`, `{b}`, `{fig}` bring the 家 along if they are a family.
- **Words that are really conditions** print nothing in Chinese. English `{shelf} {arm} {bundle} {stone} {flour} {coat} {cupboard} {nest} {basket} {bucket} {it} {home} {handy} {less} {two} {face} {loss} {inlaw} {carried} {stranger} {visit}` and every other hole whose value in English is only the word itself:
  write your own words, and put `{?shelf}` at the end of the line if it still speaks of a shelf (or of anything that is only right for a small thing). `{?it}` is needed whenever the line speaks of the thing as still being there.
- `{ahere}`, `{killerhere}` and so on are the same person as `{a}`, `{killer}`, but only while alive and on the island. Keep them wherever the line says something about today.
- `{before}`, `{born}`, `{never}` (the speaker was not born yet) and `{wife} {husband} {children} {son}` (the speaker has one): look at the English line. If it only stands for its own word, write `{?wife}` and your own words.
- `{people}` is 九個人, `{others}` 另外八個人, `{years}` 五年 or, in `events.ts`, only the number: 五. `{children}` 兩個孩子, `{deaths}` 三條人命. They bring the measure word along. `{n}`, `{k}` and other bare numbers are 兩 for two, so **a measure word or 年 has to follow them**.
- Ages (`{qage}`, `{dage}`, `{bage}`) and years (`{year}`, `{oldyear}`) are figures: `{qage}歲的{q}`. `{year}` is only 195: write 年.
- `{when}` is a time with everything it needs: 195年冬天, 去年春天, 四年後, 隔年冬天, 同一個冬天, 那一季還沒過完. Best at the head of a clause with a comma: `{when}，`. Never 在 before it, never 的 after it.
- `{longago}` is 大約兩百年前 or 久到沒有人數得清以前, also best with a comma after it. `{longspan}` is 兩百年.
- `{place}`, `{sea}`, `{land}`, `{ground}` are names: 清泉, 海鷗渡頭. Say 在{place}, 到{place}. Do not add another 泉 or 灣.
- `{over}` is 為了一筆債 or 挨了一頓打以後: it opens a clause and has a comma after it.
- `{craft}` is something one does: 結網, 養山羊, 把水煮開. 會{craft}, {craft}的本事, 教人{craft}. Never 一個{craft}. `{tool}` is the thing: 網子, 犁. `{first}` follows the name: {a}{first} is 某某織出一張圍得住整群魚的網.
- `{origin}` is a clause of its own, 船在礁石上撞散了: put it between commas. `{slur}` follows the elder's name: 偷藏糧食. `{omen}` is a noun: 拖著尾巴的星星. `{sign}` is a sentence without its full stop. `{deed}` is what somebody did, and follows their name.
- `{story}` is a clause: 瑞魏殺了羅柏爾特. `{act}` follows 不可以, 人人都要 or 全村: 打了噴嚏不說對不起. `{rule}` is a whole sentence without its full stop. `{custom}` is a name: 空位之夜, 開門的規矩, 不可以在海邊吹口哨的規矩.
- `{crime}` is 殺人, 偷竊: 以{crime}的罪名. `{how}` is a noun: 霜害, 乾旱. `{blow}` too: 疫病, 風暴. `{pest}` is 老鼠 or 發霉. `{use}` follows 拿它來: 裝蛋, 擋門.
- `{name}` is the village's name for a thing, `{gloss}` what it is: 那是{gloss}. `{short}` is a description that follows 那是 as well.

## Holes in the finale (`finale/bank`)
As above, and: `{y}` and other years are figures without 年. `{gap}`, `{span}`, `{over}` are 三十年 (with 年). `{true}` is 一把摺疊傘, `{the}` and `{it}` 那把摺疊傘, `{list}` several of them. `{errand}` is 打水, 洗衣服: 去, 在 or 的時候 stand in the line.
`{passing}` is 沿著潮線走: 來{passing}的人. `{died}` is 死在風暴裡, 餓死, 死於灰咳. `{cast}` is 把它埋了. `{trait}` is 膽小, 好奇. `{sort}` is 信仰, 節日 or 規矩. `{turned}`, `{put}`: see `legends.ts`. A noun for a true event (`{cause}`, `{after}`, `{why}`) is 41年某人偷東西的事 or 103年的飢荒.
Kinds of line, the same in every language: `true` lines may only say what the English one says, because they are checked against the engine.

## The eight voices
| voice | how it sounds |
| --- | --- |
| plain | 隔壁鄰居靠在籬笆上講的話。句子短，有話直說。{village}直話報。 |
| pious | 平靜而篤定。「別人告訴我們，我們告訴你」。不用真實宗教的詞（阿門、菩薩、廟）。 |
| fearful | 關著門寫的。「大概沒什麼。」句子常常只有一半。不用驚嘆號。 |
| legal | 公告欄。「特此公告」「逾期不候」一期最多一次。好笑的是它的仔細。 |
| festive | 辦桌的總鋪師。熱情，聲音有點大，已經在想下一盤。 |
| mourning | 告別式隔天的廚房。只把椅子、外套這些小東西說清楚。不用「駕鶴西歸」這類套話。 |
| feuding | 堅稱自己公正的報紙。越客氣越傷人：「我們那幾位好鄰居」。 |
| hungry | 省墨水的人寫的。常省主詞，什麼都用食物來量。 |

## Style
- Words of Taiwan: 影片 not 視頻, 品質 not 質量, 馬鈴薯 not 土豆, 禮拜, 早上, 晚飯. Characters by the standard of Taiwan: 裡, 著, 為, 麼, 群, 床, 線, 溼, 占, 啟, 臺灣 in the request to a model.
- A little spoken Taiwan is welcome in quotes (欸、啦、咧 at most once in a while, 阿嬤, 講不聽, 沒差, 歹勢 only once in the whole game). Never so much that it needs a glossary.
- Full-width marks everywhere, no spaces, no Latin letters in the paper. 「」 for speech, 『』 for an old headline and for a quotation inside a quotation, 《》 for the name of a paper in the page's own texts. No —— and no ……, except an ellipsis in the fearful voice now and then.
- Speech: `「…。」{qage}歲的{q}說。` or `{qage}歲的{q}說：「…。」` Vary it. A full stop stands inside the 」 and the sentence goes on after it.
- Headlines have no full stop, are short (best under 16 characters without the names), and may use ： or ，.
- 你 for the reader, never 您.
- An age stands in front: 46歲的澤爾恩‧芮爾農.
- 被 only for real harm. No ～地 after every verb, no ～性, no ～化, no 進行, no 對於, no 關於 at the start of a sentence more than rarely, no 一個 or 一種 where nothing is counted, no 們 except 我們, 你們, 他們, 她們.
- No long clause before a noun: 那個在風暴裡丟了船的人 is the limit. Break the sentence.
- Measure words: 一隻母雞, 一頭鯨魚, 一條魚, 一艘船 (large) and 一條船 (a boat of the village), 一口鍋子, 一塊田, 一場飢荒, 一件外套, 一頂帽子, 一位客人, 一戶人家, 一門親事, 一座島.
- Do not write 其實, 事實上, 真相, 傳說, 據說是真的, 虛構: the paper never hints at the truth and never doubts a story. (據說 and 聽說 are fine.)
- Nothing modern in the village: no 分鐘 or 小時 (一會兒, 喝一碗湯的工夫, 半天), no 公尺, no 百分之, no 警察, no 醫生 (懂藥草的人), no 學校, no 錢 in coins (蛋, 魚 and 糧食 pay for things).
- Modern names of the objects are in `tests/lang/zh-hant/rules.ts`. Add to it. 鏡, 傘, 鞋 (靴子 is fine), 鴨, 熊, 濾, 篩, 鑰匙, 哨子, 放大, 矮人, 拼圖, 方塊 (方格 is fine), 塑膠, 橡膠 are among them, also in other stories.
- Noto Serif TC is built in, cut to the characters of the page (`cut-fonts.ts`), so a new character in a text needs nothing. 黑體 is only for the feuding paper (name and headlines) and the name of the fearful one, and it is the reader's own, like 楷體. There are no italics.

## Decisions
- 祖母 and 祖父 for all grandparents: the card does not say on which side.
- 姊妹 and 兄弟 for one sister or brother: the card does not say who is older.
- No first letter over three lines: stories begin with a year or a long name.
- **One syllable, one character, also for ai, ei and ou.** The first rule wrote every letter that is a sound: 雷伊爾努恩, 索娜瑟‧澤伊爾能. An issue with six such people could not be followed. Now they are 芮爾農 and 索納賽‧哲爾南. For that the table has nine
  characters for a consonant instead of six. The r before a last n is silent except in a name of one syllable (哈澤恩, but 澤爾恩).
- **No character that is also a word at the edge of a name.** 札喬可說 could be read as "but says", 澤伊爾能節 as "can". 可, 能, 肯, 曾, 和, 孫, 湯 and 春 are gone from the table. So are combinations that mean something else in Taiwan: 阿拉, 阿達, 歐巴, 達賴.
- **A name of one syllable gets two characters** (林恩, not 林), since the given name stands alone from the second time on.
- **石滬 and 水圳** for the stone fish-traps and the watering ditches: both are words that people in Taiwan have for exactly these.
- **A byname has no 的**, and nothing after an age gets one twice: 28歲的火爆莎妲, not 28歲的火爆的莎妲. "Dusty" is 灰頭髮, because 灰撲撲 before 克 made the word for playing cards.
- **Rules**: what is forbidden is 不可以…的規矩, what has to be done is only …的規矩 (到沉默證人面前許下承諾的規矩), without 人人都要. A closed place is 鰻淺灘的禁令, and nobody 踏進 it (some are wells): 誰都不可以到雙子井去. Stones are 雲雀壟的立石.
- **`{short}`**, what a thing looks like in a few words, has no comma inside, so that it can stand in the middle of any sentence.
- **Names of things can end in 了 or look like a verb** (沉不了, 光會瞪, 過來過來). So no 了 straight after `{name}`, and no `{name}` where it would be read as what somebody does.
- An object that was stolen or seized is called by what the village calls it (`names.item` knows the readings as well as the heirlooms).
- A person in the name of a paper or a faith goes by the given name alone. Pious papers named after a faith end in 見證 or 明燈: `keepsTitle` in `news/holes.ts` knows them by that. A new ending has to be added there.
- **唸** for reading aloud, reciting and nagging. 念 only in 想念, 懷念, 紀念, 念頭, 觀念.
- The first year is 元年春天 in the stories of the landing, and 1年 on the last page, where years stand in a column.
- Not `{a}家` or `{b}家` when it may be a family already (芮爾農家家): 屋裡, 那邊 or 他們家. A test looks for 家家 after a name.
- Not `{a}…，{a}…` in one sentence. Chinese drops the second one.
- Numbers: years, ages and the number of an issue in figures. How many people, eggs, days or years later in characters. In the texts of the page, figures wherever something is counted on screen (第3個世紀，共10個).
- The gnome is 他 in its own lines, since what makes them funny is that somebody is there, and 它 in the lines all objects share.
- 滿月 where English has a christening, 辦桌 and 大鬧熱 for the festive paper, 阿嬤 for "your own grandmother". No temples and no gods of ours: the faiths of the island are its own.
- The legal voice is the only one with 壹 and 公文 words (逾期, 故為事實, 恕不接受).
- `rules.ts` holds what would give an object away and common slips, `simplified.ts` the characters that are simplified or written otherwise in Taiwan, `words.test.ts` looks for them in every file of the language, and `deep.ts` reads whole
  villages: doubled words, who may speak today, years that run ahead, and whether each true line names only those who were there.
- **After a colon the last person named is the one who did it.** So a line that ends in `：{deed}` names whose deed it is if anybody else has just been spoken of: 鄰居會告訴你，{他 d}{deed}。 The same goes for the small lines about
  the dead (`dead.trait-*`), which follow a sentence about 大家.
- **What a true event is called as a noun carries the year of that event**: 308年揭穿錫哈殺了赫喬恩的事, not the year of the killing. A family that is founded is 另立門戶, not 分家, and a feud that is over is 不再結仇, not 和解, since some end because nobody is left.
- **見死不救** for leaving somebody to drown, and 丟下某人不管，人就淹死了 as a sentence. 讓人淹死了 sounds as if somebody had been drowned by others.
- **The sea first, the place after it**: 從海裡站起來，在歪脖林…. A storm can hit a wood, and a wood has no sea.
- The pious notices are 謹守勿忘 and the pious count 清點羊群. 守節 is what a widow does, and 點數 is what a shop gives away.
- 破了…的規矩 and 破了…的禁令, not 壞了. 兇手, not 凶手. An object can be anything, so what is done with it says so: 墊著切一顆洋蔥, 讓人坐著歇腳.
- **A headline is broken between words, never inside one** (`pieces.ts`, for the name of the paper, headlines, the line below them and the titles of the last page). The browser's own list of words does most of it. Names, places and things are
  kept whole by our own lists, and `HERE` holds common words that the browser takes apart (動手, 荒年). Add to it what is found broken. Several characters of `hanzi.ts` in a row are taken for a name, so a word after a name that begins with one of them (提著, 騰出) has to be in `SOUND`. Body text is broken anywhere, as in every newspaper.

## What a native reader should check first
Jokes and turns of phrase that were made up here, and that nobody in Taiwan has read yet:
1. 大概有一個念頭那麼大
2. 它在想家，而且是往北邊想。
3. {name}等著等著就暗掉了，而它也就問了那麼一句。
4. 先是露水，再來是毛毛雨，再來是老人家說的「潤」，我們說的「溼」。
5. 水圳那件事是他擺平的，到現在還是平的。
6. 替病人守了九夜。第十夜，換別人到他家來守。
7. 村裡多了一戶新人家，說穿了，是舊的那一家摔了一次門。
8. 他們表示可以說，要收費，限屋外。
9. {people}不用再餵了 (a headline about a famine: is it too hard?)
10. 肯讀到最後的人，自有好報 (報 for the reward and for the paper)
11. 和氣日的座位，有過節的人照例排在一起。 (過節 for a grudge and for a feast)
12. 小心鄰居 as the name of the fearful paper, 一碗水端平 as one of the feuding ones, 大鬧熱 as the festive one
13. 有幾年，大家得意這件事，比真的去開門還起勁。
14. 最早蓋的那幾間，現在叫老房子了。 and the other short remarks on the number of people, which come back most often
15. Bynames that stand often: 板臉, 抬下巴, 瘦竹竿, 早起鳥, 沙色頭
16. The page "How to play" (`intro` in `ui.ts`), which everybody reads first. Is it clear, and is this still funny: 寫的都是村裡的人，事情發生的時候多半不在場。
