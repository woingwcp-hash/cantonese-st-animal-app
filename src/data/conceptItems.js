/* =========================================================================
   Module 9: 概念對比・複句挑戰 (Negation, Comparatives & Conjunctions) — v4.0
   High-level Cantonese syntax & semantics for K1–K3 school readiness:
     - negation (🚫 否定句): 邊個「唔係」…？ / 邊樣「冇」…？
     - compare  (📏 比較級): 大隻啲 / 細隻啲 / 長啲 / 多啲 / 少啲 / 高啲
     - conjunction (🔗 複句連詞): 雖然…但係… / 如果…就會… / 因為…所以…
   Every item includes emphasisSegments for slow-and-bright target word stress!
   ========================================================================= */

export const CONCEPT_SUBMODES = [
  { id: 'negation',    label: '🚫 否定句' },
  { id: 'compare',     label: '📏 比較級' },
  { id: 'conjunction', label: '🔗 複句連詞' }
];

export const CONCEPT_NEGATION_ITEMS = [
  {
    id: 'neg_eat_1',
    level: 1,
    prompt: '邊隻動物「唔係」食緊嘢？',
    targetId: 'cat_sleep',
    choices: [
      { id: 'dog_eat', kind: 'action', img: 'dog_eat_bread', label: '狗狗食麵包' },
      { id: 'cat_eat', kind: 'action', img: 'cat_eat_fish', label: '貓貓食魚' },
      { id: 'cat_sleep', kind: 'action', img: 'cat_sleep', label: '貓貓瞓覺' }
    ],
    model: '貓貓唔係食緊嘢，佢喺度瞓緊覺！',
    emphasisSegments: [{ text: '貓貓' }, { text: '唔係', emphasis: true }, { text: '食緊嘢，佢喺度瞓緊覺！' }],
    clueHint: '睇邊隻動物個嘴冇食嘢、合埋眼瞓覺！'
  },
  {
    id: 'neg_drink',
    level: 1,
    prompt: '邊隻動物「唔係」飲緊嘢？',
    targetId: 'elephant_kick',
    choices: [
      { id: 'dog_drink', kind: 'action', img: 'dog_drink_water', label: '狗狗飲水' },
      { id: 'penguin_drink', kind: 'action', img: 'penguin_drink_milk', label: '企鵝飲奶' },
      { id: 'elephant_kick', kind: 'action', img: 'elephant_kick_ball', label: '大笨象踢波' }
    ],
    model: '大笨象唔係飲緊嘢，佢踢緊波！',
    emphasisSegments: [{ text: '大笨象' }, { text: '唔係', emphasis: true }, { text: '飲緊嘢，佢踢緊波！' }],
    clueHint: '搵唔係拎住杯嘢飲嗰幅圖！'
  },
  {
    id: 'neg_fruit',
    level: 1,
    prompt: '邊樣嘢「唔係」生果？',
    targetId: 'obj_milk',
    choices: [
      { id: 'obj_apple', kind: 'object', img: 'apple', label: '蘋果' },
      { id: 'obj_banana', kind: 'object', img: 'banana', label: '香蕉' },
      { id: 'obj_milk', kind: 'object', img: 'milk', label: '牛奶' }
    ],
    model: '牛奶唔係生果，佢係飲品！',
    emphasisSegments: [{ text: '牛奶' }, { text: '唔係', emphasis: true }, { text: '生果，佢係飲品！' }],
    clueHint: '有兩樣可以食落肚係生果，有一樣係飲嘅。'
  },
  {
    id: 'neg_sleep',
    level: 2,
    prompt: '邊隻動物「唔係」瞓緊覺？',
    targetId: 'dog_bubbles',
    choices: [
      { id: 'cat_sleep', kind: 'action', img: 'cat_sleep', label: '貓貓瞓覺' },
      { id: 'penguin_sleep', kind: 'action', img: 'penguin_sleep', label: '企鵝瞓覺' },
      { id: 'dog_bubbles', kind: 'action', img: 'dog_blow_bubbles', label: '狗狗吹泡泡' }
    ],
    model: '狗狗唔係瞓緊覺，佢開心吹緊泡泡！',
    emphasisSegments: [{ text: '狗狗' }, { text: '唔係', emphasis: true }, { text: '瞓緊覺，佢吹緊泡泡！' }],
    clueHint: '搵擘大眼玩緊嗰隻動物！'
  },
  {
    id: 'neg_food',
    level: 2,
    prompt: '邊樣嘢「唔可以」食落肚？',
    targetId: 'obj_storybook',
    choices: [
      { id: 'obj_bread', kind: 'object', img: 'bread', label: '麵包' },
      { id: 'obj_carrot', kind: 'object', img: 'carrot', label: '紅蘿蔔' },
      { id: 'obj_storybook', kind: 'object', img: 'storybook', label: '故事書' }
    ],
    model: '故事書唔可以食，故事書係用嚟睇嘅！',
    emphasisSegments: [{ text: '故事書' }, { text: '唔可以', emphasis: true }, { text: '食，係用嚟睇嘅！' }],
    clueHint: '邊一樣係書包入面嘅物品？'
  },
  {
    id: 'neg_indoor',
    level: 2,
    prompt: '邊隻動物「唔係」睇緊書或者畫畫？',
    targetId: 'duck_bath',
    choices: [
      { id: 'duck_read', kind: 'action', img: 'duck_read_storybook', label: '鴨仔睇書' },
      { id: 'rabbit_draw', kind: 'action', img: 'rabbit_draw_sketchbook', label: '兔仔畫畫' },
      { id: 'duck_bath', kind: 'action', img: 'duck_bath', label: '鴨仔沖涼' }
    ],
    model: '鴨仔唔係睇書畫畫，佢喺浴缸沖緊涼！',
    emphasisSegments: [{ text: '鴨仔' }, { text: '唔係', emphasis: true }, { text: '睇書畫畫，佢沖緊涼！' }],
    clueHint: '搵有好多泡泡水嗰幅圖！'
  },
  {
    id: 'neg_rain',
    level: 3,
    prompt: '邊張圖「冇」落雨？',
    targetId: 'go_beach',
    choices: [
      { id: 'when_rain', kind: 'action', img: 'when_rainy_duck_umbrella', label: '落雨擔遮' },
      { id: 'seq_rain', kind: 'seq', img: 'rainy_3', label: '落雨出街' },
      { id: 'go_beach', kind: 'action', img: 'go_beach_sand', label: '沙灘玩沙' }
    ],
    model: '去沙灘嗰張冇落雨，天氣好好！',
    emphasisSegments: [{ text: '去沙灘嗰張' }, { text: '冇', emphasis: true }, { text: '落雨，天氣好好！' }],
    clueHint: '搵冇雨遮、陽光燦爛嗰幅圖！'
  },
  {
    id: 'neg_animal_obj',
    level: 3,
    prompt: '邊一樣「唔係」用嚟睇書或者畫畫？',
    targetId: 'obj_umbrella',
    choices: [
      { id: 'obj_sketch', kind: 'object', img: 'sketchbook', label: '畫簿' },
      { id: 'obj_book', kind: 'object', img: 'storybook', label: '故事書' },
      { id: 'obj_umbrella', kind: 'object', img: 'umbrella', label: '雨遮' }
    ],
    model: '雨遮唔係書簿，雨遮係落雨時擔嘅！',
    emphasisSegments: [{ text: '雨遮' }, { text: '唔係', emphasis: true }, { text: '書簿，係落雨時擔嘅！' }],
    clueHint: '邊一樣係落雨天先會帶出街？'
  }
];

