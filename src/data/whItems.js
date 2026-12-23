/* Module 3: Wh-Questions Banks (Who / What doing / Where) */

export const WH_ITEMS = [
  /* Who (邊個) */
  { id: 'w_who1', type: 'who', animal: 'cat',      verb: 'eat',   object: 'fish',      prompt: '邊個喺度食魚魚呀？',   distractors: ['dog', 'rabbit', 'panda'] },
  { id: 'w_who2', type: 'who', animal: 'rabbit',   verb: 'eat',   object: 'carrot',    prompt: '邊個喺度食紅蘿蔔呀？', distractors: ['cat', 'elephant', 'duck'] },
  { id: 'w_who3', type: 'who', animal: 'panda',    verb: 'eat',   object: 'bamboo',    prompt: '邊個喺度食竹葉呀？',   distractors: ['monkey', 'dog', 'penguin'] },
  { id: 'w_who4', type: 'who', animal: 'elephant', verb: 'kick',  object: 'ball',      prompt: '邊個喺度踢波波呀？',   distractors: ['duck', 'cat', 'rabbit'] },
  { id: 'w_who5', type: 'who', animal: 'monkey',   verb: 'eat',   object: 'banana',    prompt: '邊個喺度食香蕉呀？',   distractors: ['penguin', 'rabbit', 'dog'] },
  { id: 'w_who6', type: 'who', animal: 'duck',     verb: 'read',  object: 'storybook', prompt: '邊個喺度睇故事書呀？', distractors: ['cat', 'panda', 'elephant'] },
  { id: 'w_who7', type: 'who', animal: 'dog',      verb: 'bath',  place:  'bathtub',   prompt: '邊個喺度沖涼呀？',     distractors: ['monkey', 'penguin', 'cat'] },
  { id: 'w_who8', type: 'who', animal: 'penguin',  verb: 'sleep',                      prompt: '邊個喺度瞓覺呀？',     distractors: ['dog', 'elephant', 'duck'] },

  /* What doing (做緊咩) */
  { id: 'w_act1', type: 'what_doing', animal: 'panda',    verb: 'sleep',                      prompt: '熊貓做緊咩呀？',   distractors: ['eat', 'kick', 'bath'] },
  { id: 'w_act2', type: 'what_doing', animal: 'cat',      verb: 'eat',   object: 'fish',      prompt: '貓貓做緊咩呀？',   distractors: ['sleep', 'read', 'bath'] },
  { id: 'w_act3', type: 'what_doing', animal: 'dog',      verb: 'drink', object: 'water',     prompt: '狗狗做緊咩呀？',   distractors: ['kick', 'sleep', 'draw'] },
  { id: 'w_act4', type: 'what_doing', animal: 'duck',     verb: 'bath',  place:  'bathtub',   prompt: '鴨仔做緊咩呀？',   distractors: ['read', 'eat', 'kick'] },
  { id: 'w_act5', type: 'what_doing', animal: 'rabbit',   verb: 'read',  object: 'storybook', prompt: '兔仔做緊咩呀？',   distractors: ['sleep', 'bath', 'drink'] },
  { id: 'w_act6', type: 'what_doing', animal: 'elephant', verb: 'kick',  object: 'ball',      prompt: '大笨象做緊咩呀？', distractors: ['sleep', 'read', 'draw'] },
  { id: 'w_act7', type: 'what_doing', animal: 'monkey',   verb: 'draw',  object: 'sketchbook',prompt: '馬騮做緊咩呀？',   distractors: ['bath', 'kick', 'sleep'] },

  /* Where (喺邊度) */
  { id: 'w_loc1', type: 'where', animal: 'dog',      place: 'house_in',    prompt: '狗狗喺邊度呀？',   distractors: ['house_on', 'tree_under', 'box_in'] },
  { id: 'w_loc2', type: 'where', animal: 'cat',      place: 'house_on',    prompt: '貓貓喺邊度呀？',   distractors: ['house_in', 'grass_on', 'table_front'] },
  { id: 'w_loc3', type: 'where', animal: 'rabbit',   place: 'box_in',      prompt: '兔仔喺邊度呀？',   distractors: ['table_front', 'house_in', 'tree_under'] },
  { id: 'w_loc4', type: 'where', animal: 'panda',    place: 'tree_under',  prompt: '熊貓喺邊度呀？',   distractors: ['grass_on', 'house_on', 'box_in'] },
  { id: 'w_loc5', type: 'where', animal: 'elephant', place: 'grass_on',    prompt: '大笨象喺邊度呀？', distractors: ['tree_under', 'house_in', 'bathtub'] },
  { id: 'w_loc6', type: 'where', animal: 'monkey',   place: 'table_front', prompt: '馬騮喺邊度呀？',   distractors: ['box_in', 'house_on', 'tree_under'] },
  { id: 'w_loc7', type: 'where', animal: 'duck',     place: 'bathtub',     prompt: '鴨仔喺邊度呀？',   distractors: ['house_in', 'grass_on', 'box_in'] }
];
