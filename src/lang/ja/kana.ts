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
/** Half of all families end in one of these two, which came out as グレケルル and コウキュン letter by letter. No other name has the kana that take their place. */
const TAILS: Record<string, string> = { ell: 'ール', un: 'ン' };
const U: Record<string, string> = { b: 'ブ', c: 'クゥ', ch: 'チュ', d: 'ドゥ', f: 'フ', g: 'グ', j: 'ジュ', k: 'ク', l: 'リュ', m: 'ム', n: 'ヌ', p: 'プ', r: 'ル', s: 'ス', sh: 'シュ', t: 'トゥ', th: 'ツ', v: 'ヴ', w: 'ウ', z: 'ズ' };
/** Kana that happen to say something no paper should call a person: an insult, a pronoun, a mother, a snack. The first vowel is written twice, as no other name has it. */
const UNKIND = /^(シネ|バカ|ゲリ|ハゲ|ボケ|ゴミ|エタ|シナ|カス|アホ|チビ|デブ|ブタ|ガキ|ボロ|ヘタ|タマ|キモ|マラ)(?=$|イ|ア)/;
const WORDS = new Set(('オナラ オシリ シリ シラミ ゲロ ヘソ コロス ジサツ ジゴク ドク テロ チョン メス ダメ ヤダ マジ ゴリラ バナナ レタス ゴマ カレー サラダ サラミ コーラ ピザ ケーキ パン カメラ ピアノ トヨタ ソニー コピー カルト '
  + 'アニ アネ オヤ ハハ ババ ジジ ママ パパ カレ オレ ボク キミ アレ ソレ コレ ダレ ナニ ナゼ ドコ ココ ダカラ サテ マタ デモ ドモ モノ ミナ ミカタ テキ アタマ ハナ ハラ ハカ ノド リョコウ ' // What the player leaves is called this in our time, and no name may give it away.
  + 'ゴム ザル アヒル クマ カード テープ ベル レンズ ノーム トランク メジャー トイレ キューブ').split(' '));
const AGAIN: readonly [RegExp, string][] = [[/(?:ァ|ャ|^[アカガサザタダナハバパマヤラワ])$/, 'ア'], [/(?:ィ|^[イキギシジチニヒビピミリ])$/, 'イ'], [/(?:ゥ|ュ|^[ウクグスズツヌフブプムルヴ])$/, 'ウ'], [/(?:ェ|^[エケゲセゼテデネヘベペメレ])$/, 'エ'], [/(?:ォ|ョ|^[オコゴソゾトドノホボポモヨロ])$/, 'オ']];
function twice(out: string): string {
  // オオナラ would only make it a big one.
  if (out.length > 2 && out.startsWith('オ')) return out.charAt(0) + twice(out.slice(1));
  const head = /^.[ァィゥェォャュョ]?/.exec(out)![0];
  return head + (AGAIN.find(([x]) => x.test(head))?.[1] ?? '') + out.slice(head.length);
}

export function kana(name: string): string {
  let out = '';
  const s = name.toLowerCase();
  for (let i = 0; i < s.length;) {
    const c = /^(?:ch|sh|th|[bcdfghjklmnprstvwyz])/.exec(s.slice(i))?.[0] ?? '', at = VOWELS.indexOf(s.charAt(i + c.length)), v = s.charAt(i + c.length) !== '' && at >= 0, row = ROWS[c];
    // Not made by the engine.
    if (!row || (c === '' && !v)) return name;
    const tail = s.slice(i + c.length);
    if (tail === 'ell' && c !== '') { out += row[3] + TAILS['ell']!; break; }
    if (tail === 'un' && U[c]) { out += U[c]! + TAILS['un']!; break; }
    const unit = s.slice(i, i + c.length + (v ? 1 : 0));
    i += unit.length;
    out += (i === s.length && ENDS[unit]) || row[v ? at : 5]!;
  }
  // Two long marks in a row, from a name in -rr. No other name has an ア behind one.
  out = out.replace('ーー', 'ーア');
  return UNKIND.test(out) || WORDS.has(out) ? twice(out) : out;
}
