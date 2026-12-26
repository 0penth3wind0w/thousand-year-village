/** Objects in Traditional Chinese: what each one truly is, which only the player is told, and what the village takes it for. */

/** With its measure word: 一把摺疊傘. */
export const OBJECTS: Readonly<Record<string, readonly [name: string, measure: string]>> = {
  umbrella: ['摺疊傘', '把'], mirror: ['手拿鏡', '面'], clock: ['鬧鐘', '個'], shoe: ['左腳的鞋子', '隻'], globe: ['雪花水晶球', '顆'], duck: ['黃色小鴨', '隻'], glasses: ['老花眼鏡', '副'], whistle: ['裁判的哨子', '個'], lens: ['放大鏡', '支'], musicbox: ['音樂盒', '個'],
  bear: ['泰迪熊', '隻'], cards: ['撲克牌', '副'], ball: ['保齡球', '顆'], gnome: ['花園小矮人', '尊'], teeth: ['假牙', '副'], colander: ['濾水籃', '個'], key: ['家門鑰匙', '把'], cone: ['交通錐', '個'], compass: ['指南針', '個'], cube: ['魔術方塊', '個'],
  photo: ['裱框的結婚照', '張'], sign: ['停車再開標誌', '面'], suitcase: ['上鎖的行李箱', '個'], phone: ['手機', '支'], tape: ['捲尺', '個'], cushion: ['放屁坐墊', '個'], flower: ['塑膠花', '朵'], plunger: ['馬桶吸把', '支'],
};

