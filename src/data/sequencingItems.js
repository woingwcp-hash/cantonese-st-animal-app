/* =========================================================================
   Module 4: 排程序圖卡（故事排序小劇場）
   4 classic Hong Kong Speech Therapy stories × 4 steps each.
   Supports clinical scaling: 2-step (Lv 1), 3-step (Lv 2), 4-step (Lv 3).
   ========================================================================= */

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
  {
    id: 'bath',
    title: '狗狗沖泡泡涼',
    animal: 'dog',
    prompt: '幫狗狗排返啱沖涼嘅先後次序啦！',
    steps: [
      { id: 'bath_1', img: './assets/images/sequencing/bath_1.webp', caption: '狗狗整污糟', jyutping: 'gau2 gau2 zing2 wu1 zou1', narrative: '狗狗玩泥沙整到污糟邋遢。' },
      { id: 'bath_2', img: './assets/images/sequencing/bath_2.webp', caption: '入浴缸沖涼', jyutping: 'jap6 juk6 gong1 cung1 loeng4', narrative: '狗狗入浴缸玩泡泡沖涼。' },
      { id: 'bath_3', img: './assets/images/sequencing/bath_3.webp', caption: '用毛巾抹乾', jyutping: 'jung6 mou4 gan1 maat3 gon1', narrative: '狗狗用大毛巾抹乾個身。' },
      { id: 'bath_4', img: './assets/images/sequencing/bath_4.webp', caption: '香噴噴乾淨晒', jyutping: 'hoeng1 pan3 pan3 gon1 zeng6 saai3', narrative: '狗狗變返乾乾淨淨香噴噴！' }
    ],
    // Clinical step indices (0-based) for 2-step & 3-step slices
    slices: {
      2: [0, 3],
      3: [0, 1, 3],
      4: [0, 1, 2, 3]
    }
  },
  {
    id: 'carrot',
    title: '兔仔種紅蘿蔔',
    animal: 'rabbit',
    prompt: '睇吓兔仔點樣種紅蘿蔔，排好次序呀！',
    steps: [
      { id: 'carrot_1', img: './assets/images/sequencing/carrot_1.webp', caption: '幫嫩芽淋水', jyutping: 'bong1 nyun6 ngaa4 lam4 seoi2', narrative: '兔仔拎水壺幫泥土入面嘅嫩芽淋水。' },
      { id: 'carrot_2', img: './assets/images/sequencing/carrot_2.webp', caption: '葉仔大樖晒', jyutping: 'jip6 zai2 daai6 po1 saai3', narrative: '紅蘿蔔嘅葉仔生到好高好大樖。' },
      { id: 'carrot_3', img: './assets/images/sequencing/carrot_3.webp', caption: '掹大紅蘿蔔', jyutping: 'mang1 daai6 hung4 lo4 baak6', narrative: '兔仔用力掹起一條大紅蘿蔔。' },
      { id: 'carrot_4', img: './assets/images/sequencing/carrot_4.webp', caption: '開心食蘿蔔', jyutping: 'hoi1 sam1 sik6 lo4 baak6', narrative: '兔仔坐喺草地開心咬紅蘿蔔！' }
    ],
    slices: {
      2: [0, 3],
      3: [0, 2, 3],
      4: [0, 1, 2, 3]
    }
  },
  {
    id: 'banana',
    title: '馬騮食香蕉',
    animal: 'monkey',
    prompt: '馬騮要食香蕉啦，邊張圖排先呢？',
    steps: [
      { id: 'banana_1', img: './assets/images/sequencing/banana_1.webp', caption: '拎起條香蕉', jyutping: 'ling1 hei2 tiu4 hoeng1 ziu1', narrative: '馬騮開心拎住一條未搣皮嘅香蕉。' },
      { id: 'banana_2', img: './assets/images/sequencing/banana_2.webp', caption: '搣開香蕉皮', jyutping: 'mit1 hoi1 hoeng1 ziu1 pei4', narrative: '馬騮用兩隻手慢慢搣開香蕉皮。' },
      { id: 'banana_3', img: './assets/images/sequencing/banana_3.webp', caption: '大啖食香蕉', jyutping: 'daai6 daam6 sik6 hoeng1 ziu1', narrative: '馬騮大啖大啖食香甜嘅香蕉。' },
      { id: 'banana_4', img: './assets/images/sequencing/banana_4.webp', caption: '抌皮落垃圾桶', jyutping: 'dam2 pei4 lok6 laap6 saap3 tung2', narrative: '食完佢乖乖抌香蕉皮落垃圾桶！' }
    ],
    slices: {
      2: [0, 2],
      3: [1, 2, 3],
      4: [0, 1, 2, 3]
    }
  },
  {
    id: 'bedtime',
    title: '熊貓刷牙瞓覺',
    animal: 'panda',
    prompt: '幫熊貓排返啱瞓覺之前做咩呀！',
    steps: [
      { id: 'bedtime_1', img: './assets/images/sequencing/bedtime_1.webp', caption: '吱牙膏上刷', jyutping: 'zi1 ngaa4 gou1 soeng5 caat3', narrative: '熊貓著好睡衣，吱牙膏上牙刷。' },
      { id: 'bedtime_2', img: './assets/images/sequencing/bedtime_2.webp', caption: '起泡泡刷牙', jyutping: 'hei2 pou5 pou5 caat3 ngaa4', narrative: '熊貓刷刷下刷出好多白色泡泡。' },
      { id: 'bedtime_3', img: './assets/images/sequencing/bedtime_3.webp', caption: '棚牙白雪雪', jyutping: 'paang4 ngaa4 baak6 syut3 syut3', narrative: '棚牙仔乾淨晒，笑起來閃閃發光！' },
      { id: 'bedtime_4', img: './assets/images/sequencing/bedtime_4.webp', caption: '上床甜睡覺', jyutping: 'soeng5 cong4 tim4 seoi6 gaau3', narrative: '熊貓擒好被，喺月亮下甜睡覺。' }
    ],
    slices: {
      2: [1, 3],
      3: [0, 1, 3],
      4: [0, 1, 2, 3]
    }
  }
];
