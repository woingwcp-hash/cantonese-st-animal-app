/* =========================================================================
   Module 4: 排程序圖卡（日常程序 & 故事排序）
   6 authentic Hong Kong Speech Therapy sequences × 4 steps each:
     - 日常程序 (routine): 熊貓刷牙瞓覺, 貓貓洗手, 狗狗沖涼
     - 故事排序 (story):   兔仔種紅蘿蔔, 馬騮食香蕉, 大笨象嘅雪糕
   All captions & narratives rewritten into natural everyday HK Cantonese.
   Supports clinical scaling: 2-step (Lv 1), 3-step (Lv 2), 4-step (Lv 3).
   ========================================================================= */

export const SEQ_CATEGORIES = [
  { id: 'routine', label: '🪥 日常程序', shortLabel: '日常程序' },
  { id: 'story',   label: '📖 故事排序', shortLabel: '故事排序' }
];

export const CONNECTIVES_BY_LEN = {
  2: [
    { num: 1, label: '首先', jyutping: 'sau2 sin1', roleClass: 'cs-who',    color: '#F97316' },
    { num: 2, label: '之後', jyutping: 'zi1 hau6',  roleClass: 'cs-object', color: '#22C55E' }
  ],
  3: [
    { num: 1, label: '首先', jyutping: 'sau2 sin1', roleClass: 'cs-who',    color: '#F97316' },
    { num: 2, label: '然後', jyutping: 'jin4 hau6', roleClass: 'cs-verb',   color: '#EAB308' },
    { num: 3, label: '最後', jyutping: 'zeoi3 hau6',roleClass: 'cs-object', color: '#22C55E' }
  ],
  4: [
    { num: 1, label: '首先', jyutping: 'sau2 sin1', roleClass: 'cs-who',    color: '#F97316' },
    { num: 2, label: '跟住', jyutping: 'gan1 zyu6', roleClass: 'cs-where',  color: '#3B82F6' },
    { num: 3, label: '然後', jyutping: 'jin4 hau6', roleClass: 'cs-verb',   color: '#EAB308' },
    { num: 4, label: '最後', jyutping: 'zeoi3 hau6',roleClass: 'cs-object', color: '#22C55E' }
  ]
};

