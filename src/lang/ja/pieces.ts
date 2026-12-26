/**
 * Where a line in large letters may be broken: before a new phrase (文節), so that no particle begins a line and no name is cut in two.
 * The browser's own list of words does most of it. What it cannot know are the names and what this island calls its places and things.
 */
import { OWN } from './names.ts';

/** Words the browser's list takes apart. */
const HERE = ['村おさ', '教え守り', '忘れじ', '跡取り', '石積み', '手鏡', '船着き場', '流行り病', '言い伝え', '寄り合い', '一人残らず', '裁き手', '測り手', '語り手', '織り手', '誰も', '何も', '一つ', '二つ', '三つ', '一人', '二人', '三人'];
/** A name of a person, with what is said before it left to itself, or a number with what is counted. */
const own = new RegExp(`(${[...OWN, ...HERE].sort((a, b) => b.length - a.length).join('|')}|[ァ-ヴー]+(?=・)|・[ァ-ヴー]+(?:[二三四五六七八九十]+世)?|[ァ-ヴー]{2,}家?|\\d+[年歳番号]?|[〇一二三四五六七八九十百千]+(?:人|年|歳|度|艘|匹|頭|羽|枚|本|軒|晩|日|夜|つ|代|世紀|世)?)`, 'u');
/** Words in kana that begin a phrase. All others hang on to what stands before them. */
const STARTS = /^(?:もう|まだ|また|なぜ|どこ|どう|どの|どれ|ここ|そこ|この|その|これ|それ|あの|いつ|すべて|すっかり|やはり|ようやく|ついに|ただ|まず|とうとう|たった|ひとり|みんな|さらに|しかし|それでも|ほか|ある|うちの|わが|よそ|ゆうべ|きのう|きょう|ひととき)/u;
const CLOSES = /^[、。！？」』）】〉》・：；…―ーぁぃぅぇぉっゃゅょァィゥェォッャュョ]/u, OPENS = /[「『（【〈《]$/u, PREFIX = /^(?:[「『（]?(?:お|ご|また|もう|たった|第|不|無|未|新|旧|元|全|各|毎|約|計|同|その|この|どの|あの))$/u;
/** The second half of a verb or a noun made of two, and である. */
const HALF = /^(?:続け|始め|終え|終わ|合[いうわっ]|出[すしさ]|直[すしさ]|返[すしさ]|込[みむま]|方$|手$|者$)/u, STEM = /[いきしちにひみりぎじびえけせてねめれげべ]$/u;
const HIRAGANA = /^[ぁ-ゖー]+$/u, HAN = /[一-龠々]$/u, HEAD = /^[一-龠々]/u;

let list: Intl.Segmenter | null = null;
/** An old browser has no list, and breaks where it likes, as before. */
const split = (part: string): string[] => ('Segmenter' in Intl ? [...(list ??= new Intl.Segmenter('ja', { granularity: 'word' })).segment(part)].map((s) => s.segment) : [...part]);
export function pieces(line: string): string[] {
  const out: string[] = [];
  for (const [i, part] of line.split(own).entries()) for (const x of i % 2 === 0 ? split(part) : part.startsWith('・') ? ['・', part.slice(1)] : [part]) {
    if (x === '') continue;
    const last = out.at(-1);
    const joins = last !== undefined && (CLOSES.test(x) || OPENS.test(last) || PREFIX.test(last)
      || (/で$/u.test(last) && /^あ[るりっろ]/u.test(x)) || (HALF.test(x) && STEM.test(last) && HAN.test(last.slice(0, -1)))
      || (HIRAGANA.test(x) && !/[、。！？]$/u.test(last) && !(STARTS.test(x) && /[のはがをにでともへ」』]$/u.test(last)))
      || (HEAD.test(x) && HAN.test(last) && last.length + x.length <= 6));
    if (joins) out[out.length - 1] = last + x; else out.push(x);
  }
  return out;
}
