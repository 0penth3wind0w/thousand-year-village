# Traditional Chinese for Taiwan (zh-Hant)

For whoever writes the Chinese game. The steps, the files and the commands are in CLAUDE.md under "Translating a language". Decisions about
Chinese go here, at the end, and not into DECISIONS.md, because three languages are written at the same time.

The sample (village 910071, `--left cube.7`, issue 2, `--who 25`) sets the tone. Read it first:
`npm run paper -- --seed 910071 --left cube.7 --issue 2 --lang zh-hant`.

## The rule above all others
Do not translate. Read the English line, close it, and write what a dry village editor in Taiwan would have written. The fact in the line has to stay
(who, what, which hole), the joke may be another one. If a line needs three 的 or a 被, write it again.

## Glossary
| English | Chinese |
| --- | --- |
| the village, the island, the lane | 村子、島、巷子 |
| elder | 頭人 ; the office: 頭人的椅子 |
| the paper, issue, century | 報紙 (of itself: 本報)、期、世紀 |
| feud | 結仇、不再跟對方說話 |
| feast | 節 ; of somebody: 雷韋‧澤伊爾能節 |
| faith of the whale | 鯨魚信仰 |
| famine, storm, sickness | 飢荒、風暴、疫病 |
| year 195, winter of year 195 | 195年、195年冬天 |
| knot records | 結繩記事 |
| Corrections (last page) | 更正 |
| visitor | 客人 |
| leave (an object) | 留下 |

## Names
- People, families, the village and the island are written by sound with `hanzi.ts`, one character for one syllable. Every name comes out different, which a test
  tries on all of them. Never change the table for a nicer sound without running `npx vitest run tests/lang/zh-hant`.
- Given name first, then ‧ (U+2027, and no other dot), then the family: 澤爾恩‧雷伊爾努恩. "the Second" is 二世 at the end. A byname stands in front: 快腳歐羅里阿‧雷伊爾努恩.
- A family is ～家. Places, sicknesses, heirlooms and food are translated in `names.ts`.
- What a village calls an object is short and has no quotation marks in the paper: 歪田圖. It is always the same words, because the finale looks for them.

## Holes
- A hole is the bare word. The only form is `{他 a}`: 他 or 她, whichever `a` is. An animal is 牠, a thing 它, a god or the whale of the faith 祂.
- `{people}` is 九個人, `{years}` 五年, `{children}` 兩個孩子, `{deaths}` 三條人命. They bring the measure word along. `{n}` and other bare numbers say 二,
  so a line that puts a measure word behind one is wrong for two: take the hole that brings it along, or add a kind of fact in `holes.ts`.
- Years and ages of one person are in figures, everything counted is in characters.
- `{when}` needs no 在 before it: 「{when}，」.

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
- Words of Taiwan: 影片 not 視頻, 品質 not 質量, 馬鈴薯 not 土豆, 禮拜 or 星期, 早安. Characters by the standard of Taiwan: 裡, 著, 為, 麼, 臺灣 in the request to a model.
- Full-width marks everywhere, no spaces, no Latin letters in the paper. 「」 for speech, 『』 for an old headline, 《》 for the name of a paper in the page's own texts.
- 你 for the reader, never 您.
- An age stands in front: 46歲的澤爾恩‧雷伊爾努恩.
- 被 only for real harm. No ～地 after every verb, no ～性, no ～化, no 進行.
- Do not write 其實, 事實上, 真相, 傳說: the paper never hints at the truth.
- Modern names of the objects are in `tests/lang/zh-hant/rules.ts`. Add to it. 方格 is allowed, 方塊 is not.
- No face is built in. `page.css` names the reader's own fonts. There are no italics.

## Decisions
- 祖母 and 祖父 for all grandparents: the card does not say on which side.
- 姊妹 and 兄弟 for one sister or brother: the card does not say who is older.
- No first letter over three lines: stories begin with a year or a long name.
