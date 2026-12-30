/* =========================================================================
   Core Lexicon — Hong Kong Cantonese Speech-Language Therapy (v3.0)
   ========================================================================= */

export const ANIMALS = {
  cat:      { id: 'cat',      name: '貓貓',   formal: '小貓',   jyutping: 'maau1 maau1',       classifier: '隻', soundWord: '喵喵',     favFoodId: 'fish',   accent: '#F59E0B' },
  dog:      { id: 'dog',      name: '狗狗',   formal: '小狗',   jyutping: 'gau2 gau2',         classifier: '隻', soundWord: '汪汪',     favFoodId: 'bread',  accent: '#B45309' },
  rabbit:   { id: 'rabbit',   name: '兔仔',   formal: '白兔',   jyutping: 'tou3 zai2',         classifier: '隻', soundWord: '跳跳跳',   favFoodId: 'carrot', accent: '#EC4899' },
  panda:    { id: 'panda',    name: '熊貓',   formal: '大熊貓', jyutping: 'hung4 maau1',       classifier: '隻', soundWord: '啅啅啅',   favFoodId: 'bamboo', accent: '#475569' },
  elephant: { id: 'elephant', name: '大笨象', formal: '大象',   jyutping: 'daai6 ban6 zoeng6', classifier: '隻', soundWord: '呠呠',     favFoodId: 'banana', accent: '#0284C7' },
  monkey:   { id: 'monkey',   name: '馬騮',   formal: '猴子',   jyutping: 'maa5 lau1',         classifier: '隻', soundWord: '吱吱',     favFoodId: 'banana', accent: '#9A3412' },
  duck:     { id: 'duck',     name: '鴨仔',   formal: '小鴨',   jyutping: 'aap3 zai2',         classifier: '隻', soundWord: '呱呱',     favFoodId: 'fish',   accent: '#CA8A04' },
  penguin:  { id: 'penguin',  name: '企鵝',   formal: '企鵝',   jyutping: 'kei5 ngo4',         classifier: '隻', soundWord: '搖搖擺擺', favFoodId: 'fish',   accent: '#0369A1' }
};

export const ANIMAL_LIST = Object.values(ANIMALS);

export const VERBS = {
  eat:   { id: 'eat',   sv: '食嘢',   svJyut: 'sik6 je5',         svo: '食', svoJyut: 'sik6',  prog: '食緊',   progJyut: 'sik6 gan2',         fullProg: '食緊嘢',   fullProgJyut: 'sik6 gan2 je5' },
  drink: { id: 'drink', sv: '飲水',   svJyut: 'jam2 seoi2',       svo: '飲', svoJyut: 'jam2',  prog: '飲緊',   progJyut: 'jam2 gan2',         fullProg: '飲緊嘢',   fullProgJyut: 'jam2 gan2 je5' },
  sleep: { id: 'sleep', sv: '瞓覺',   svJyut: 'fan3 gaau3',       svo: '瞓', svoJyut: 'fan3',  prog: '瞓緊覺', progJyut: 'fan3 gan2 gaau3',   fullProg: '瞓緊覺',   fullProgJyut: 'fan3 gan2 gaau3' },
  bath:  { id: 'bath',  sv: '沖涼',   svJyut: 'cung1 loeng4',     svo: '沖', svoJyut: 'cung1', prog: '沖緊涼', progJyut: 'cung1 gan2 loeng4', fullProg: '沖緊涼',   fullProgJyut: 'cung1 gan2 loeng4' },
  read:  { id: 'read',  sv: '睇書',   svJyut: 'tai2 syu1',        svo: '睇', svoJyut: 'tai2',  prog: '睇緊',   progJyut: 'tai2 gan2',         fullProg: '睇緊書',   fullProgJyut: 'tai2 gan2 syu1' },
  kick:  { id: 'kick',  sv: '踢波',   svJyut: 'tek3 bo1',         svo: '踢', svoJyut: 'tek3',  prog: '踢緊',   progJyut: 'tek3 gan2',         fullProg: '踢緊波',   fullProgJyut: 'tek3 gan2 bo1' },
  draw:  { id: 'draw',  sv: '畫畫',   svJyut: 'waak6 waa2',       svo: '畫', svoJyut: 'waak6', prog: '畫緊',   progJyut: 'waak6 gan2',        fullProg: '畫緊畫',   fullProgJyut: 'waak6 gan2 waa2' },
  blow:  { id: 'blow',  sv: '吹泡泡', svJyut: 'ceoi1 pou5 pou5',  svo: '吹', svoJyut: 'ceoi1', prog: '吹緊',   progJyut: 'ceoi1 gan2',        fullProg: '吹緊泡泡', fullProgJyut: 'ceoi1 gan2 pou5 pou5' },
  cut:   { id: 'cut',   sv: '切蘋果', svJyut: 'cit3 ping4 gwo2',  svo: '切', svoJyut: 'cit3',  prog: '切緊',   progJyut: 'cit3 gan2',         fullProg: '切緊蘋果', fullProgJyut: 'cit3 gan2 ping4 gwo2' },
  wipe:  { id: 'wipe',  sv: '抹枱',   svJyut: 'maat3 toi2',       svo: '抹', svoJyut: 'maat3', prog: '抹緊',   progJyut: 'maat3 gan2',        fullProg: '抹緊枱',   fullProgJyut: 'maat3 gan2 toi2' },
  open:  { id: 'open',  sv: '開箱仔', svJyut: 'hoi1 soeng1 zai2', svo: '開', svoJyut: 'hoi1',  prog: '開緊',   progJyut: 'hoi1 gan2',         fullProg: '開緊箱仔', fullProgJyut: 'hoi1 gan2 soeng1 zai2' },
  push:  { id: 'push',  sv: '推車仔', svJyut: 'teoi1 ce1 zai2',   svo: '推', svoJyut: 'teoi1', prog: '推緊',   progJyut: 'teoi1 gan2',        fullProg: '推緊車仔', fullProgJyut: 'teoi1 gan2 ce1 zai2' },
  jump:  { id: 'jump',  sv: '跳高',   svJyut: 'tiu3 gou1',        svo: '跳', svoJyut: 'tiu3',  prog: '跳緊',   progJyut: 'tiu3 gan2',         fullProg: '跳緊高',   fullProgJyut: 'tiu3 gan2 gou1' },
  hug:   { id: 'hug',   sv: '攬公仔', svJyut: 'laam2 gung1 zai2', svo: '攬', svoJyut: 'laam2', prog: '攬緊',   progJyut: 'laam2 gan2',        fullProg: '攬緊公仔', fullProgJyut: 'laam2 gan2 gung1 zai2' }
};

