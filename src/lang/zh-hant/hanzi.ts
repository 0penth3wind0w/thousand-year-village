/**
 * The engine's names in Chinese characters, as foreign names are written in Taiwan: 雷爾南, 喬菈, 哈澤恩. One syllable is one character wherever
 * that can be, also when English needs three letters for its vowel, so that most names have two or three. Every sound has a character
 * of its own, and two names never become one. `tests/lang/zh-hant/names.test.ts` tries all of them.
 *
 * What a character must not be: a word that begins or ends clauses (能, 可, 和, 曾, 肯), something the village has every day (春, 湯, 孫), or half of
 * a joke at the end of a name (達賴, 阿拉, 歐巴).
 */
const VOWELS = ['a', 'e', 'i', 'o', 'u', 'ai', 'ei', 'ou'];
/** With a, e, i, o, u, ai, ei and ou behind it, and with none. A family in -ow has the sound of ou. Where a ＊ stands there is no good character, and the vowel takes two. */
const ROWS: Record<string, string> = {
  '': '亞艾伊歐烏＊＊＊＊', b: '巴貝畢柏卜拜蓓鮑布', c: '喀策祈科顧＊＊＊克', ch: '查徹齊丘楚柴＊曹＊', d: '達戴迪多杜黛狄竇德', f: '法費菲佛傅＊斐孚弗', g: '嘉葛吉戈古蓋桂高格', h: '哈赫希霍胡海郝侯＊',
  j: '賈傑季喬朱＊捷周＊', k: '卡凱基柯庫＊魁寇克', l: '勞蕾利洛盧萊雷婁勒', m: '馬梅米莫穆麥玫牟姆', n: '納聶尼諾努奈倪瑙恩', p: '帕佩皮珀普派裴＊＊', r: '拉瑞里羅魯徠芮饒爾', s: '薩賽西索蘇蔡薛梭斯',
  sh: '夏雪席蕭舒施佘邵許', t: '塔泰提托圖邰＊陶特', th: '莎榭錫碩素戚＊韶特', v: '瓦韋維渥伍＊薇武夫', w: '華魏威沃吳懷衛＊＊', y: '雅葉儀約宇嚴易尤＊', z: '札澤茲佐祖翟哲鄒＊',
};
/** The last syllable of a name in a vowel, which is a woman's name or a village's. */
const LAST: Record<string, string> = { ba: '芭', da: '妲', la: '菈', ma: '瑪', na: '娜', ji: '姬', li: '莉', ni: '妮', ri: '麗', ti: '緹' };
/** With a, e, i, o and u, and an n behind it. */
const WITH_N: Record<string, string> = {
  '': '安恩殷昂鄔', b: '班彬賓邦奔', c: '侃琛琴孔群', ch: '昌陳沁崇椿', d: '丹登丁棟敦', f: '樊豐芬方馮', g: '甘庚金貢鞏', h: '韓亨欣洪宏', j: '詹甄晉鍾君', k: '坎鏗欽康昆', l: '蘭廉林隆倫', m: '曼孟敏蒙明', n: '楠南寧儂農', p: '潘彭平龐蓬',
  r: '冉仁麟榮潤', s: '桑森辛宋蓀', sh: '尚申盛商順', t: '坦騰汀棠彤', th: '燦岑秦頌淳', v: '范雯聞汪汶', w: '宛溫文翁婉', y: '楊顏英雍雲', z: '贊臻津宗尊',
};
const SYLLABLE = /^(ch|sh|th|[bcdfghjklmnprstvwyz]?)(ai|ei|ey|ay|ou|ow|[aeiou])/;

export function hanzi(name: string): string {
  let out = '', syllables = 0;
  const s = name.toLowerCase(), row = (c: string, v: string): string => {
    const x = ROWS[c]!.charAt(VOWELS.indexOf(v));
    return x === '＊' ? ROWS[c]!.charAt(VOWELS.indexOf(v.charAt(0))) + (v.endsWith('i') ? '伊' : '烏') : x;
  };
  for (let i = 0; i < s.length;) {
    const rest = s.slice(i), m = SYLLABLE.exec(rest);
    if (rest === 'holm') return `${out}霍姆`;
    if (m) {
      const c = m[1]!, v = m[2]!.replace('y', 'i').replace('w', 'u'), after = rest.slice(m[0].length), alone = syllables === 0 && after.length <= 2 && /^r?n$/.test(after);
      syllables++;
      // The n belongs to the next syllable if a vowel follows it. A name of one syllable keeps two characters: 札恩, and 札爾恩 with an r.
      if (v.length === 1 && /^n(?![aeiou])/.test(after) && !alone) { out += WITH_N[c]!.charAt(VOWELS.indexOf(v)); i += m[0].length + 1; continue; }
      if (alone && after === 'rn') return `${out}${row(c, v)}爾恩`;
      // -ia and -ae are the only two vowels that stand side by side.
      const last = after === '' || (v === 'i' && after === 'a');
      out += out !== '' && last ? LAST[c + v] ?? row(c, v) : row(c, v);
      i += m[0].length;
      continue;
    }
    const c = /^(?:ch|sh|th|ck|[bcdfghjklmnprstvwyz])/.exec(rest)?.[0];
    // Not made by the engine.
    if (c === undefined) return name;
    // -ern is one sound at the end, -err is not -er, and -ell is not -el.
    if (rest === 'rn') return `${out}恩`;
    if (rest === 'rr') return `${out}魯`;
    if (rest === 'll') return `${out}洛`;
    if (c === 'l' && rest.startsWith('lt')) { out += '爾'; i++; continue; }
    const x = c === 'ck' ? '科' : ROWS[c]!.charAt(8);
    if (x === '＊') return name;
    out += x; i += c.length;
  }
  return out;
}
/** Every character used, for the test. */
export const ALL = [...Object.values(ROWS).join('').replace(/＊/g, ''), ...Object.values(WITH_N).join(''), ...Object.values(LAST), '霍', '姆', '伊', '烏'];
