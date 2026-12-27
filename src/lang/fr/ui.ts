/** Every word of the page around the paper, in French. The reader is "vous", and no sentence says whether that is a man or a woman. */
import type { Failure, Trouble, Where, WrongAddress } from '../../connect/trouble.ts';
import type { Lie } from '../../island/shape.ts';
import type { End } from '../../talk/visits.ts';
import type { Ui } from '../language.ts';
import { OBJECTS } from './objects.ts';
import { after, capital, num } from './words.ts';

const NB = '\u00a0', THIN = '\u202f';
const COAST = ['est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest', 'nord', 'nord-est'];
const an = (kind: string): string => OBJECTS[kind]?.[1] ?? 'quelque chose';
/** A place comes as a title, "Source Claire". */
const left = (kind: string | null, place: string): string => (kind === null ? 'rien' : `${an(kind)} (${place})`);
const wind = (n: number): string => after('à', n % 8 === 0 || n === 4 ? `l’${COAST[n]!}` : `le ${COAST[n]!}`);

const TITLE = 'Le Village de mille ans';
/** What to set so that Ollama lets this page in. A page opened from a file has no address that could be allowed. */
const ollama = (origin: string): string => (/^(null$|file:)/.test(origin) ? 'Ollama ne peut pas laisser entrer une page ouverte comme un fichier. Ouvrez le jeu à son adresse web, ou par un serveur local.' : /^https?:\/\/(localhost|127\.0\.0\.1)(:|$)/.test(origin)
  ? 'Ollama laisse entrer sans façon les pages de cet ordinateur.' : `Il faut lancer Ollama avec OLLAMA_ORIGINS réglé sur ${origin}.`);