export const OBJECTS = {
  fish:       { id: 'fish',       name: '魚魚',     shopName: '魚',       jyutping: 'jyu4 jyu2',         classifier: '條', edible: true },
  carrot:     { id: 'carrot',     name: '紅蘿蔔',   shopName: '紅蘿蔔',   jyutping: 'hung4 lo4 baak6',   classifier: '條', edible: true },
  banana:     { id: 'banana',     name: '香蕉',     shopName: '香蕉',     jyutping: 'hoeng1 ziu1',       classifier: '條', edible: true },
  towel:      { id: 'towel',      name: '毛巾',     shopName: '毛巾',     jyutping: 'mou4 gan1',         classifier: '條', edible: false },
  apple:      { id: 'apple',      name: '蘋果',     shopName: '蘋果',     jyutping: 'ping4 gwo2',        classifier: '個', edible: true },
  orange:     { id: 'orange',     name: '橙',       shopName: '橙',       jyutping: 'caang2',            classifier: '個', edible: true },
  ball:       { id: 'ball',       name: '波波',     shopName: '波波',     jyutping: 'bo1 bo1',           classifier: '個', edible: false },
  bread:      { id: 'bread',      name: '麵包',     shopName: '麵包',     jyutping: 'min6 baau1',        classifier: '個', edible: true },
  storybook:  { id: 'storybook',  name: '故事書',   shopName: '故事書',   jyutping: 'gu3 si6 syu1',      classifier: '本', edible: false },
  sketchbook: { id: 'sketchbook', name: '畫簿',     shopName: '畫簿',     jyutping: 'waak6 bou2',        classifier: '本', edible: false },
  milk:       { id: 'milk',       name: '牛奶',     shopName: '牛奶',     jyutping: 'ngau4 naai5',       classifier: '杯', edible: true },
  water:      { id: 'water',      name: '水',       shopName: '水',       jyutping: 'seoi2',             classifier: '杯', edible: true },
  strawberry: { id: 'strawberry', name: '士多啤梨', shopName: '士多啤梨', jyutping: 'si6 do1 be1 lei2',  classifier: '粒', edible: true },
  candy:      { id: 'candy',      name: '糖果',     shopName: '糖果',     jyutping: 'tong4 gwo2',        classifier: '粒', edible: true },
  bamboo:     { id: 'bamboo',     name: '竹葉',     shopName: '竹葉',     jyutping: 'zuk1 jip6',         classifier: '塊', edible: true },
  bubbles:    { id: 'bubbles',    name: '泡泡',     shopName: '泡泡',     jyutping: 'pou5 pou5',         classifier: '粒', edible: false },
  candle:     { id: 'candle',     name: '蠟燭',     shopName: '蠟燭',     jyutping: 'laap6 zuk1',        classifier: '條', edible: false },
  cart:       { id: 'cart',       name: '車仔',     shopName: '車仔',     jyutping: 'ce1 zai2',          classifier: '架', edible: false },
  teddy:      { id: 'teddy',      name: '公仔',     shopName: '公仔',     jyutping: 'gung1 zai2',        classifier: '隻', edible: false },
  umbrella:   { id: 'umbrella',   name: '雨遮',     shopName: '雨遮',     jyutping: 'jyu5 ze1',          classifier: '把', edible: false },
  cake:       { id: 'cake',       name: '蛋糕',     shopName: '蛋糕',     jyutping: 'daan6 gou1',        classifier: '個', edible: true }
};

