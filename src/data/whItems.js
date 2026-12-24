/* Module 3: Wh-Questions Banks (v3.0 — 39 items across Who/What doing/Where/When/Why/Infer) */

export const WHY_CAUSES = {
  dropped_icecream: { id: 'dropped_icecream', label: '因為雪糕跌咗',   jyutping: 'jan1 wai6 syut3 gou1 dit3 zo2',     thumb: { kind: 'seq',  id: 'icecream_2' } },
  body_dirty:       { id: 'body_dirty',       label: '因為個身污糟咗', jyutping: 'jan1 wai6 go3 san1 wu1 zou1 zo2',   thumb: { kind: 'icon', id: 'desc_dirty' } },
  raining_outside:  { id: 'raining_outside',  label: '因為外面落緊雨', jyutping: 'jan1 wai6 ngoi6 min6 lok6 gan2 jyu5', thumb: { kind: 'icon', id: 'when_rainy' } },
  hands_dirty:      { id: 'hands_dirty',      label: '因為隻手污糟咗', jyutping: 'jan1 wai6 zek3 sau2 wu1 zou1 zo2',  thumb: { kind: 'icon', id: 'desc_dirty' } },
  hungry_eat:       { id: 'hungry_eat',       label: '因為肚餓想食',   jyutping: 'jan1 wai6 tou5 ngo6 soeng2 sik6',   thumb: { kind: 'icon', id: 'clue_hungry' } },
  blocks_fell:      { id: 'blocks_fell',      label: '因為積木冧咗',   jyutping: 'jan1 wai6 zik1 muk6 lam3 zo2',      thumb: { kind: 'icon', id: 'desc_angry' } },
  want_sleep:       { id: 'want_sleep',       label: '因為好眼瞓',     jyutping: 'jan1 wai6 hou2 ngaan5 fan3',        thumb: { kind: 'verb', id: 'sleep' } },
  want_swim:        { id: 'want_swim',        label: '因為想去游水',   jyutping: 'jan1 wai6 soeng2 heoi3 jau4 seoi2', thumb: { kind: 'verb', id: 'swim' } },
  want_draw:        { id: 'want_draw',        label: '因為想畫畫',     jyutping: 'jan1 wai6 soeng2 waak6 waa2',       thumb: { kind: 'verb', id: 'draw' } },
  want_kick:        { id: 'want_kick',        label: '因為想踢波',     jyutping: 'jan1 wai6 soeng2 tek3 bo1',         thumb: { kind: 'verb', id: 'kick' } },
  want_read:        { id: 'want_read',        label: '因為想睇書',     jyutping: 'jan1 wai6 soeng2 tai2 syu1',        thumb: { kind: 'verb', id: 'read' } },
  birthday_party:   { id: 'birthday_party',   label: '因為今日生日',   jyutping: 'jan1 wai6 gam1 jat6 saang1 jat6',   thumb: { kind: 'icon', id: 'when_birthday' } }
};

