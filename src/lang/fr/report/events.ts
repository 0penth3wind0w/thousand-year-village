/** True events as plain sentences in French, for the finale. People are marks. */
import type { TrueEvent, WorldState } from '../../../engine/types.ts';
import { role, roles } from '../../../report/look.ts';
import { asked } from '../../acts.ts';
import { mark } from '../../facts.ts';
import { itemNoun, placeNoun, sicknessNoun, withArticle } from '../names.ts';
import { OBJECTS, READINGS } from '../objects.ts';
import { after, capital, list, several } from '../words.ts';
import { CRAFT, CRIME, DISASTER, FIRST, goods, melt, people, placeOf, signName } from './nouns.ts';
import { act, customName } from './tell.ts';

const ORIGIN: Record<string, string> = { wreck: 'après avoir perdu leur bateau sur les rochers', war: 'pour échapper à une guerre', banished: 'parce qu’on les avait chassés de chez eux', hunger: 'parce qu’il n’y avait plus rien à manger chez eux', drifted: 'après onze jours de dérive, sans voile', debt: 'pour échapper à des dettes qu’ils ne pouvaient pas payer' };
const FAILED: Record<string, string> = { frost: 'Un gel tardif a tué les cultures', drought: 'La sécheresse a brûlé les cultures', rain: 'Une pluie sans fin a pourri les cultures', blight: 'La rouille a gâté les cultures' };
const LIE: Record<string, string> = { hoard: 'cachait des vivres', bribe: 'rendait service contre des cadeaux', kin: 'ne jugeait que pour sa famille', mad: 'perdait la tête', well: 'avait souillé la source' };
/** What the finder was doing: "l’a trouvé en lavant du linge". */
export const ERRANDS: Record<string, string> = {
  water: 'en allant à l’eau', washing: 'en lavant du linge', plough: 'en labourant', hoeing: 'en sarclant', tide: 'en longeant la laisse de mer', net: 'en remontant un filet', visit: 'en allant sur les tombes', firewood: 'en ramassant du bois', goat: 'en cherchant une chèvre',
  shortcut: 'en prenant un raccourci', mussels: 'en cueillant des moules', reeds: 'en coupant des roseaux', stuck: 'en tirant son pied de la vase', eggs: 'en ramassant des œufs', dare: 'en grimpant par défi', playing: 'en jouant', digging: 'en creusant', rafters: 'en vidant les combles', visiting: 'en visite', 'visit-again': 'en visite',
};
const the = (w: WorldState, thing: number): string => OBJECTS[w.things[thing]!.kind]![0], an = (w: WorldState, thing: number): string => OBJECTS[w.things[thing]!.kind]![1];
const years = (n: number): string => (n < 1 ? 'moins d’un an' : several(n, 'an', 'ans'));
/** Whatever these share: who was in it, where, and how the words agree with them. */
function kit(w: WorldState, e: TrueEvent) {
  const d = e.data, raw = (r: string): string => { const id = role(e, r); return id === null ? 'quelqu’un' : mark(id); }, thing = Number(d['thing'] ?? -1), f = thing >= 0 && an(w, thing).startsWith('une ');
  return {
    d, dead: Number(d['deaths'] ?? 0), place: e.place === null ? 'le village' : placeOf(w, e.place), at: after('à', e.place === null ? 'le village' : placeOf(w, e.place)), de: after('de', e.place === null ? 'le village' : placeOf(w, e.place)),
    n: raw, all: (r: string): string => list(roles(e, r).map(mark)), of: (r: string): string => melt(w, 'de', raw(r)), to: (r: string): string => melt(w, 'à', raw(r)),
    /** An e for a woman. */
    e: (r: string): string => { const id = role(e, r); return id !== null && w.people[id]!.sex === 'f' ? 'e' : ''; },
    fam: (x: unknown): string => `la famille ${String(x)}`, custom: (): string => customName(w, w.customs[Number(d['custom'])]!, e.year), crime: CRIME[String(d['crime'])] ?? 'un crime', what: String(d['what']), thing: thing < 0 ? '' : the(w, thing), an: thing < 0 ? '' : an(w, thing), te: f ? 'e' : '',
  };
}

