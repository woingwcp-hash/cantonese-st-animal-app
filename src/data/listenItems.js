/* =========================================================================
   Module 5: 童聽同貼・猜謎屋
   Inspired by Heep Hong Society 《童聽同貼》 & 《詞彙直送》 clinical decks:
   - Sub-mode A (stick): Listen-and-Place interactive scenes testing Cantonese
     classifiers, quantities (一/兩/三), spatial prepositions, size attributes,
     and 2-step auditory comprehension instructions.
   - Sub-mode B (riddle): Convergent naming feature riddles (category +
     appearance + function clues) with same-category picture choices and
     explicit Cantonese word-definition model sentences.
   ========================================================================= */

export const LISTEN_SCENES = {
  playroom: {
    id: 'playroom',
    name: '動物玩具房',
    sceneKey: 'playroom',
    zones: [
      { id: 'on_shelf',    label: '書架上面', left: 22, top: 27, w: 26, h: 17 },
      { id: 'on_table',    label: '枱上面',   left: 68, top: 43, w: 28, h: 16 },
      { id: 'under_table', label: '枱下面',   left: 67, top: 61, w: 24, h: 14 },
      { id: 'in_box',      label: '箱仔入面', left: 25, top: 68, w: 27, h: 20 },
      { id: 'on_mat',      label: '地墊上面', left: 71, top: 82, w: 28, h: 18 }
    ]
  },
  picnic_park: {
    id: 'picnic_park',
    name: '公園野餐',
    sceneKey: 'picnic_park',
    zones: [
      { id: 'under_tree', label: '大樹下面',   left: 26, top: 62, w: 26, h: 18 },
      { id: 'on_mat',     label: '野餐墊上面', left: 56, top: 76, w: 34, h: 20 },
      { id: 'on_bench',   label: '長櫈上面',   left: 80, top: 56, w: 22, h: 18 },
      { id: 'on_grass',   label: '草地上面',   left: 14, top: 86, w: 22, h: 16 }
    ]
  },
  dining_table: {
    id: 'dining_table',
    name: '動物大食會',
    sceneKey: 'table',
    zones: [
      { id: 'on_table_left',  label: '枱左邊', left: 32, top: 48, w: 26, h: 22 },
      { id: 'on_table_right', label: '枱右邊', left: 68, top: 48, w: 26, h: 22 },
      { id: 'under_table',    label: '枱下面', left: 50, top: 80, w: 32, h: 18 }
    ]
  }
};