export const WH_ITEMS = [
  /* ======================= Who (邊個) ======================= */
  { id: 'w_who1', type: 'who', animal: 'cat',      verb: 'eat',   object: 'fish',      prompt: '邊個喺度食魚魚呀？',   clueHint: '睇吓邊隻動物食緊魚魚？係「貓…」', distractors: ['dog', 'rabbit', 'panda'] },
  { id: 'w_who2', type: 'who', animal: 'rabbit',   verb: 'eat',   object: 'carrot',    prompt: '邊個喺度食紅蘿蔔呀？', clueHint: '長耳仔白雪雪嗰隻，係「兔…」', distractors: ['cat', 'elephant', 'duck'] },
  { id: 'w_who3', type: 'who', animal: 'panda',    verb: 'eat',   object: 'bamboo',    prompt: '邊個喺度食竹葉呀？',   clueHint: '黑眼圈肥嘟嘟嗰隻，係「熊…」', distractors: ['monkey', 'dog', 'penguin'] },
  { id: 'w_who4', type: 'who', animal: 'elephant', verb: 'kick',  object: 'ball',      prompt: '邊個喺度踢波波呀？',   clueHint: '長鼻大耳仔嗰隻，係「大笨…」', distractors: ['duck', 'cat', 'rabbit'] },
  { id: 'w_who5', type: 'who', animal: 'monkey',   verb: 'eat',   object: 'banana',    prompt: '邊個喺度食香蕉呀？',   clueHint: '鍾意食香蕉嗰隻，係「馬…」', distractors: ['penguin', 'rabbit', 'dog'] },
  { id: 'w_who6', type: 'who', animal: 'duck',     verb: 'read',  object: 'storybook', prompt: '邊個喺度睇故事書呀？', clueHint: '黃色扁嘴嗰隻，係「鴨…」', distractors: ['cat', 'panda', 'elephant'] },
  { id: 'w_who7', type: 'who', animal: 'dog',      verb: 'bath',  place:  'bathtub',   prompt: '邊個喺度沖涼呀？',     clueHint: '喺浴缸玩泡泡嗰隻，係「狗…」', distractors: ['monkey', 'penguin', 'cat'] },
  { id: 'w_who8', type: 'who', animal: 'penguin',  verb: 'sleep',                      prompt: '邊個喺度瞓覺呀？',     clueHint: '黑白細細隻瞓緊覺，係「企…」', distractors: ['dog', 'elephant', 'duck'] },

  /* ======================= What doing (做緊咩) ======================= */
  { id: 'w_act1', type: 'what_doing', animal: 'panda',    verb: 'sleep',                       prompt: '熊貓做緊咩呀？',   clueHint: '合埋眼冚住被，佢「瞓…」', distractors: ['eat', 'kick', 'bath'] },
  { id: 'w_act2', type: 'what_doing', animal: 'cat',      verb: 'eat',   object: 'fish',       prompt: '貓貓做緊咩呀？',   clueHint: '拎住條魚放入個口，佢「食…」', distractors: ['sleep', 'read', 'bath'] },
  { id: 'w_act3', type: 'what_doing', animal: 'dog',      verb: 'drink', object: 'water',      prompt: '狗狗做緊咩呀？',   clueHint: '拎住杯水飲，佢「飲…」', distractors: ['kick', 'sleep', 'draw'] },
  { id: 'w_act4', type: 'what_doing', animal: 'duck',     verb: 'bath',  place:  'bathtub',    prompt: '鴨仔做緊咩呀？',   clueHint: '成身都係泡泡，佢「沖…」', distractors: ['read', 'eat', 'kick'] },
  { id: 'w_act5', type: 'what_doing', animal: 'rabbit',   verb: 'read',  object: 'storybook',  prompt: '兔仔做緊咩呀？',   clueHint: '揭開本書望住，佢「睇…」', distractors: ['sleep', 'bath', 'drink'] },
  { id: 'w_act6', type: 'what_doing', animal: 'elephant', verb: 'kick',  object: 'ball',       prompt: '大笨象做緊咩呀？', clueHint: '抬起隻腳踢個波，佢「踢…」', distractors: ['sleep', 'read', 'draw'] },
  { id: 'w_act7', type: 'what_doing', animal: 'monkey',   verb: 'draw',  object: 'sketchbook', prompt: '馬騮做緊咩呀？',   clueHint: '揸住筆喺畫簿畫，佢「畫…」', distractors: ['bath', 'kick', 'sleep'] },

  /* ======================= Where (喺邊度) ======================= */
  { id: 'w_loc1', type: 'where', animal: 'dog',      place: 'house_in',    prompt: '狗狗喺邊度呀？',   clueHint: '睇吓個橙色圓點，喺「屋仔…」', distractors: ['house_on', 'tree_under', 'box_in'] },
  { id: 'w_loc2', type: 'where', animal: 'cat',      place: 'house_on',    prompt: '貓貓喺邊度呀？',   clueHint: '喺屋頂上面，係「屋仔…」', distractors: ['house_in', 'grass_on', 'table_front'] },
  { id: 'w_loc3', type: 'where', animal: 'rabbit',   place: 'box_in',      prompt: '兔仔喺邊度呀？',   clueHint: '匿咗喺個紙箱度，係「箱仔…」', distractors: ['table_front', 'house_in', 'tree_under'] },
  { id: 'w_loc4', type: 'where', animal: 'panda',    place: 'tree_under',  prompt: '熊貓喺邊度呀？',   clueHint: '大樹遮住佢個頭，係「大樹…」', distractors: ['grass_on', 'house_on', 'box_in'] },
  { id: 'w_loc5', type: 'where', animal: 'elephant', place: 'grass_on',    prompt: '大笨象喺邊度呀？', clueHint: '腳踏住綠油油草地，係「草地…」', distractors: ['tree_under', 'house_in', 'bathtub'] },
  { id: 'w_loc6', type: 'where', animal: 'monkey',   place: 'table_front', prompt: '馬騮喺邊度呀？',   clueHint: '企喺張枱前面，係「枱…」', distractors: ['box_in', 'house_on', 'tree_under'] },
  { id: 'w_loc7', type: 'where', animal: 'duck',     place: 'bathtub',     prompt: '鴨仔喺邊度呀？',   clueHint: '玩緊泡泡嗰度，係「浴缸…」', distractors: ['house_in', 'grass_on', 'box_in'] },

  /* ======================= When (幾時 — Brown .cs-when) ======================= */
  {
    id: 'w_when1', type: 'when', target: 'birthday', actionImg: 'rabbit_blow_candle',
    prompt: '幾時會吹蠟燭切蛋糕呀？', clueHint: '見到氣球同蛋糕，係「生…」',
    distractors: ['rainy', 'night', 'morning'],
    modelParts: [
      { role: 'when', text: '生日嗰陣', jyut: 'saang1 jat6 go2 zan6' },
      { role: 'verb', text: '會吹蠟燭', jyut: 'wui5 ceoi1 laap6 zuk1' },
      { role: 'object', text: '切蛋糕', jyut: 'cit3 daan6 gou1' }
    ]
  },
  {
    id: 'w_when2', type: 'when', target: 'rainy', actionImg: 'when_rainy_duck_umbrella',
    prompt: '幾時要擔遮著雨靴呀？', clueHint: '天上面跌啲水滴落嚟，係「落…」',
    distractors: ['morning', 'birthday', 'night'],
    modelParts: [
      { role: 'when', text: '落雨嗰陣', jyut: 'lok6 jyu5 go2 zan6' },
      { role: 'verb', text: '要擔遮著雨靴', jyut: 'jiu3 daam1 ze1 zoek3 jyu5 hoe1' }
    ]
  },
  {
    id: 'w_when3', type: 'when', target: 'night', seqImg: 'bedtime_1',
    prompt: '幾時要著睡衣刷牙瞓覺呀？', clueHint: '月亮星星出嚟嗰陣，係「夜…」',
    distractors: ['morning', 'rainy', 'birthday'],
    modelParts: [
      { role: 'when', text: '夜晚', jyut: 'je6 maan5' },
      { role: 'verb', text: '要刷牙瞓覺', jyut: 'jiu3 caat3 ngaa4 fan3 gaau3' }
    ]
  },
  {
    id: 'w_when4', type: 'when', target: 'morning', actionImg: 'dog_eat_bread',
    prompt: '幾時起身食麵包做早餐呀？', clueHint: '太陽公公啱啱升起，係「朝…」',
    distractors: ['night', 'rainy', 'birthday'],
    modelParts: [
      { role: 'when', text: '朝早', jyut: 'ziu1 zou2' },
      { role: 'verb', text: '起身食早餐', jyut: 'hei2 san1 sik6 zou2 caan1' }
    ]
  },
  {
    id: 'w_when5', type: 'when', target: 'rainy', seqImg: 'rainy_3',
    prompt: '幾時要撐開把雨遮出門口呀？', clueHint: '外面落緊雨，係「落…」',
    distractors: ['birthday', 'morning', 'night'],
    modelParts: [
      { role: 'when', text: '落雨嗰陣', jyut: 'lok6 jyu5 go2 zan6' },
      { role: 'verb', text: '要撐開雨遮', jyut: 'jiu3 caang1 hoi1 jyu5 ze1' }
    ]
  },

  /* ======================= Why (點解 因果 — Purple .cs-why) ======================= */
  {
    id: 'w_why1', type: 'why', target: 'dropped_icecream', seqImg: 'icecream_3',
    prompt: '點解大笨象會喊呀？', clueHint: '睇吓大笨象地下嗰支雪糕，因為「雪…」',
    distractors: ['want_sleep', 'want_swim', 'want_draw'],
    modelParts: [
      { role: 'who', text: '大笨象喊', jyut: 'daai6 ban6 zoeng6 haam3' },
      { role: 'why', text: '因為雪糕跌咗', jyut: 'jan1 wai6 syut3 gou1 dit3 zo2' }
    ]
  },
  {
    id: 'w_why2', type: 'why', target: 'body_dirty', seqImg: 'bath_1',
    prompt: '點解狗狗要去沖涼呀？', clueHint: '睇吓狗狗個身有好多泥，因為「污…」',
    distractors: ['hungry_eat', 'birthday_party', 'want_read'],
    modelParts: [
      { role: 'who', text: '狗狗去沖涼', jyut: 'gau2 gau2 heoi3 cung1 loeng4' },
      { role: 'why', text: '因為個身污糟咗', jyut: 'jan1 wai6 go3 san1 wu1 zou1 zo2' }
    ]
  },
  {
    id: 'w_why3', type: 'why', target: 'raining_outside', actionImg: 'when_rainy_duck_umbrella',
    prompt: '點解鴨仔要擔遮呀？', clueHint: '睇吓天上落緊咩？因為「落…」',
    distractors: ['want_draw', 'want_kick', 'birthday_party'],
    modelParts: [
      { role: 'who', text: '鴨仔要擔遮', jyut: 'aap3 zai2 jiu3 daam1 ze1' },
      { role: 'why', text: '因為外面落緊雨', jyut: 'jan1 wai6 ngoi6 min6 lok6 gan2 jyu5' }
    ]
  },
  {
    id: 'w_why4', type: 'why', target: 'hands_dirty', seqImg: 'washhands_1',
    prompt: '點解食飯前要洗手呀？', clueHint: '隻手玩完嘢唔乾淨，因為「污…」',
    distractors: ['want_sleep', 'raining_outside', 'want_kick'],
    modelParts: [
      { role: 'verb', text: '食飯前要洗手', jyut: 'sik6 faan6 cin4 jiu3 sai2 sau2' },
      { role: 'why', text: '因為隻手污糟咗', jyut: 'jan1 wai6 zek3 sau2 wu1 zou1 zo2' }
    ]
  },
  {
    id: 'w_why5', type: 'why', target: 'hungry_eat', seqImg: 'carrot_3',
    prompt: '點解兔仔要掹起紅蘿蔔呀？', clueHint: '佢好想食嘢呀，因為「肚…」',
    distractors: ['body_dirty', 'want_swim', 'raining_outside'],
    modelParts: [
      { role: 'who', text: '兔仔掹紅蘿蔔', jyut: 'tou3 zai2 mang1 hung4 lo4 baak6' },
      { role: 'why', text: '因為肚餓想食', jyut: 'jan1 wai6 tou5 ngo6 soeng2 sik6' }
    ]
  },
  {
    id: 'w_why6', type: 'why', target: 'blocks_fell', actionImg: 'desc_panda_angry',
    prompt: '點解熊貓好嬲呀？', clueHint: '睇吓地下啲積木，因為「積木…」',
    distractors: ['birthday_party', 'want_read', 'want_swim'],
    modelParts: [
      { role: 'who', text: '熊貓好嬲', jyut: 'hung4 maau1 hou2 nau1' },
      { role: 'why', text: '因為積木冧咗', jyut: 'jan1 wai6 zik1 muk6 lam3 zo2' }
    ]
  },

  /* ======================= Infer (情境推論 — Teal .cs-infer, clean white clue!) ======================= */
  {
    id: 'w_inf1', type: 'infer', choiceKind: 'helper', target: 'dentist', clueImg: 'clue_toothache',
    prompt: '牙仔好痛，要搵邊個幫手呀？', clueHint: '專幫人檢查牙齒嘅醫生，係「牙…」',
    distractors: ['firefighter', 'driver', 'chef'],
    modelParts: [
      { role: 'infer', text: '牙痛要搵', jyut: 'ngaa4 tung3 jiu3 wan2' },
      { role: 'who', text: '牙醫', jyut: 'ngaa4 ji1' },
      { role: 'verb', text: '檢查牙齒', jyut: 'gim2 caa4 ngaa4 ci2' }
    ]
  },
  {
    id: 'w_inf2', type: 'infer', choiceKind: 'helper', target: 'firefighter', clueImg: 'clue_fire',
    prompt: '著火喇！要搵邊個幫手救火呀？', clueHint: '戴紅帽揸水喉射水嘅，係「消防…」',
    distractors: ['dentist', 'driver', 'chef'],
    modelParts: [
      { role: 'infer', text: '著火要搵', jyut: 'zoek6 fo2 jiu3 wan2' },
      { role: 'who', text: '消防員', jyut: 'siu1 fong4 jyun4' },
      { role: 'verb', text: '幫手救火', jyut: 'bong1 sau2 gau3 fo2' }
    ]
  },
  {
    id: 'w_inf3', type: 'infer', choiceKind: 'goPlace', target: 'go_restaurant', clueImg: 'clue_hungry',
    prompt: '個肚咕咕叫好肚餓，要去邊度食麵呀？', clueHint: '有好多好味嘢食嘅地方，係「去…」',
    distractors: ['go_library', 'go_pool', 'go_beach'],
    modelParts: [
      { role: 'infer', text: '好肚餓可以', jyut: 'hou2 tou5 ngo6 ho2 ji5' },
      { role: 'where', text: '去餐廳', jyut: 'heoi3 caan1 teng1' },
      { role: 'verb', text: '食麵', jyut: 'sik6 min6' }
    ]
  },
  {
    id: 'w_inf4', type: 'infer', choiceKind: 'goPlace', target: 'go_pool', clueImg: 'clue_swim_ring',
    prompt: '戴好泳鏡同水泡，要去邊度游水呀？', clueHint: '有好多藍藍池水嘅地方，係「去…」',
    distractors: ['go_library', 'go_supermarket', 'go_restaurant'],
    modelParts: [
      { role: 'infer', text: '戴好水泡', jyut: 'daai3 hou2 seoi2 pou5' },
      { role: 'where', text: '去泳池', jyut: 'heoi3 wing6 ci4' },
      { role: 'verb', text: '游水', jyut: 'jau4 seoi2' }
    ]
  },
  {
    id: 'w_inf5', type: 'infer', choiceKind: 'goPlace', target: 'go_library', objClue: 'storybook',
    prompt: '想借好多故事書睇，要去邊度呀？', clueHint: '有成排大書架好靜嘅地方，係「去圖…」',
    distractors: ['go_supermarket', 'go_pool', 'go_beach'],
    modelParts: [
      { role: 'infer', text: '想借故事書', jyut: 'soeng2 ze3 gu3 si6 syu1' },
      { role: 'where', text: '去圖書館', jyut: 'heoi3 tou4 syu1 gun2' },
      { role: 'verb', text: '睇書', jyut: 'tai2 syu1' }
    ]
  },
  {
    id: 'w_inf6', type: 'infer', choiceKind: 'goPlace', target: 'go_supermarket', objClue: 'apple',
    prompt: '想買新鮮生果返屋企，要去邊度買呀？', clueHint: '推住手推車買嘢嘅地方，係「去超…」',
    distractors: ['go_beach', 'go_pool', 'go_library'],
    modelParts: [
      { role: 'infer', text: '想買新鮮生果', jyut: 'soeng2 maai5 san1 sin1 saang1 gwo2' },
      { role: 'where', text: '去超市', jyut: 'heoi3 ciu1 si5' },
      { role: 'verb', text: '買生果', jyut: 'maai5 saang1 gwo2' }
    ]
  }
];