export function event(w: WorldState, x: TrueEvent): string {
  const { d, dead, place, at, de, n, all, of, to, e, fam, custom, crime, what, thing, an: one, te } = kit(w, x), women = (r: string): string => (roles(x, r).every((id) => w.people[id]!.sex === 'f') ? 'e' : '');
  switch (x.type) {
    case 'founding': return `${n('leader')} a débarqué ${at} avec son monde, ${people(Number(d['count']))} en tout, ${ORIGIN[String(d['origin'])]}, et a fondé ${w.village}.`;
    case 'harvest-failure': return `${FAILED[String(d['how'])]}${Number(d['share']) < 45 ? '. La plupart des champs n’ont rien donné' : ', et la récolte a été maigre'}.`;
    case 'bounty': return 'C’était la meilleure récolte depuis des années.';
    case 'famine': { const y = Number(d['years'] ?? 1), long = y > 1 ? ` pendant ${years(y)}` : ''; return dead === 0 ? `Le village a eu faim${long}, mais personne n’en est mort.` : `La famine a tué ${people(dead)}${y > 1 ? ` en ${years(y)}` : ''}.`; }
    case 'famine-end': return 'La famine a pris fin.';
    case 'storm': return dead > 0 ? `Une grande tempête a frappé ${place} et tué ${people(dead)}${dead <= 2 && roles(x, 'dead').length > 0 ? ` (${all('dead')})` : ''}.` : `Une tempête a balayé ${place} et gâté les réserves.`;
    case 'boat-lost': {
      const lost = roles(x, 'dead'), lived = roles(x, 'survivor').length, crew = Number(d['crew']);
      return `Un bateau a coulé au large ${de}${lost.length === 0 ? `, mais ${crew === 1 ? 'la seule personne à bord a' : `les ${several(crew, '', 'personnes', true)} à bord ont toutes`} regagné la rive.` : `. ${all('dead')} ${lost.length > 1 ? `se sont noyé${women('dead')}s` : `s’est noyé${women('dead')}`}${lived > 0 ? ` ; ${all('survivor')} ${lived > 1 ? 'ont' : 'a'} survécu` : ''}.`}`;
    }
    case 'fish-gone': return `Les filets sont remontés vides ${at}. On y avait trop pêché.`;
    case 'woods-bare': return `On a coupé presque tous les arbres ${de}.`;
    case 'cold-turn': return 'Les étés sont devenus froids, et le sont restés.';
    case 'warm-turn': return 'Une suite de longues années chaudes a commencé.';
    case 'plague': { const s = sicknessNoun(String(d['name'])), f = s.f ? 'e' : ''; return `${capital(withArticle(s))} ${d['again'] ? `est revenu${f}` : `s’est déclaré${f}`}${x.who.length > 0 ? `, apporté${f} par ${n('carrier')}` : ''}${dead > 0 ? `, et a tué ${people(dead)}` : ', mais personne n’en est mort'}.`; }
    case 'stores-spoiled': return what === 'rats' ? 'Les rats sont entrés dans les greniers et ont gâté une bonne part des vivres.' : 'La moisissure est entrée dans les greniers et a gâté une bonne part des vivres.';
    case 'sign': switch (what) {
      case 'comet': return `Une étoile à queue est restée ${several(Number(d['nights']), 'nuit', 'nuits', true)} dans le ciel.`;
      case 'eclipse': return 'Le soleil s’est assombri à midi, et les oiseaux se sont tus.';
      case 'glow': return `La mer a brillé d’une lueur bleue ${at} pendant ${several(Number(d['nights']), 'nuit', 'nuits', true)}.`;
      case 'red-moon': return 'La lune s’est levée, rouge sombre.';
      default: return `${n('finder')} a déterré ${at} des os humains, bien plus vieux que le village.`;
    }
    case 'red-tide': return `La mer est devenue rouge ${at}, et les coquillages y étaient du poison.`;
    case 'stranding': return what === 'whale' ? `Une baleine s’est échouée ${at}, et le village a bien mangé.` : `Un bateau a dérivé jusqu’à la rive ${at}, sans personne à bord.`;
    case 'wildfire': return `Le feu a brûlé la plus grande partie ${de}.`;
    case 'landslide': return `Un pan ${de} s’est écroulé et a enseveli de la bonne terre ${after('à', withArticle(placeNoun(String(d['field']))))}${dead > 0 ? `. ${capital(people(dead))} ${dead > 1 ? 'en sont mortes' : 'en est morte'}` : ''}.`;
    case 'feat': {
      const died = !!d['died'], h = n('hero'), f = e('hero'), loved = role(x, 'loved') === null ? '' : `, pour plaire ${to('loved')}`;
      switch (what) {
        case 'swim': return `${h} ${died ? `a voulu faire le tour de l’île à la nage et s’est noyé${f}` : 'a fait le tour de l’île à la nage'}${loved}.`;
        case 'row': return `${h} est parti${f} ${de} sur une barque, sans personne d’autre${died ? `, pour voir ce qu’il y avait plus loin, et on ne l’a jamais revu${f}` : ', et a mis neuf jours à revenir'}${loved}.`;
        case 'climb': return `${h} ${died ? `s’est tué${f} en escaladant ${place}` : `a escaladé ${place}, ce que personne n’avait fait`}${loved}.`;
        case 'winter': return `${h} ${died ? `a voulu passer tout l’hiver ${at}, sans personne, et y est mort${f} de froid` : `a passé tout un hiver ${at}, sans personne`}${loved}.`;
        default: return `${h} ${died ? `est mort${f} sous un rocher en voulant le porter en haut ${de}` : `a porté un rocher jusqu’en haut ${de}`}${loved}.`;
      }
    }
    case 'blackmail': return `${n('blackmailer')} savait que ${n('squeezed')} ${over(w, x)}, et s’est fait donner ${goods(what)} pour se taire.`;
    case 'moved-stones': return `${n('thief')} a déplacé de nuit les bornes ${at} et pris une bande de terre ${to('victim')}${d['noticed'] ? '' : '. Personne n’a rien remarqué'}.`;
    case 'plot': return `${n('schemer')} a fait courir un mensonge : ${n('elder')}, à la tête du village, ${LIE[String(d['lie'])]}.`;
    case 'turned-away': return `${capital(people(Number(d['count'])))} ${Number(d['count']) > 1 ? 'sont arrivées' : 'est arrivée'} de la mer sur une barque brisée. Le village n’a voulu de personne. ${n('gatekeeper')} a parlé plus fort que tout le monde.`;
    case 'birth': return d['unwed'] ? `${n('child')} est né${e('child')} ${of('mother')} et ${of('father')}, qui était marié à une autre. Personne ne l’a caché.` : d['hidden'] ? `${n('mother')} a mis ${n('child')} au monde et n’a jamais dit que ${n('father')} n’était pas le père.` : `${n('child')} est né${e('child')}.`;
    case 'death': return `${n('dead')} est mort${e('dead')}, à ${d['age']} ans.`;
    case 'marriage': return `${all('spouse')} se sont marié${women('spouse')}s.`;
    case 'elopement': return `${all('spouse')} se sont marié${women('spouse')}s ${x.causes.some((c) => c.kind === 'custom') ? 'malgré l’interdit' : 'alors que leurs familles étaient ennemies'}.`;
    case 'adoption': return `${n('guardian')} a recueilli ${all('orphan')}.`;
    case 'jilted': return `${n('jilted')} avait aimé ${n('loved')}, et n’a jamais pardonné ${to('rival')}.`;
    case 'inheritance': return `${n('heir')} a hérité ${of('dead')}.`;
    case 'inheritance-quarrel': return `${n('claimant')} et ${n('heir')} se sont disputé ce que laissait ${n('dead')}${d['item'] ? `, et surtout ${withArticle(itemNoun(String(d['item'])))}` : ''}.`;
    case 'house-split': return d['calm'] ? `${n('founder')} a quitté ${fam(d['from'])}, trop à l’étroit, et a fondé ${fam(d['name'])}.` : `${n('founder')} a quitté ${fam(d['from'])} en claquant la porte et a fondé ${fam(d['name'])}.`;
    case 'family-end': return `Avec ${n('last')}, ${fam(d['name'])} s’est éteinte au bout de ${years(Number(d['years']))}.`;
    case 'gift': return `${n('giver')} a nourri la maison ${of('receiver')} et n’a rien demandé en retour.`;
    case 'loan': return `${n('borrower')} a emprunté des vivres ${to('lender')}.`;
    case 'seizure': return `${n('lender')} a pris ${goods(what)} ${to('debtor')}, pour une dette vieille ${after('de', years(Number(d['years'])))}.`;
    case 'theft': return `${n('thief')} a volé ${d['thing'] === undefined ? goods(what) : thing} ${to('victim')}, et ${d['caught'] ? `s’est fait prendre` : `n’a jamais été soupçonné${e('thief')}`}.`;
    case 'false-accusation': return `${n('accuser')} a accusé ${n('accused')} d’avoir volé ${goods(what)}. C’était ${n('thief')} qui avait volé.`;
    case 'affair': return `${all('lover')} sont devenu${women('lover')}s ${women('lover') ? 'amantes' : 'amants'}, en secret.`;
    case 'secret-out': return secretOut(w, x);
    case 'quarrel': return `${n('aggressor')} ${taunt(w, x)}.`;
    case 'beating': return `${n('aggressor')} a roué ${n('target')} de coups.`;
    case 'arson': return `${n('aggressor')} a mis le feu à la maison ${of('target')}${d['dead'] === undefined ? '' : `, et ${mark(Number(d['dead']))} y est mort${w.people[Number(d['dead'])]!.sex === 'f' ? 'e' : ''}`}.`;
    case 'murder': return `${n('killer')} a tué ${n('victim')} ${at}${d['hidden'] ? '. Personne n’a su qui c’était' : ''}.`;
    case 'feud': return `Les familles ${d['a']} et ${d['b']} étaient désormais ouvertement ennemies.`;
    case 'feud-end': {
      const how = d['how'] === 'gone' ? 'faute de monde d’un des deux côtés' : d['how'] === 'marriage' ? `grâce au mariage ${melt(w, 'de', all('spouse'))}` : d['how'] === 'peacemaker' ? `parce que ${n('peacemaker')} a parlé aux deux côtés jusqu’à ce que ça cède` : 'parce que tout le monde en avait assez';
      return `La brouille entre les ${d['a']} et les ${d['b']} a pris fin ${how}, après ${years(Number(d['years']))} et ${dead === 0 ? 'sans un seul mort' : several(dead, 'mort', 'morts')}.`;
    }
    case 'war': return `Les familles ${d['a']} et ${d['b']} se sont battues au grand jour ${at}. ${dead === 0 ? 'Par on ne sait quelle chance, personne n’est mort' : `${capital(people(dead))} ${dead > 1 ? 'sont mortes' : 'est morte'}`}.`;
    case 'reconciled': return `${n('peacemaker')} a fait la paix avec ${n('foe')}.`;
    case 'rescue': return `${n('hero')} a tiré ${n('saved')} ${x.place !== null && ['cove', 'reef'].includes(w.places[x.place]!.kind) ? 'de l’eau' : 'des décombres'}${d['enemies'] ? ', et pourtant c’étaient des ennemis' : ''}.`;
    case 'fine': return `${n('elder')} a fait payer ${n('guilty')} pour ${crime}.`;
    case 'exile': return `${n('elder')} a banni ${n('guilty')} pour ${crime}.`;
    case 'execution': return `${n('elder')} a fait mettre ${n('guilty')} à mort pour ${crime}.`;
    case 'pardon': return `${n('elder')} a laissé repartir ${n('guilty')}, coupable ${after('de', crime)}, mais de la même famille.`;
    case 'elder': return `${n('elder')} est devenu${e('elder')} ${e('elder') ? 'l’ancienne' : 'l’ancien'} du village.`;
    case 'elder-contest': return `${n('elder')} a pris la chaise d’ancien, malgré les cris ${of('rival')}.`;
    case 'elder-fall': return `${n('rebel')} a mené le village, et on a chassé ${n('elder')} de la chaise d’ancien.`;
    case 'discovery': {
      const c = String(d['craft']); if (!d['again']) return `${n('finder')} ${FIRST[c]}.`;
      const y = x.causes.flatMap((q) => (q.kind === 'event' && w.events[q.event]!.type === 'lost-craft' ? [x.year - w.events[q.event]!.year] : []))[0] ?? 0;
      return `${n('finder')} a retrouvé tout${e('finder') ? 'e' : ''} seul${e('finder')} le secret ${after('de', CRAFT[c]!)}, perdu ${y < 1 ? 'la même année' : `depuis ${years(y)}`}.`;
    }
    case 'lost-craft': return `${n('last-knower')} était la dernière personne à connaître ${CRAFT[String(d['craft'])]}. Le secret s’est perdu.`;
    case 'heirloom': { const i = itemNoun(String(d['item'])); return `${n('maker')} a fait ${i.f ? 'une' : 'un'} ${i.word}, d’une rare beauté.`; }
    case 'monument': { const p = after('à', placeOf(w, w.places[x.place!]!.size)); return d['why'] === 'dead' ? `${n('raiser')} a dressé une pierre ${p}, pour les morts.` : `${n('raiser')} a dressé une pierre ${p}, dans l’espoir qu’on ne l’oublie jamais.`; }
    case 'castaway': { const ids = x.who.map((q) => q.person), f = ids.every((id) => w.people[id]!.sex === 'f') ? 'e' : ''; return `La mer a jeté ${list(ids.map(mark))} ${at}. ${f ? 'Elle' : 'Il'}${ids.length > 1 ? `s sont resté${f}s` : ` est resté${f}`}.`; }
    case 'return': return `${n('returner')} est revenu${e('returner')} à ${w.village}. C’était l’enfant ${of('parent')}, ${d['exile'] === 2 ? `qu’on avait chassé${e('parent')}` : d['exile'] ? `qu’on avait banni${e('parent')}` : `parti${e('parent')} depuis longtemps`}.`;
    case 'departure': return `${n('leaver')} a pris la mer ${at}, et on ne l’a jamais revu${e('leaver')}.`;
    case 'input': return one ? `Quelqu’un a laissé ${one} ${at}.` : 'Quelqu’un a laissé quelque chose sur l’île.';
    case 'find': {
      if (d['why'] === 'visiting') return `${n('finder')} a vu ${thing}, caché${te} dans la maison ${of('keeper')}${d['then'] === 'returned' ? ', et on a fini par rendre le bien à ses propriétaires' : ''}.`;
      const then: Record<string, string> = { kept: `l’a gardé${te}`, given: `l’a donné${te} à l’ancien`, left: `l’a laissé${te} sur place`, buried: `l’a enterré${te}`, sunk: `l’a jeté${te} à la mer`, returned: `l’a vu${te} retourner à ses propriétaires` };
      return `${n('finder')}, ${d['age']} ans, a ${d['again'] ? `retrouvé ${thing}` : `trouvé ${one}`} ${x.place === null ? '' : `${at} `}${ERRANDS[String(d['why'])] ?? 'en passant par là'}, y a vu ${READINGS[w.things[Number(d['thing'])]!.kind]![String(d['reading'])]!.gloss}, et ${then[String(d['then'])]}.`;
    }
    case 'thing-woke': return `${capital(thing)} a fait ce pour quoi on l’avait fabriqué${te}, devant ${n('witness')}.`;
    case 'thing-quarrel': return `${n('claimant')} a réclamé ${thing} ${to('keeper')}, et ${d['won'] ? `l’a eu${te}` : `ne l’a pas eu${te}`}.`;
    case 'thing-given': return `${n('giver')} a donné ${thing} à tout le village.`;
    case 'thing-copied': return `${n('maker')} a fait une copie ${after('de', thing)}, qui ne faisait rien.`;
    case 'thing-end': switch (d['how']) {
      case 'stopped': return `${capital(thing)} a cessé de marcher.`;
      case 'broke': return `${n('culprit')} a cassé ${thing}.`;
      case 'worn': return `${capital(thing)} a fini par tomber en morceaux.`;
      case 'lost': return `${n('loser')} a perdu ${thing}${x.place === null ? '' : ` ${at}`}.`;
      case 'grave': return `On a enterré ${n('dead')} avec ${thing}.`;
      default: return `${n('caster')} a ${d['how'] === 'burned' ? 'brûlé' : d['how'] === 'sunk' ? 'jeté à la mer' : 'enterré'} ${thing}, sûr${e('caster')} que tous ces morts venaient de là.`;
    }
    case 'custom': return `${capital(custom())} est devenu${/^(la|l’o)/.test(custom()) ? 'e' : ''} ${{ holiday: 'une fête de chaque année', taboo: 'un interdit', law: 'une loi', religion: 'une foi' }[w.customs[Number(d['custom'])]!.kind]}, parce que ${n('champion')} y poussait.`;
    case 'custom-end': { const f = /^(la|l’o)/.test(custom()) ? 'e' : ''; return `${capital(custom())} ${{ forgotten: `a été oublié${f}`, hunger: `a été abandonné${f} par des gens affamés`, pointless: 'n’avait plus de sens, puisqu’il ne restait personne de ceux dont il était question', split: 's’est défait' + f + ' en querelles entre fidèles' }[String(d['how'])]}, au bout de ${years(Number(d['years']))}.`; }
    case 'custom-changed': { const c = w.customs[Number(d['custom'])]!, i = c.was.findIndex((q) => q.until === x.year); return `${capital(custom())} est devenu${/^(la|l’o)/.test(custom()) ? 'e' : ''} ${customName(w, c, c.was[i + 1]?.until ?? 9999999)}, parce que l’histoire derrière avait changé.`; }
    case 'taboo-broken': { const m = w.customs[Number(d['custom'])]!.moral; return m.kind === 'shun-act' ? `On a vu ${n('breaker')} ${act(m.act, asked(m.act))}, ce que personne n’a le droit de faire.` : `${n('breaker')} a enfreint ${custom()}${d['hungry'] ? ', poussé' + e('breaker') + ' par la faim' : ''}.`; }
    case 'feast-blood': return `Pendant ${custom()}, ${n('killer')} a tué ${n('victim')} devant tout le monde.`;
    case 'religion': return `${n('prophet')} a rassemblé les vieilles coutumes en une seule foi, ${custom()}.`;
    case 'schism': return `Les fidèles ${after('de', custom())} se sont séparés en deux camps, derrière ${n('side-a')} et ${n('side-b')}, pour savoir qui racontait la bonne histoire.`;
    case 'slander': return `${n('offended')} a entendu ${n('teller')} raconter une vieille histoire qui faisait honte aux ${d['family']}, et l’a prise pour une insulte.`;
    case 'scapegoat': return `Le village a tenu ${n('blamed')} pour responsable ${after('de', d['name'] ? withArticle(sicknessNoun(String(d['name']))) : DISASTER[String(d['for'])]!)} et l’a ${d['deadly'] ? 'tué' : 'chassé'}${e('blamed')}. ${n('accuser')} a crié plus fort que les autres.`;
    case 'defended': return `Menée par ${n('accuser')}, une foule est venue chercher ${n('saved')} à cause ${after('de', d['name'] ? withArticle(sicknessNoun(String(d['name']))) : DISASTER[String(d['for'])]!)}, mais ${n('hero')} s’est mis${e('hero')} en travers et l’a fait reculer.`;
  }
}

