/** What every object truly was, and a remark on each reading. As in `src/lang/en/finale/bank/objects.ts`. */
import type { ObjectTruth } from '../../../language.ts';

export const TRUTHS: Readonly<Record<string, ObjectTruth>> = {
  cube: {
    head: '立体パズルだった。',
    what: ['色をばらばらにして、また揃える。十秒で済むか、一生かかる。', '置いたときには、全部揃っていた。長くそのままだったためしはない。'],
    near: {
      families: '六つの家族がいて、それぞれに壁が一枚ある。十秒で全員を家に帰せる人もいるが、だからといって幸せそうでもない。',
      order: '整っていて、誰かが触った。まったくそのとおりのことが起きたし、いつもそうなる。',
      quiet: 'そのために買うものである。',
      fields: 'どこの絵図でもなかった。もっとも、小さな四角でできてはいる。そして人は、四角い土地のことでよく争う。',
    },
    woke: '一つの面が揃った', stays: '前より乱れてはいない。',
  },
};
