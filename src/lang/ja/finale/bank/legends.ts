/** The village's legends and customs, set right. As in `src/lang/en/finale/bank/legends.ts`. */
export const MARVELS: Readonly<Record<string, readonly [correction: string, put: string]>> = {
  'no-shadow': ['影なら、ほかの物と同じようにある。', '影がないこと'],
  'dreamed-first': ['夢に見た人はいない。見ようがなかった。', '夢'],
};
export const LEGEND_LINES: Readonly<Record<string, readonly string[]>> = {};
/** What everybody did, in the past: it follows 322年から、. */
export const RULES: Readonly<Record<string, string>> = {
  'shun-place': '{place}に足を踏み入れる者はいなかった',
  'shun-water': '{place}へ舟を出す者はいなかった',
  'shun-food': '{food}は食べてはならないことになっていた',
  'shun-family': '{fam}家とは縁組してはならないことになっていた',
  'bar-from-rule': '{fam}家の者は村おさになれなかった',
  'share-food': '食べ物のある者は分けなければならなかった',
  'punish-theft': '盗人は一人も許されないことになっていた',
  'punish-blood': '流した血は償わなければならなかった',
  'forgive-debts': '古い貸しは帳消しになった',
  'welcome-strangers': '海から来た者は誰でも迎え入れた',
  honor: '毎年{x}のための祭りが開かれた',
  remember: '毎年、死んだ人々のための日があった',
  'keep-peace': '毎年、誰も人に手を上げない日があった',
  offering: '{harvest}のいちばんいいところが{place}に置かれた。受け取る者はいない',
  'keep-fire': '{place}では火が夜通し焚かれた',
  'close-doors': '海から来た者は、誰も岸に上げてもらえなかった',
  wash: 'パンや病人に触る前には手を洗った',
  unname: '{x}の名を口にしてはならないことになっていた',
  'shun-act': '{act:て}はならないことになっていた',
  'empty-seat': '年に一晩、どの食卓でも席が一つ空けられた',
  'must-act': '誰もが{act:なければ}ならなかった',
  'thing-feast': '毎年「{name}」という祭りが開かれた',
};
/** What a retelling did to a deed. */
export const TURNED: Readonly<Record<string, string>> = {
  sacrificed: '殺しが捧げものになった', martyred: '罪人が正しさのために死んだ人になった', left: '追放が船出になった', guarded: '食べ物を隠したことが、最後の種を守ったことになった', 'took-for-poor': '盗みが貧しい者への施しになった',
  saved: '見殺しが人助けになった', abandoned: '人助けが見殺しになった', hoarded: '食べ物を分けたことが、隠したことになった', ended: '元凶だと言われていた者が、災いを終わらせた人になった',
};