export const CONCEPT_COMPARE_ITEMS = [
  {
    id: 'cmp_big_animal',
    level: 1,
    prompt: '邊隻動物「大隻啲」？',
    targetId: 'a',
    cards: [
      { id: 'a', kind: 'animal', img: 'elephant', scaleClass: 'is-big', label: '大笨象' },
      { id: 'b', kind: 'animal', img: 'cat', scaleClass: 'is-small', label: '貓貓' }
    ],
    model: '大笨象比貓貓大隻啲！',
    emphasisSegments: [{ text: '大笨象比貓貓' }, { text: '大隻啲', emphasis: true }, { text: '！' }],
    clueHint: '望吓邊隻企喺畫面大好多！'
  },
  {
    id: 'cmp_small_animal',
    level: 1,
    prompt: '邊隻動物「細隻啲」？',
    targetId: 'b',
    cards: [
      { id: 'a', kind: 'animal', img: 'panda', scaleClass: 'is-big', label: '熊貓' },
      { id: 'b', kind: 'animal', img: 'duck', scaleClass: 'is-small', label: '鴨仔' }
    ],
    model: '鴨仔比熊貓細隻啲！',
    emphasisSegments: [{ text: '鴨仔比熊貓' }, { text: '細隻啲', emphasis: true }, { text: '！' }],
    clueHint: '細隻即係細細隻嗰隻動物呀。'
  },
  {
    id: 'cmp_more_apple',
    level: 1,
    prompt: '邊邊嘅蘋果「多啲」？',
    targetId: 'b',
    cards: [
      { id: 'a', kind: 'object', img: 'apple', qty: 1, label: '1 個蘋果' },
      { id: 'b', kind: 'object', img: 'apple', qty: 3, label: '3 個蘋果' }
    ],
    model: '三個蘋果比一個蘋果多啲！',
    emphasisSegments: [{ text: '三個蘋果比一個蘋果' }, { text: '多啲', emphasis: true }, { text: '！' }],
    clueHint: '數吓邊邊多啲個蘋果！'
  },
  {
    id: 'cmp_less_milk',
    level: 2,
    prompt: '邊邊嘅牛奶「少啲」？',
    targetId: 'a',
    cards: [
      { id: 'a', kind: 'object', img: 'milk', qty: 1, label: '1 杯牛奶' },
      { id: 'b', kind: 'object', img: 'milk', qty: 3, label: '3 杯牛奶' }
    ],
    model: '一杯牛奶比三杯牛奶少啲！',
    emphasisSegments: [{ text: '一杯牛奶比三杯牛奶' }, { text: '少啲', emphasis: true }, { text: '！' }],
    clueHint: '少啲即係數量最少嗰邊！'
  },
  {
    id: 'cmp_longer_obj',
    level: 2,
    prompt: '邊樣生果「長啲」？',
    targetId: 'a',
    cards: [
      { id: 'a', kind: 'object', img: 'banana', scaleClass: 'is-wide', label: '香蕉' },
      { id: 'b', kind: 'object', img: 'strawberry', scaleClass: 'is-small', label: '士多啤梨' }
    ],
    model: '香蕉比士多啤梨長啲！',
    emphasisSegments: [{ text: '香蕉比士多啤梨' }, { text: '長啲', emphasis: true }, { text: '！' }],
    clueHint: '邊樣生果係長長彎彎一條？'
  },
  {
    id: 'cmp_taller_place',
    level: 2,
    prompt: '邊樣嘢「高啲」？',
    targetId: 'b',
    cards: [
      { id: 'a', kind: 'scene', img: 'box', scaleClass: 'is-small', label: '紙盒' },
      { id: 'b', kind: 'scene', img: 'tree', scaleClass: 'is-big', label: '大樹' }
    ],
    model: '大樹比紙盒高好多！',
    emphasisSegments: [{ text: '大樹比紙盒' }, { text: '高好多', emphasis: true }, { text: '！' }],
    clueHint: '邊樣生到好高遮住個太陽？'
  },
  {
    id: 'cmp_heavy',
    level: 3,
    prompt: '如果一齊拎，邊樣嘢「重啲」？',
    targetId: 'b',
    cards: [
      { id: 'a', kind: 'object', img: 'candy', scaleClass: 'is-small', label: '糖果' },
      { id: 'b', kind: 'object', img: 'cart', scaleClass: 'is-big', label: '手推車' }
    ],
    model: '手推車比糖果重啲，糖果輕好多！',
    emphasisSegments: [{ text: '手推車比糖果' }, { text: '重啲', emphasis: true }, { text: '，糖果輕好多！' }],
    clueHint: '邊樣大件到要兩隻手推？'
  },
  {
    id: 'cmp_more_banana',
    level: 3,
    prompt: '馬騮想要「多啲」香蕉，應該揀邊邊？',
    targetId: 'a',
    cards: [
      { id: 'a', kind: 'object', img: 'banana', qty: 4, label: '4 條香蕉' },
      { id: 'b', kind: 'object', img: 'banana', qty: 2, label: '2 條香蕉' }
    ],
    model: '四條香蕉比兩條香蕉多啲！',
    emphasisSegments: [{ text: '四條香蕉比兩條香蕉' }, { text: '多啲', emphasis: true }, { text: '！' }],
    clueHint: '數吓邊一邊係四條？'
  }
];

