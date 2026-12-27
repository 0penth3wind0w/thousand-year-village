import type { Rules } from '../rules.ts';

/** A word on its own. \b does not know that é is a letter. */
const w = (words: string, more = ''): RegExp => new RegExp(`(?<![\\p{L}])(?:${words})(?![\\p{L}])${more ? `|${more}` : ''}`, 'iu');
export const rules: Rules = {
  modern: {
    umbrella: /parapluie|parasol|ombrelle/i, mirror: /miroir/i, clock: w('horloges?|pendules?|une montre|réveils?', 'réveille-matin'), shoe: /chaussure|soulier|semelle|(?<![?{])\bbaskets?\b/i, globe: /\bglobe|boule à neige/i, duck: w('canards?|canetons?'), glasses: /lunette|bésicles|binocle|\bverres de/i,
    // To whistle by the sea is an old habit, and the verb is allowed. The thing is not.
    whistle: w('sifflets?|arbitres?'), lens: w('loupes?|lentilles?', 'grossissant'), musicbox: /bo[iî]te à musique/i, bear: w('ours|oursons?|peluches?|nounours'),
    // A "carte" can also be a map, so only what is clearly for playing.
    cards: /cartes? à jouer|(?:jeu|paquet) de cartes|as de (pique|cœur|trèfle|carreau)/i, ball: /bowling|\bquilles\b/i, gnome: w('nains?|gnomes?'), teeth: /dentier|dentaire|fausses dents/i, colander: /passoire|(?<!\p{L})tamis(?!\p{L})|égouttoir/iu, key: w('clés?|clefs?'),
    cone: w('cônes?', 'circulation|chantier|balise'), compass: w('boussoles?|compas'), cube: w('cubes?|puzzles?|rubik\\p{L}*', 'casse-tête'), photo: /photo/i, sign: w('stop|octogones?', 'panneau'), suitcase: /valise|bagage/i,
    phone: w('écrans?|piles? électriques?|batteries?', 'téléphon'), tape: /(?<![\p{L}])(?:centi|milli|kilo)?mètres?(?![\p{L}])|ruban à mesurer/iu, cushion: /coussin|péteur|caoutchouc/i, flower: /plastique|artificiel/i, plunger: /ventouse|débouch|toilettes/i,
  },
  slips: new RegExp([
    // Articles that should have melted, and words that should have lost their last letter. Before an h nothing is ever elided. "De les dire" and "de le lui dire" are right.
    '(?<![\\p{L}-])(?:de|à) les? (?=\\p{Ll})(?!lui |leur )(?!\\p{L}+(?:er|ir|re)(?!\\p{L}))', '(?<![\\p{L}-])(?:de|le|la|ne|se|je|me|te|que|lorsque|puisque|jusque) (?!onz|oui|un par)[aeiouyéèêâîôûAEIOUÉÈ]',
    // The same word twice, except for "nous nous" and "vous vous".
    '(?<![\\p{L}])(?!nous |vous )(\\p{L}{2,}) \\1(?!\\p{L})',
    '[\'"]', ' {2}', '\\.\\.(?!\\.)', ' [,.]', '(?<=[\\p{L}\\d])[;!?\u00bb]', ' [;:!?\u00bb]', '\u00ab(?![\u00a0\u202f])',
  ].join('|'), 'u'),
  truth: w('en vérité|en réalité|en fait(?=,)|réellement|à vrai dire|mythes?|(?:le|la) vraie? (?:coupable|voleu(?:r|se)|père|histoire)|n’est pas vrai'),
  found: /trouv|découv|ramass|rapport/i, killed: /tu(?:er|é|ée|ait|a)(?!\p{L})|meurtr|assassin/iu,
};
