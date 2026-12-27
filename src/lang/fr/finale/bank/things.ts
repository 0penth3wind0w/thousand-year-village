/**
 * Lines that any object can use. `{true}` is what it really was, with its article: "un parapluie". Where no hole names the object, nobody knows
 * whether it is "le" or "la", so these lines say "la chose", "tomber dessus", "mettre la main dessus", and agree with nothing else.
 */
export const THING_LINES = {

  // ---------- the true finding ----------
  'find.soon': [
    '{f}, {fage} ans, est {f:tombé|tombée} dessus dans l’année, {errand}.', 'Il a suffi de quelques mois : {f}, {fage} ans, a mis la main dessus en l’an {y}, {errand}.',
  ],
  'find.short': [
    'En l’an {y}, {f}, {fage} ans, est {f:passé|passée} par là {errand}, et la chose y était.', 'Au bout de {wait}, en l’an {y}, {f}, {fage} ans, est {f:tombé|tombée} dessus {errand}.',
    'La chose est restée là {wait}, ce qui n’est pas long. {f}, {fage} ans, a mis la main dessus en l’an {y}, {errand}.', 'C’est {f}, {fage} ans, qui a vraiment mis la main dessus, {errand}. C’était en l’an {y}, {wait} plus tard.',
  ],
  'find.long': [
    'La chose est restée là {wait}. Puis, en l’an {y}, {f}, {fage} ans, est {f:tombé|tombée} dessus {errand}.', 'Pendant {wait}, personne n’a rien remarqué. En l’an {y}, {f}, {fage} ans, a mis la main dessus {errand}.',
    'Il s’est passé {wait}. En l’an {y}, {errand}, {f}, {fage} ans, a baissé les yeux.', 'Pendant {wait}, les gens sont passés à côté. {f}, {fage} ans, s’est {f:arrêté|arrêtée}, {errand}, en l’an {y}.',
    'La chose a attendu {wait} que quelqu’un passe. En l’an {y}, ce fut {f}, {fage} ans, {errand}.',
  ],
  // For things that are told in a few lines: the finding and the mistake together.
  'brief.find': [
    '{f}, {fage} ans, est {f:tombé|tombée} dessus en l’an {y}, {errand}, et y a vu {gloss}.', 'En l’an {y}, {errand}, {f}, {fage} ans, a mis la main dessus et s’est dit que c’était {gloss}.', '{f} avait {fage} ans en l’an {y} quand, {errand}, {il f} est {f:tombé|tombée} dessus. {il f} a pensé que c’était {gloss}.',
    'Pour {f}, {fage} ans, qui passait par là {errand} en l’an {y}, c’était {gloss}.', 'Il a fallu {wait}. En l’an {y}, {errand}, {f}, {fage} ans, a décidé que c’était {gloss}.', 'La trouvaille date de l’an {y}. {f}, {fage} ans, {errand}, a déclaré aussitôt que c’était {gloss}.',
  ],
  'aside.water': ['Ce jour-là, l’eau est arrivée en retard.'], 'aside.washing': ['Il a fallu refaire la lessive.'], 'aside.plough': ['La charrue serait passée par là tôt ou tard.'],
  'aside.hoeing': ['Rien de plus intéressant n’était jamais sorti de ce rang.'], 'aside.tide': ['Presque tous les matins, quelqu’un passe là.'], 'aside.net': ['Ce n’était pas la prise qu’on espérait.'],
  'aside.visit': ['Les morts n’ont pas été consultés.'], 'aside.firewood': ['Ce n’était pas du bois. C’est la première chose qu’on ait établie.'], 'aside.goat': ['De la chèvre, on ne sait rien de plus.'],
  'aside.shortcut': ['Le raccourci n’a fait gagner de temps à personne.'], 'aside.mussels': ['Personne n’a jamais demandé de nouvelles des moules.'], 'aside.reeds': ['On n’a plus coupé un seul roseau ce jour-là.'], 'aside.stuck': ['Le pied et le reste sont sortis en même temps.'],
  'aside.eggs': ['Des œufs, il n’est question nulle part.'], 'aside.dare': ['On ne sait pas qui avait défié qui.'], 'aside.playing': ['Ce sont surtout les enfants qui trouvent les choses. Ils sont plus près du sol.'],
  took: ['{il f} y a vu {gloss}.', '{il f} a décidé que c’était {gloss}.', '{il f} a regardé la chose un moment, puis a déclaré que c’était {gloss}.', '{il f} n’en avait jamais vu. {il f} a pensé que c’était {gloss}.', 'Ce {que f} avait sous les yeux, c’était {gloss}.'],
  'then.kept': ['{f} a emporté la chose chez {elle f}.', 'La chose est rentrée avec {elle f}.', '{il f} a rapporté le tout à la maison.'], 'then.given': ['{f} a tout remis à l’ancien du village.', 'Par prudence, {il f} a confié la chose à l’ancien du village.'],
  'then.left': ['{f} n’y a pas touché.', 'La chose est restée où elle était, et les gens sont venus voir.'], 'then.buried': ['{f} a enterré la chose sur place.', '{il f} a creusé un trou et a tout mis dedans.'], 'then.sunk': ['{f} a jeté la chose à la mer.', '{il f} a tout jeté à la mer, et s’est {f:senti|sentie} mieux.'],

  // ---------- what the paper said of it ----------
  'credit.right': ['C’est bien {c} qui a fait la trouvaille. Là-dessus, rien à redire.', 'Le nom était le bon.', 'Et c’était bien {c}. Le journal a ses bons jours.'],
  'credit.unborn': ['{c} est {c:né|née} {gap} après la trouvaille.', 'Ce jour-là, {c} avait encore {gap} devant {elle c} avant de naître.', '{c} n’était pas {c:né|née}, et ne le serait pas avant {gap}.'],
  'credit.dead': ['{c} était {c:mort|morte} depuis {gap} au moment de la trouvaille.', '{c} n’était pas en état de trouver quoi que ce soit, étant {c:mort|morte} depuis {gap}.', 'Quand quelqu’un est enfin tombé dessus, {c} était sous terre depuis {gap}.'],
  'credit.thief': ['{c} n’avait rien trouvé. {c} avait commis un vol, en l’an {cy}.', 'Trouver, si l’on veut. En l’an {cy}, {c} a volé la chose.'],
  'credit.broke': ['{c} n’a jamais rien trouvé. {c} a cassé la chose, voilà tout.'], 'credit.cast': ['{c} n’a jamais rien trouvé. C’est {c}, au contraire, qui s’en est {c:débarrassé|débarrassée}, en l’an {cy}.'], 'credit.lost': ['{c} n’a rien trouvé. {c} a perdu la chose, en l’an {cy}.'],
  'credit.later': ['{c} est bien {c:tombé|tombée} dessus. {f} aussi, {gap} plus tôt.', 'C’est vrai de {c}, mais {gap} après {f}.', 'La trouvaille était déjà faite. {c} est {c:arrivé|arrivée} {gap} après {f}.'],
  'credit.visit': ['{c} n’a rien trouvé. {c} a seulement vu la chose chez quelqu’un d’autre, en l’an {cy}.', '{c} l’a vue de ses yeux, la chose, en visite, en l’an {cy}. La trouvaille était faite depuis longtemps, par {f}.', 'La trouvaille revient {à f}. {c} est {c:venu|venue} en visite en l’an {cy}, et a reconnu la chose.'],
  'credit.again': ['{c} n’y était pour rien.{?nothing} C’est la fois où {r} est {r:tombé|tombée} dessus, en l’an {ry}.', 'Ce n’était pas {c}. Cette fois-là, en l’an {ry}, c’était {r}.'],
  'credit.other': ['{c} n’y était pour rien.{?nothing} C’était {r}.', '{c} n’a jamais mis la main dessus. {r}, si.', 'C’était {r}, et pas {c}.', 'La trouvaille revient {à r}. {c} n’apparaît nulle part.{?anywhere}'],
  'credit.family': ['C’est une personne seule qui est tombée dessus, pas toute une famille : {r}.', 'Ce n’était pas une famille. C’était {r}.'], 'credit.nobody': ['Entre-temps, le nom s’était perdu. C’était {r}.', 'Le journal n’a pas dit qui avait fait la trouvaille, parce que plus personne ne le savait. C’était {r}.', 'À ce moment-là, plus personne n’aurait su dire qui. C’était {r}.'],
  'young': ['{c} a vieilli à la vitesse habituelle, et est {c:mort|morte} en l’an {dy}, à {dage} ans.', '{c} est {c:mort|morte} en l’an {dy}, à {dage} ans. C’est à peu près ce que durent les gens.'],
  'brought.before': ['{blow} était {blow:venu|venue} {gap} avant que quelqu’un ne tombe dessus.', 'La chose était encore à l’endroit où vous l’aviez laissée quand est {blow:venu|venue} {blow}.{?you}'],
  'brought.after': ['On a dit que la chose avait amené {blow}. C’était {true}.', 'La chose n’a pas amené {blow}. Les mauvaises années viennent sans aide.', 'La chose n’avait pas plus à voir avec le temps qu’il fait, ou avec les malades, que vous.'],
  'brought.good': ['On a dit que la chose avait mis fin {à blow}. Les mauvaises années finissent toutes seules, si on attend.', 'La chose n’a pas mis fin {à blow}. C’était {true}.'],
  mate: ['On y a vu une parente {de other}. Il y avait {gap} entre les deux, et vous étiez là les deux fois.', 'On a cru que cela allait avec {other}. Vous aviez laissé les deux à {gap} d’intervalle, sans y penser.'],
  riddle: ['Personne ne savait ce que c’était, et le journal l’a dit. Il n’a jamais été plus près.', 'Personne n’a su dire ce que c’était. On n’a jamais rien imprimé de plus exact sur le sujet.', 'Le journal a demandé si quelqu’un savait. Personne ne savait, et vous n’étiez pas là pour répondre.'],
  still: ['La chose, elle, n’avait pas changé.', 'La chose n’avait pas été mise au courant.', 'C’était toujours {true}.', 'Pendant tout ce temps, c’était {true}.', 'Cela continuait d’être {true}.'],
  silence: ['Pas un mot.', 'Rien du tout.', 'Silence.', 'Le journal avait autre chose à imprimer.', 'Personne n’en a parlé.'],
  quiet: ['Des petits caractères, de temps en temps.', 'Une ligne par-ci par-là, en dernière page.', 'On en parlait à l’occasion, parmi les avis.'],
  passing: ['Un nom, dans une histoire qui parlait d’autre chose.', 'Seulement en passant. L’article portait sur autre chose.', 'On en a parlé au milieu d’une autre histoire.'],
  small: ['Une ligne dans les petites annonces.', 'On en parle, sans rien expliquer.', 'Quelque chose vers la fin, parmi les avis.', 'Rien que les petits caractères.', 'Quelques mots en dernière page.'],

  // ---------- what the village never put together ----------
  'theft.hidden': ['{p} a volé la chose {à v} en l’an {y}, et cela ne s’est jamais su.', 'En l’an {y}, la chose a disparu de chez {v}. Elle était chez {p}. Personne ne l’a jamais su.'],
  'theft.recent': ['{p} a volé la chose {à v} en l’an {y}. Cela ne se sait pas encore.', 'En l’an {y}, la chose a disparu de chez {v}. {p} n’en a rien dit jusqu’ici.'],
  'theft.twice': ['{p} a volé la chose en l’an {y}, puis encore en l’an {y2}. Aucune des deux fois on n’a pensé à {elle p}.', '{p} a volé la chose deux fois, en l’an {y} et en l’an {y2}, à deux personnes différentes.{?two} Les deux fois, personne n’a su qui soupçonner.'],
  'theft.seen': ['{p} a volé la chose en l’an {y}, et personne n’a su qui c’était jusqu’à la visite {de g}, {gap} plus tard, qui l’a reconnue chez {p}.{?own}', '{p} a volé la chose en l’an {y}. Elle a reparu {gap} plus tard, chez {k}, le jour où {g} est {g:venu|venue} en visite.'],
  'theft.blamed': ['{p} a volé la chose en l’an {y}, et c’est {x} qu’on a {x:accusé|accusée}.', 'Quand la chose a été volée, en l’an {y}, {v} a juré que c’était {x}. C’était {p}.'],
  quarrel: ['{times}, quelqu’un est venu à la porte dire que la chose était à lui. En tout, {won}. Si elle était à quelqu’un, c’était à vous.', '{times}, deux maisons se sont disputé la chose. En tout, {won}.'],
  cast: ['En l’an {y}, {p} s’en est {p:débarrassé|débarrassée} {threw}, parce que {une n} {n#personne venait|personnes venaient} de mourir {died} et qu’il fallait bien se défaire de quelque chose. La chose n’avait rien fait.', '{une n} {n#personne venait|personnes venaient} de mourir {died} et, en l’an {y}, {p} s’en est {p:débarrassé|débarrassée} {threw}, comme si cela pouvait aider. C’était {true}, et cela ne demandait rien à personne.', '{p} s’en est {p:débarrassé|débarrassée} {threw} en l’an {y}. {une n} {n#personne venait|personnes venaient} de mourir {died}. La chose n’y était pour rien.'],
  grave: ['En l’an {y}, on a enterré {p}, et la chose avec.'], 'grave.up': ['{p} a emporté la chose dans la tombe en l’an {y}. On l’a déterrée {gap} plus tard.'],
  again: ['En tout, on est tombé dessus {une n} fois. Dans {k} de ces cas, personne ne se doutait que cela était déjà arrivé.', 'La chose a été trouvée, oubliée et retrouvée : {une n} fois en tout, dont {une k} pour la première fois, à ce que chacun croyait.'],
  'again.all': ['En tout, on est tombé dessus {une n} fois, et chaque fois pour la première fois, à ce que chacun croyait.', '{une n} personnes différentes sont tombées dessus l’une après l’autre, et chacune a cru être la première.{?different}'],
  woke: ['Cela est arrivé {une n} fois devant témoins : {woke}.', '{woke}. En tout, {une n} fois. Chaque fois, quelqu’un a eu peur.'],
  copy: ['En l’an {y}, {p} en a fait une copie en bois. La copie n’a rien fait du tout.', '{p} a taillé la même chose dans du bois, en l’an {y}. C’est resté du bois.'],
  squeezed: ['{p} savait quelque chose sur {q} et, en l’an {y}, tel a été le prix de son silence.', 'En l’an {y}, {p} a pris la chose {à q}, en échange de son silence.'],
  seized: ['{p} a reçu la chose {de q} en l’an {y}, contre une dette vieille de {gap}.', 'En l’an {y}, {p} a pris la chose {à q}, pour une dette vieille de {gap}.'],
  'blood.murder': ['En l’an {y}, {p} a tué {v}. En remontant assez loin, on arrive {à true}.', 'En l’an {y}, {p} a tué {v}. C’est avec cette chose que tout avait commencé.', '{p} a tué {v} en l’an {y}, et voilà d’où c’est parti.'],
  'blood.feud': ['À partir de l’an {y}, les familles {fa} et {fb} ont été à couteaux tirés. En remontant, on arrive {à true}.', 'En l’an {y}, les familles {fa} et {fb} se sont brouillées à cause de cette chose, et cela a tourné à la vendetta.', 'Les familles {fa} et {fb} étaient à couteaux tirés depuis l’an {y}. Vous, vous aviez seulement posé quelque chose.'],
  'blood.war': ['En l’an {y}, les familles {fa} et {fb} se sont battues au grand jour, et il y a eu {n} {n#mort|morts}. Cela remonte {à true}.', 'Cela a fini par une bataille entre les familles {fa} et {fb}, en l’an {y}. {n} {n#mort|morts}.', '{n} {n#mort|morts} en l’an {y}, quand les familles {fa} et {fb} se sont battues au grand jour. Personne alors n’aurait su dire que cela avait commencé ici.'],
  'blood.scapegoat': ['En l’an {y}, le village s’est retourné contre {v}. En remontant, on arrive {à true}.', 'En l’an {y}, le village s’est retourné contre {v}, et au fond il y avait cette chose.'],
  rule: ['À cause de la chose, pendant {span}, {rule}.', 'À partir de l’an {y}, {rule}. Cela a duré {span}.', 'La chose a eu droit à son règlement. Pendant {span}, {rule}.{?law}', 'Pendant {span}, {rule}. La cause en était {true}.', 'À cause {de true}, {rule}. Cela a duré {span}.', 'De l’an {y} à l’an {y2}, {rule}. La raison était {true}.'],
  'feast.now': ['La chose a sa propre fête, {name}, tous les ans depuis l’an {y}.', 'Tous les ans depuis l’an {y}, on lui fait une fête : {name}. C’est une fête pour {true}.', 'Une fois par an, c’est {name}, et cela depuis l’an {y}. La raison en est {true}.'],
  'rule.now': ['À cause de la chose, et depuis l’an {y}, {must}.', 'La chose a son propre règlement. Depuis l’an {y}, {must}.{?law}', 'Depuis l’an {y}, {must}. La raison en est {true}.', 'Aujourd’hui encore, {must}. C’est à cause {de true}.'],
  faith: ['À partir de l’an {y}, il y a eu une foi là-dessus, avec un gardien et des règles, pendant {span}. C’était {true}.', 'À partir de l’an {y}, on a eu foi en cette chose, et la foi avait un gardien. Cela a duré {span}. L’objet de tout cela était {true}.', 'La chose a été sacrée pendant {span}, à partir de l’an {y}, et elle avait un gardien.'], 'faith.now': ['Depuis l’an {y}, il y a une foi là-dessus, avec un gardien et des règles. L’objet en est {true}.', 'Il existe une foi à ce sujet, avec un gardien et des règles, et cela depuis l’an {y}.'],

  // ---------- where it is now ----------
  'end.broke': ['{p} a cassé {the} en l’an {y}, après {span} sur l’île.', 'Pour finir, {p} a cassé {the}, en l’an {y}.', '{the} a tenu jusqu’en l’an {y}, où {p} l’a {the:cassé|cassée}.', 'En l’an {y}, {p} a cassé {the}, et c’en était fait, après {span}.'],
  // What follows happened when it was gone.
  'end.after': ['Ce n’était pas fini pour autant. La suite a commencé {over} plus tard.', 'La chose n’existait plus depuis {over} quand il s’est encore passé ceci.', 'Les gens n’en avaient pas fini avec elle. Il a seulement fallu {over}.'],
  'end.outlived': ['{custom} lui a survécu {over}.', 'Après cela, {custom} a encore tenu {over}, sans la chose.', '{custom} s’en est très bien passé pendant {over}.'],
  'end.worn': ['L’an {y} a vu la fin {de the}. Au bout de {span}, {il the} est {the:tombé|tombée} en morceaux dans les mains de quelqu’un.', '{the} est {the:tombé|tombée} en morceaux en l’an {y}, après {span}. {il the} n’avait pas été {the:fait|faite} pour durer autant.', 'En l’an {y}, il ne restait plus rien {de the} qu’on puisse tenir. {il the} avait duré {span}.'],
  'end.burned': ['{p} a brûlé {the} en l’an {y}, parce que des gens mouraient et que {il the} était là.', 'En l’an {y}, dans une mauvaise passe, {p} a mis {the} au feu.'],
  back: ['La chose n’y est pas restée. {g} a remis la main dessus en l’an {gy}.', 'En l’an {gy}, la chose était de retour. {g} était {g:tombé|tombée} dessus.', '{g} est {g:tombé|tombée} dessus en l’an {gy}, et tout a recommencé.'],
  'rule.earlier': ['La même règle avait déjà eu cours, de l’an {y} à l’an {y2}.'], 'rule.later': ['On l’a abandonnée, puis refaite en l’an {y}.'],
  'end.held': ['La chose est chez {k}, à présent.', 'C’est {k}, {kage} ans, qui l’a chez {elle k}, et qui n’en sait pas plus.', 'La chose est chez {k}, {kage} ans, et y a toujours été, à ce que {il k} en sait.{?always}'],
  'end.elder': ['La chose est dans la maison de l’ancien, et appartient à tout le monde.', 'Elle est chez l’ancien, à présent, qui en prend soin pour le village.'],
  'end.stands': ['La chose se dresse {à spot}, et appartient à tout le monde.', 'On peut encore la voir {à spot}.'],
  'end.buried': ['Depuis l’an {y}, la chose est sous terre, {à spot}.', '{p} a mis la chose en terre {à spot}, en l’an {y}. Elle y est toujours.'],
  'end.sunk': ['Depuis l’an {y}, la chose est au fond de la mer, au large {de spot}.', '{p} a jeté la chose à la mer au large {de spot}, en l’an {y}. Elle n’est pas encore revenue.'],
  'end.lying': ['La chose se trouve {à spot}. Personne n’est encore tombé dessus.', 'Elle est {à spot}, à présent, où quelqu’un finira bien par trébucher dessus.'],
  'end.lost': ['{p} a perdu la chose {à spot} en l’an {y}. Elle y est toujours.'],
  never: ['La chose y est encore. En {span}, personne n’est tombé dessus.', 'Personne n’a rien remarqué. Cela fait {span} que la chose est là.', 'Il s’est passé {span}, et personne n’a baissé les yeux.'],
  'never.after': ['Personne ne s’est trompé à son sujet.', 'Personne ne l’a adorée, volée ni mise à cuire, cette chose. Elle passe un excellent millénaire.', 'Ici, il n’y a rien à rectifier.'],
  'gone.after': ['Il n’y a plus personne pour tomber dessus.', 'C’est la dernière chose sur l’île que quelqu’un ait mise là exprès.', 'Il n’y a plus personne à qui demander ce que c’est.'],
} as const satisfies Record<string, readonly string[]>;