export const ui: Ui = {
  page: {
    title: TITLE, how: 'Comment jouer',
    description: 'Un village sur une île, mille ans, dix journaux. Laissez à chaque siècle un objet de notre monde, et lisez ce qu’ils en font.',
    skip: 'Aller au choix', wait: 'Le journal est sous presse.', centuries: 'Siècles', previous: 'Précédent', next: 'Suivant', sound: 'Son',
    noscript: 'Ce journal est écrit par la page elle-même\u00a0: il lui faut JavaScript.',
  },
  languages: { heading: 'Langue', unfinished: 'Cette langue n’est pas terminée. Ce qui manque est marqué. Rien de ce que vous faites ici n’est enregistré.' },
  intro: {
    opening: 'Vingt personnes viennent de débarquer sur une île. Vous allez suivre leur village pendant mille ans.',
    steps: [
      { title: 'Lisez le journal', text: 'Le village en imprime un tous les cent ans. Il est écrit par les villageois, dont la plupart n’y étaient pas.' },
      { title: 'Laissez une chose', text: 'Après chaque journal, vous pouvez laisser sur l’île une chose ordinaire de notre monde. Personne là-bas ne saura ce que c’est.' },
      { title: 'Voyez ce qu’ils en font', text: 'Le journal suivant paraît cent ans plus tard. Peut-être l’auront-ils trouvée d’ici là, et auront-ils décidé à quoi elle sert.' },
    ],
    ending: 'Il y a dix journaux, si le village tient jusque-là, et une dernière page qui n’a pas été écrite sur l’île. Il n’y a rien à gagner, et vous n’avez pas besoin de retenir les noms.',
    saves: 'La partie s’enregistre toute seule dans ce navigateur.', map: (island: string) => `Carte ${after('de', island)}.`, begin: 'Lire le premier journal', back: 'Revenir au journal',
  },
  turn: {
    lastPage: 'La dernière page', century: (n: number, of: number) => `Siècle ${n}${NB}sur${NB}${of}`,
    toYear: (year: number) => `${NB}: an ${year}`, choose: 'Choisir', whatToLeave: ' quoi laisser', toCorrections: `${NB}: rectifications`,
    finaleTitle: (village: string) => `Rectifications${NB}: ${village}`, issueTitle: (paper: string, year: number) => `${paper}, an ${year}`, yearTitle: (year: number) => `An ${year}`,
    lastPrinted: 'La dernière page est imprimée.', yearPrinted: (year: number) => `L’an ${year} est imprimé.`, soFar: (year: number) => `An ${year}`,
  },
  notes: {
    misread: 'Une partie de cette adresse n’a pas pu être lue. Ce n’est peut-être pas le village, ou pas le journal, qu’on voulait vous envoyer.',
    mended: 'La liste de vos villages était abîmée. Elle a été refaite à partir des villages eux-mêmes.',
    otherEdition: 'Cette adresse vient d’une autre édition du jeu. Le village est le même, mais il aura vécu une autre histoire que celle qu’on vous a envoyée.',
    notSaved: 'Ce village n’est pas enregistré.', byLink: 'Ce village est arrivé par un lien, et il n’est pas enregistré.',
    blocked: 'Ce navigateur ne laisse pas le jeu enregistrer quoi que ce soit. Vous pouvez jouer quand même. L’adresse de la page contient toute la partie\u00a0: gardez-la si vous voulez revenir.',
    offer: (why: string, own: string | null) => `${why}${own ? ` Votre village à vous, ${own}, est là où vous l’avez laissé. Celui-ci` : ' Ce village'} sera enregistré si vous laissez quelque chose sur l’île, ou si vous le gardez maintenant.`,
    keepIt: 'Le garder', backTo: (village: string) => `Revenir ${after('à', village)}`,
    otherLife: (village: string) => `Ceci est une autre vie ${after('de', village)}, et elle n’est pas enregistrée.`,
    earlier: (village: string, printed: boolean) => `${village} a été imprimé par une édition plus ancienne du jeu. ${printed ? 'Tout se lit encore ici, mais son' : 'Aucun de ses journaux n’a été terminé, et son'} histoire ne peut pas continuer. On peut fonder de nouveau la même île dans cette édition-ci, et elle vivra une autre histoire.`,
    foundAgain: 'La fonder de nouveau',
    later: (village: string) => `${village} a été enregistré par une édition plus récente du jeu, et celle-ci ne peut pas le lire. On n’y a pas touché.`,
    unreadable: 'Un village enregistré est abîmé et ne peut pas être lu. Il en reste trop peu pour le réimprimer.',
    damaged: (village: string, whole: boolean) => `La copie enregistrée ${after('de', village)} est abîmée et ne peut pas être ouverte. ${whole ? 'On sait encore ce que vous y avez laissé, et ses journaux sont donc réimprimés depuis le début. L’histoire est la même. Les mots peuvent changer.' : 'Il en reste trop peu pour la réimprimer.'}`,
    keepCopy: 'Garder la nouvelle copie', throwDamaged: 'Jeter la copie abîmée', copyNotSaved: (village: string) => `La nouvelle copie ${after('de', village)} n’est pas encore enregistrée.`, anotherNotSaved: 'Ceci est un autre village, et il n’est pas enregistré.',
    copied: (village: string) => `On a aussi joué ${village} dans un autre onglet. Le village de cette page est devenu une copie à part, pour que rien ne se perde.`,
    full: (village: string) => `Il n’y a plus de place dans ce navigateur, et les derniers journaux ${after('de', village)} ne sont pas enregistrés. Jetez un village ci-dessous pour faire de la place, ou gardez l’adresse de cette page, qui contient toute la partie.`, tryAgain: 'Réessayer',
    thrownOut: (village: string) => `Vous avez jeté ${village}. On peut encore le lire ici, mais il n’est plus enregistré.`, thrownElsewhere: (village: string) => `${village} a été jeté dans un autre onglet. On peut encore le lire ici, mais il n’est plus enregistré.`,
    stuck: (village: string) => `Quelque chose s’est mal passé pendant qu’on calculait l’histoire ${after('de', village)}, et elle ne peut pas continuer d’ici. Ce qui est imprimé est à l’abri. Recharger la page peut aider, choisir autre chose aussi.`,
  },
  paper: {
    formerly: (name: string) => `Anciennement ${name}`, number: (n: number) => `Numéro ${n}`, year: (n: number) => `An ${n}`, beside: 'Aussi dans ce numéro',
    editor: (name: string, village: string, island: string) => `Imprimé par ${name} pour le village ${after('de', village)}, sur l’île ${after('de', island)}.`,
    address: (seed: number) => `Ceci est le village ${seed}. L’adresse de cette page contient toute la partie, si vous voulez la transmettre.`,
    nobody: 'Aucun journal n’a paru. Il ne restait personne pour le lire.', never: 'Ce village n’a jamais imprimé de journal.', wait: 'Le journal est sous presse.',
  },
  corrections: {
    motto: 'N’a pas été imprimé sur l’île', years: (last: number) => `Ans 1 à ${last}`, copy: 'Exemplaire unique', where: 'Où cela s’est passé', map: (island: string) => `Carte ${after('de', island)}. Ce qui y est marqué est énuméré ensuite.`,
    row: (from: number, to: number) => (from === to ? `An ${from}` : `${from} à ${to}`), mark: 'Numéro ', afterMark: '. ',
  },
  map: {
    north: 'N',
    // Two lines as even as they can be: "Débarcadère / aux Phoques", but "Bois de la / Botte-Perdue", or neighbors would touch.
    lines: (name: string): [string, string] => {
      const m = /^(\S+(?: \S+)*?) ((?:aux?|de|du|des|d’|à|en) .+|d’.+|\S+)$/.exec(name);
      if (!m) return [name, ''];
      const one = m[1]!, two = m[2]!, late = /^((?:aux?|du|des|de la|à la|de|à|en) )(l’.+|.+)$/.exec(two), evener = late && [`${one} ${late[1]!.trim()}`, late[2]!] as [string, string];
      return evener && Math.max(...evener.map((x) => x.length)) < Math.max(one.length, two.length) ? evener : [one, two];
    },
    lies: ({ where, wind: w }: Lie) => (where === 'reef' ? `Au large, ${wind(w)}` : where === 'shore' ? `Sur la côte, ${wind(w)}` : where === 'middle' ? 'Au milieu de l’île' : `À l’intérieur, ${wind(w)}`),
  },
  choice: {
    title: 'Avant les cent prochaines années', intro: 'Vous pouvez laisser une chose sur l’île. Personne ne vous verra, et personne là-bas ne saura ce que c’est.',
    what: `Que laissez-vous${THIN}?`, where: `Où${THIN}?`, object: (kind: string) => capital(an(kind)), place: (lies: string, sort: string) => `${lies}. ${sort}`,
    map: (island: string) => `Carte ${after('de', island)}. Les quatre lieux sont aussi dans la liste.`, leave: (year: number) => `Laisser, et lire l’an ${year}`, nothing: 'Ne rien laisser', missing: 'Choisissez d’abord l’une des trois, ou ne laissez rien.',
    shore: 'le rivage',
    soFar: 'Ce que vous avez laissé sur l’île jusqu’ici', soFarLine: (year: number, kind: string, place: string) => `An ${year}${NB}: ${left(kind, place)}`, soFarMap: (island: string) => `Carte ${after('de', island)}. Les numéros sont ce que vous avez laissé, dans l’ordre.`,
    left: 'Ce que vous avez laissé ici', youLeft: (kind: string | null, place: string) => (kind === null ? 'Après ce numéro, vous n’avez rien laissé.' : `Après ce numéro, vous avez laissé ${left(kind, place)}.`), again: 'Choisir de nouveau à partir d’ici',
    printAnew: (several: boolean) => (several ? 'Tous les journaux suivants seront réimprimés. Les anciens sont gardés, et vous pourrez y revenir d’ici.' : 'Le prochain journal sera réimprimé. L’ancien est gardé, et vous pourrez y revenir d’ici.'),
    alsoLeft: (kind: string | null, place: string, year: number) => `${kind === null ? 'Une autre fois, vous n’avez rien laissé ici' : `Une autre fois, vous avez laissé ici ${left(kind, place)}`}, et vous avez lu jusqu’à l’an ${year}.`, goBack: 'Y revenir', goBackTo: (kind: string | null, place: string) => (kind === null ? 'Revenir à la fois où vous n’avez rien laissé' : `Revenir à la fois où vous avez laissé ${left(kind, place)}`),
    frozen: 'La suite n’a jamais été imprimée', frozenIntro: 'Ce village a été imprimé par une autre édition du jeu, et celle-ci ne peut pas le continuer. Ce que vous avez se lit toujours.',
    closing: 'Encore une page', closingMissing: 'La dernière page n’est pas ici.', closingOver: 'Il n’y aura plus de journaux. Il reste une page, et elle n’a pas été écrite sur l’île.',
    closingLast: 'C’était le dernier journal. Il reste une page, et elle n’a pas été écrite sur l’île. Elle dit ce qui s’est vraiment passé.', toCorrections: 'Lire les rectifications',
  },
  shelf: {
    title: 'Vos villages', kept: 'Ils sont gardés dans ce navigateur, et nulle part ailleurs.', empty: 'Il n’y a encore rien ici.', blocked: 'Ce navigateur ne laisse pas le jeu garder quoi que ce soit. L’adresse de la page contient toute la partie\u00a0: gardez-la.',
    begin: 'Commencer un autre village', unnamed: (seed: number) => `Village ${seed}`, unreadable: 'Un village qui ne se lit plus',
    line: (e) => `, village ${e.seed}. ${e.done ? 'Joué jusqu’au bout' : e.year === 0 ? 'Aucun journal imprimé pour l’instant' : `An ${e.year} sur ${e.of}`}${e.begun === null ? '' : `, commencé le ${new Date(e.begun).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/^1 /, '1er ')}`}${e.other ? ', imprimé par une autre édition' : ''}${e.language === null ? '' : `, langue${NB}: ${e.language}`}${e.which && `, ${e.which}`}.${e.here ? ' C’est celui de cette page.' : ''}`,
    broken: (here: boolean) => `. La copie enregistrée est abîmée.${here ? ' C’est celle de cette page.' : ''}`,
    apart: (what) => `celui ${what.map(({ year, left: x }) => (x === 'unread' ? `qui n’a pas dépassé l’an ${year}` : x ? `où vous avez laissé ${x.place === null ? an(x.kind) : left(x.kind, x.place)} en l’an ${year}` : `où vous n’avez rien laissé en l’an ${year}`)).join(' et ')}`,
    open: 'Ouvrir', copy: 'Copier l’adresse', throwOut: 'Jeter', sure: (village: string) => `Jeter ${village} pour de bon${THIN}?`, yes: 'Le jeter', no: 'Le garder',
    named: (what, village, which, tongue) => `${{ open: `Ouvrir ${village}`, copy: `Copier l’adresse ${after('de', village)}`, throwOut: `Jeter ${village}` }[what]}${which && `, ${which}`}${tongue && `, ${tongue}`}`,
    addressOf: (village: string) => `L’adresse ${after('de', village)}`, copied: 'L’adresse est copiée. Elle contient toute la partie.', here: `La voici, à copier${NB}: `,
  },
  visit: {
    title: 'Rendre visite à quelqu’un', tag: 'Expérimental', asking: 'On demande qui est à la maison.', see: 'Voir qui est à la maison', intro: (year: number) => `Vous pouvez aller voir une personne en l’an ${year}. Cela ne change rien sur l’île, ni dans les journaux.`,
    nobody: 'Il ne reste personne en âge de recevoir.', who: `Chez qui allez-vous${THIN}?`, option: (name: string, note: string) => `${name}, ${note}`, known: 'Ceux qu’on ne peut pas manquer', rest: 'Tous les autres', one: 'Une personne par siècle. Une fois que vous avez frappé, c’est elle.', knock: 'Frapper',
    ask: (first: string) => `Demander quelque chose à ${first}`, youAsked: `Vous avez demandé${NB}: `, said: (first: string) => `Réponse ${after('de', first)}${NB}: `, answered: (first: string, text: string) => `Réponse ${after('de', first)}${NB}: ${text}`, thinking: (first: string) => `${first} réfléchit.`, stop: 'Arrêter',
    after: { whole: '', cut: 'Il y avait une suite, mais une réponse ne dure pas plus longtemps que cela.', stopped: 'Vous avez arrêté la réponse ici.', lost: 'Le reste de la réponse s’est perdu en route.' } as Record<End, string>,
    fifth: (first: string) => `C’était la cinquième question. ${first} a des choses à faire.`,
    offline: 'Vous êtes hors ligne, et il n’y a donc personne pour répondre. Ce qui est écrit plus haut n’a besoin d’aucune connexion, et le reste du jeu non plus.',
    invite: 'Si vous le voulez, un modèle de langage peut répondre à la place de cette personne. Il vous faut un compte chez un fournisseur, ou un modèle sur votre propre ordinateur. Le jeu est complet sans cela.',
    noRoom: 'Il n’y a plus de place dans ce navigateur pour garder cette visite. Elle durera jusqu’à ce que vous fermiez la page.',
    question: (first: string) => `Votre question à ${first}`, send: 'Demander', left: (n: number, model: string, host: string) => `Il vous reste ${num(n, true)} question${n > 1 ? 's' : ''}. Ce qui revient est inventé par ${model}, chez ${host}. Cela ne fait pas partie de l’histoire.`,
    first: 'Écrivez d’abord une question.', notCounted: 'Vous avez arrêté la question avant la réponse. Elle n’a pas été comptée. Le fournisseur peut tout de même la facturer.',
  },
  connection: {
    connected: (host: string) => `Connexion établie avec ${host}`, connect: 'Connecter un modèle de langage', before: 'Avant de commencer. ',
    where: (host: string) => `Vos questions vont directement de ce navigateur à ${host}. Avec elles part ce que sait cette personne${NB}: son nom, son âge, son caractère, sa famille, ses envies, ses rancunes, l’état du village et les histoires qu’elle raconte. Le fournisseur peut garder ce qu’on lui envoie${THIN}: n’écrivez donc rien de privé.`,
    freeHere: 'Un modèle sur votre propre ordinateur ne coûte rien par réponse.', cost: (cheap: boolean, dollars: number) => `Vous payez chaque réponse au fournisseur. ${cheap ? 'C’est d’ordinaire bien moins d’un centime, mais c’est votre argent' : 'Le prix dépend du modèle'}${NB}: donnez à la clé une limite de dépense basse, par exemple ${dollars} dollars.`,
    keySent: 'La clé n’est envoyée qu’à cette adresse, et nulle part ailleurs. Le jeu n’a pas de serveur et ne la voit jamais.', agree: (host: string) => `J’ai lu ce qui précède, et mes questions peuvent aller à ${host}.`, tick: 'Cochez d’abord la case, pour dire que vous avez lu où vont vos questions.',
    signIn: 'Se connecter avec OpenRouter', signInNote: (dollars: number, days: number, label: string) => `Vous quittez cette page un moment, puis vous y revenez. Le jeu demande à OpenRouter une clé limitée à ${dollars} dollars, qui expire après ${days} jours. Vérifiez là-bas que c’est bien ce qui est écrit. Dans votre compte, la clé s’appelle «${NB}${label}${NB}».`,
    label: TITLE,
    noSignIn: 'Pour se connecter ainsi, il faut ouvrir le jeu à son adresse https. Ici, vous pouvez entrer une clé à la main.', cannotSignIn: 'Ce navigateur ne garde rien pour la page, qui ne peut donc pas vous connecter. Entrez une clé à la main.',
    refused: 'La connexion n’a pas été menée à terme, et aucune clé n’a été gardée. Vous pouvez réessayer, ou entrer une clé à la main.', finishing: 'La connexion avec OpenRouter se termine.', signedIn: 'La connexion avec OpenRouter est faite.',
    remember: 'Retenir sur cet appareil', key: (host: string | null) => (host === null ? 'Ou entrez une clé OpenRouter à la main' : `Clé pour ${host}, s’il en veut une`), notAKey: 'Cela ne ressemble pas à une clé. Une clé est un seul mot, sans espaces.', noKey: 'Entrez d’abord une clé.',
    saveFirst: 'Vous avez changé l’adresse dans les réglages avancés. Enregistrez-la d’abord, pour que la clé aille au bon endroit.',
    keyKept: (host: string, device: boolean, needsModel: boolean) => `La clé pour ${host} est gardée ${device ? 'sur cet appareil jusqu’à ce que vous la fassiez oublier' : 'jusqu’à la fermeture de cet onglet'}.${needsModel ? ' Entrez maintenant le nom d’un modèle qui s’y trouve, et enregistrez-le.' : ''}`,
    aKeyIsKept: (host: string, device: boolean) => `Une clé pour ${host} est gardée ${device ? 'sur cet appareil, jusqu’à ce que vous la fassiez oublier' : 'jusqu’à la fermeture de cet onglet'}.`, notRemembered: 'Si vous ne la faites pas retenir, la clé disparaît quand vous fermez cet onglet. Ne la faites retenir que sur un appareil qui n’est qu’à vous.',
    forgotten: 'La clé est oubliée ici. Pour qu’elle ne serve plus nulle part, supprimez-la aussi chez votre fournisseur.', forget: 'Oublier la clé', use: 'Utiliser cette clé',
    advanced: 'Réglages avancés', any: 'Tout service qui offre un /chat/completions compatible avec OpenAI fera l’affaire.', base: 'Adresse du service', model: 'Modèle',
    ollama: (origin: string) => `Pour Ollama sur cet ordinateur, l’adresse est http://localhost:11434/v1, le modèle est un de ceux que vous avez téléchargés, et il ne faut pas de clé. ${ollama(origin)}`, save: 'Enregistrer', toDefault: 'Revenir à OpenRouter',
    saved: (o) => `${o.moved === null ? 'C’est enregistré.' : `Les questions vont maintenant à ${o.moved}.${o.forgotten ? ' La clé de l’ancienne adresse est oubliée.' : ''} Relisez la note ci-dessus, et cochez la case.`}${o.needsModel ? ' Entrez maintenant le nom d’un modèle qui s’y trouve.' : ''}`,
    otherTab: (host: string) => `Un autre onglet a changé la destination des questions. C’est maintenant ${host}.`,
  },

  wrongAddress: (w: WrongAddress) => ({
    incomplete: 'Cette adresse n’est pas complète. Elle devrait ressembler à https://example.com/v1, ou à http://localhost:11434/v1.',
    insecure: 'L’adresse doit commencer par https://. Seul un serveur sur cet ordinateur peut utiliser http://, comme http://localhost ou http://127.0.0.1.',
    extra: 'Enlevez les noms, les mots de passe et tout ce qui suit un point d’interrogation. La clé a sa propre case.',
  })[w],
  /** What the provider said is in its own language, and is quoted. */
  trouble: (f: Failure, w: Where): string => {
    const { host, own } = w, q = (x: string): string => `«${NB}${x}${NB}»`, said = f.detail ? ` Il a répondu${NB}: ${q(f.detail)}${/[.!?…]$/.test(f.detail) ? '' : '.'}` : '';
    const texts: Record<Trouble, () => string> = {
      key: () => (w.hasKey ? `${host} n’a pas accepté la clé. Elle est peut-être mal recopiée, ou plus valable. Faites-la oublier ci-dessous, et recommencez la connexion.` : `${host} veut une clé, et aucune n’a été entrée.`),
      credit: () => `Il n’y a plus de crédit pour cela chez ${host}, ou la clé a atteint sa limite de dépense. ${own ? 'Vous pouvez ajouter du crédit ou relever la limite dans votre compte, sur openrouter.ai.' : 'Votre compte là-bas vous dira lequel des deux.'}${said}`,
      rate: () => `${host} reçoit trop de questions en ce moment, de vous ou de tout le monde. Attendez une minute, puis redemandez.${said}`,
      model: () => `${host} ne connaît pas le modèle ${q(w.model)}. Vérifiez le nom du modèle${own ? '' : ' et l’adresse'} dans les réglages avancés.${own ? ' Les noms sont sur openrouter.ai/models.' : ' L’adresse finit d’ordinaire par /v1.'}${said}`,
      blocked: () => `Le navigateur n’a pas pu joindre ${host}. ${w.local ? `Le serveur ne tourne peut-être pas, ou n’autorise pas cette page. ${ollama(w.origin)} Dans LM Studio, activez ${q('Enable CORS')}. Certains navigateurs demandent aussi la permission, ou refusent, avant qu’une page parle à cet ordinateur.` : 'L’adresse est peut-être fausse, le serveur en panne, ou fermé aux pages web. Un bloqueur de publicité peut aussi en être la cause.'}`,
      offline: () => 'Vous êtes hors ligne. Le portrait ci-dessus n’a besoin d’aucune connexion, et le reste du jeu non plus.',
      timeout: () => `${host} a mis trop longtemps, et la question a été abandonnée.${w.local ? ' Un modèle sur votre propre ordinateur peut être lent, surtout la première fois. Un plus petit fera peut-être mieux.' : ' Vous pouvez redemander.'}`,
      busy: () => (w.local ? `Le serveur de votre ordinateur n’a pas pu répondre.${said || ' Il est peut-être encore en train de charger le modèle.'} Vous pouvez redemander, ou essayer un modèle plus petit.` : `${host} a ses propres ennuis. Réessayez plus tard.${said}`),
      refused: () => `${host} n’a pas voulu répondre à cela.${said || ' C’est peut-être la question, ou bien la clé n’a pas droit à ce modèle.'}`,
      stream: () => `${host} ne sait pas envoyer une réponse morceau par morceau. C’est noté. Redemandez, et la réponse viendra d’un seul coup.`,
      empty: () => `La réponse ${after('de', host)} était vide. Certains modèles usent toute la longueur permise à réfléchir pour eux-mêmes. Un autre fera peut-être mieux.`,
      garbled: () => `${host} a répondu quelque chose d’illisible. Ce n’est peut-être pas une adresse qui sert à converser.`,
      other: () => `${host} n’a pas pris la question.${said}`,
    };
    return texts[f.kind]();
  },
  signInTrouble: (f: Failure): string => {
    switch (f.kind) {
      case 'offline': return 'Vous êtes hors ligne, et la connexion n’a pas pu se terminer. Recommencez quand le réseau sera revenu.';
      case 'blocked': return 'Le navigateur n’a pas pu joindre openrouter.ai pour terminer la connexion. Réessayez, ou entrez une clé à la main.';
      case 'timeout': case 'busy': case 'rate': return 'OpenRouter a mis trop longtemps à terminer la connexion. Réessayez dans une minute.';
      default: return 'OpenRouter n’a pas terminé la connexion. Le code qu’il a donné a peut-être déjà servi, ou expiré. Connectez-vous encore une fois, ou entrez une clé à la main.';
    }
  },
};
