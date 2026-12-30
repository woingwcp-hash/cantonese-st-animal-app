/* =========================================================================
   Module 10: 俾／擺句式屋 (Give / Put + Object + Person/Location) — v4.1
   24 curated Hong Kong Cantonese trials:
     - 12 family trials (dad/mom/brother/sister/grandpa/grandma): 6 give + 6 put
     - 12 animal trials (cat/dog/rabbit/panda/elephant/monkey/duck/penguin): 6 give + 6 put
   Natural Cantonese contrast:
     - Give: 俾 ＋ (量詞)物件 ＋ 人物     (e.g. 俾蘋果媽媽 / 俾個蘋果媽媽)
     - Put:  擺 ＋ (量詞)物件 ＋ 喺人物前面／隔離／頭上
   ========================================================================= */

import { ANIMALS, PEOPLE, OBJECTS, GIVE_PUT_VERBS, GIVE_PUT_POSITIONS } from './lexicon.js';

export const GIVE_PUT_ITEMS = [
  /* ======================= Family Group: Give (6) ======================= */
  { id: 'gpf_g1', level: 1, group: 'family', verb: 'give', object: 'apple',      clf: '個', person: 'mom',     pos: null, altPos: 'front',  scene: 'kitchen' },
  { id: 'gpf_g2', level: 1, group: 'family', verb: 'give', object: 'milk',       clf: '杯', person: 'dad',     pos: null, altPos: 'beside', scene: 'table' },
  { id: 'gpf_g3', level: 2, group: 'family', verb: 'give', object: 'banana',     clf: '條', person: 'grandma', pos: null, altPos: 'front',  scene: 'house' },
  { id: 'gpf_g4', level: 2, group: 'family', verb: 'give', object: 'storybook',  clf: '本', person: 'brother', pos: null, altPos: 'beside', scene: 'playroom' },
  { id: 'gpf_g5', level: 3, group: 'family', verb: 'give', object: 'towel',      clf: '條', person: 'grandpa', pos: null, altPos: 'top',    scene: 'house' },
  { id: 'gpf_g6', level: 3, group: 'family', verb: 'give', object: 'strawberry', clf: '粒', person: 'sister',  pos: null, altPos: 'beside', scene: 'kitchen' },

  /* ======================= Family Group: Put (6) ======================= */
  { id: 'gpf_p1', level: 1, group: 'family', verb: 'put', object: 'ball',       clf: '個', person: 'brother', pos: 'front',  scene: 'playroom' },
  { id: 'gpf_p2', level: 1, group: 'family', verb: 'put', object: 'bread',      clf: '個', person: 'dad',     pos: 'front',  scene: 'table' },
  { id: 'gpf_p3', level: 2, group: 'family', verb: 'put', object: 'teddy',      clf: '隻', person: 'sister',  pos: 'beside', scene: 'playroom' },
  { id: 'gpf_p4', level: 2, group: 'family', verb: 'put', object: 'umbrella',   clf: '把', person: 'grandpa', pos: 'beside', scene: 'house' },
  { id: 'gpf_p5', level: 3, group: 'family', verb: 'put', object: 'orange',     clf: '個', person: 'mom',     pos: 'top',    scene: 'kitchen' },
  { id: 'gpf_p6', level: 3, group: 'family', verb: 'put', object: 'sketchbook', clf: '本', person: 'grandma', pos: 'front',  scene: 'table' },

  /* ======================= Animal Group: Give (6) ======================= */
  { id: 'gpa_g1', level: 1, group: 'animal', verb: 'give', object: 'carrot',   clf: '條', person: 'rabbit',   pos: null, altPos: 'front',  scene: 'park' },
  { id: 'gpa_g2', level: 1, group: 'animal', verb: 'give', object: 'fish',     clf: '條', person: 'cat',      pos: null, altPos: 'beside', scene: 'house' },
  { id: 'gpa_g3', level: 2, group: 'animal', verb: 'give', object: 'banana',   clf: '條', person: 'monkey',   pos: null, altPos: 'top',    scene: 'park' },
  { id: 'gpa_g4', level: 2, group: 'animal', verb: 'give', object: 'water',    clf: '杯', person: 'dog',      pos: null, altPos: 'front',  scene: 'table' },
  { id: 'gpa_g5', level: 3, group: 'animal', verb: 'give', object: 'cake',     clf: '個', person: 'panda',    pos: null, altPos: 'beside', scene: 'playroom' },
  { id: 'gpa_g6', level: 3, group: 'animal', verb: 'give', object: 'candy',    clf: '粒', person: 'penguin',  pos: null, altPos: 'top',    scene: 'park' },

  /* ======================= Animal Group: Put (6) ======================= */
  { id: 'gpa_p1', level: 1, group: 'animal', verb: 'put', object: 'ball',      clf: '個', person: 'dog',      pos: 'front',  scene: 'park' },
  { id: 'gpa_p2', level: 1, group: 'animal', verb: 'put', object: 'apple',     clf: '個', person: 'elephant', pos: 'top',    scene: 'park' },
  { id: 'gpa_p3', level: 2, group: 'animal', verb: 'put', object: 'storybook', clf: '本', person: 'duck',     pos: 'beside', scene: 'playroom' },
  { id: 'gpa_p4', level: 2, group: 'animal', verb: 'put', object: 'milk',      clf: '杯', person: 'cat',      pos: 'front',  scene: 'table' },
  { id: 'gpa_p5', level: 3, group: 'animal', verb: 'put', object: 'orange',    clf: '個', person: 'panda',    pos: 'top',    scene: 'park' },
  { id: 'gpa_p6', level: 3, group: 'animal', verb: 'put', object: 'teddy',     clf: '隻', person: 'rabbit',   pos: 'beside', scene: 'playroom' }
];