function over(w: WorldState, x: TrueEvent): string {
  const { n, of, to } = kit(w, x);
  return { affair: `voyait ${n('other')} en secret`, murder: `avait tué ${n('other')}`, theft: `avait volé quelque chose ${to('other')}`, child: 'cachait le vrai père d’un enfant' }[String(x.data['over'])] ?? `cachait quelque chose ${of('other')}`;
}
/** What an insult was: it follows the one who said it. */
function taunt(w: WorldState, x: TrueEvent): string {
  const { n, of, to, e } = kit(w, x), t = e('target'), laughed = `s’est moqué${e('aggressor')}`;
  switch (x.data['about']) {
    case 'old-shame': {
      const c = x.causes.find((y) => y.kind === 'belief'), old = c && c.kind === 'belief' ? w.versions[c.version]?.claim.who?.person : undefined;
      return old === undefined ? `a ressorti une vieille histoire ${to('target')} pour en rire` : old === role(x, 'target') ? `a ressorti ${to('target')} sa vieille honte` : `${laughed} ${of('target')} avec la vieille histoire ${melt(w, 'de', mark(old))}`;
    }
    case 'begging': return `a traité ${n('target')} de mendiant${t}`;
    case 'debt': return `${laughed} ${of('target')} pour une dette impayée`;
    case 'father': return `a dit ${to('target')} d’aller chercher son vrai père`;
    case 'childless': return `${laughed} ${of('target')}, qui n’avait pas d’enfant`;
    case 'stranger': return `a dit ${to('target')} de repartir à la nage d’où ${t ? 'elle' : 'il'} venait`;
    case 'thief': return `a traité ${n('target')} de voleu${t ? 'se' : 'r'}`;
    case 'marriage': return `${laughed} du mariage ${of('target')}`;
    case 'inheritance': return `a traité ${n('target')} de pilleu${t ? 'se' : 'r'} de tombes, pour un héritage`;
    case 'coward': return `a traité ${n('target')} de lâche`;
    case 'boasts': return `a ri des vantardises ${of('target')}`;
    case 'wits': return `a traité ${n('target')} d’imbécile`;
    default: return `a dit ${to('target')} que ses champs étaient une honte`;
  }
}
function secretOut(w: WorldState, x: TrueEvent): string {
  const { n, of, to, d } = kit(w, x), y = Number(d['years']), ago = y <= 1 ? '' : ` ${years(y)} plus tôt`, how = d['how'], late = how === 'deathbed' ? `Avant de mourir, ${n('keeper')} a avoué` : `${n('keeper')} a avoué`;
  // Whose child it was is the half of it that people did talk about.
  if (d['secret'] === 'child') return `On a fini par savoir que ${n('other')}, enfant ${of('keeper')}, était l’enfant ${role(x, 'father') === null ? 'd’un autre' : of('father')}.`;
  const deed = { theft: `volé quelque chose ${to('other')}${ago}`, affair: `aimé ${n('other')} en secret`, murder: `tué ${n('other')}${ago}`, hoard: `caché des vivres pendant que d’autres mouraient de faim, dans la famine de l’an ${x.year - y}`, coward: `laissé ${n('other')} se noyer${ago}` }[String(d['secret'])] ?? 'caché quelque chose';
  return how === 'deathbed' || how === 'confessed' ? `${late} avoir ${deed}.` : how === 'witness' ? `${role(x, 'gossip') === null ? 'Quelqu’un qui avait tout vu' : n('gossip')} a dit à tout le monde que ${n('keeper')} avait ${deed}.` : `On a fini par savoir que ${n('keeper')} avait ${deed}.`;
}

