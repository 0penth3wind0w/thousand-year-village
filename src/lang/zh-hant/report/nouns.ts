/** Single words for what the engine names, used by the reports, the paper and the finale. */
import type { Claim, Figure, WorldState } from '../../../engine/types.ts';
import { mark } from '../../facts.ts';
import { names } from '../names.ts';

export const placeOf = (w: WorldState, id: number): string => names.place(w.places[id]!.name);
export const house = (name: string): string => `${names.family(name)}家`;
export const who = (w: WorldState, f: Figure | null, unknown = '有人'): string => (f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? house(w.families[f.family]!.name) : unknown);
export const goods = (what: string): string => (what === 'food' ? '糧食' : what === 'land' ? '土地' : names.item(what));

/** Every craft is something that one does: it follows 會, 學 and 教人. */
export const CRAFT: Record<string, string> = {
  nets: '結網', traps: '砌石滬', keel: '造深底船', stars: '看星星行船', salting: '醃魚', jars: '燒封口甕', manure: '用海藻肥田', plough: '犁田', resting: '讓田休耕', terraces: '開梯田',
  ditches: '開水圳', acorns: '做橡實麵包', goats: '養山羊', bark: '煮退燒樹皮', midwife: '接生', boiling: '把水煮開', bones: '接骨', knots: '結繩記事', songs: '編記事歌',
};
/** Those that leave a thing behind: 把{tool}借走. */
export const TOOL: Record<string, string> = { nets: '網子', jars: '封口甕', plough: '犁', knots: '繩結', keel: '深底船' };
/** How somebody came upon it: after the name. */
export const FIRST: Record<string, string> = {
  nets: '織出一張圍得住整群魚的網', traps: '用石頭砌了一圈，退潮時就把魚留在裡面', keel: '造了一條船，船底很深，怎麼晃都不翻', stars: '學會看星星把船開回家', salting: '發現魚埋在海鹽裡，整個冬天都不會壞',
  jars: '燒出一種甕，潮氣和老鼠都進不去', manure: '把海藻翻進累壞的田裡，看著田又活了過來', plough: '拖著一根帶鉤的樹枝走過田，做出第一把犁', resting: '讓大家看見，田空一年，隔年收得更多',
  terraces: '在山坡上切出一階一階的田，種了東西', ditches: '挖溝把水引到田裡', acorns: '把橡實的苦味洗掉，烤成麵包', goats: '把野山羊圈起來，擠出了奶', bark: '煮了一種樹皮，喝了會退燒', midwife: '學會在肚子裡把胎兒轉過來',
  boiling: '注意到把水煮開再喝的人都沒生病', bones: '把一條斷腿接得很好，又可以用來走路了', knots: '開始在繩子上打結，記下債和日子', songs: '把老故事編成歌，這樣比較不容易忘',
};
export const CRIME: Record<string, string> = { murder: '殺人', theft: '偷竊', arson: '放火', 'deadly-arson': '放火燒死人', beating: '打人' };
/** What became of the bad year, by the act of the story about it. */
export const BLOW: Partial<Record<Claim['act'], string>> = { starved: '飢荒', storm: '風暴', drowned: '船難', plague: '疫病', 'failed-harvest': '歉收', buried: '山崩' };
export const DISASTER: Record<string, string> = { plague: '疫病', storm: '風暴', famine: '飢荒', 'boat-lost': '沒回來的船' };
