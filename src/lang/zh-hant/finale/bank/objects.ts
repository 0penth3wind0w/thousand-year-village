/** What every object truly was, and a remark on each reading. As in `src/lang/en/finale/bank/objects.ts`. */
import type { ObjectTruth } from '../../../language.ts';

export const TRUTHS: Readonly<Record<string, ObjectTruth>> = {
  cube: {
    head: '那是一個魔術方塊。',
    what: ['先把顏色轉亂，再把顏色轉回來。有人花十秒，有人花一輩子。', '你放下的時候，它六面都是好的。這種事向來維持不久。'],
    near: {
      families: '確實有六戶人家，每一戶都有自己的一面牆。有人十秒鐘就能讓他們全部回家，也沒有因此比較快樂。',
      order: '本來好好的，然後有人碰了它。事情就是這樣，而且每次都是這樣。',
      quiet: '大家買它，就是為了這個。',
      fields: '它不是任何地方的地圖。不過它確實是由小方格組成的，而人為了方格吵架，也是常有的事。',
    },
    woke: '有一面轉回來了', stays: '它沒有比以前更亂。',
  },
};
