/* =========================================================================
   Module 6: 時地人事故事屋（四素句故事圖卡） — v3.2
   Teaches Hong Kong Cantonese 4-element narrative structure:
     🟤 時 (When) → 🔵 地 (Where) → 🟠 人 (Who) → 🟡 事 (What happened)
   12 bespoke HK preschool story cards (4 per level, 2 per time cue).
   ========================================================================= */

import { WHENS } from './lexicon.js';

export const STORY4_SLOTS = [
  { key: 'when',  short: '時', label: '幾時（時）',     roleClass: 'cs-when',  badge: '🟤 時', color: '#92400E' },
  { key: 'place', short: '地', label: '喺邊度（地）',   roleClass: 'cs-where', badge: '🔵 地', color: '#1D4ED8' },
  { key: 'who',   short: '人', label: '邊個（人）',     roleClass: 'cs-who',   badge: '🟠 人', color: '#C2410C' },
  { key: 'event', short: '事', label: '發生咩事（事）', roleClass: 'cs-verb',  badge: '🟡 事', color: '#A16207' }
];

export const STORY4_WHENS = {
  morning:     WHENS.morning,
  afternoon:   WHENS.afternoon,
  afterschool: WHENS.afterschool,
  night:       WHENS.night,
  rainy:       WHENS.rainy,
  birthday:    WHENS.birthday
};

export const STORY4_PLACES = {
  house:        { id: 'house',        label: '屋企',     slotText: '喺屋企',       jyutping: 'hai2 uk1 kei2',          scene: 'house' },
  park:         { id: 'park',         label: '公園',     slotText: '喺公園',       jyutping: 'hai2 gung1 jyun2',       scene: 'park' },
  picnic_park:  { id: 'picnic_park',  label: '公園草地', slotText: '喺公園草地',   jyutping: 'hai2 gung1 jyun2 cou2 dei6', scene: 'picnic_park' },
  teahouse:     { id: 'teahouse',     label: '茶樓',     slotText: '喺茶樓',       jyutping: 'hai2 caa4 lau4',         scene: 'teahouse' },
  beach:        { id: 'beach',        label: '沙灘',     slotText: '喺沙灘',       jyutping: 'hai2 saa1 taan1',        scene: 'beach' },
  library:      { id: 'library',      label: '圖書館',   slotText: '喺圖書館',     jyutping: 'hai2 tou4 syu1 gun2',    scene: 'library' },
  kindergarten: { id: 'kindergarten', label: '幼稚園',   slotText: '喺幼稚園',     jyutping: 'hai2 jau3 zi6 jyun2',    scene: 'kindergarten' },
  playroom:     { id: 'playroom',     label: '玩具房',   slotText: '喺玩具房',     jyutping: 'hai2 wun6 geoi6 fong2',  scene: 'playroom' },
  supermarket:  { id: 'supermarket',  label: '超市',     slotText: '喺超市',       jyutping: 'hai2 ciu1 si5',          scene: 'supermarket' }
};

export const STORY4_EVENTS = {
  wear_shoes:       { id: 'wear_shoes',       label: '著波鞋出門口',   jyutping: 'zoek3 bo1 haai4 ceot1 mun4 hau2', thumbKind: 'seq',    thumbId: 'shoes_4' },
  sleep:            { id: 'sleep',            label: '冚被瞓覺',       jyutping: 'kam2 pei5 fan3 gaau3',            thumbKind: 'verb',   thumbId: 'sleep' },
  blow_candle:      { id: 'blow_candle',      label: '吹生日蠟燭',     jyutping: 'ceoi1 saang1 jat6 laap6 zuk1',    thumbKind: 'object', thumbId: 'candle' },
  open_umbrella:    { id: 'open_umbrella',    label: '擔遮返學',       jyutping: 'daam1 ze1 faan1 hok6',            thumbKind: 'object', thumbId: 'umbrella' },
  eat_dimsum:       { id: 'eat_dimsum',       label: '食點心飲茶',     jyutping: 'sik6 dim2 sam1 jam2 caa4',        thumbKind: 'seq',    thumbId: 'dimsum_3' },
  blow_bubbles:     { id: 'blow_bubbles',     label: '吹泡泡',         jyutping: 'ceoi1 pou5 pou5',                 thumbKind: 'object', thumbId: 'bubbles' },
  build_sandcastle: { id: 'build_sandcastle', label: '砌沙堡',         jyutping: 'cai3 saa1 bou2',                  thumbKind: 'verb',   thumbId: 'sand' },
  read_book:        { id: 'read_book',        label: '睇故事書',       jyutping: 'tai2 gu3 si6 syu1',               thumbKind: 'verb',   thumbId: 'read' },
  kick_ball:        { id: 'kick_ball',        label: '踢波',           jyutping: 'tek3 bo1',                        thumbKind: 'verb',   thumbId: 'kick' },
  draw_picture:     { id: 'draw_picture',     label: '畫畫',           jyutping: 'waak6 waa2',                      thumbKind: 'verb',   thumbId: 'draw' },
  take_bath:        { id: 'take_bath',        label: '沖泡泡涼',       jyutping: 'cung1 pou5 pou5 loeng4',          thumbKind: 'verb',   thumbId: 'bath' },
  cut_cake:         { id: 'cut_cake',         label: '切蛋糕開派對',   jyutping: 'cit3 daan6 gou1 hoi1 paai3 deoi3',thumbKind: 'object', thumbId: 'cake' }
};

