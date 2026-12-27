# French (fr)

**Finished.** Every line exists, as many as in English, the page offers French, and it saves. What follows is for whoever changes or adds a line.
What a native reader should look at first is at the end.

For whoever writes the French game. The steps, the files and the commands are in CLAUDE.md under "Translating a language". Decisions about
French go here, at the end, and not into DECISIONS.md, because three languages were written at the same time.

The sample (village 910071, `--left cube.7`, issue 2, `--who 25`) sets the tone. Read it first:
`npm run paper -- --seed 910071 --left cube.7 --issue 2 --lang fr`.

## The rule above all others
Do not translate. Read the English line, close it, and write what a dry village editor would have written in French. The fact in the line has to stay
(who, what, which hole), the joke may be another one. A line that nobody would say out loud is not finished.

## Glossary
| English | French |
| --- | --- |
| the village, the island, the lane | le village, l'île, la ruelle |
| elder | l'ancien, l'ancienne ; the office: la chaise d'ancien ("a tenu la chaise d'ancien") |
| meeting, meeting house | l'assemblée, la maison commune |
| the paper, issue, century | le journal, le numéro, le siècle |
| feud | se brouiller, ne plus se parler, la brouille ; in the finale: à couteaux tirés |
| feast | la fête ; the feast of somebody: la fête de Rewe Zeirnen |
| faith of the whale, keeper | la foi de la Baleine, qui garde la foi, le gardien (`{x:gardien|gardienne}`) |
| famine, storm, sickness, lean years | la famine, la tempête, le mal (see `SICK` in `names.ts`), les années maigres |
| founders, first landing | les premiers, les fondateurs, le débarquement |
| boundary stones | les bornes |
| standing stone, to set one up | la pierre dressée, dresser une pierre |
| store, storehouse | la réserve, le grenier |
| a killing, killed | un meurtre, tuer. Never assassiner |
| arson, theft, beating | un incendie (mettre le feu), un vol, des coups |
| castaway, stranger | un naufragé, un étranger |
| to elope | se marier en cachette |
| pie, soup, bread, barley, ale | la tourte, la soupe, le pain, l'orge, la bière |
| supper, breakfast | le souper, le matin (no petit déjeuner) |
| neighbor | le voisin, la voisine |
| year 195 | l'an 195, never "l'année 195" |
| in the winter of year 195 | à l'hiver de l'an 195 ; the same year: cet hiver-là |
| knot records | les cordes à compter |
| Corrections (last page) | Rectifications |
| visitor, a visit, the reader | la personne de passage, une visite, vous |
| leave (an object), find | laisser, trouver |
| your village, another village | votre village, un autre village |

## Tu and vous
| who speaks | to whom | |
| --- | --- | --- |
| the paper, the page, the last page | the reader | vous |
| a villager | the journalist, a stranger, the person who visits | vous |
| the player, in a question | a villager | vous |
| villagers | each other, the elder included, and in a prayer, to the sea, to a thing, to an animal | tu |
| a rule, the legal voice, a notice | everybody | infinitive, or "il est interdit de", or vous |
| the request | the language model | tu |

Nothing agrees with the reader: no "vous êtes sûr", no "vous serez déçus". Whoever plays may be a woman.

## Names
- People, families, the village and the island keep their English letters. No accents are added. A first name that is a French word gets another ending (`given` in `names.ts`): Une is Unet, Son is Sonot.
- "the Second" is II, behind the family: Mahosk Reirnun II. A byname stands last, with its article: Jon Reirnun le Marcheur, Ororia Reirnun la Vive.
- Places, sicknesses, heirlooms and food are translated in `names.ts`, with their gender. A place has a small noun and a capital on what tells it apart:
  la source Claire, le débarcadère aux Mouettes. Two are plural: les hauts-fonds, les sillons. A well is "le puits", where people gossip. "La source" is a place on the map. A stone somebody set up is "la pierre dressée au champ Long".