/** The same as a noun with its article: "le vol commis par ...". It follows "à cause de" and "à propos de". */
export function brief(w: WorldState, x: TrueEvent): string | null {
  const { d, at, de, n, all, of, to, e, custom, what, thing, te } = kit(w, x), y = `en l’an ${x.year}`, l = `de l’an ${x.year}`, craft = CRAFT[String(d['craft'])] ?? '', time = (s: string): string => `le jour où ${s}, ${y}`, pair = `les ${d['a']} et les ${d['b']}`;
  switch (x.type) {
    case 'founding': return 'la fondation du village';
    case 'harvest-failure': return `la mauvaise récolte ${l}`;
    case 'famine': return `la famine ${l}`;
    case 'storm': return `la tempête ${l}`;
    case 'boat-lost': return `le naufrage ${l}`;
    case 'plague': return `${withArticle(sicknessNoun(String(d['name'])))} ${l}`;
    case 'cold-turn': return `le froid qui a commencé ${y}`;
    case 'warm-turn': return `les années chaudes qui ont commencé ${y}`;
    case 'death': return `la mort ${of('dead')}, ${y}`;
    case 'marriage': case 'elopement': return `le mariage ${melt(w, 'de', all('spouse'))}, ${y}`;
    case 'jilted': return time(`${n('loved')} a préféré ${n('rival')} ${to('jilted')}`);
    case 'inheritance': return `l’héritage ${of('heir')}, ${y}`;
    case 'inheritance-quarrel': return `la querelle d’héritage entre ${n('claimant')} et ${n('heir')}, ${y}`;
    case 'loan': return `les vivres empruntés par ${n('borrower')} ${y}`;
    case 'seizure': return time(`${n('lender')} a pris ${goods(what)} ${to('debtor')}`);
    case 'theft': return `le vol commis par ${n('thief')} chez ${n('victim')} ${y}`;
    case 'false-accusation': return time(`${n('accuser')} a accusé ${n('accused')} à tort`);
    case 'affair': return `les amours cachées ${melt(w, 'de', all('lover'))}`;
    case 'secret-out': switch (d['secret']) {
      case 'affair': return time(`on a su pour ${n('keeper')} et ${n('other')}`);
      case 'child': return time(`on a su qui était le père ${of('other')}`);
      case 'murder': return time(`on a su que ${n('keeper')} avait tué ${n('other')}`);
      case 'theft': return time(`on a su que ${n('keeper')} avait volé`);
      case 'hoard': return time(`on a su que ${n('keeper')} avait caché des vivres`);
      default: return time(`on a su que ${n('keeper')} avait laissé ${n('other')} se noyer`);
    }
    case 'quarrel': return time(`${n('aggressor')} ${taunt(w, x)}`);
    case 'stores-spoiled': return `${what === 'rats' ? 'les rats' : 'la moisissure'} dans les greniers, ${y}`;
    case 'sign': return `${signName(what)} ${l}`;
    case 'red-tide': return `la mer rouge et empoisonnée ${l}`;
    case 'stranding': return `${what === 'whale' ? 'la baleine échouée' : 'le bateau vide échoué'} ${y}`;
    case 'wildfire': return `le feu ${de}, ${y}`;
    case 'landslide': return `l’éboulement ${de}, ${y}`;
    case 'feat': return `l’exploit ${of('hero')}, ${d['died'] ? `mort${e('hero')} en route ${y}` : y}`;
    case 'blackmail': return time(`${n('blackmailer')} a fait payer son silence ${to('squeezed')}`);
    case 'moved-stones': return time(`${n('thief')} a déplacé les bornes ${of('victim')}`);
    case 'plot': return `les mensonges ${of('schemer')} sur ${n('elder')}, ${y}`;
    case 'turned-away': return `les étrangers renvoyés à la mer ${y}`;
    case 'woods-bare': return `les arbres coupés ${at} ${y}`;
    case 'fish-gone': return `les filets vides ${de}, ${y}`;
    case 'beating': return `les coups reçus par ${n('target')} de la main ${of('aggressor')}, ${y}`;
    case 'arson': return `la maison ${of('target')}, brûlée par ${n('aggressor')} ${y}`;
    case 'murder': return `le meurtre ${of('victim')} par ${n('killer')}, ${y}`;
    case 'feud': return `la brouille entre ${pair}`;
    case 'war': return `la bataille entre ${pair}, ${y}`;
    case 'pardon': return `le pardon accordé ${to('guilty')} par ${n('elder')} ${y}`;
    case 'exile': return `le bannissement ${of('guilty')}, ${y}`;
    case 'execution': return `la mise à mort ${of('guilty')}, ${y}`;
    case 'fine': return `l’amende infligée ${to('guilty')} par ${n('elder')} ${y}`;
    case 'elder-contest': return `la dispute pour la chaise d’ancien, ${y}`;
    case 'elder-fall': return `la chute ${of('elder')}, ${e('elder') ? 'ancienne' : 'ancien'} du village, ${y}`;
    case 'discovery': return time(`${n('finder')} a trouvé le secret ${after('de', craft)}`);
    case 'lost-craft': return time(`on a perdu le secret ${after('de', craft)}`);
    case 'castaway': return `l’arrivée ${melt(w, 'de', mark(x.who[0]!.person))}, ${y}`;
    case 'return': return `le retour ${of('returner')}, ${y}`;
    case 'departure': return `le départ ${of('leaver')}, ${y}`;
    case 'monument': return `la pierre dressée par ${n('raiser')} ${y}`;
    case 'birth': return `la naissance ${of('child')}, ${y}`;
    case 'custom': case 'religion': return `les débuts ${melt(w, 'de', custom())}, ${y}`;
    case 'custom-changed': return `le changement de nom ${melt(w, 'de', custom())}, ${y}`;
    case 'custom-end': return `la fin ${melt(w, 'de', custom())}, ${y}`;
    case 'taboo-broken': return time(`${n('breaker')} a enfreint ${custom()}`);
    case 'feast-blood': return `le meurtre ${of('victim')} en pleine fête, ${y}`;
    case 'schism': return `la séparation des fidèles, ${y}`;
    case 'slander': return `l’histoire blessante racontée par ${n('teller')} ${y}`;
    case 'scapegoat': return time(`le village s’est retourné contre ${n('blamed')}`);
    case 'defended': return time(`${n('hero')} a tenu tête à la foule`);
    case 'gift': return time(`${n('giver')} a nourri la maison ${of('receiver')}`);
    case 'rescue': return time(`${n('hero')} a sauvé ${n('saved')}`);
    case 'house-split': return `la fondation de la famille ${d['name']}, ${y}`;
    case 'feud-end': return `la fin de la brouille entre ${pair}, ${y}`;
    case 'input': return `ce qui a été laissé ${at} ${y}`;
    case 'find': return time(`${n('finder')} a trouvé ${thing}`);
    case 'thing-woke': return time(`${thing} s’est mis${te ? 'e' : ''} en marche`);
    case 'thing-quarrel': return `la querelle entre ${n('claimant')} et ${n('keeper')} au sujet ${after('de', thing)}, ${y}`;
    case 'thing-given': return time(`${thing} est revenu${te} à tout le village`);
    case 'thing-copied': return `la copie ${after('de', thing)}, ${y}`;
    case 'thing-end': return `la fin ${after('de', thing)}, ${y}`;
    default: return null;
  }
}
