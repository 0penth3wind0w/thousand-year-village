# French (fr)

For whoever writes the French game. The steps, the files and the commands are in CLAUDE.md under "Translating a language". Decisions about
French go here, at the end, and not into DECISIONS.md, because three languages are written at the same time.

The sample (village 910071, `--left cube.7`, issue 2, `--who 25`) sets the tone. Read it first:
`npm run paper -- --seed 910071 --left cube.7 --issue 2 --lang fr`.

## The rule above all others
Do not translate. Read the English line, close it, and write what a dry village editor would have written in French. The fact in the line has to stay
(who, what, which hole), the joke may be another one. A line that nobody would say out loud is not finished.

## Glossary
| English | French |
| --- | --- |
| the village, the island, the lane | le village, l'île, la ruelle |
| elder | l'ancien, l'ancienne ; the office: la chaise d'ancien |
| the paper, issue, century | le journal, le numéro, le siècle |
| feud | se brouiller, ne plus se parler ; in the finale: à couteaux tirés |
| feast | la fête ; the feast of somebody: la fête de Rewe Zeirnen |
| faith of the whale | la foi de la Baleine |
| famine, storm, sickness | la famine, la tempête, le mal (see `SICK` in `names.ts`) |
| year 195 | l'an 195, never "l'année 195" |
| in the winter of year 195 | à l'hiver de l'an 195 ; the same year: cet hiver-là |
| knot records | les cordes à compter |
| Corrections (last page) | Rectifications |
| visitor | la personne de passage |
| leave (an object) | laisser |

## Names
- People, families, the village and the island keep their English letters. No accents are added.
- "the Second" is II, behind the family: Mahosk Reirnun II. A byname stands last, with its article: Jon Reirnun le Marcheur, Ororia Reirnun la Vive.
- Places, sicknesses, heirlooms and food are translated in `names.ts`, with their gender. A place has a small noun and a capital on what tells it apart:
  la source Claire, le débarcadère aux Mouettes.
- What a village calls an object has an article and capitals: le Plan de Travers. It is always the same words, because the finale looks for them.
- An h is never elided: de Hazelt. A vowel always is: d'Ororia.

## Holes
Articles melt and words agree, so a French hole has forms. They are made in `words.ts` (`form`):
- `{place}`: with its article, "la source Claire". `{de place}`, `{à place}`, `{que a}`: "de la source Claire", "au débarcadère", "qu'Ororia". Never write "de {place}".
- `{il a}`: il or elle. `{elle a}`: lui or elle, where it stands alone (chez elle).
- `{a:né|née}`: agrees with the person in `a`, or with a family, a place, an heirloom, a sickness or the name of an object. Use it for every participle with être, and for adjectives. It knows no plural.
- The name of an object that begins with l' and is feminine needs `f: true` in `objects.ts`.
- An object that is not named is "il", and its short description decides nothing. If a line needs "elle", use `{name}` instead.
- Numbers in words stand before a noun with `{people}`, `{years}`, `{children}`, which bring the noun along.

## The eight voices
| voice | how it sounds |
| --- | --- |
| plain | Le voisin qui raconte par-dessus la haie. Short sentences, passé composé, "on". Le Franc-Parler de {village}. |
| pious | Le sacristain. "On nous l'a dit, et nous vous le disons." Calm and certain, faintly threatening. Never real religion: no messe, no amen. |
| fearful | Quelqu'un qui écrit la porte fermée. Half sentences, "ce n'est sans doute rien". Few exclamation marks. |
| legal | Le greffier. "Il est porté à la connaissance de", "lecture faite", "ledit" at most once in an issue. The joke is the exactness. |
| festive | Le comité des fêtes. Warm, a little loud, already thinking of the second helping. |
| mourning | Une famille après l'enterrement. Quiet, exact about small things (a chair, a coat). No sublime words: disparu, éteint are out. |
| feuding | Un journal qui se dit impartial. Polite in a way that wounds: "nos excellents voisins". |
| hungry | Quelqu'un qui économise l'encre. Sentences without verbs, everything measured in bread. |

## Style
- Passé composé for what happened, imparfait for how things were. Passé simple only in the finale, and seldom.
- "vous" to the reader and to visitors, "tu" to the language model.
- Quotes: « … », the speaker inside: « …, dit Zern Reirnun, 46 ans. … ». Write lines with plain spaces and straight or curly apostrophes: `spaced` puts in the right ones.
- `finish` puts a capital after a full stop, « … . » included, but not after « Quoi ? » (« Quoi ? » demanda Wod) and not after three dots. Begin the next sentence with a capital of your own there, not with a hole.
- No em dash, no "or, ", no "force est de constater". No English word order: avoid strings of participles.
- Do not write "personne ne sait vraiment", "en réalité", "en fait": the paper never hints at the truth.
- "carte" can be a map. Everything else that names a modern object is in `tests/lang/fr/rules.ts`. Add to it.
- The built-in fonts have every French letter. Only Rye (the festive masthead) lacks Ÿ, which no line needs.

## Decisions
- Names keep their letters because French readers read them easily, and because an accent added by rule would look like a mistake.
- The village press writes "l'an 200" and the page "An 200", so that a year is never taken for a number of things.