- What a village calls an object has an article and capitals: le Plan de Travers. It is always the same words, because the finale looks for them.
- An h is never elided: de Hazelt. A vowel always is: d'Ororia. A Y is not: de Yane.
- A family is "la famille Wokand" and feminine, or "les Wokand" (no s).

## Holes
A line is skipped when one of its holes has no value. That is how it is kept from saying something that is not so.
**Line n of a slot is line n of the English slot**, with the same facts, or another line with the same facts. The holes may stand in any order. A hole may only be dropped if the line no longer rests on it.

Forms, made in `words.ts` (`form`):
- `{place}`: the word with its article, "la source Claire". `{de place}`, `{à place}`, `{que a}`: "de la source Claire", "au débarcadère", "qu'Ororia". **Never "de {place}", "à {place}", "que {a}", "du {place}".**
- `{il a}`: il, elle, ils, elles. `{elle a}`: lui, elle, eux, elles, where it stands alone (chez {elle a}). "que {il a}" is right: what loses a vowel before another word (que, de, ne, se, je, me, te, lorsque, puisque, jusque, si il) is put right by `finish`.
- `{a:né|née}`: agrees with `a`, whatever it is, and gets its s by itself. Use it for every participle with être, for an object before avoir ("on l'a {victim:vu|vue}"), and for adjectives and nouns ({a:le voisin|la voisine}, {a:un|une}).
- `{place#est|sont}`: one or several, for verbs: places can be plural, and so can `{n}`, `{thing}`, `{craft}`.
- `{une n}`: a number before a feminine noun ("{une n} fois" is vingt et une fois). `{n}` alone is masculine.
- English words that are not in a hole any more: "her"/"his" (`{ahis}`, `{bhim}`, `{qhimself}` and all their like) do not exist in French. Use `{il a}`, `{elle a}`, son/sa/ses, lui, or nothing.

What stands behind them:
- `{a}`, `{b}`, `{q}` and other people: a name, or "la famille Wokand" where the facts say family, or "quelqu'un". `{famA}`, `{afam}`, `{linkfam}` and their like are bare: les {famA}, la famille {famA}.
- **Words that are only conditions** print nothing. English `{shelf} {arm} {bundle} {stone} {flour} {coat} {cupboard} {nest} {basket} {bucket} {it} {home} {before} {born} {never} {missed} {wife} {husband} {children} {son} {inlaw} {granddaughter} {thirty} {nine} {each} {two}` and
  every other hole whose value in English is only the word itself: write your own words, and put `{?shelf}` at the end of the line if it still speaks of a shelf (or of anything else that is only right for something small). `{?it}` is needed whenever the line speaks of the thing as still being there.
- `{ahere}`, `{killerhere}` and so on are the same person as `{a}`, `{killer}`, but only while alive and on the island. Keep them wherever the line says something about today.
- `{people}` neuf personnes, `{others}` huit autres, `{years}` neuf ans, `{children}` deux enfants, `{deaths}` trois morts: they bring the noun. `{n}`, `{k}` are bare. Ages (`{qage}`) and years (`{year}`, `{oldyear}`) are figures: {qage} ans, l'an {year}.
- `{when}` "à l'hiver de l'an 195", "l'hiver dernier", "quatre ans plus tard", "cet hiver-là": at the head of a clause with a comma, or at its end. Never behind "depuis" or "en".
- `{longago}` "il y a quelque deux cents ans". `{longspan}` "deux cents ans".
- `{over}` "pour une dette", "à cause de la Gueule Noire": an adverb of its own. `{origin}` "pour échapper à une guerre", "quand leur bateau s'est ouvert sur les rochers": it follows "ils ont débarqué".
- `{craft}` a noun with its article: "la charrue", "les filets noués", "l'écorce contre la fièvre" ("connaît {craft}", "le secret {de craft}", "apprend {craft}"). `{tool}` "un filet". `{first}` follows the name: "a noué un filet assez large pour tout un banc de poissons".
- `{slur}` follows the elder's name: "cache des vivres". `{omen}` a noun: "l'étoile à queue". `{sign}` a clause. `{deed}` needs a subject: {il d} {deed}, "il a tué Wod".
- `{story}`, `{ra}` a clause: "Wod a tué Zern" ({que story}). `{rule}` a sentence without its full stop: "personne ne doit manger debout", "il faut honorer Wod". Do not put "que" before it. ("La règle est simple : {rule}.")
- `{act}` what is forbidden or to be done, an infinitive: personne ne doit {act}, il faut {act}, défense {de act}. At a feast it is what the village does: le village {act}, on {act}. `{fullact}` names the thing, `{doit}` says le or la.
- `{custom}` with its article: la fête de Rewe, l'interdit de manger debout, la loi de la porte ouverte, le Jour des Noyés, la foi de la Baleine. It may be masculine or feminine: {custom:né|née}.
- `{crime}` meurtre, vol, incendie, coups et blessures: "pour {crime}". `{how}` (harvest) le gel, la sécheresse. `{blow}`, `{blowword}` la maladie, maladie. `{pest}` les rats, la moisissure. `{thing}`, `{goods}`, `{what}` le bol de cuivre, des vivres, une bande de terre. `{sick}` la fièvre grise.
- `{use}` follows pour: "pour caler une porte". `{name}` what the village calls a thing, with its article. `{gloss}` what it is: c'est {gloss}. `{short}` follows c'est as well, and always begins with un or une.
- `{faith}` with its article: la Baleine.
- "Agrees with nothing": quelqu'un, `{t}` in some lines. Then the line is skipped, so do not ask.