const CLF_JYUT = {
  個: 'go3',
  條: 'tiu4',
  本: 'bun2',
  杯: 'bui1',
  粒: 'nap1',
  把: 'baa2',
  隻: 'zek3'
};

export function getCharacterInfo(id) {
  if (PEOPLE[id]) return { ...PEOPLE[id], isPerson: true };
  if (ANIMALS[id]) return { ...ANIMALS[id], isPerson: false };
  return { id, name: id, jyutping: '', accent: '#F97316', isPerson: false };
}

export function buildGivePutParts(item, useClassifier = false) {
  const v = GIVE_PUT_VERBS[item.verb] || GIVE_PUT_VERBS.give;
  const o = OBJECTS[item.object] || { name: item.object, jyutping: '', classifier: item.clf || '個' };
  const c = getCharacterInfo(item.person);
  const pos = item.pos ? GIVE_PUT_POSITIONS[item.pos] : null;
  const clf = item.clf || o.classifier || '個';

  const verbPart = v.label;
  const objPart = useClassifier ? `${clf}${o.name}` : o.name;
  const personPart = item.verb === 'put' && pos ? `喺${c.name}${pos.label}` : c.name;

  const fullSentence = `${verbPart}${objPart}${personPart}！`;
  const actPrompt = `請${verbPart}${objPart}${personPart}！`;

  const objJyut = useClassifier ? `${CLF_JYUT[clf] || ''} ${o.jyutping}`.trim() : o.jyutping;
  const personJyut = item.verb === 'put' && pos ? `hai2 ${c.jyutping} ${pos.jyutping}` : c.jyutping;
  const fullJyut = `${v.jyutping} ${objJyut} ${personJyut}!`;

  const emphasisSegments = [];
  emphasisSegments.push({ text: v.label, emphasis: true, pauseMs: 180 });
  if (useClassifier) {
    emphasisSegments.push({ text: clf, emphasis: true, pauseMs: 90 });
  }
  emphasisSegments.push({ text: o.name, pauseMs: 120 });
  if (item.verb === 'put' && pos) {
    emphasisSegments.push({ text: `喺${c.name}`, pauseMs: 80 });
    emphasisSegments.push({ text: pos.label, emphasis: true, pauseMs: 160 });
  } else {
    emphasisSegments.push({ text: c.name, emphasis: false, pauseMs: 160 });
  }

  return {
    verbPart,
    objPart,
    personPart,
    objJyut,
    personJyut,
    fullSentence,
    fullJyut,
    actPrompt,
    emphasisSegments,
    clueHint: item.verb === 'give'
      ? `搵「${o.name}」，直接遞落「${c.name}」隻手度！`
      : `搵「${o.name}」，擺落「${c.name}」${pos ? pos.label : '隔離'}嗰格！`
  };
}
