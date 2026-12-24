/* =========================================================================
   Module 4: 排程序圖卡（日常程序 & 故事排序） — v3.0
   9 authentic Hong Kong Speech Therapy sequences:
     - 日常程序 (routine): 熊貓刷牙瞓覺(4), 貓貓洗手(4), 狗狗沖涼(4),
                          兔仔著鞋出門口(5), 貓貓去茶樓飲茶(5)
     - 故事排序 (story):   兔仔種紅蘿蔔(4), 馬騮食香蕉(4), 大笨象嘅雪糕(4),
                          鴨仔落雨擔遮返學(5)
   Includes EDB-inspired 5-badge Story Grammar retell prompts for EVERY story!
   Supports clinical scaling: 2 / 3 / 4 / 5 steps.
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
  ],
  5: [
    { num: 1, label: '首先', jyutping: 'sau2 sin1', roleClass: 'cs-who',    color: '#F97316' },
    { num: 2, label: '跟住', jyutping: 'gan1 zyu6', roleClass: 'cs-where',  color: '#3B82F6' },
    { num: 3, label: '然後', jyutping: 'jin4 hau6', roleClass: 'cs-verb',   color: '#EAB308' },
    { num: 4, label: '之後', jyutping: 'zi1 hau6',  roleClass: 'cs-why',    color: '#A855F7' },
    { num: 5, label: '最後', jyutping: 'zeoi3 hau6',roleClass: 'cs-object', color: '#22C55E' }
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
    slices: { 2: [1, 3], 3: [0, 1, 3], 4: [0, 1, 2, 3] },
    storyGrammar: [
      { key: 'who',    badge: '🟠 人物',     roleClass: 'cs-who',    q: '呢個程序係邊個做緊呀？',       a: '熊貓。' },
      { key: 'where',  badge: '🔵 地點',     roleClass: 'cs-where',  q: '熊貓喺邊度刷牙同瞓覺呀？',     a: '喺屋企洗手間同睡房。' },
      { key: 'what',   badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '熊貓瞓覺之前做咗咩呀？',       a: '吱牙膏刷牙，再上床冚被。' },
      { key: 'feel',   badge: '🟣 感受點解', roleClass: 'cs-why',    q: '點解瞓覺之前要刷牙呀？',       a: '因為唔刷牙會蛀牙，刷乾淨好舒服。' },
      { key: 'end',    badge: '🟢 最後點呀', roleClass: 'cs-object', q: '最後熊貓點呀？',               a: '最後啲牙白雪雪，熊貓乖乖瞓覺喇！' }
    ]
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
    slices: { 2: [1, 3], 3: [0, 1, 3], 4: [0, 1, 2, 3] },
    storyGrammar: [
      { key: 'who',   badge: '🟠 人物',     roleClass: 'cs-who',    q: '邊個喺度洗手呀？',             a: '貓貓。' },
      { key: 'where', badge: '🔵 地點',     roleClass: 'cs-where',  q: '貓貓喺邊度洗手呀？',           a: '喺洗手盆隔離。' },
      { key: 'what',  badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '貓貓點樣洗手呀？',             a: '整濕手、捽番梘起泡、再用水沖。' },
      { key: 'feel',  badge: '🟣 感受點解', roleClass: 'cs-why',    q: '點解要用番梘洗手呀？',         a: '因為可以洗走細菌，乾乾淨淨！' },
      { key: 'end',   badge: '🟢 最後點呀', roleClass: 'cs-object', q: '洗完手最後點做呀？',           a: '最後用毛巾抹乾隻手，好爽！' }
    ]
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
    slices: { 2: [0, 3], 3: [0, 1, 3], 4: [0, 1, 2, 3] },
    storyGrammar: [
      { key: 'who',   badge: '🟠 人物',     roleClass: 'cs-who',    q: '邊個要去沖涼呀？',             a: '狗狗。' },
      { key: 'where', badge: '🔵 地點',     roleClass: 'cs-where',  q: '狗狗喺邊度沖涼呀？',           a: '喺浴室嘅浴缸入面。' },
      { key: 'what',  badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '狗狗做咗啲咩步驟呀？',         a: '玩完泥沙入浴缸玩泡泡，再用毛巾抹乾。' },
      { key: 'feel',  badge: '🟣 感受點解', roleClass: 'cs-why',    q: '點解狗狗要沖涼呀？',           a: '因為佢整到成身污糟晒！' },
      { key: 'end',   badge: '🟢 最後點呀', roleClass: 'cs-object', q: '最後狗狗點呀？',               a: '最後狗狗乾乾淨淨香噴噴，好開心！' }
    ]
  },
  {
    id: 'shoes',
    category: 'routine',
    title: '兔仔著鞋出門口',
    animal: 'rabbit',
    prompt: '兔仔要出門口啦，幫佢排返啱著鞋嘅步驟！',
    steps: [
      { id: 'shoes_1', img: './assets/images/sequencing/shoes_1.webp', caption: '拎起藍色襪仔',   jyutping: 'ling1 hei2 laam4 sik1 mat6 zai2', narrative: '兔仔坐喺凳仔，拎起對藍色襪仔準備著。' },
      { id: 'shoes_2', img: './assets/images/sequencing/shoes_2.webp', caption: '著好兩隻襪',     jyutping: 'zoek3 hou2 loeng5 zek3 mat6',     narrative: '兔仔著好對藍色襪仔，再望向黃色波鞋。' },
      { id: 'shoes_3', img: './assets/images/sequencing/shoes_3.webp', caption: '攝隻腳入波鞋',   jyutping: 'sip3 zek3 goek3 jap6 bo1 haai4',  narrative: '兔仔慢慢攝兩隻腳入對黃色波鞋度。' },
      { id: 'shoes_4', img: './assets/images/sequencing/shoes_4.webp', caption: '貼好鞋魔術貼',   jyutping: 'tip3 hou2 haai4 mo1 seot6 tip3',  narrative: '兔仔彎低身，將波鞋嘅魔術貼貼實。' },
      { id: 'shoes_5', img: './assets/images/sequencing/shoes_5.webp', caption: '孭書包出門口',   jyutping: 'me1 syu1 baau1 ceot1 mun4 hau2',  narrative: '兔仔著好晒鞋，孭起書包開心揮手出門口！' }
    ],
    slices: { 2: [0, 4], 3: [0, 2, 4], 4: [0, 1, 2, 4], 5: [0, 1, 2, 3, 4] },
    storyGrammar: [
      { key: 'who',   badge: '🟠 人物',     roleClass: 'cs-who',    q: '邊個準備出門口呀？',           a: '兔仔。' },
      { key: 'where', badge: '🔵 地點',     roleClass: 'cs-where',  q: '兔仔喺屋企邊度著鞋呀？',       a: '喺屋企門口鞋櫃隔離。' },
      { key: 'what',  badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '兔仔點樣著鞋呀？',             a: '先著襪，再著黃色波鞋，貼好魔術貼。' },
      { key: 'feel',  badge: '🟣 感受點解', roleClass: 'cs-why',    q: '點解要貼實鞋上面嘅魔術貼呀？', a: '因為唔貼實行路會甩鞋或者絆親。' },
      { key: 'end',   badge: '🟢 最後點呀', roleClass: 'cs-object', q: '最後兔仔點呀？',               a: '最後孭起書包開心出門口喇！' }
    ]
  },
  {
    id: 'dimsum',
    category: 'routine',
    title: '貓貓去茶樓飲茶',
    animal: 'cat',
    prompt: '貓貓去香港茶樓飲茶呀！排返啱先後次序啦！',
    steps: [
      { id: 'dimsum_1', img: './assets/images/sequencing/dimsum_1.webp', caption: '入茶樓搵位坐',   jyutping: 'jap6 caa4 lau4 wan2 wai2 co5',      narrative: '貓貓好開心行入香港茶樓搵張圓枱坐低。' },
      { id: 'dimsum_2', img: './assets/images/sequencing/dimsum_2.webp', caption: '攞筆剔點心紙',   jyutping: 'lo2 bat1 tik1 dim2 sam1 zi2',       narrative: '貓貓坐低，攞起枝筆仔細剔點心紙嗌嘢食。' },
      { id: 'dimsum_3', img: './assets/images/sequencing/dimsum_3.webp', caption: '蝦餃燒賣送到嚟', jyutping: 'haa1 gaau2 siu1 maai2 sung3 dou3 lai4', narrative: '侍應送嚟熱辣辣嘅蝦餃同燒賣，好香呀！' },
      { id: 'dimsum_4', img: './assets/images/sequencing/dimsum_4.webp', caption: '用筷子食點心',   jyutping: 'jung6 faai3 zi2 sik6 dim2 sam1',    narrative: '貓貓用筷子夾起隻蝦餃大啖食，好好味！' },
      { id: 'dimsum_5', img: './assets/images/sequencing/dimsum_5.webp', caption: '食飽用紙巾抹嘴', jyutping: 'sik6 baau2 jung6 zi2 gan1 maat3 zeoi2', narrative: '食完晒啲點心，貓貓乖乖用紙巾抹嘴，好滿足！' }
    ],
    slices: { 2: [0, 3], 3: [1, 3, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 3, 4] },
    storyGrammar: [
      { key: 'who',   badge: '🟠 人物',     roleClass: 'cs-who',    q: '邊個去飲茶呀？',               a: '著藍色冷衫嘅貓貓。' },
      { key: 'where', badge: '🔵 地點',     roleClass: 'cs-where',  q: '貓貓去咗邊度食點心呀？',       a: '去咗香港嘅茶樓。' },
      { key: 'what',  badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '貓貓去茶樓做咗咩呀？',         a: '搵位坐、剔點心紙，再食蝦餃燒賣。' },
      { key: 'feel',  badge: '🟣 感受點解', roleClass: 'cs-why',    q: '點解食完嘢要抹嘴呀？',         a: '因為食飽乾淨啲，貓貓覺得好好味好開心！' },
      { key: 'end',   badge: '🟢 最後點呀', roleClass: 'cs-object', q: '最後點呀？',                   a: '最後籠仔食晒，貓貓好滿足咁抹嘴！' }
    ]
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
    slices: { 2: [0, 3], 3: [0, 2, 3], 4: [0, 1, 2, 3] },
    storyGrammar: [
      { key: 'who',   badge: '🟠 人物',     roleClass: 'cs-who',    q: '故事嘅主角係邊個呀？',         a: '兔仔。' },
      { key: 'where', badge: '🔵 地點',     roleClass: 'cs-where',  q: '兔仔喺邊度種紅蘿蔔呀？',       a: '喺草地同花園嘅泥土度。' },
      { key: 'what',  badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '兔仔做咗咩去種紅蘿蔔呀？',     a: '拎水壺淋水，等紅蘿蔔生大，再用力掹起。' },
      { key: 'feel',  badge: '🟣 感受點解', roleClass: 'cs-why',    q: '紅蘿蔔生大咗兔仔心情點樣呀？', a: '兔仔好開心，因為自己種到紅蘿蔔！' },
      { key: 'end',   badge: '🟢 最後點呀', roleClass: 'cs-object', q: '最後兔仔點呀？',               a: '最後兔仔坐喺草地開心食紅蘿蔔！' }
    ]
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
    slices: { 2: [0, 2], 3: [1, 2, 3], 4: [0, 1, 2, 3] },
    storyGrammar: [
      { key: 'who',   badge: '🟠 人物',     roleClass: 'cs-who',    q: '邊個喺度食香蕉呀？',           a: '馬騮。' },
      { key: 'where', badge: '🔵 地點',     roleClass: 'cs-where',  q: '馬騮喺邊度食完抌垃圾呀？',     a: '喺公園垃圾桶隔離。' },
      { key: 'what',  badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '食香蕉之前要先做咩呀？',       a: '要先搣開香蕉皮，然後先食得。' },
      { key: 'feel',  badge: '🟣 感受點解', roleClass: 'cs-why',    q: '點解要抌香蕉皮落垃圾桶呀？',   a: '因為地下有皮會跣親人，咁樣好乖！' },
      { key: 'end',   badge: '🟢 最後點呀', roleClass: 'cs-object', q: '食完之後最後點呀？',           a: '最後馬騮乖乖抌條香蕉皮落垃圾桶！' }
    ]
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
    slices: { 2: [0, 2], 3: [0, 1, 3], 4: [0, 1, 2, 3] },
    storyGrammar: [
      { key: 'who',   badge: '🟠 人物',     roleClass: 'cs-who',    q: '呢個故事有邊兩隻動物呀？',     a: '大笨象同好朋友兔仔。' },
      { key: 'where', badge: '🔵 地點',     roleClass: 'cs-where',  q: '呢件事喺邊度發生呀？',         a: '喺公園小路上面。' },
      { key: 'what',  badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '大笨象支雪糕發生咩事呀？',     a: '大笨象絆親，唔小心整跌咗支雪糕！' },
      { key: 'feel',  badge: '🟣 感受點解', roleClass: 'cs-why',    q: '點解大笨象喊呀？',             a: '因為雪糕跌爛咗食唔到，佢好傷心。' },
      { key: 'end',   badge: '🟢 最後點呀', roleClass: 'cs-object', q: '最後兔仔幫咗大笨象咩呀？',     a: '兔仔請佢食一支新雪糕，大家笑返晒！' }
    ]
  },
  {
    id: 'rainy',
    category: 'story',
    title: '鴨仔落雨擔遮返學',
    animal: 'duck',
    prompt: '出面落大雨喇！睇吓鴨仔點樣返幼稚園，排返啱次序！',
    steps: [
      { id: 'rainy_1', img: './assets/images/sequencing/rainy_1.webp', caption: '望出窗見到落雨', jyutping: 'mong6 ceot1 coeng1 gin3 dou2 lok6 jyu5', narrative: '鴨仔望出窗外，見到外面落緊大雨好驚訝。' },
      { id: 'rainy_2', img: './assets/images/sequencing/rainy_2.webp', caption: '著好雨褸同水靴', jyutping: 'zoek3 hou2 jyu5 lau1 tung4 seoi2 hoe1',  narrative: '鴨仔快啲著好黃色雨褸同藍色水靴。' },
      { id: 'rainy_3', img: './assets/images/sequencing/rainy_3.webp', caption: '打開把彩虹雨遮', jyutping: 'daa2 hoi1 baa2 coi2 hung4 jyu5 ze1',     narrative: '出門口之前，鴨仔撐開把彩虹雨遮。' },
      { id: 'rainy_4', img: './assets/images/sequencing/rainy_4.webp', caption: '避開水氹慢慢行', jyutping: 'bei6 hoi1 seoi2 tam5 maan6 maan6 haang4',narrative: '鴨仔擔住遮，小心避開地下啲水氹慢慢行。' },
      { id: 'rainy_5', img: './assets/images/sequencing/rainy_5.webp', caption: '開心返到幼稚園', jyutping: 'hoi1 sam1 faan1 dou3 jau3 zi6 jyun2',    narrative: '最後鴨仔乾爽又開心返到幼稚園揮手打招呼！' }
    ],
    slices: { 2: [0, 4], 3: [0, 2, 4], 4: [0, 1, 2, 4], 5: [0, 1, 2, 3, 4] },
    storyGrammar: [
      { key: 'who',   badge: '🟠 人物',     roleClass: 'cs-who',    q: '邊個落雨天返學呀？',           a: '黃色鴨仔。' },
      { key: 'where', badge: '🔵 地點',     roleClass: 'cs-where',  q: '鴨仔由邊度行去邊度呀？',       a: '由屋企門口行去幼稚園。' },
      { key: 'what',  badge: '🟡 發生咩事', roleClass: 'cs-verb',   q: '鴨仔準備咗咩去返學呀？',       a: '著雨褸、著水靴、再撐開彩虹雨遮避水氹。' },
      { key: 'feel',  badge: '🟣 感受點解', roleClass: 'cs-why',    q: '點解鴨仔要著雨褸同擔遮呀？',   a: '因為外面落大雨，唔著會整濕個身！' },
      { key: 'end',   badge: '🟢 最後點呀', roleClass: 'cs-object', q: '最後鴨仔點呀？',               a: '最後乾乾爽爽好開心返到幼稚園喇！' }
    ]
  }
];