export const CONCEPT_CONJUNCTION_ITEMS = [
  {
    id: 'conj_rain_umbrella',
    level: 2,
    connLeft: '雖然',
    connRight: '但係',
    premiseLabel: '出面落大雨',
    premiseKind: 'icon',
    premiseImg: 'when_rainy',
    prompt: '「雖然」出面落大雨，「但係」……？',
    targetId: 'umbrella',
    choices: [
      { id: 'umbrella', kind: 'object', img: 'umbrella', label: '我哋有擔遮！' },
      { id: 'cake', kind: 'object', img: 'cake', label: '有個蛋糕！' }
    ],
    model: '雖然出面落大雨，但係我哋有擔遮唔會濕！',
    emphasisSegments: [{ text: '雖然', emphasis: true }, { text: '出面落大雨，' }, { text: '但係', emphasis: true }, { text: '我哋有擔遮唔會濕！' }],
    clueHint: '落雨時有邊樣法寶令我哋唔會濕？'
  },
  {
    id: 'conj_hungry_eat',
    level: 2,
    connLeft: '如果',
    connRight: '就會',
    premiseLabel: '肚仔好餓',
    premiseKind: 'icon',
    premiseImg: 'clue_hungry',
    prompt: '「如果」肚仔好餓，「就會」……？',
    targetId: 'bread',
    choices: [
      { id: 'bread', kind: 'object', img: 'bread', label: '想食個麵包' },
      { id: 'towel', kind: 'object', img: 'towel', label: '想抹身' }
    ],
    model: '如果肚仔好餓，就會想食個麵包！',
    emphasisSegments: [{ text: '如果', emphasis: true }, { text: '肚仔好餓，' }, { text: '就會', emphasis: true }, { text: '想食個麵包！' }],
    clueHint: '肚餓要搵嘢食定係抹身？'
  },
  {
    id: 'conj_night_sleep',
    level: 2,
    connLeft: '因為',
    connRight: '所以',
    premiseLabel: '夜晚好夜喇',
    premiseKind: 'icon',
    premiseImg: 'when_night',
    prompt: '「因為」夜晚好夜喇，「所以」……？',
    targetId: 'sleep',
    choices: [
      { id: 'sleep', kind: 'action', img: 'cat_sleep', label: '要上床瞓覺' },
      { id: 'beach', kind: 'action', img: 'go_beach_sand', label: '要去沙灘玩沙' }
    ],
    model: '因為夜晚好夜喇，所以要上床瞓覺！',
    emphasisSegments: [{ text: '因為', emphasis: true }, { text: '夜晚好夜喇，' }, { text: '所以', emphasis: true }, { text: '要上床瞓覺！' }],
    clueHint: '夜晚黑媽媽係時候做啲咩？'
  },
  {
    id: 'conj_tooth_dentist',
    level: 2,
    connLeft: '因為',
    connRight: '所以',
    premiseLabel: '食太多糖牙痛',
    premiseKind: 'icon',
    premiseImg: 'clue_toothache',
    prompt: '「因為」食太多糖牙痛，「所以」……？',
    targetId: 'dentist',
    choices: [
      { id: 'dentist', kind: 'icon', img: 'helper_dentist', label: '要去睇牙醫' },
      { id: 'chef', kind: 'icon', img: 'helper_chef', label: '要去搵廚師' },
      { id: 'candy', kind: 'object', img: 'candy', label: '再食多粒糖' }
    ],
    model: '因為食太多糖牙痛，所以要去睇牙醫！',
    emphasisSegments: [{ text: '因為', emphasis: true }, { text: '食太多糖牙痛，' }, { text: '所以', emphasis: true }, { text: '要去睇牙醫！' }],
    clueHint: '牙痛應該搵邊位幫手人物？'
  },
  {
    id: 'conj_dirty_bath',
    level: 3,
    connLeft: '如果',
    connRight: '就要',
    premiseLabel: '玩到整污糟晒',
    premiseKind: 'icon',
    premiseImg: 'desc_dirty',
    prompt: '「如果」玩到整污糟晒，「就要」……？',
    targetId: 'bath',
    choices: [
      { id: 'bath', kind: 'action', img: 'duck_bath', label: '快啲去沖涼' },
      { id: 'kick', kind: 'action', img: 'cat_kick_ball', label: '再出去踢波' },
      { id: 'cake', kind: 'object', img: 'cake', label: '直接食蛋糕' }
    ],
    model: '如果玩到整污糟晒，就要快啲去沖涼洗乾淨！',
    emphasisSegments: [{ text: '如果', emphasis: true }, { text: '玩到整污糟晒，' }, { text: '就要', emphasis: true }, { text: '快啲去沖涼！' }],
    clueHint: '污糟晒點樣先可以變返乾淨？'
  },
  {
    id: 'conj_fall_brave',
    level: 3,
    connLeft: '雖然',
    connRight: '但係',
    premiseLabel: '今日有少少唔開心',
    premiseKind: 'icon',
    premiseImg: 'desc_sad',
    prompt: '「雖然」今日有少少唔開心，「但係」……？',
    targetId: 'hug',
    choices: [
      { id: 'hug', kind: 'action', img: 'panda_hug_bear', label: '抱抱公仔會好啲' },
      { id: 'angry', kind: 'icon', img: 'desc_angry', label: '要大發脾氣' },
      { id: 'fire', kind: 'icon', img: 'clue_fire', label: '會着火' }
    ],
    model: '雖然今日有少少唔開心，但係抱抱公仔就會好啲！',
    emphasisSegments: [{ text: '雖然', emphasis: true }, { text: '唔開心，' }, { text: '但係', emphasis: true }, { text: '抱抱公仔就會好啲！' }],
    clueHint: '邊個做法可以令心情變暖變舒服？'
  },
  {
    id: 'conj_fire_firefighter',
    level: 3,
    connLeft: '如果',
    connRight: '就要',
    premiseLabel: '見到有火警',
    premiseKind: 'icon',
    premiseImg: 'clue_fire',
    prompt: '「如果」見到有火警，「就要」……？',
    targetId: 'firefighter',
    choices: [
      { id: 'firefighter', kind: 'icon', img: 'helper_firefighter', label: '叫消防員救火' },
      { id: 'driver', kind: 'icon', img: 'helper_driver', label: '叫司機揸巴士' },
      { id: 'ball', kind: 'object', img: 'ball', label: '拎個波去玩' }
    ],
    model: '如果見到有火警，就要快啲叫消防員嚟救火！',
    emphasisSegments: [{ text: '如果', emphasis: true }, { text: '見到有火警，' }, { text: '就要', emphasis: true }, { text: '叫消防員嚟救火！' }],
    clueHint: '邊位英雄會揸消防車嚟救火？'
  },
  {
    id: 'conj_birthday_happy',
    level: 3,
    connLeft: '雖然',
    connRight: '但係',
    premiseLabel: '生日蛋糕好大個',
    premiseKind: 'icon',
    premiseImg: 'when_birthday',
    prompt: '「雖然」個蛋糕好大個，「但係」……？',
    targetId: 'happy',
    choices: [
      { id: 'happy', kind: 'icon', img: 'desc_happy', label: '大家一齊分享就食得晒！' },
      { id: 'scared', kind: 'icon', img: 'desc_scared', label: '嚇到喊' },
      { id: 'dirty', kind: 'icon', img: 'desc_dirty', label: '掟晒落地下' }
    ],
    model: '雖然個蛋糕好大個，但係大家一齊分享就食得晒！',
    emphasisSegments: [{ text: '雖然', emphasis: true }, { text: '個蛋糕好大個，' }, { text: '但係', emphasis: true }, { text: '大家一齊分享就食得晒！' }],
    clueHint: '咁大個蛋糕一個食唔晒，點樣先可以食得晒又開心？'
  }
];