export const LISTEN_STICK_ITEMS = [
  /* ======================= Lv 1 (2–3歲): 1 key item + 1 spatial concept ======================= */
  {
    id: 'ls1', level: 1, sceneId: 'playroom',
    prompt: '請擺一個蘋果喺枱上面！',
    clueHint: '搵「蘋果」，擺去「枱上面」嗰格。',
    targets: [{ kind: 'object', itemId: 'apple', qty: 1, zoneId: 'on_table' }],
    tray: [
      { kind: 'object', itemId: 'apple' },
      { kind: 'object', itemId: 'ball' },
      { kind: 'object', itemId: 'storybook' }
    ]
  },
  {
    id: 'ls2', level: 1, sceneId: 'playroom',
    prompt: '請擺一隻貓貓入去箱仔入面！',
    clueHint: '搵「貓貓」，放落左下角「箱仔入面」。',
    targets: [{ kind: 'animal', itemId: 'cat', qty: 1, zoneId: 'in_box' }],
    tray: [
      { kind: 'animal', itemId: 'cat' },
      { kind: 'animal', itemId: 'dog' },
      { kind: 'object', itemId: 'teddy' }
    ]
  },
  {
    id: 'ls3', level: 1, sceneId: 'picnic_park',
    prompt: '請擺一個波波喺草地上面！',
    clueHint: '搵「波波」，擺去花花草地上面。',
    targets: [{ kind: 'object', itemId: 'ball', qty: 1, zoneId: 'on_grass' }],
    tray: [
      { kind: 'object', itemId: 'ball' },
      { kind: 'object', itemId: 'orange' },
      { kind: 'object', itemId: 'umbrella' }
    ]
  },
  {
    id: 'ls4', level: 1, sceneId: 'playroom',
    prompt: '請擺一本故事書喺書架上面！',
    clueHint: '搵「故事書」，放上左上角「書架上面」。',
    targets: [{ kind: 'object', itemId: 'storybook', qty: 1, zoneId: 'on_shelf' }],
    tray: [
      { kind: 'object', itemId: 'storybook' },
      { kind: 'object', itemId: 'bread' },
      { kind: 'object', itemId: 'milk' }
    ]
  },

  /* ======================= Lv 2 (3–4歲): Quantity + Classifier + Spatial ======================= */
  {
    id: 'ls5', level: 2, sceneId: 'picnic_park',
    prompt: '請擺兩條香蕉喺野餐墊上面！',
    clueHint: '要擺「兩條」香蕉，記住係 2 條呀！',
    targets: [{ kind: 'object', itemId: 'banana', qty: 2, zoneId: 'on_mat' }],
    tray: [
      { kind: 'object', itemId: 'banana' },
      { kind: 'object', itemId: 'banana' },
      { kind: 'object', itemId: 'carrot' },
      { kind: 'object', itemId: 'apple' }
    ]
  },
  {
    id: 'ls6', level: 2, sceneId: 'dining_table',
    prompt: '請擺兩杯牛奶喺枱左邊！',
    clueHint: '要擺「兩杯」牛奶喺左邊嗰格。',
    targets: [{ kind: 'object', itemId: 'milk', qty: 2, zoneId: 'on_table_left' }],
    tray: [
      { kind: 'object', itemId: 'milk' },
      { kind: 'object', itemId: 'milk' },
      { kind: 'object', itemId: 'water' },
      { kind: 'object', itemId: 'bread' }
    ]
  },
  {
    id: 'ls7', level: 2, sceneId: 'picnic_park',
    prompt: '請擺一隻狗狗喺大樹下面！',
    clueHint: '搵「狗狗」，帶佢去大樹下面乘涼。',
    targets: [{ kind: 'animal', itemId: 'dog', qty: 1, zoneId: 'under_tree' }],
    tray: [
      { kind: 'animal', itemId: 'dog' },
      { kind: 'animal', itemId: 'duck' },
      { kind: 'animal', itemId: 'monkey' },
      { kind: 'object', itemId: 'cart' }
    ]
  },
  {
    id: 'ls8', level: 2, sceneId: 'picnic_park',
    prompt: '請擺兩粒士多啤梨喺野餐墊上面！',
    clueHint: '數一數，擺「兩粒」士多啤梨落格仔布。',
    targets: [{ kind: 'object', itemId: 'strawberry', qty: 2, zoneId: 'on_mat' }],
    tray: [
      { kind: 'object', itemId: 'strawberry' },
      { kind: 'object', itemId: 'strawberry' },
      { kind: 'object', itemId: 'candy' },
      { kind: 'object', itemId: 'orange' }
    ]
  },

  /* ======================= Lv 3 (4–6歲): 2-Step Instructions & Size Attributes ======================= */
  {
    id: 'ls9', level: 3, sceneId: 'playroom',
    prompt: '先擺一本故事書喺書架上面，再擺一個波波喺枱下面！',
    clueHint: '有兩步：① 故事書→書架上面；② 波波→枱下面。',
    targets: [
      { kind: 'object', itemId: 'storybook', qty: 1, zoneId: 'on_shelf' },
      { kind: 'object', itemId: 'ball',      qty: 1, zoneId: 'under_table' }
    ],
    tray: [
      { kind: 'object', itemId: 'storybook' },
      { kind: 'object', itemId: 'ball' },
      { kind: 'object', itemId: 'sketchbook' },
      { kind: 'object', itemId: 'teddy' }
    ]
  },
  {
    id: 'ls10', level: 3, sceneId: 'picnic_park',
    prompt: '請擺大嗰個蘋果喺野餐墊上面，再擺杯牛奶喺長櫈上面！',
    clueHint: '睇清楚大細！揀「大」蘋果→野餐墊，牛奶→長櫈。',
    targets: [
      { kind: 'object', itemId: 'apple', qty: 1, zoneId: 'on_mat',   size: 'big' },
      { kind: 'object', itemId: 'milk',  qty: 1, zoneId: 'on_bench' }
    ],
    tray: [
      { kind: 'object', itemId: 'apple', size: 'big' },
      { kind: 'object', itemId: 'apple', size: 'small' },
      { kind: 'object', itemId: 'milk' },
      { kind: 'object', itemId: 'water' }
    ]
  },
  {
    id: 'ls11', level: 3, sceneId: 'picnic_park',
    prompt: '先擺一隻兔仔喺大樹下面，再擺一條紅蘿蔔喺野餐墊上面！',
    clueHint: '① 兔仔→大樹下面；② 紅蘿蔔→野餐墊上面。',
    targets: [
      { kind: 'animal', itemId: 'rabbit', qty: 1, zoneId: 'under_tree' },
      { kind: 'object', itemId: 'carrot', qty: 1, zoneId: 'on_mat' }
    ],
    tray: [
      { kind: 'animal', itemId: 'rabbit' },
      { kind: 'animal', itemId: 'cat' },
      { kind: 'object', itemId: 'carrot' },
      { kind: 'object', itemId: 'banana' }
    ]
  },
  {
    id: 'ls12', level: 3, sceneId: 'playroom',
    prompt: '請擺細嗰條毛巾入去箱仔入面，再擺一個麵包喺枱上面！',
    clueHint: '睇清楚大細！揀「細」毛巾→箱仔入面，麵包→枱上面。',
    targets: [
      { kind: 'object', itemId: 'towel', qty: 1, zoneId: 'in_box',   size: 'small' },
      { kind: 'object', itemId: 'bread', qty: 1, zoneId: 'on_table' }
    ],
    tray: [
      { kind: 'object', itemId: 'towel', size: 'big' },
      { kind: 'object', itemId: 'towel', size: 'small' },
      { kind: 'object', itemId: 'bread' },
      { kind: 'object', itemId: 'cake' }
    ]
  }
];

