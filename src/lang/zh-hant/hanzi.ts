/**
 * The engine's names in Chinese characters, as foreign names are written in Taiwan. Every syllable has a character of its own that no
 * other syllable has, so two names never become one. `tests/lang/zh-hant/names.test.ts` tries all of them.
 */
const VOWELS = 'aeiou';
/** With a, e, i, o and u behind it, and with none. */
const ROWS: Record<string, string> = {
  '': '阿艾伊歐烏', b: '巴貝比波布卜', c: '喀策齊寇酷克', ch: '查徹琪丘楚奇', d: '達黛迪多杜德', f: '法費菲佛傅弗', g: '加蓋吉戈古格', h: '哈海希霍胡赫', j: '賈傑季喬朱姬', k: '卡柯基科庫可', l: '拉萊利洛盧勒', m: '瑪梅米莫穆姆', n: '娜奈妮諾努恩',
  p: '帕佩皮珀普浦', r: '菈雷里羅魯爾', s: '薩瑟西索蘇斯', sh: '夏雪席紹舒許', t: '塔泰提托圖特', th: '莎榭錫梭粟思', v: '瓦薇維渥武夫', w: '華韋威沃吳伍', y: '雅葉儀約尤宜', z: '札澤茲佐祖子',
};
/** With a vowel and an n behind it. Where there is none, the n stands alone. */
const WITH_N: Record<string, string> = {
  an: '安', ban: '班', dan: '丹', fan: '凡', gan: '甘', han: '漢', jan: '詹', kan: '坎', lan: '蘭', man: '曼', nan: '南', pan: '潘', ran: '冉', san: '桑', shan: '珊', tan: '坦', than: '燦', van: '范', wan: '萬', yan: '揚', zan: '贊', chan: '昌',
  ben: '本', den: '登', fen: '芬', gen: '根', hen: '亨', jen: '珍', ken: '肯', len: '稜', men: '孟', nen: '能', pen: '彭', ren: '仁', sen: '森', shen: '申', ten: '騰', then: '岑', ven: '文', wen: '溫', yen: '顏', zen: '曾', chen: '陳',
  in: '因', bin: '賓', din: '丁', gin: '金', hin: '欣', jin: '晉', kin: '欽', lin: '林', min: '敏', nin: '寧', pin: '平', sin: '辛', shin: '盛', tin: '汀', yin: '英', zin: '津', chin: '沁',
  bon: '邦', don: '東', fon: '方', gon: '貢', hon: '洪', kon: '康', lon: '隆', mon: '蒙', non: '農', pon: '龐', ron: '榮', son: '宋', shon: '商', ton: '湯', won: '翁', yon: '永', zon: '宗', chon: '鍾',
  un: '鄔', dun: '敦', gun: '袞', hun: '宏', jun: '君', kun: '昆', lun: '倫', run: '潤', sun: '孫', shun: '順', tun: '屯', wun: '聞', yun: '雲', zun: '尊', chun: '春',
};

export function hanzi(name: string): string {
  let out = '';
  const s = name.toLowerCase();
  for (let i = 0; i < s.length;) {
    const c = /^(?:ch|sh|th|[bcdfghjklmnprstvwyz])/.exec(s.slice(i))?.[0] ?? '', next = s.charAt(i + c.length), v = next === '' ? -1 : VOWELS.indexOf(next), row = ROWS[c];
    // Not made by the engine.
    if (row === undefined || (c === '' && v < 0)) return name;
    const all = `${c}${v < 0 ? '' : next}`, whole = WITH_N[`${all}n`];
    // The n belongs to the next syllable if a vowel follows it.
    if (v >= 0 && whole !== undefined && /^n(?![aeiou])/.test(s.slice(i + all.length))) { out += whole; i += all.length + 1; continue; }
    // The two letters at the end of so many families are one sound, and -holm is always written short.
    if (s.slice(i) === 'holm') return `${out}霍姆`;
    if (s.slice(i, i + 2) === 'ck') { out += '克'; i += 2; continue; }
    out += row.charAt(v < 0 ? 5 : v);
    i += all.length;
  }
  return out;
}
/** Every character used, for the test. */
export const ALL = [...Object.values(ROWS).join(''), ...Object.values(WITH_N)];
