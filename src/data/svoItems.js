/* Module 1: Colourful Semantics Sentence Pattern Banks (v3.0 — 7 patterns) */

export const SVO_PATTERNS = [
  { id: 'sv',           label: '人物＋動作',               shortLabel: '人物＋動作' },
  { id: 'svo',          label: '人物＋動作＋物件',         shortLabel: '人物＋動作＋物件' },
  { id: 'go_place_act', label: '去＋地方＋活動',           shortLabel: '去＋地方＋活動' },
  { id: 's_desc',       label: '人物＋感受／形容',         shortLabel: '人物＋感受' },
  { id: 'when_svo',     label: '幾時＋人物＋做咩',         shortLabel: '幾時＋做咩' },
  { id: 'spvo',         label: '人物＋喺地方＋動作＋物件', shortLabel: '人物＋喺地方＋動作＋物件' },
  { id: 'free',         label: '自由造句小劇場',           shortLabel: '自由造句' }
];

/* 100% mapped to dedicated cartoon action illustrations */
export const SVO_LV1_ITEMS = [
  { id: 'sv1',  animal: 'cat',      verb: 'sleep' },
  { id: 'sv2',  animal: 'dog',      verb: 'bath' },
  { id: 'sv3',  animal: 'rabbit',   verb: 'eat',   object: 'carrot' },
  { id: 'sv4',  animal: 'elephant', verb: 'kick',  object: 'ball' },
  { id: 'sv5',  animal: 'dog',      verb: 'drink', object: 'water' },
  { id: 'sv6',  animal: 'rabbit',   verb: 'draw',  object: 'sketchbook' },
  { id: 'sv7',  animal: 'duck',     verb: 'read',  object: 'storybook' },
  { id: 'sv8',  animal: 'penguin',  verb: 'sleep' },
  { id: 'sv9',  animal: 'panda',    verb: 'sleep' },
  { id: 'sv10', animal: 'cat',      verb: 'kick',  object: 'ball' },
  { id: 'sv11', animal: 'panda',    verb: 'eat',   object: 'bamboo' },
  { id: 'sv12', animal: 'monkey',   verb: 'eat',   object: 'banana' },
  { id: 'sv13', animal: 'dog',      verb: 'blow',  object: 'bubbles' },
  { id: 'sv14', animal: 'rabbit',   verb: 'jump' },
  { id: 'sv15', animal: 'cat',      verb: 'wipe' },
  { id: 'sv16', animal: 'rabbit',   verb: 'open' },
  { id: 'sv17', animal: 'panda',    verb: 'hug',   object: 'teddy' }
];

export const SVO_LV2_ITEMS = [
  { id: 'svo1',  animal: 'cat',      verb: 'eat',   object: 'fish' },
  { id: 'svo2',  animal: 'rabbit',   verb: 'eat',   object: 'carrot' },
  { id: 'svo3',  animal: 'panda',    verb: 'eat',   object: 'bamboo' },
  { id: 'svo4',  animal: 'dog',      verb: 'drink', object: 'water' },
  { id: 'svo5',  animal: 'elephant', verb: 'kick',  object: 'ball' },
  { id: 'svo6',  animal: 'monkey',   verb: 'eat',   object: 'banana' },
  { id: 'svo7',  animal: 'duck',     verb: 'read',  object: 'storybook' },
  { id: 'svo8',  animal: 'penguin',  verb: 'drink', object: 'milk' },
  { id: 'svo9',  animal: 'cat',      verb: 'kick',  object: 'ball' },
  { id: 'svo10', animal: 'rabbit',   verb: 'draw',  object: 'sketchbook' },
  { id: 'svo11', animal: 'dog',      verb: 'eat',   object: 'bread' },
  { id: 'svo12', animal: 'monkey',   verb: 'eat',   object: 'apple' },
  /* Multi-exemplars & HK high-frequency verbs */
  { id: 'svo13', animal: 'dog',      verb: 'blow',  object: 'bubbles', actionImg: 'dog_blow_bubbles' },
  { id: 'svo14', animal: 'rabbit',   verb: 'blow',  object: 'candle',  actionImg: 'rabbit_blow_candle' },
  { id: 'svo15', animal: 'panda',    verb: 'cut',   object: 'apple',   actionImg: 'panda_cut_apple' },
  { id: 'svo16', animal: 'elephant', verb: 'push',  object: 'cart',    actionImg: 'elephant_push_cart' },
  { id: 'svo17', animal: 'panda',    verb: 'hug',   object: 'teddy',   actionImg: 'panda_hug_bear' }
];