The thing itself is masculine or feminine by what the village calls it: {il name}, {name:le|la}, "on l'a {name:trouvé|trouvée}". Where only `{short}` is known, by that: {il short}. Where neither is a fact of the slot, say "la chose", "cela", "ça". In lines written
for one object and one reading the noun of the line decides (C'est une aile. Elle…).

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
- Passé composé for what happened, imparfait for how things were, présent for what people say and do now. Passé simple only "ce fut", and seldom.
- **On** for people in general and for the village. "Les gens" now and then. Not "ils" out of nowhere, and "l'on" only after où, qui, que and si.
- Short sentences. The joke stands at the end, and nothing explains it. No "comme pour dire", no "avec humour", no "non sans".
- No English in disguise: no "a été vu en train de", no "il est dit que" (on dit que), no "personne n'a été surpris" more than once, no strings of participles, no "faire sens", no "prendre place", no "au final". A passive with "par" is nearly always better as "on" or as an active sentence.
- French says it shorter: "sans un mot", "exprès", "à peine", "faute de mieux", "tant pis", "voilà tout", "à ce qu'on dit", "il s'en faut".
- Quotes: « … », dit {q}, {qage} ans. The speaker may stand inside: « Je l'ai vu, dit {q}, {qage} ans. Il était petit. » Vary the verb seldom (soutient, prévient, répond), and never "s'exclame" or "lance". Inside a quotation “ ” come by themselves.
- Headlines: no full stop, présent or passé composé, only the first letter a capital, short. Often without a verb.
- Notices and small print may drop the subject: Laisse deux enfants. Répare les filets.
- Write lines with plain spaces and straight or curly apostrophes: `spaced` puts in the right ones. Accents on capitals: À, É, Ça.
- `finish` puts a capital after a full stop, « … . » included, but not after « Quoi ? » (« Quoi ? » demanda Wod) and not after three dots. Begin the next sentence with a capital of your own there, not with a hole.
- No em dash, no "or, ", no "force est de constater".
- Do not write "personne ne sait vraiment", "en réalité", "en fait", "à vrai dire", "réellement", "mythe": the paper never hints at the truth and never doubts a story ("on dit que", "paraît que" are fine).
- Nothing modern in the village: no minute or seconde (le temps d'une soupe), no mètre, no argent or pièces (eggs, fish and barley pay for things), no police, no docteur (qui connaît les herbes), no école, no pour cent.
- "carte" can be a map. Everything else that names a modern object is in `tests/lang/fr/rules.ts`. Add to it.
- The built-in fonts have every French letter except Ÿ, which no line needs. The narrow space before ; ! ? (U+202F) comes from the reader's own system.

## Decisions
- Names keep their letters because French readers read them easily, and because an accent added by rule would look like a mistake.
- The village press writes "l'an 200" and the page "An 200", so that a year is never taken for a number of things.
- In the finale nobody knows whether the object at hand is "le" or "la" unless a hole names it. Those lines say "la chose", "tomber dessus", "mettre la main dessus".
- A pious paper that is named after a faith begins with Le Témoin or La Lampe, or ends in ": une lecture". `keepsTitle` in `news/holes.ts` knows them by that.
- In the names of papers and faiths people go by the given name alone.
- A feud is "la brouille". "La vendetta" only in the finale, when there were dead. A boathouse is "le hangar à bateaux", a crow in a place name "le Corbeau", and the bird itself "la corneille".
- To break a rule is "enfreindre" (one person, a deed) or "passer outre" (the village, in general). No "l'" for a rule that is only named by a hole: it may be "la loi" or "l'interdit".
- To marry into a family is "entrer par mariage dans la famille". "Se marier dans" is English.
- A duty is worded so that it can follow "il faut", "chacun doit" and "la règle qui demande de": an infinitive with its own pronoun, and nothing in it that agrees with who does it
  ("quand il n'y a personne d'autre", not "quand on est seul"). It may consist of two halves, so no line puts "de" or "ne pas" straight before the hole.
- What happened to a thing somebody owns is not said with a participle that seems to belong to the owner: "le toit d'Iha a fini en fumée", not "est parti en fumée". The same for a crowd and who led it.
- The last page says "le journal", never "il", unless the sentence before names it.
- In the request every line about how to talk is a verb ("Tu parles sèchement"), so that it holds for a woman and a man.
- `page.css` makes the names on the map smaller and a little narrower, because they are longer than in English and touched each other on every second island. `map.lines` in `ui.ts` breaks them where the two lines come out most even
  ("Bois de la / Botte-Perdue"). They still touch on about one island in twenty-five. The page also leaves room for the accent when a story begins with a big À.
- In the finale a remark about an object names it ("Le sifflet attend…"), because the sentence before speaks of "la chose" or of a person, and "il" would mean somebody else.
- A gloss is always singular ("une troupe de gens", not "des gens"), because it stands after "c'est" everywhere.
- The checks in `tests/lang/fr/deep.ts` ask of whole games what `check-paper.ts` and `check-finale.ts` ask in English, and look for agreement after names.

## What a native reader should check first
Jokes and turns of phrase that were made up here, and that no French reader has read yet:
1. Passe maintenant à son tour, comme il disait, devant quelqu'un de plus pressé. (an obituary)
2. Rencontre au cap des Tempêtes : A, B, et un seul retour (a headline about a killing)
3. Il y a un chapeau de trop à l'entrée. (an obituary: does it still say clearly who died?)
4. « Sa famille, personne ne l'a choisie. Il y en a seulement qui osent le dire. »
5. A fait toutes les voix, et toutes les voix étaient des Krikow. (a contest for the chair)
6. N'importe qui ne vient pas.
7. Le village inspire, le village souffle.
8. Le village a fait à Gadish Krikow ce qu'il défend de faire (a headline about an execution)
9. La Moitié Manquante, la Cuillère à Oreilles, l'Aiguille au Mal du Pays, l'Écharde Butée: the names of the things, which come back in every century
10. On met une petite assiette à chacun.
11. « Avant nous, il n'y avait personne ici. Eh bien, le voilà. »
12. Neuf est entré dans l'histoire, et vingt en est ressorti. (a number that grew)
13. Encore une Assiette, Le Juste Milieu, Le Fond de Marmite as names of papers
14. Dans une prière et entre villageois on se tutoie, l'ancien compris: does that sound right in an old village?
15. Le Carré, la Vive, le Matinal, la Colérique, le Compteur and the other bynames, which stand often
16. The page "How to play" (`intro` in `ui.ts`), which everybody reads first. Is it clear, and is this still funny: Le village en imprime un tous les cent ans. Il est écrit par les villageois, dont la plupart n’y étaient pas.