export const STORY4_ITEMS = [
  /* ======================= Lv 1 (2–3歲) ======================= */
  {
    id: 's4_1', level: 1, title: '兔仔著鞋',
    when: 'morning', place: 'house', who: 'rabbit', event: 'wear_shoes',
    img: './assets/images/story4/morning_rabbit_shoes.webp',
    sentence: '朝早，兔仔喺屋企著波鞋出門口！',
    sentenceJyut: 'ziu1 zou2, tou3 zai2 hai2 uk1 kei2 zoek3 bo1 haai4 ceot1 mun4 hau2!',
    clues: {
      when: '睇吓窗外面有暖暖嘅朝早太陽！',
      place: '有大門同鞋櫃，喺邊度呀？',
      who: '邊隻動物坐喺凳仔度著鞋？',
      event: '兔仔對腳著緊乜嘢準備出門口？'
    }
  },
  {
    id: 's4_2', level: 1, title: '熊貓瞓覺',
    when: 'night', place: 'house', who: 'panda', event: 'sleep',
    img: './assets/images/sequencing/bedtime_4.webp',
    sentence: '夜晚，熊貓喺屋企冚被瞓覺！',
    sentenceJyut: 'je6 maan5, hung4 maau1 hai2 uk1 kei2 kam2 pei5 fan3 gaau3!',
    clues: {
      when: '窗外面有月亮同星星，係幾時呀？',
      place: '有張舒服嘅床，呢度係邊度？',
      who: '邊隻黑白動物著住睡衣？',
      event: '佢合埋眼冚好被做緊乜嘢？'
    }
  },
  {
    id: 's4_3', level: 1, title: '兔仔生日',
    when: 'birthday', place: 'house', who: 'rabbit', event: 'blow_candle',
    img: './assets/images/actions/rabbit_blow_candle.webp',
    sentence: '生日嗰陣，兔仔喺屋企吹生日蠟燭！',
    sentenceJyut: 'saang1 jat6 go2 zan6, tou3 zai2 hai2 uk1 kei2 ceoi1 saang1 jat6 laap6 zuk1!',
    clues: {
      when: '有彩旗、氣球同蛋糕，係咩日子？',
      place: '木枱同窗邊掛滿彩旗，喺邊度？',
      who: '邊隻長耳仔動物對住蛋糕笑？',
      event: '兔仔鼓起塊面吹緊乜嘢呀？'
    }
  },
  {
    id: 's4_4', level: 1, title: '鴨仔返學',
    when: 'rainy', place: 'kindergarten', who: 'duck', event: 'open_umbrella',
    img: './assets/images/sequencing/rainy_5.webp',
    sentence: '落雨嗰陣，鴨仔喺幼稚園擔遮返學！',
    sentenceJyut: 'lok6 jyu5 go2 zan6, aap3 zai2 hai2 jau3 zi6 jyun2 daam1 ze1 faan1 hok6!',
    clues: {
      when: '地下有水氹、著晒雨褸，天氣點呀？',
      place: '彩虹閘門同彩色圍欄，係邊度嚟？',
      who: '邊隻黃色小動物著藍色水靴？',
      event: '佢隻手舉起把彩虹遮做緊咩？'
    }
  },

  /* ======================= Lv 2 (3–4歲) ======================= */
  {
    id: 's4_5', level: 2, title: '貓貓飲茶',
    when: 'morning', place: 'teahouse', who: 'cat', event: 'eat_dimsum',
    img: './assets/images/story4/morning_cat_dimsum.webp',
    sentence: '朝早，貓貓喺茶樓食點心飲茶！',
    sentenceJyut: 'ziu1 zou2, maau1 maau1 hai2 caa4 lau4 sik6 dim2 sam1 jam2 caa4!',
    clues: {
      when: '窗外透入朝早金色陽光，係幾時？',
      place: '有紅燈籠、蒸籠同茶壺，喺邊度？',
      who: '著住藍色冷衫嘅係邊隻動物？',
      event: '貓貓用筷子夾起蝦餃做緊咩？'
    }
  },
  {
    id: 's4_6', level: 2, title: '狗狗吹波',
    when: 'afternoon', place: 'park', who: 'dog', event: 'blow_bubbles',
    img: './assets/images/story4/afternoon_dog_bubbles.webp',
    sentence: '下晝，狗狗喺公園吹泡泡！',
    sentenceJyut: 'haa6 zau3, gau2 gau2 hai2 gung1 jyun2 ceoi1 pou5 pou5!',
    clues: {
      when: '太陽高高掛喺藍天，係下晝喎！',
      place: '草地上面有滑梯同長櫈，係邊度？',
      who: '邊隻毛茸茸嘅金色小動物喺度玩？',
      event: '佢拎住支棒棒吹出好多乜嘢？'
    }
  },
  {
    id: 's4_7', level: 2, title: '馬騮玩沙',
    when: 'afternoon', place: 'beach', who: 'monkey', event: 'build_sandcastle',
    img: './assets/images/story4/afternoon_monkey_sand.webp',
    sentence: '下晝，馬騮喺沙灘砌沙堡！',
    sentenceJyut: 'haa6 zau3, maa5 lau1 hai2 saa1 taan1 cai3 saa1 bou2!',
    clues: {
      when: '天空金黃暖暖，太陽曬住海邊！',
      place: '有海浪、太陽傘同好多細沙，喺邊度？',
      who: '邊隻著間條短褲嘅動物跪喺沙地？',
      event: '佢用膠桶同紅色剷仔砌緊乜嘢？'
    }
  },
  {
    id: 's4_8', level: 2, title: '鴨仔睇書',
    when: 'afterschool', place: 'library', who: 'duck', event: 'read_book',
    img: './assets/images/story4/afterschool_duck_read.webp',
    sentence: '放學之後，鴨仔喺圖書館睇故事書！',
    sentenceJyut: 'fong3 hok6 zi1 hau6, aap3 zai2 hai2 tou4 syu1 gun2 tai2 gu3 si6 syu1!',
    clues: {
      when: '隔離有個書包，窗外係黃昏夕陽！',
      place: '周圍擺滿高高嘅書架同書，係邊度？',
      who: '邊隻黃色動物坐喺木凳度？',
      event: '佢攤開檯面本圖畫冊做緊咩？'
    }
  },

  /* ======================= Lv 3 (4–6歲) ======================= */
  {
    id: 's4_9', level: 3, title: '貓貓踢波',
    when: 'afterschool', place: 'park', who: 'cat', event: 'kick_ball',
    img: './assets/images/story4/afterschool_cat_kick.webp',
    sentence: '放學之後，貓貓喺公園踢波！',
    sentenceJyut: 'fong3 hok6 zi1 hau6, maau1 maau1 hai2 gung1 jyun2 tek3 bo1!',
    clues: {
      when: '長櫈上面擺住書包，天空係夕陽橙色！',
      place: '有綠色草地、木長櫈同大樹，係邊度？',
      who: '邊隻著藍色冷衫嘅動物喺度跑？',
      event: '佢對住隻黑白足球做緊咩動作？'
    }
  },
  {
    id: 's4_10', level: 3, title: '熊貓畫畫',
    when: 'rainy', place: 'playroom', who: 'panda', event: 'draw_picture',
    img: './assets/images/story4/rainy_panda_draw.webp',
    sentence: '落雨嗰陣，熊貓喺玩具房畫畫！',
    sentenceJyut: 'lok6 jyu5 go2 zan6, hung4 maau1 hai2 wun6 geoi6 fong2 waak6 waa2!',
    clues: {
      when: '窗玻璃流緊好多雨點，出面烏雲密佈！',
      place: '有積木、毛公仔籃同地墊，喺邊度？',
      who: '邊隻黑白動物坐喺木檯前面？',
      event: '佢揸住紅色蠟筆畫緊彩虹，係咩事？'
    }
  },
  {
    id: 's4_11', level: 3, title: '狗狗沖涼',
    when: 'night', place: 'house', who: 'dog', event: 'take_bath',
    img: './assets/images/story4/night_dog_bath.webp',
    sentence: '夜晚，狗狗喺屋企沖泡泡涼！',
    sentenceJyut: 'je6 maan5, gau2 gau2 hai2 uk1 kei2 cung1 pou5 pou5 loeng4!',
    clues: {
      when: '窗外係深藍色夜空同黃色彎月亮！',
      place: '有白色浴缸、毛巾同綠色瓷磚，喺邊度？',
      who: '邊隻動物頭頂頂住泡泡帽？',
      event: '佢同黃色鴨仔喺浴缸入面做緊咩？'
    }
  },
  {
    id: 's4_12', level: 3, title: '大笨象生日',
    when: 'birthday', place: 'picnic_park', who: 'elephant', event: 'cut_cake',
    img: './assets/images/story4/birthday_elephant_cake.webp',
    sentence: '生日嗰陣，大笨象喺公園草地切蛋糕開派對！',
    sentenceJyut: 'saang1 jat6 go2 zan6, daai6 ban6 zoeng6 hai2 gung1 jyun2 cou2 dei6 cit3 daan6 gou1 hoi1 paai3 deoi3!',
    clues: {
      when: '大樹掛滿彩旗、氣球同禮物盒，係咩日子？',
      place: '草地上舖咗紅白格仔野餐墊，喺邊度？',
      who: '邊隻戴住派對尖帽嘅大動物笑得咁開心？',
      event: '面前放住士多啤梨蠟燭蛋糕，佢準備做咩？'
    }
  }
];