export const PLACES = {
  house_in:    { id: 'house_in',    name: '屋仔入面', slotText: '喺屋仔入面', jyutping: 'hai2 uk1 zai2 jap6 min6',    shortPos: '入面', scene: 'house' },
  house_on:    { id: 'house_on',    name: '屋仔上面', slotText: '喺屋仔上面', jyutping: 'hai2 uk1 zai2 soeng6 min6',  shortPos: '上面', scene: 'house' },
  box_in:      { id: 'box_in',      name: '箱仔入面', slotText: '喺箱仔入面', jyutping: 'hai2 soeng1 zai2 jap6 min6', shortPos: '入面', scene: 'box' },
  tree_under:  { id: 'tree_under',  name: '大樹下面', slotText: '喺大樹下面', jyutping: 'hai2 daai6 syu6 haa6 min6',  shortPos: '下面', scene: 'tree' },
  grass_on:    { id: 'grass_on',    name: '草地上面', slotText: '喺草地上面', jyutping: 'hai2 cou2 dei6 soeng6 min6', shortPos: '上面', scene: 'grass' },
  table_front: { id: 'table_front', name: '枱前面',   slotText: '喺枱前面',   jyutping: 'hai2 toi2 cin4 min6',        shortPos: '前面', scene: 'table' },
  park:        { id: 'park',        name: '公園',     slotText: '喺公園',     jyutping: 'hai2 gung1 jyun2',           shortPos: '公園', scene: 'park' },
  bathtub:     { id: 'bathtub',     name: '浴缸入面', slotText: '喺浴缸入面', jyutping: 'hai2 juk6 gong1 jap6 min6',  shortPos: '入面', scene: 'bathtub' }
};

export const CLASSIFIERS = [
  { id: '隻', jyutping: 'zek3',  hint: '動物' },
  { id: '條', jyutping: 'tiu4',  hint: '長長哋' },
  { id: '個', jyutping: 'go3',   hint: '圓圓哋' },
  { id: '本', jyutping: 'bun2',  hint: '書本' },
  { id: '杯', jyutping: 'bui1',  hint: '飲品' },
  { id: '粒', jyutping: 'nap1',  hint: '細細粒' }
];

export const CLASSIFIER_MAP = Object.fromEntries(CLASSIFIERS.map((c) => [c.id, c]));

/* Strict Cantonese quantity words: 1 -> 一, 2 -> 兩 (never 二!), 3 -> 三 */
export const QTY_WORDS = {
  1: { word: '一', jyutping: 'jat1' },
  2: { word: '兩', jyutping: 'loeng5' },
  3: { word: '三', jyutping: 'saam1' }
};

/* Destinations & Activities for 「去＋地方＋活動」 sentence pattern */
export const GO_PLACES = {
  go_park:        { id: 'go_park',        name: '公園',   slotText: '去公園',   jyutping: 'heoi3 gung1 jyun2',    scene: 'park' },
  go_pool:        { id: 'go_pool',        name: '泳池',   slotText: '去泳池',   jyutping: 'heoi3 wing6 ci4',      scene: 'pool' },
  go_beach:       { id: 'go_beach',       name: '沙灘',   slotText: '去沙灘',   jyutping: 'heoi3 saa1 taan1',     scene: 'beach' },
  go_library:     { id: 'go_library',     name: '圖書館', slotText: '去圖書館', jyutping: 'heoi3 tou4 syu1 gun2', scene: 'library' },
  go_supermarket: { id: 'go_supermarket', name: '超市',   slotText: '去超市',   jyutping: 'heoi3 ciu1 si5',       scene: 'supermarket' },
  go_restaurant:  { id: 'go_restaurant',  name: '餐廳',   slotText: '去餐廳',   jyutping: 'heoi3 caan1 teng1',    scene: 'restaurant' }
};

