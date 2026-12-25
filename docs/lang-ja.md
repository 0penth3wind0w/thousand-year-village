# Japanese (ja)

For whoever writes the Japanese game. The steps, the files and the commands are in CLAUDE.md under "Translating a language". Decisions about
Japanese go here, at the end, and not into DECISIONS.md, because three languages are written at the same time.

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
| feud | 口をきかない、争い |
| feast | 祭り ; the day itself: ～の日 |
| faith of the whale | 鯨の教え |
| famine, storm, sickness | 飢え、嵐、病 |
| year 195, winter of year 195 | 195年、195年の冬 |
| knot records | 結び縄の帳簿 |
| Corrections (last page) | 訂正 |
| visitor | 客 |
| leave (an object) | 置いていく、置いてくる |

## Names
- People, families, the village and the island are in katakana, by `kana.ts`. Every name comes out different, which a test tries on all of them. Never change
  the table for a nicer sound without running `npx vitest run tests/lang/ja`.
- Given name first, then ・, then the family: ゼーン・レイーニュン. "the Second" is 二世 at the end. A byname stands in front: 早足のオロリア・レイーニュン.
- A family is ～家. Places, sicknesses, heirlooms and food are translated in `names.ts`.
- What a village calls an object is short and has no quotation marks in the paper: ゆがみ絵図. It is always the same words, because the finale looks for them.

## Holes
- A hole is the bare word. Particles stand in the line: `{a}が{place}で`. There is no form for a hole.
- No 彼 and no 彼女. Leave the person out, or use the name again. For "their" in a line, 自分の or nothing.
- `{people}` is 九人, `{years}` 五年, `{children}` 二人 (so 子が{children}). Years and ages of one person are in figures, everything counted is in kanji.
- `{when}` never has a particle: 「{when}、」.
- `{bage}` and other numbers in words come as kanji: 六十六歳.

## The eight voices
All of them are written in である／だ and the plain past. です・ます is only for quotes of polite people, and for the page around the paper.

| voice | how it sounds |
| --- | --- |
| plain | 隣の人が垣根ごしに話す調子。短く言い切る。{village}ありのまま新聞。 |
| pious | 静かに言い切る。「聞いたとおりに、お伝えする」。実在の宗教の言葉（アーメン、南無、神社）は使わない。 |
| fearful | 戸を閉めて書いた文。「たぶん、何でもない」。感嘆符は使わない。 |
| legal | 役場の掲示。「～ものとする」「～の限りでない」。おかしさは細かさから出す。 |
| festive | 世話役の声。あたたかく、少し声が大きい。もう二杯目のことを考えている。 |
| mourning | 葬式の翌日の台所。椅子や上着のことだけを正確に言う。「永眠」「悲報」は使わない。 |
| feuding | 公平だと言い張る新聞。ていねいな言葉ほど刺さる。「あちらのご家族」。 |
| hungry | 墨を惜しむ文。体言止め。何でも食べ物で量る。 |

## Style
- No space between sentences. No half-width marks and no Latin letters in the paper. Question marks only in the page's own texts, and there a full stop is better.
- 「」 for speech, 『』 for an old headline and for the name of a paper. The comma is 、 and the full stop 。, and there is no 。 before 」.
- An age stands behind the name in full-width brackets with a figure: ゼーン・レイーニュン（46）.
- Long vowels and small kana belong to names. In sentences use kanji a secondary school pupil can read. 訊く for asking, 聞く for hearing.
- No 老人語 (じゃ、のう), no dialect, no 「～なのだ」 more than once in an issue. Dry, not cute.
- Do not write 実は, 本当は, 実際には, 伝説: the paper never hints at the truth.
- Modern names of the objects are in `tests/lang/ja/rules.ts`. Add to it. Words in katakana are looked for on their own, since names are in katakana too.
- No face is built in. `page.css` names the reader's own fonts. There are no italics.

## Decisions
- 女きょうだい and 男きょうだい for sister and brother: the card does not say who is older.
- No first letter over three lines: stories begin with a year or a long name.
- "Lost Boot" is 片わらじ, one straw sandal. 靴 is what a village would call the shoe the player leaves, so no place may have it in its name.
