/** What never came out, and which headlines were wrong or right. As in `src/lang/en/finale/bank/secrets.ts`. */
export const SECRET_LINES: Readonly<Record<string, readonly string[]>> = {
  // ---------- killings ----------
  'murder.title': [
    `是{k}做的。`,
    `是{k}。`,
  ],
  'murder.did': [
    `{y}年，有人在{place}發現{v}死了。殺人的是{k}，當時{kage}歲。`,
    `{y}年，{vage}歲的{v}在{place}給人殺了。是{k}，{kage}歲。`,
    `{y}年，{k}在{place}殺了{v}，然後就回家了。`,
  ],
  'murder.why': [
    `起因是{cause}。`,
    `為的是{cause}。`,
  ],
  'murder.asked': [
    `本報說不出是誰。`,
    `本報沒有寫名字，因為本報不知道。`,
  ],
  'murder.saw': [`{s}看見了，向{k}要了點東西當封口費，就沒有說出去。`],
  'murder.elder': [`{ey}年，村子推{k}當了頭人。`],
  'murder.lived': [
    `{k}又活了{gap}，{dage}歲過世。這件事始終沒有傳出來。`,
    `{gap}以後，{k}過世，{dage}歲，一次也沒有提起過。`,
  ],
  'murder.soon': [`{k}在{dy}年過世，到最後一個字也沒有說。`],
  'murder.gone': [`{dy}年，{k}離開了島，沒有說為什麼。`],
  'murder.now': [`{k}還活著，今年{kage2}歲。`],
  'murder.obituary': [
    `{oy}年，本報登過{他 k}的訃聞，沒有提到這件事。`,
    `{oy}年那一期，本報登了訃聞，還找了幾句好話來說。`,
  ],
  'murder.blamed': [
    `大家都說是{x}。不是。`,
    `講到後來，就都說是{x}了。人不是{他 x}殺的。`,
  ],
  'murder.praised': [`大家記得{k}，是為了別的事：一個好鄰居。`],
  // ---------- the wrong person ----------
  'framed.title': [
    `{x}沒有拿。`,
    `不是{x}。`,
  ],
  'framed.did': [
    `{y}年，{t}拿走了{what}，背黑鍋的卻是{x}。{a}當著大家的面說是{他 x}，沒有人去問{t}。`,
    `{y}年，{a}告訴全村，{x}偷了{what}。{x}沒有偷。偷的是{t}。`,
    `{y}年，{what}不見了。{a}認定是{x}，也說出口了。偷的是{t}，在旁邊聽著，什麼也沒說。`,
  ],
  'framed.led': [
    `事情沒有就這樣算了，接下來是{after}。`,
    `這樣一來，就有了{after}。`,
  ],
  // ---------- fathers ----------
  'child.title': [
    `父親是{f}。`,
    `父親不是{r}。`,
  ],
  'child.did': [
    `{y}年，{m}生了{c}，{r}很高興。孩子的父親是{f}。`,
    `{y}年，{m}生了{c}，由{r}養大。孩子的父親是{f}。{?brought}`,
    `{y}年，{m}生下{c}，大家都去恭喜{r}。該恭喜的是{f}。`,
  ],
  'child.kept': [
    `{m}自己知道。就目前所知，也只有{他 m}知道。`,
    `{m}從來沒有告訴任何人。`,
    `{m}一直放在心裡，{dy}年過世。`,
  ],
  'child.now': [
    `如今活著的人裡，有{n}個是{c}的後代，都以為自己是{r}傳下來的。`,
    `如今活著的人裡，有{n}個要是沒有{f}，根本不會在那裡。他們以為那個人是{r}。`,
  ],
  // ---------- thieves, liars and movers of stones ----------
  'thief.title': [`每一次都是{t}。`],
  'thief.did': [
    `從{y}年到{y2}年，{t}偷過{vs}的東西，前後{n}次，從來沒有人想到{他 t}。`,
    `{y}年到{y2}年有{n}樁竊案，始終查不出是誰。全是{t}。{vs}懷疑的都是別人。`,
  ],
  'stones.title': [
    `那塊田本來更大。`,
    `界石給人移動過。`,
  ],
  'stones.did': [`{y}年，{t}趁夜裡出門，移動了{v}在{place}的界石。{v}少了一條地，始終沒有發現。這件事，現在是頭一次有人說。`],
  'plot.title': [
    `那是編出來的。`,
    `是有人起的頭。`,
    `沒有人問過是不是真的。`,
  ],
  'plot.did': [`{y}年，到處都在傳，頭人{e}{lie}。話是{s}編的。`],
  'plot.fell': [
    `{e}因此在{ey}年丟了頭人的位子。是誰起的頭，{e}心裡清楚得很，就是拿不出證據。`,
    `{ey}年，{e}給趕下了頭人的椅子，為了一件根本沒有的事。`,
  ],
  'plot.held': [
    `是誰起的頭，{e}清楚得很，也沒有忘記。`,
    `沒有一句是真的。話從哪裡來，{e}心裡大概有數。`,
  ],
  'squeeze.title': [
    `那是封口的代價。`,
    `那不是送的。`,
  ],
  'squeeze.did': [`{y}年，{b}知道了{q}的一件事：{over}。{q}拿{what}來抵，{b}就沒有說出去。`],

  // ---------- headlines ----------
  'wrong.swap': [
    `是{a}，不是{b}。`,
    `名字應該是{a}。`,
    `故事沒錯，人錯了。是{a}。`,
  ],
  'wrong.reversed': [`講反了。是{a}對{b}做的。`],
  'wrong.count': [
    `是{n}。`,
    `真正有的是{k}個，其餘是後來加上去的。`,
    `是{n}，這樣已經夠糟了。{?bad}`,
  ],
  'wrong.blame': [
    `{x}跟這件事沒有關係。誰都沒有關係。`,
    `怪到{x}頭上，是因為有人記仇。`,
  ],
  'wrong.crime': [`這兩件事一點關係也沒有。`],
  'wrong.omen': [`跟{sign}沒有關係。`],
  'wrong.ended': [`它是自己過去的。{x}不過剛好站在旁邊。`],
  'right.sign': [
    `這一件，用不著誰來加油添醋。`,
    `就是這樣，誰都看得見。`,
    `發生的事跟登出來的一模一樣。`,
  ],
  'right.ashore': [
    `真的有一個。`,
    `一個字也沒有錯。`,
    `這是真的，就這麼跟著潮水進來了。`,
    `這不是編的。要編，也沒有人知道怎麼編。`,
  ],
  'right.feat': [
    `這是真的。為了什麼，始終沒有人知道。`,
    `真有這回事。就算在當時，也說不出什麼道理。`,
  ],
  'right.feat-why': [
    `這是真的，理由也是。`,
    `真有這回事，也真的有個理由，值不值得就另說了。`,
  ],
  'right.saved': [
    `這是真的，沒有人需要加什麼。`,
    `就是這樣發生的。`,
  ],
  'right.old': [
    `都過了{gap}，他們講的還是對的。`,
    `講了{gap}，講的人別的事全都弄錯過，這件事卻一個字也沒有錯。`,
  ],
  'right.twice': [`名字弄錯過兩次，第二次剛好錯回來了。`],
  'right.any': [
    `這是真的。`,
    `這一則，報紙登對了。`,
    `沒有什麼要更正的。`,
  ],
};
/** What somebody was paid not to say: after 知道了某人的一件事：. */
export const OVER: Readonly<Record<string, string>> = { affair: '跟{o}有私情', murder: '殺了{o}的是誰', theft: '偷過{o}的東西', child: '{o}真正的父親是誰' };
/** What was said of the elder: it follows the name. */
export const LIES: Readonly<Record<string, string>> = { hoard: '偷藏糧食', bribe: '收了禮就給方便', kin: '判案只向著自家人', mad: '腦子不太對勁', well: '弄髒了泉水' };