/* 12 Convergent Naming Feature Riddles (same semantic category distractors) */
export const RIDDLE_ITEMS = [
  {
    id: 'rd1', kind: 'object', targetId: 'banana', distractors: ['apple', 'orange', 'strawberry'],
    clues: [
      { tag: '類別', text: '佢係一種生果。' },
      { tag: '外形', text: '佢黃色、長長彎彎嘅。' },
      { tag: '特徵', text: '食之前要搣開塊皮，馬騮最鍾意食！' }
    ],
    definition: '香蕉係一種黃色、長長彎彎，要搣皮食嘅生果。'
  },
  {
    id: 'rd2', kind: 'object', targetId: 'umbrella', distractors: ['towel', 'storybook', 'cart'],
    clues: [
      { tag: '類別', text: '佢係一件日常用品。' },
      { tag: '外形', text: '開咗會變到圓圓哋，下面有條彎手柄。' },
      { tag: '用途', text: '落雨出街撐開佢，個頭就唔會濕晒！' }
    ],
    definition: '雨遮係落雨嗰陣撐開用嚟遮雨嘅用品。'
  },
  {
    id: 'rd3', kind: 'object', targetId: 'storybook', distractors: ['sketchbook', 'towel', 'bread'],
    clues: [
      { tag: '類別', text: '佢係一本書。' },
      { tag: '外形', text: '入面有好多一頁一頁彩色圖畫。' },
      { tag: '用途', text: '去圖書館可以借返屋企同爸爸媽媽一齊睇！' }
    ],
    definition: '故事書係入面有圖畫同故事、可以睇嘅書。'
  },
  {
    id: 'rd4', kind: 'object', targetId: 'milk', distractors: ['water', 'bread', 'cake'],
    clues: [
      { tag: '類別', text: '佢係一種飲品。' },
      { tag: '外形', text: '佢係白雪雪嘅。' },
      { tag: '用途', text: '用杯裝住飲落肚，飲完身體健康高大！' }
    ],
    definition: '牛奶係一種白雪雪、好有營養嘅飲品。'
  },
  {
    id: 'rd5', kind: 'object', targetId: 'towel', distractors: ['umbrella', 'sketchbook', 'ball'],
    clues: [
      { tag: '類別', text: '佢係沖涼會用到嘅用品。' },
      { tag: '外形', text: '佢長方形、軟綿綿嘅。' },
      { tag: '用途', text: '洗完手或者沖完涼用佢抹乾水！' }
    ],
    definition: '毛巾係軟綿綿、用嚟抹乾手同身體嘅用品。'
  },
  {
    id: 'rd6', kind: 'object', targetId: 'ball', distractors: ['cart', 'teddy', 'bubbles'],
    clues: [
      { tag: '類別', text: '佢係一件玩具。' },
      { tag: '外形', text: '佢圓轆轆、可以碌來碌去。' },
      { tag: '用途', text: '去公園可以用腳踢、用手拋！' }
    ],
    definition: '波波係一件圓轆轆、可以踢同拋嘅玩具。'
  },
  {
    id: 'rd7', kind: 'object', targetId: 'carrot', distractors: ['bamboo', 'apple', 'banana'],
    clues: [
      { tag: '類別', text: '佢係一種蔬菜。' },
      { tag: '外形', text: '佢橙色長長哋、頂端有綠葉。' },
      { tag: '特徵', text: '生喺泥土入面，兔仔最鍾意掹起嚟食！' }
    ],
    definition: '紅蘿蔔係橙色、生喺泥土入面嘅蔬菜。'
  },
  {
    id: 'rd8', kind: 'object', targetId: 'cake', distractors: ['bread', 'candy', 'strawberry'],
    clues: [
      { tag: '類別', text: '佢係一種甜甜哋嘅食物。' },
      { tag: '外形', text: '佢軟綿綿，上面有忌廉同士多啤梨。' },
      { tag: '用途', text: '生日開派對會插蠟燭一齊切嚟食！' }
    ],
    definition: '蛋糕係生日嗰陣切嚟食、甜甜哋有忌廉嘅食物。'
  },
  {
    id: 'rd9', kind: 'animal', targetId: 'elephant', distractors: ['panda', 'monkey', 'rabbit'],
    clues: [
      { tag: '類別', text: '佢係一隻好大隻嘅動物。' },
      { tag: '外形', text: '佢有兩隻好大嘅耳仔同埋條長長嘅鼻。' },
      { tag: '特徵', text: '佢會用條長鼻捲嘢食同噴水！' }
    ],
    definition: '大笨象係一隻好大隻、有長鼻同大耳仔嘅動物。'
  },
  {
    id: 'rd10', kind: 'animal', targetId: 'rabbit', distractors: ['cat', 'dog', 'panda'],
    clues: [
      { tag: '類別', text: '佢係一隻細細隻毛茸茸嘅動物。' },
      { tag: '外形', text: '佢白雪雪，有兩隻長長嘅耳仔同短尾巴。' },
      { tag: '特徵', text: '佢鍾意跳跳吓，最愛食紅蘿蔔！' }
    ],
    definition: '兔仔係有長耳仔、鍾意跳同食紅蘿蔔嘅動物。'
  },
  {
    id: 'rd11', kind: 'animal', targetId: 'panda', distractors: ['monkey', 'elephant', 'dog'],
    clues: [
      { tag: '類別', text: '佢係一隻肥嘟嘟嘅動物。' },
      { tag: '外形', text: '佢身體黑白兩色，仲有黑色嘅眼圈。' },
      { tag: '特徵', text: '佢最鍾意坐喺草地食竹葉！' }
    ],
    definition: '熊貓係黑白兩色、鍾意食竹葉嘅動物。'
  },
  {
    id: 'rd12', kind: 'animal', targetId: 'duck', distractors: ['penguin', 'cat', 'rabbit'],
    clues: [
      { tag: '類別', text: '佢係一隻黃色毛茸茸嘅動物。' },
      { tag: '外形', text: '佢有個扁扁嘅橙色嘴同埋識游水嘅腳掌。' },
      { tag: '特徵', text: '佢叫起上嚟會「呱呱」聲！' }
    ],
    definition: '鴨仔係黃色、有扁嘴同會呱呱叫嘅動物。'
  }
];