export const SVO_GO_ITEMS = [
  { id: 'go1', animal: 'cat',      goPlace: 'go_park',        activity: 'slide',       actionImg: 'go_park_slide' },
  { id: 'go2', animal: 'elephant', goPlace: 'go_pool',        activity: 'swim',        actionImg: 'go_pool_swim' },
  { id: 'go3', animal: 'dog',      goPlace: 'go_beach',       activity: 'sand',        actionImg: 'go_beach_sand' },
  { id: 'go4', animal: 'panda',    goPlace: 'go_library',     activity: 'read_book',   actionImg: 'go_library_read' },
  { id: 'go5', animal: 'rabbit',   goPlace: 'go_supermarket', activity: 'buy_fruit',   actionImg: 'go_supermarket_buy' },
  { id: 'go6', animal: 'monkey',   goPlace: 'go_restaurant',  activity: 'eat_noodles', actionImg: 'go_restaurant_eat' }
];

/* White Cloud Describe / Emotion sentence pattern */
export const SVO_DESC_ITEMS = [
  { id: 'sd1', animal: 'elephant', describe: 'sad',    seqImg: 'icecream_3' },
  { id: 'sd2', animal: 'dog',      describe: 'dirty',  seqImg: 'bath_1' },
  { id: 'sd3', animal: 'dog',      describe: 'clean',  seqImg: 'bath_4' },
  { id: 'sd4', animal: 'rabbit',   describe: 'happy',  seqImg: 'carrot_4' },
  { id: 'sd5', animal: 'cat',      describe: 'scared', actionImg: 'desc_cat_scared' },
  { id: 'sd6', animal: 'panda',    describe: 'angry',  actionImg: 'desc_panda_angry' }
];

/* Brown When + Who + Action sentence pattern */
export const SVO_WHEN_ITEMS = [
  { id: 'whn1', when: 'night',    animal: 'panda',   verb: 'sleep', seqImg: 'bedtime_4' },
  { id: 'whn2', when: 'morning',  animal: 'dog',     verb: 'eat',   actionImg: 'dog_eat_bread' },
  { id: 'whn3', when: 'birthday', animal: 'rabbit',  verb: 'blow',  verbLabel: '吹蠟燭', verbJyut: 'ceoi1 laap6 zuk1', actionImg: 'rabbit_blow_candle' },
  { id: 'whn4', when: 'night',    animal: 'penguin', verb: 'sleep', actionImg: 'penguin_sleep' },
  { id: 'whn5', when: 'morning',  animal: 'cat',     verb: 'eat',   actionImg: 'cat_eat_fish' },
  { id: 'whn6', when: 'rainy',    animal: 'duck',    verb: 'read',  actionImg: 'spvo_duck_house_read' }
];

export const SVO_LV3_ITEMS = [
  { id: 'svpo1',  animal: 'elephant', place: 'park',       verb: 'kick',  object: 'ball',       actionImg: 'spvo_elephant_park_kick' },
  { id: 'svpo2',  animal: 'cat',      place: 'house_in',   verb: 'eat',   object: 'fish',       actionImg: 'spvo_cat_house_eat' },
  { id: 'svpo3',  animal: 'dog',      place: 'grass_on',   verb: 'drink', object: 'water',      actionImg: 'dog_drink_water' },
  { id: 'svpo4',  animal: 'rabbit',   place: 'tree_under', verb: 'eat',   object: 'carrot',     actionImg: 'spvo_rabbit_tree_eat' },
  { id: 'svpo5',  animal: 'monkey',   place: 'park',       verb: 'eat',   object: 'banana',     actionImg: 'spvo_monkey_park_eat' },
  { id: 'svpo6',  animal: 'duck',     place: 'house_in',   verb: 'read',  object: 'storybook',  actionImg: 'spvo_duck_house_read' },
  { id: 'svpo7',  animal: 'panda',    place: 'grass_on',   verb: 'eat',   object: 'bamboo',     actionImg: 'panda_eat_bamboo' },
  { id: 'svpo8',  animal: 'penguin',  place: 'tree_under', verb: 'drink', object: 'milk',       actionImg: 'spvo_penguin_tree_drink' },
  { id: 'svpo9',  animal: 'rabbit',   place: 'house_in',   verb: 'draw',  object: 'sketchbook', actionImg: 'spvo_rabbit_house_draw' },
  { id: 'svpo10', animal: 'cat',      place: 'grass_on',   verb: 'kick',  object: 'ball',       actionImg: 'cat_kick_ball' }
];
