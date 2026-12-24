/* Module 1: Colourful Semantics Sentence Pattern Banks */

export const SVO_PATTERNS = [
  { id: 'sv',           label: '人物＋動作',             shortLabel: '人物＋動作' },
  { id: 'svo',          label: '人物＋動作＋物件',       shortLabel: '人物＋動作＋物件' },
  { id: 'go_place_act', label: '去＋地方＋活動',         shortLabel: '去＋地方＋活動' },
  { id: 'spvo',         label: '人物＋喺地方＋動作＋物件', shortLabel: '人物＋喺地方＋動作＋物件' },
  { id: 'free',         label: '自由造句小劇場',         shortLabel: '自由造句小劇場' }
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
  { id: 'sv12', animal: 'monkey',   verb: 'eat',   object: 'banana' }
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
  { id: 'svo12', animal: 'monkey',   verb: 'eat',   object: 'apple' }
];

export const SVO_GO_ITEMS = [
  { id: 'go1', animal: 'cat',      goPlace: 'go_park',        activity: 'slide',       actionImg: 'go_park_slide' },
  { id: 'go2', animal: 'elephant', goPlace: 'go_pool',        activity: 'swim',        actionImg: 'go_pool_swim' },
  { id: 'go3', animal: 'dog',      goPlace: 'go_beach',       activity: 'sand',        actionImg: 'go_beach_sand' },
  { id: 'go4', animal: 'panda',    goPlace: 'go_library',     activity: 'read_book',   actionImg: 'go_library_read' },
  { id: 'go5', animal: 'rabbit',   goPlace: 'go_supermarket', activity: 'buy_fruit',   actionImg: 'go_supermarket_buy' },
  { id: 'go6', animal: 'monkey',   goPlace: 'go_restaurant',  activity: 'eat_noodles', actionImg: 'go_restaurant_eat' }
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