export const SEQUENCING_STORIES = [
  /* ======================= 日常程序 (Daily Routines) ======================= */
  {
    id: 'bedtime',
    category: 'routine',
    title: '熊貓刷牙瞓覺',
    animal: 'panda',
    prompt: '幫熊貓排返啱瞓覺之前做咩呀！',
    steps: [
      { id: 'bedtime_1', img: './assets/images/sequencing/bedtime_1.webp', caption: '吱牙膏落牙刷', jyutping: 'zi1 ngaa4 gou1 lok6 ngaa4 caat3', narrative: '熊貓著好睡衣，吱少少牙膏落支牙刷度。' },
      { id: 'bedtime_2', img: './assets/images/sequencing/bedtime_2.webp', caption: '刷牙刷起泡',   jyutping: 'caat3 ngaa4 caat3 hei2 pou5',      narrative: '熊貓上上下下刷牙，刷到好多泡泡。' },
      { id: 'bedtime_3', img: './assets/images/sequencing/bedtime_3.webp', caption: '啲牙乾淨晒',   jyutping: 'di1 ngaa4 gon1 zeng6 saai3',       narrative: '刷完牙漱乾淨口，啲牙白雪雪好乾淨！' },
      { id: 'bedtime_4', img: './assets/images/sequencing/bedtime_4.webp', caption: '上床冚被瞓覺', jyutping: 'soeng5 cong4 kam2 pei5 fan3 gaau3', narrative: '熊貓上床冚好張被，乖乖瞓覺喇！' }
    ],
    slices: {
      2: [1, 3],
      3: [0, 1, 3],
      4: [0, 1, 2, 3]
    }
  },
  {
    id: 'washhands',
    category: 'routine',
    title: '貓貓洗手',
    animal: 'cat',
    prompt: '幫貓貓排返啱洗手嘅步驟啦！',
    steps: [
      { id: 'washhands_1', img: './assets/images/sequencing/washhands_1.webp', caption: '開水喉整濕手', jyutping: 'hoi1 seoi2 hau4 zing2 sap1 sau2',   narrative: '貓貓行去洗手盆，開水喉整濕雙手。' },
      { id: 'washhands_2', img: './assets/images/sequencing/washhands_2.webp', caption: '捽番梘起泡泡', jyutping: 'zeot1 faan1 gaan2 hei2 pou5 pou5',  narrative: '貓貓捽番梘液，雙手捽到好多泡泡。' },
      { id: 'washhands_3', img: './assets/images/sequencing/washhands_3.webp', caption: '用清水沖乾淨', jyutping: 'jung6 cing1 seoi2 cung1 gon1 zeng6',narrative: '貓貓用清水沖乾淨手上面嘅泡泡。' },
      { id: 'washhands_4', img: './assets/images/sequencing/washhands_4.webp', caption: '用毛巾抹乾手', jyutping: 'jung6 mou4 gan1 maat3 gon1 sau2',   narrative: '貓貓用毛巾抹乾雙手，乾乾淨淨！' }
    ],
    slices: {
      2: [1, 3],
      3: [0, 1, 3],
      4: [0, 1, 2, 3]
    }
  },
  {
    id: 'bath',
    category: 'routine',
    title: '狗狗沖涼',
    animal: 'dog',
    prompt: '幫狗狗排返啱沖涼嘅先後次序啦！',
    steps: [
      { id: 'bath_1', img: './assets/images/sequencing/bath_1.webp', caption: '整污糟個身', jyutping: 'zing2 wu1 zou1 go3 san1',        narrative: '狗狗玩完泥沙，整到成身污糟晒。' },
      { id: 'bath_2', img: './assets/images/sequencing/bath_2.webp', caption: '玩泡泡沖涼', jyutping: 'waan2 pou5 pou5 cung1 loeng4',   narrative: '狗狗入去浴缸，玩泡泡沖涼。' },
      { id: 'bath_3', img: './assets/images/sequencing/bath_3.webp', caption: '用毛巾抹乾', jyutping: 'jung6 mou4 gan1 maat3 gon1',     narrative: '狗狗用條大毛巾抹乾個身。' },
      { id: 'bath_4', img: './assets/images/sequencing/bath_4.webp', caption: '乾淨香噴噴', jyutping: 'gon1 zeng6 hoeng1 pan3 pan3',    narrative: '狗狗沖完涼，乾乾淨淨香噴噴！' }
    ],
    slices: {
      2: [0, 3],
      3: [0, 1, 3],
      4: [0, 1, 2, 3]
    }
  },

  /* ======================= 故事排序 (Stories) ======================= */
  {
    id: 'carrot',
    category: 'story',
    title: '兔仔種紅蘿蔔',
    animal: 'rabbit',
    prompt: '睇吓兔仔點樣種紅蘿蔔，排好次序呀！',
    steps: [
      { id: 'carrot_1', img: './assets/images/sequencing/carrot_1.webp', caption: '拎水壺淋水',   jyutping: 'ling1 seoi2 wu2 lam4 seoi2',         narrative: '兔仔拎住水壺幫泥土淋水種紅蘿蔔。' },
      { id: 'carrot_2', img: './assets/images/sequencing/carrot_2.webp', caption: '紅蘿蔔生大咗', jyutping: 'hung4 lo4 baak6 saang1 daai6 zo2',   narrative: '紅蘿蔔嘅葉生到好高，紅蘿蔔生大咗喇。' },
      { id: 'carrot_3', img: './assets/images/sequencing/carrot_3.webp', caption: '掹起紅蘿蔔',   jyutping: 'mang1 hei2 hung4 lo4 baak6',         narrative: '兔仔好用力掹起一條大紅蘿蔔。' },
      { id: 'carrot_4', img: './assets/images/sequencing/carrot_4.webp', caption: '開心食紅蘿蔔', jyutping: 'hoi1 sam1 sik6 hung4 lo4 baak6',     narrative: '兔仔坐喺草地好開心食紅蘿蔔！' }
    ],
    slices: {
      2: [0, 3],
      3: [0, 2, 3],
      4: [0, 1, 2, 3]
    }
  },
  {
    id: 'banana',
    category: 'story',
    title: '馬騮食香蕉',
    animal: 'monkey',
    prompt: '馬騮要食香蕉啦，邊張圖排先呢？',
    steps: [
      { id: 'banana_1', img: './assets/images/sequencing/banana_1.webp', caption: '拎住條香蕉',   jyutping: 'ling1 zyu6 tiu4 hoeng1 ziu1',     narrative: '馬騮拎住一條未搣皮嘅香蕉。' },
      { id: 'banana_2', img: './assets/images/sequencing/banana_2.webp', caption: '搣開香蕉皮',   jyutping: 'mit1 hoi1 hoeng1 ziu1 pei4',      narrative: '馬騮用兩隻手慢慢搣開塊香蕉皮。' },
      { id: 'banana_3', img: './assets/images/sequencing/banana_3.webp', caption: '大啖食香蕉',   jyutping: 'daai6 daam6 sik6 hoeng1 ziu1',    narrative: '馬騮大啖大啖食條好甜嘅香蕉。' },
      { id: 'banana_4', img: './assets/images/sequencing/banana_4.webp', caption: '抌皮落垃圾桶', jyutping: 'dam2 pei4 lok6 laap6 saap3 tung2',narrative: '食完之後，馬騮乖乖抌條香蕉皮落垃圾桶！' }
    ],
    slices: {
      2: [0, 2],
      3: [1, 2, 3],
      4: [0, 1, 2, 3]
    }
  },
  {
    id: 'icecream',
    category: 'story',
    title: '大笨象嘅雪糕',
    animal: 'elephant',
    prompt: '大笨象支雪糕發生咩事呀？排返啱個故事啦！',
    steps: [
      { id: 'icecream_1', img: './assets/images/sequencing/icecream_1.webp', caption: '開心買雪糕',     jyutping: 'hoi1 sam1 maai5 syut3 gou1',        narrative: '大笨象喺公園買咗一支士多啤梨雪糕。' },
      { id: 'icecream_2', img: './assets/images/sequencing/icecream_2.webp', caption: '唔小心整跌咗',   jyutping: 'm4 siu2 sam1 zing2 dit3 zo2',       narrative: '大笨象行行下絆親，唔小心整跌咗支雪糕落地下。' },
      { id: 'icecream_3', img: './assets/images/sequencing/icecream_3.webp', caption: '好唔開心喊喇',   jyutping: 'hou2 m4 hoi1 sam1 haam3 laa3',      narrative: '大笨象見到支雪糕跌爛咗，好唔開心喊出嚟。' },
      { id: 'icecream_4', img: './assets/images/sequencing/icecream_4.webp', caption: '兔仔請食新雪糕', jyutping: 'tou3 zai2 ceng2 sik6 san1 syut3 gou1', narrative: '好朋友兔仔請大笨象食一支新雪糕，大家笑返晒！' }
    ],
    slices: {
      2: [0, 2],
      3: [0, 1, 3],
      4: [0, 1, 2, 3]
    }
  }
];
