/**
 * The engine's names in katakana. The engine makes them of Latin letters, and many of those sound alike in Japanese: l and r, th
 * and s, b with and without a u behind it. So every letter or pair of letters has kana of its own here, whether it is followed by a
 * vowel or not, and two names never become one. `tests/lang/ja/names.test.ts` tries all of them.
 */
const VOWELS = 'aiueo';
/** With a, i, u, e and o behind it, and with none. */
const ROWS: Record<string, readonly [string, string, string, string, string, string]> = {
  '': ['ア', 'イ', 'ウ', 'エ', 'オ', ''],
  b: ['バ', 'ビ', 'ビュ', 'ベ', 'ボ', 'ブ'], c: ['クァ', 'クィ', 'クゥ', 'クェ', 'クォ', 'ッ'], ch: ['チャ', 'チ', 'チュ', 'チェ', 'チョ', 'ッチ'], d: ['ダ', 'ディ', 'デュ', 'デ', 'ド', 'ドゥ'], f: ['ファ', 'フィ', 'フュ', 'フェ', 'フォ', 'フ'], g: ['ガ', 'ギ', 'ギュ', 'ゲ', 'ゴ', 'グ'],
  h: ['ハ', 'ヒ', 'ヒュ', 'ヘ', 'ホ', 'ッハ'], j: ['ジャ', 'ジ', 'ジュ', 'ジェ', 'ジョ', 'ッジ'], k: ['カ', 'キ', 'キュ', 'ケ', 'コ', 'ク'], l: ['リャ', 'リィ', 'リュ', 'リェ', 'リョ', 'ル'], m: ['マ', 'ミ', 'ミュ', 'メ', 'モ', 'ム'], n: ['ナ', 'ニ', 'ニュ', 'ネ', 'ノ', 'ン'], p: ['パ', 'ピ', 'ピュ', 'ペ', 'ポ', 'プ'],
  r: ['ラ', 'リ', 'ルゥ', 'レ', 'ロ', 'ー'], s: ['サ', 'スィ', 'スュ', 'セ', 'ソ', 'ス'], sh: ['シャ', 'シ', 'シュウ', 'シェ', 'ショ', 'シュ'], t: ['タ', 'ティ', 'テュ', 'テ', 'ト', 'トゥ'], th: ['ツァ', 'ツィ', 'ツゥ', 'ツェ', 'ツォ', 'ツ'],
  v: ['ヴァ', 'ヴィ', 'ヴュ', 'ヴェ', 'ヴォ', 'ヴ'], w: ['ワ', 'ウィ', 'ウゥ', 'ウェ', 'ウォ', 'ウ'], y: ['ヤ', 'イィ', 'ユ', 'イェ', 'ヨ', 'イ'], z: ['ザ', 'ズィ', 'ズュ', 'ゼ', 'ゾ', 'ズ'],
};
/** At the end of a name, d and t can sound as they are written, as long as a place that ends in do or to is written long. */
const ENDS: Record<string, string> = { d: 'ド', t: 'ト', do: 'ドォ', to: 'トォ' };
/** Kana that happen to say something no paper should call a person. The vowel is written twice, as no other name has it. */
const UNKIND = /^(シネ|バカ|ゲリ|ハゲ|ボケ|ゴミ|エタ|シナ|カス|アホ|チビ|デブ|ブタ|ガキ|ボロ|ヘタ|タマ|キモ|マラ)(?=$|イ|ア)/;
const TWICE: Record<string, string> = { シ: 'シイ', バ: 'バア', ゲ: 'ゲエ', ハ: 'ハア', ボ: 'ボオ', ゴ: 'ゴオ', エ: 'エエ', カ: 'カア', ア: 'アア', チ: 'チイ', デ: 'デエ', ブ: 'ブウ', ガ: 'ガア', ヘ: 'ヘエ', タ: 'タア', キ: 'キイ', マ: 'マア' };

export function kana(name: string): string {
  let out = '';
  const s = name.toLowerCase();
  for (let i = 0; i < s.length;) {
    const c = /^(?:ch|sh|th|[bcdfghjklmnprstvwyz])/.exec(s.slice(i))?.[0] ?? '', at = VOWELS.indexOf(s.charAt(i + c.length)), v = s.charAt(i + c.length) !== '' && at >= 0, row = ROWS[c];
    // Not made by the engine.
    if (!row || (c === '' && !v)) return name;
    const unit = s.slice(i, i + c.length + (v ? 1 : 0));
    i += unit.length;
    out += (i === s.length && ENDS[unit]) || row[v ? at : 5]!;
  }
  // Two long marks in a row, from a name in -rr. No other name has an ア behind one.
  return out.replace('ーー', 'ーア').replace(UNKIND, (x) => TWICE[x.charAt(0)]! + x.slice(1));
}