export const GO_ACTIVITIES = {
  slide:       { id: 'slide',       label: '瀡滑梯', jyutping: 'soe4 waat6 tai1',   icon: 'slide' },
  swim:        { id: 'swim',        label: '游水',   jyutping: 'jau4 seoi2',        icon: 'swim' },
  sand:        { id: 'sand',        label: '玩沙',   jyutping: 'waan2 saa1',        icon: 'sand' },
  read_book:   { id: 'read_book',   label: '睇書',   jyutping: 'tai2 syu1',         icon: 'read' },
  buy_fruit:   { id: 'buy_fruit',   label: '買生果', jyutping: 'maai5 saang1 gwo2', icon: 'buy_fruit' },
  eat_noodles: { id: 'eat_noodles', label: '食麵',   jyutping: 'sik6 min6',         icon: 'eat_noodles' }
};

/* White Cloud Describe / Emotion cards (Colourful Semantics) */
export const DESCRIBES = {
  happy:  { id: 'happy',  label: '好開心', jyutping: 'hou2 hoi1 sam1',   icon: 'desc_happy' },
  sad:    { id: 'sad',    label: '好傷心', jyutping: 'hou2 soeng1 sam1', icon: 'desc_sad' },
  angry:  { id: 'angry',  label: '好嬲',   jyutping: 'hou2 nau1',        icon: 'desc_angry' },
  scared: { id: 'scared', label: '好驚',   jyutping: 'hou2 geng1',       icon: 'desc_scared' },
  dirty:  { id: 'dirty',  label: '好污糟', jyutping: 'hou2 wu1 zou1',    icon: 'desc_dirty' },
  clean:  { id: 'clean',  label: '好乾淨', jyutping: 'hou2 gon1 zeng6',  icon: 'desc_clean' }
};

/* Brown When / Time / Weather / Occasion cards (Colourful Semantics) */
export const WHENS = {
  morning:     { id: 'morning',     label: '朝早',     jyutping: 'ziu1 zou2',          icon: 'when_morning' },
  afternoon:   { id: 'afternoon',   label: '下晝',     jyutping: 'haa6 zau3',          icon: 'when_afternoon' },
  afterschool: { id: 'afterschool', label: '放學之後', jyutping: 'fong3 hok6 zi1 hau6',icon: 'when_afterschool' },
  night:       { id: 'night',       label: '夜晚',     jyutping: 'je6 maan5',          icon: 'when_night' },
  rainy:       { id: 'rainy',       label: '落雨嗰陣', jyutping: 'lok6 jyu5 go2 zan6', icon: 'when_rainy' },
  birthday:    { id: 'birthday',    label: '生日嗰陣', jyutping: 'saang1 jat6 go2 zan6', icon: 'when_birthday' }
};

/* Community Helpers for Wh- Inference questions */
export const HELPERS = {
  dentist:     { id: 'dentist',     name: '牙醫',     jyutping: 'ngaa4 ji1',          icon: 'helper_dentist' },
  firefighter: { id: 'firefighter', name: '消防員',   jyutping: 'siu1 fong4 jyun4',   icon: 'helper_firefighter' },
  driver:      { id: 'driver',      name: '巴士司機', jyutping: 'baa1 si2 si1 gei1',  icon: 'helper_driver' },
  chef:        { id: 'chef',        name: '廚師',     jyutping: 'cyu4 si1',           icon: 'helper_chef' }
};

/* Family Characters for Module 10 (「俾／擺＋物件＋人物」) — v4.1 */
export const PEOPLE = {
  dad:     { id: 'dad',     name: '爸爸', jyutping: 'baa4 baa1',   accent: '#0284C7', kind: 'person' },
  mom:     { id: 'mom',     name: '媽媽', jyutping: 'maa4 maa1',   accent: '#EC4899', kind: 'person' },
  brother: { id: 'brother', name: '哥哥', jyutping: 'go4 go1',     accent: '#10B981', kind: 'person' },
  sister:  { id: 'sister',  name: '姐姐', jyutping: 'ze4 ze1',     accent: '#EAB308', kind: 'person' },
  grandpa: { id: 'grandpa', name: '公公', jyutping: 'gung1 gung1', accent: '#B45309', kind: 'person' },
  grandma: { id: 'grandma', name: '婆婆', jyutping: 'po4 po2',     accent: '#8B5CF6', kind: 'person' }
};

export const PEOPLE_LIST = Object.values(PEOPLE);

export const GIVE_PUT_VERBS = {
  give: { id: 'give', label: '俾', jyutping: 'bei2', hint: '遞落佢隻手', icon: 'give' },
  put:  { id: 'put',  label: '擺', jyutping: 'baai2', hint: '放喺佢前面／隔離／頭上', icon: 'put' }
};

export const GIVE_PUT_POSITIONS = {
  front:  { id: 'front',  label: '前面', jyutping: 'cin4 min6',  badge: '⬇️ 前面' },
  beside: { id: 'beside', label: '隔離', jyutping: 'gaak3 lei4', badge: '↔️ 隔離' },
  top:    { id: 'top',    label: '頭上', jyutping: 'tau4 soeng6', badge: '⬆️ 頭上' }
};