export interface Reading {
  /** What the village calls it. The finale looks for exactly these words in what was printed. */
  name: string;
  /** What it is taken for: it follows 那是. */
  gloss: string;
  /** What nobody may do and what everybody must do: they follow 不可以 and 一定要. 它 (他 for the founder and his like) is the thing, and the paper may put the name there. */
  ban?: string; duty?: string;
  /** The feast, and what the village does at it: "每年一次，全村...". 它 as above. */
  feast?: { name: string; act: string };
}
/** By the keys of `src/engine/objects.ts`. */
export const READINGS: Readonly<Record<string, Readonly<Record<string, Reading>>>> = {
  umbrella: {
    wing: { name: '黑夜翅膀', gloss: '一隻鳥的翅膀，那隻鳥到現在還沒有回來拿', duty: '出門前先抬頭看一眼', feast: { name: '張開節', act: '站在山頭上張開雙手' } },
    house: { name: '小小屋', gloss: '一間給一個人住的房子，沒有地板', duty: '先敲敲它，再跟站在底下的人說話' },
    mouth: { name: '黑嘴巴', gloss: '一張嘴，誰拿著，它就往誰身上合起來', ban: '在屋頂下打開它' },
    flower: { name: '下雨花', gloss: '一朵天氣壞了才肯開的花', feast: { name: '初開節', act: '故意跑出去淋雨' } },
  },
  mirror: {
    aunt: { name: '看人姑婆', gloss: '一位過世的姑婆，家裡有人往裡看，她就往外看', duty: '在早飯前叫它一聲，向它問好', feast: { name: '探望節', act: '排隊讓它看一眼' } },
    village: { name: '左手村', gloss: '一個偷看隔壁村子的辦法，那村子跟我們的一樣，只是人人都是左撇子', duty: '先揮手', feast: { name: '鄰居日', act: '一整天都用左手做事' } },
    thief: { name: '換臉賊', gloss: '一樣把人的臉拿走、還回來時左右顛倒的東西', ban: '對著它打呵欠' },
    water: { name: '直立池塘', gloss: '一小塊怎麼也潑不出來的池塘' },
  },
  clock: {
    heart: { name: '響亮的心', gloss: '一顆心，本來屬於某個趕時間的人', duty: '在它數數的時候站著別動', feast: { name: '心跳夜', act: '敲桌子敲到天亮' } },
    elder: { name: '小頭人', gloss: '一位很小的頭人，喊一聲，然後安靜一整天', duty: '在它喊的時候停止吵架' },
    counter: { name: '數數蟲', gloss: '一樣正在數什麼的東西，數的是什麼，它不肯說', ban: '問還剩下多少' },
    cricket: { name: '圓蟋蟀', gloss: '一隻兩條腿都長在臉上的蟋蟀', feast: { name: '蟋蟀清晨', act: '起個大早，然後後悔' } },
  },
  shoe: {
    guest: { name: '獨腳客人', gloss: '一位要緊人物，目前只到了這一部分', duty: '在門口給它旁邊留個空位', feast: { name: '另一隻腳節', act: '用單腳跳到泉水邊' } },
    boat: { name: '綁帶船', gloss: '一條船，給老鼠那麼大的東西坐' },
    step: { name: '落單腳步', gloss: '一個腳步，走路的那個人還在往前走', ban: '把它放成對著人家房子的樣子' },
    tongue: { name: '好聽眾', gloss: '一隻全身都是舌頭、從來不插嘴的動物', duty: '有壞消息先告訴它' },
  },
  globe: {
    winter: { name: '存下的冬天', gloss: '一個冬天，有人抓住了它，把蓋子蓋上', duty: '輕輕放下它', feast: { name: '搖一搖節', act: '把它搖一下，等著看什麼會掉下來' } },
    held: { name: '掌中村', gloss: '我們自己的村子，從拿著它的那個人眼裡看出去的樣子', ban: '搖晃任何裡面有人的東西' },
    eye: { name: '天氣魚', gloss: '一條看過雪的魚的眼睛', feast: { name: '瞪眼節', act: '瞪著海看，看到海先把眼睛轉開' } },
    weather: { name: '小天氣', gloss: '一樣造天氣的東西，到目前為止只對裡面有用' },
  },
  duck: {
    unsinkable: { name: '沉不了', gloss: '一位很小的海神，一次也沒有沉下去過', duty: '在出船以前先讓它浮一浮', feast: { name: '浮水節', act: '把它放進水裡，看它沒沉就歡呼' } },
    smile: { name: '黃色證人', gloss: '一隻知道些什麼的鳥，問牠，牠只肯吱一聲', ban: '在水邊笑' },
    chick: { name: '耐心小雞', gloss: '一隻小雞，因為過得很快樂，就不再長大了', feast: { name: '孵蛋前夕', act: '坐著一動也不動，還很得意' } },
    float: { name: '有伴浮子', gloss: '一個漁網的記號，做的人喜歡有個伴' },
  },
  glasses: {
    spare: { name: '備用臉', gloss: '第二雙眼睛，第一雙累了可以換上' },
    stare: { name: '光會瞪', gloss: '一張臉，除了瞪人的部分，其他都拿掉了', ban: '把它對著床擺' },
    judge: { name: '聰明鼻子', gloss: '一樣東西，架在誰的鼻子上，誰的鼻子就變聰明', duty: '先戴上它再發表意見', feast: { name: '意見節', act: '輪流戴上它，每個人都對上一會兒' } },
    ponds: { name: '乾池塘', gloss: '兩個長了腳的池塘，能把草點著', feast: { name: '池塘正午', act: '借太陽點一支菸斗，然後鼓掌' } },
  },
  whistle: {
    bird: { name: '剩下的鳥叫', gloss: '一隻鳥的聲音，鳥用完以後就留在這裡', duty: '在旁邊沒有人的時候回答它' },
    storm: { name: '招風嘴', gloss: '一樣專門告訴風暴我們住在哪裡的東西', ban: '對著沒有開口要求的東西吹氣' },
    judge: { name: '拇指判官', gloss: '一位拇指大小的判官，只有一個意見', duty: '一聽見聲音就停下來，露出心虛的樣子', feast: { name: '站住節', act: '原地站住，然後爭論是為了什麼' } },
    come: { name: '過來過來', gloss: '一種叫山羊的辦法，對小孩也管用' },
  },
  lens: {
    thumb: { name: '太陽拇指', gloss: '太陽按下來的地方', duty: '在沒有人需要挨燒的時候把它蓋好', feast: { name: '拇指正午', act: '燒掉一片葉子，別的都不燒' } },
    large: { name: '催大鬼', gloss: '一樣會讓螞蟻變大的東西，得有人攔著它', ban: '讓它看見螞蟻' },
    torch: { name: '冷火把', gloss: '一支要用陽光餵的火把' },
    door: { name: '螞蟻門', gloss: '一扇通往螞蟻國的門，太小了，用不上', feast: { name: '螞蟻節', act: '趴在地上，對螞蟻客客氣氣' } },
  },
  musicbox: {
    choir: { name: '關門合唱團', gloss: '一個合唱團，人都很小，只會一首歌', duty: '替它把最後一個音哼完，因為它自己不哼', feast: { name: '掀蓋夜', act: '唱同一首歌，唱到有人求饒' } },
    same: { name: '又是這首', gloss: '一個一直想把什麼事情想起來的人', ban: '跟著哼' },
    sleep: { name: '哄睡箱', gloss: '一個哄嬰兒睡覺的箱子，對某些大人也有效' },
    bird: { name: '箱裡的鳥', gloss: '一隻鳥，喜歡這個箱子，就留下來了', feast: { name: '一支舞節', act: '跳那支唯一跳得起來的舞' } },
  },
  bear: {
    child: { name: '安靜小孩', gloss: '一個乖了太久、從此就定住了的小孩', duty: '在睡前跟它說晚安', feast: { name: '三歲生日', act: '替它過生日，每次都是三歲' } },
    judge: { name: '飽肚判官', gloss: '島上唯一從來沒有說過謊的人', duty: '在它被放上桌的時候對它說實話' },
    skin: { name: '換餡皮', gloss: '某種東西的皮，裡面塞的是另一種東西', ban: '背對著它睡覺' },
    guard: { name: '搖籃守衛', gloss: '一樣壓住嬰兒被子的重物' },
  },
  cards: {
    families: { name: '扁村子', gloss: '四戶多年沒跟對方說過話的人家', duty: '讓那四家分開過夜', feast: { name: '攪和節', act: '坐到自己受不了的人旁邊' } },
    debts: { name: '欠債本', gloss: '一份誰欠誰什麼的紀錄，那筆字沒有人看得懂', duty: '在借東西的時候亮出一張' },
    halves: { name: '錯半身', gloss: '一群給切成兩半、又接錯了另一半的人', ban: '把面朝下的東西翻過來' },
    roofs: { name: '室內村', gloss: '一個下雨天在屋裡蓋的村子', feast: { name: '憋氣節', act: '拿它疊一座塔，大氣也不敢喘' } },
  },
  ball: {
    moon: { name: '落地月亮', gloss: '一個掉下來的月亮，上面還有當初握住它的印子', duty: '在沒有月亮的晚上把它蓋好', feast: { name: '舉月夜', act: '把它舉得比去年高一個手掌' } },
    skull: { name: '三洞頭', gloss: '一個人的頭，那人看不到什麼前途', ban: '把手指伸進不是自己挖的洞' },
    door: { name: '說門石', gloss: '一塊石頭，門算開還是算關，由它決定' },
    roller: { name: '下坡石', gloss: '一塊知道自己想去哪裡的石頭', feast: { name: '放手節', act: '在山頂上放開它，然後跑' } },
  },
  gnome: {
    founder: { name: '矮祖公', gloss: '開村的一位祖先，大小照本人', duty: '在下田的路上向他問好', feast: { name: '小祖公節', act: '跪著走來走去，表示敬意' } },
    watcher: { name: '泥巴鄰居', gloss: '一個男人，老是盯著別人家的菜園，後來就變成了陶土', ban: '背對著他' },
    hand: { name: '不吃飯長工', gloss: '一個從來沒有討過東西吃的長工' },
    hat: { name: '紅帽子', gloss: '一頂紅帽子，底下附送一個人', feast: { name: '紅帽節', act: '頭上戴紅的，到乾水溝裡釣魚' } },
  },
  teeth: {
    smile: { name: '阿公的笑', gloss: '一個笑容，祖先留給家裡的', duty: '對它笑回去', feast: { name: '長笑節', act: '從早飯開始笑，笑到臉痛' } },
    bite: { name: '愛回嘴', gloss: '一個怎麼也不肯住口的人，剩下來的部分', ban: '在它聽得見的地方滿嘴飯菜說話' },
    edge: { name: '封餅夾', gloss: '一件替餡餅封口的工具' },
    clap: { name: '拍手貝', gloss: '一種粉紅色的貝，高興了就拍手', feast: { name: '拍手節', act: '問它問題，再數它拍了幾下' } },
  },
  colander: {
    stars: { name: '星星頭盔', gloss: '夜空，做成了可以戴在頭上的樣子', duty: '向戴著它的人鞠躬', feast: { name: '盔下燈節', act: '在它底下放一盞燈，把星星的名字全叫錯' } },
    honest: { name: '老實碗', gloss: '一個碗，不是它該得的，它就不留' },
    eaten: { name: '咬穿碗', gloss: '一個碗，有什麼東西從裡面咬出來走了', ban: '端湯給服喪的人' },
    rain: { name: '下雨碗', gloss: '一個用來下一點點雨的碗', feast: { name: '小雨節', act: '一個一個站到它底下，抱怨天氣' } },
  },
  key: {
    hole: { name: '島牙', gloss: '這座島的最後一顆牙，得裝回去', duty: '一看見洞就拿它試一試', feast: { name: '試洞節', act: '拿它試遍島上每一個洞，然後回家' } },
    half: { name: '少半邊', gloss: '某樣東西的一半，另外一半不在這座島上', ban: '沒往裡面看一眼就把洞堵起來' },
    spoon: { name: '耳朵湯匙', gloss: '一支給耳朵用的湯匙' },
    comb: { name: '爛梳子', gloss: '一把梳子，給只有三根頭髮的人用', feast: { name: '三根毛節', act: '替村裡最禿的男人梳頭' } },
  },
  cone: {
    warning: { name: '橘色警告', gloss: '一個警告，至於警告什麼，沒有人知道', ban: '從它左邊走過去' },
    hat: { name: '高帽子', gloss: '某位大人物的帽子，那人遲早會來討回去', duty: '向它脫下自己的帽子', feast: { name: '守帽節', act: '在海灘上等它的主人，等到開飯' } },
    horn: { name: '嚷嚷號角', gloss: '一支號角，專門告訴別人他們沒問的事' },
    hill: { name: '橘色小山', gloss: '一座給新手爬的山', feast: { name: '輕鬆爬山節', act: '一步跨過它，然後接受道賀' } },
  },
  compass: {
    homesick: { name: '想家針', gloss: '一根刺，它在想念某個地方', duty: '在睡覺時把腳朝向它指的地方', feast: { name: '斜站節', act: '朝它指的方向斜著站，想想離開的事' } },
    finger: { name: '告狀手指', gloss: '一根永遠指著同一戶人家的手指', ban: '站在它指的地方' },
    boat: { name: '倔小刺', gloss: '一根在陸地上毫無用處、又不聽勸的刺' },
    shy: { name: '害羞箭', gloss: '一支始終沒鼓起勇氣的箭', feast: { name: '小箭節', act: '替它打氣' } },
  },
  cube: {
    families: { name: '不安分的房子', gloss: '六戶怎麼也沒辦法各回各家的人家', duty: '把它轉一下，再傳給下一個人', feast: { name: '一轉之夜', act: '把它傳一圈，一人轉一下，越轉越糟' } },
    order: { name: '亂掉的東西', gloss: '一件本來整整齊齊、後來有人碰過的東西', ban: '去整理不是自己弄亂的東西' },
    quiet: { name: '安靜石', gloss: '一樣塞給話太多的人的東西' },
    fields: { name: '歪田圖', gloss: '一張田地圖，畫的人只聽說過田是什麼', feast: { name: '屋裡田節', act: '吵哪一格是誰家的' } },
  },
  photo: {
    day: { name: '留住的一天', gloss: '一個日子，有人想辦法把它留了下來', duty: '祝那對新人幸福', feast: { name: '同一場喜事', act: '站成兩排，一動也不動' } },
    waiting: { name: '久等的人', gloss: '十一個人，在等我們背後的什麼東西', ban: '湊成一群站著不動' },
    witness: { name: '沉默證人', gloss: '十一個證人，談什麼約定都可以請出來', duty: '到它面前許下承諾' },
    cousins: { name: '表親板', gloss: '一群從某個很平的地方來的表親', feast: { name: '表親晚飯', act: '擺出十一個小盤子，再把剩下的吃掉' } },
  },
  sign: {
    sun: { name: '竿上夕陽', gloss: '傍晚的太陽，有人把它拿下來，插在竿子上', duty: '在它面前站定，然後再走', feast: { name: '站定節', act: '在它面前站好，左右看看，然後回家' } },
    order: { name: '紅臉', gloss: '一張臉，誰只顧著往前走，它就生誰的氣', ban: '等也不等就從它旁邊走過去' },
    table: { name: '獨腳桌', gloss: '一張八個人坐的桌子，只有一條腿' },
    leaf: { name: '鐵葉子', gloss: '一棵樹唯一的葉子，那棵樹做事很認真', feast: { name: '落葉節', act: '等它掉下來，它到現在還沒掉' } },
  },
  suitcase: {
    house: { name: '關門小屋', gloss: '某個小傢伙的房子，人剛好出去了', duty: '敲敲它的門', feast: { name: '敲門夜', act: '敲門，等一等，然後心滿意足地回家' } },
    mouth: { name: '關緊的東西', gloss: '一樣關起來的東西，關它的人看過裡面', ban: '問它裡面是什麼' },
    seat: { name: '提把凳', gloss: '一張凳子，給馬上要走的人坐' },
    present: { name: '沒拆的禮', gloss: '一份禮，至於是給誰的，沒有人談得攏', feast: { name: '還不行節', act: '差一點就把它打開' } },
  },
  phone: {
    night: { name: '夜瓦', gloss: '一片夜晚，切成手掌大小', duty: '在吃飯時默默低頭看它', feast: { name: '低頭節', act: '坐在一起，低著頭，一句話也不說' } },
    caller: { name: '白喊一場', gloss: '一樣東西，喊過某個人，沒有人應', ban: '在天黑以後把別人的問題晾著不答' },
    pet: { name: '冰涼寵物', gloss: '一隻動物，喜歡人用一根手指摸', duty: '在睡前摸摸它' },
    board: { name: '洋蔥板', gloss: '一塊很好的砧板，剛好切一顆洋蔥' },
  },
  tape: {
    measurer: { name: '量身蛇', gloss: '一條知道什麼東西有多大的蛇', duty: '每年春天讓它量一次', feast: { name: '長短日', act: '照高矮躺成一排' } },
    snake: { name: '回家蛇', gloss: '一條蛇，一放手就溜回家', ban: '第一個放手' },
    arm: { name: '公道手臂', gloss: '一條手臂，長在誰身上都一樣長', duty: '在分田的時候用它' },
    tongue: { name: '黃舌頭', gloss: '一條舌頭，在找青蛙其餘的部分', feast: { name: '吐舌節', act: '伸出舌頭，互相比一比' } },
  },
  cushion: {
    breath: { name: '袋裡的遺言', gloss: '某個人最後說的話，收在一個袋子裡', duty: '慢慢坐下', feast: { name: '遺言節', act: '低著頭聽它說話' } },
    insult: { name: '底下的聲音', gloss: '一個聲音，誰坐下來，它就說出對誰的看法', ban: '比頭人先坐下' },
    answer: { name: '頭人的回答', gloss: '一位顧問，問什麼都是同一個答案', feast: { name: '請教夜', act: '問它一個難題，然後接受它的答案' } },
    chair: { name: '椅子鈴', gloss: '一個鈴，用來查出誰坐在什麼上面' },
  },
  flower: {
    stayed: { name: '不謝花', gloss: '唯一一朵獲准不必死的花', duty: '給它澆水，雖然它從來沒有要過', feast: { name: '免謝節', act: '謝謝它今年又來了' } },
    liar: { name: '說謊花', gloss: '一朵花，它有什麼事沒說實話', ban: '在別人面前聞花' },
    sorry: { name: '對不起花', gloss: '一句可以用不只一次的對不起', duty: '在過意不去的時候把它交給對方', feast: { name: '賠不是節', act: '把它傳來傳去，傳到沒有人記得是為了什麼' } },
    goats: { name: '防羊花', gloss: '一朵花，專給養山羊的人家' },
  },
  plunger: {
    staff: { name: '空職權杖', gloss: '一根權杖，那個職位早就沒有人坐了', duty: '在它進門的時候站起來', feast: { name: '迎杖節', act: '抬著它繞村子一圈，向它敬禮' } },
    kiss: { name: '親嘴棍', gloss: '一張長在棍子上的嘴，親上了就不太肯放', ban: '把它按在門上' },
    puller: { name: '拔拔棍', gloss: '一件工具，掉進洞裡的東西，拿它弄回來' },
    mushroom: { name: '黏人香菇', gloss: '一朵會黏在人身上的香菇', feast: { name: '拔香菇節', act: '把它黏在大石頭上，分兩隊來拔' } },
  },
};
/** What people use it for, in the order of the engine: 拿它來裝蛋. */
export const USES: Readonly<Record<string, readonly [string, string, string]>> = {
  umbrella: ['裝蛋', '替母雞擋雨', '遮著晾鯡魚'],
  mirror: ['看背後的小路上來了誰', '把陽光甩到海鷗身上', '檢查臉洗乾淨了沒有'],
  clock: ['叫醒捕魚的人', '嚇老鼠', '決定輪到誰說話'],
  shoe: ['舀穀子', '給母雞做窩', '舀小船裡的水'],
  globe: ['打聽雪的事', '壓住給風吹起來的布', '哄嬰兒安靜'],
  duck: ['給漁網做記號', '讓小孩乖乖泡在洗澡水裡', '試池塘深不深'],
  glasses: ['在正午生火', '找扎進肉裡的刺', '穿針'],
  whistle: ['叫山羊', '在霧裡找船', '宣布晚飯結束'],
  lens: ['點早上的火', '找蝨子', '看木板的紋路'],
  musicbox: ['哄嬰兒睡覺', '讓山羊站好擠奶', '提醒客人時候不早了'],
  bear: ['壓住嬰兒的被子', '堵門縫的風', '在飯桌上占位子'],
  cards: ['決定誰去打水', '記住誰借了什麼', '在桌上蓋小房子'],
  ball: ['擋門', '碾大麥', '壓乳酪'],
  gnome: ['嚇烏鴉', '標出田的盡頭', '頂住柵門'],
  teeth: ['封餡餅的邊', '梳羊毛', '咬開堅果'],
  colander: ['洗淡菜', '給菜苗澆水', '瀝凝乳'],
  key: ['掏耳朵', '挑羊蹄裡的石子', '撬開淡菜'],
  cone: ['隔著海灣喊話', '把穀子倒進袋子', '替煙囪擋雨'],
  compass: ['在霧裡找路回家', '裁定沿著海岸哪一頭算上面', '給新房子對方向'],
  cube: ['讓聰明的小孩安靜', '挑一塊田', '熬過很長的喪禮'],
  photo: ['給買賣作證', '搧火', '教小孩怎麼坐'],
  sign: ['墊著殺魚', '關豬圈', '烤薄餅'],
  suitcase: ['讓人坐著歇腳', '墊腳拿高處的東西', '壓魚乾'],
  phone: ['墊著切一顆洋蔥', '磨小刀', '塞住嘎嘎響的門'],
  tape: ['分田', '比誰的魚大', '裁定誰比較高'],
  cushion: ['查出誰坐過那張好椅子', '送客', '把貓從床上嚇走'],
  flower: ['給羊舍添點顏色', '在冬天標出墳墓', '道歉'],
  plunger: ['撈桶底最後幾塊醃菜', '拔罐子的蓋子', '攪染料'],
};
