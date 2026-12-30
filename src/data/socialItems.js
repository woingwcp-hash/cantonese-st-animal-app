/* =========================================================================
   Module 8: 社交情緒解難屋 (Social Pragmatics & Theory of Mind) — v4.0
   8 authentic Hong Kong kindergarten / park / home scenarios:
     - Step 1: Identify character's feeling ("佢而家咩感受？")
     - Step 2: Choose empathetic social response ("可以點樣講或者做？")
   ========================================================================= */

export const SOCIAL_ITEMS = [
  {
    id: 'fall_park',
    level: 1,
    title: '公園跌親膝頭',
    img: './assets/images/social/fall_park.webp',
    situation: '兔仔喺公園行路唔小心跌親，膝頭損咗流眼淚，狗狗行過嚟睇到佢。',
    feelingQ: '兔仔跌親損咗，佢而家咩感受呀？',
    feelingTarget: 'sad',
    feelingDistractors: ['happy', 'angry'],
    feelingWhy: '因為兔仔跌親痛痛，所以佢好唔開心。',
    actionQ: '如果你係狗狗，可以點樣講或者做呀？',
    actionChoices: [
      { id: 'comfort', label: '「你冇事呀嘛？我幫你貼膠布！」', jyutping: 'nei5 mou5 si6 aa3 maa3? ngo5 bong1 nei5 tip3 gaau1 bou3!', icon: 'happy', isBest: true, feedback: '好叻呀！主動關心同幫朋友貼膠布，兔仔會舒服啲！' },
      { id: 'laugh', label: '指住佢笑哈哈走開', jyutping: 'zi2 zyu6 keoi5 siu3 haa1 haa1 zau2 hoi1', icon: 'angry', isBest: false, feedback: '朋友跌親已經好痛，笑佢會令佢更唔開心喎。' },
      { id: 'ignore', label: '扮睇唔到行開', jyutping: 'baan3 tai2 m4 dou2 haang4 hoi1', icon: 'scared', isBest: false, feedback: '再諗吓，好朋友見到人跌親應該點做呢？' }
    ],
    modelSentence: '兔仔跌親好唔開心，我可以問：「你冇事呀嘛？」同幫佢貼膠布！',
    modelJyut: 'tou3 zai2 dit3 can1 hou2 m4 hoi1 sam1, ngo5 ho2 ji5 man6: nei5 mou5 si6 aa3 maa3?',
    clueHint: '望吓兔仔塊面有啲咩？狗狗隻手又拎住咩？'
  },
  {
    id: 'share_slide',
    level: 1,
    title: '排隊玩滑梯',
    img: './assets/images/social/share_slide.webp',
    situation: '鴨仔喺公園爬緊樓梯瀡滑梯，熊貓同貓貓企喺後面等緊。',
    feelingQ: '大家乖乖排隊一齊玩，佢哋而家咩感受呀？',
    feelingTarget: 'happy',
    feelingDistractors: ['sad', 'angry'],
    feelingWhy: '因為大家守規則輪流玩，每個人都有得玩，好開心！',
    actionQ: '輪到你玩滑梯前，應該點做呀？',
    actionChoices: [
      { id: 'queue', label: '企喺後面排隊：「慢慢玩，輪到我！」', jyutping: 'kei5 hai2 hau6 min6 paai4 deoi2', icon: 'happy', isBest: true, feedback: '好乖呀！排隊輪流玩又安全又開心！' },
      { id: 'push', label: '打尖推開前面個朋友', jyutping: 'daa2 zim1 teoi1 hoi1 cin4 min6 go3 pang4 jau5', icon: 'angry', isBest: false, feedback: '推人好危險，前面個朋友會跌親呀。' },
      { id: 'cry', label: '即刻坐喺地下發脾氣喊', jyutping: 'zik1 hak1 co5 hai2 dei6 haa2 faat3 pei4 hei3 haam3', icon: 'sad', isBest: false, feedback: '等一陣就有得玩，唔使發脾氣㗎。' }
    ],
    modelSentence: '大家輪流排隊玩滑梯，要講：「慢慢玩，等陣輪到我！」',
    modelJyut: 'daai6 gaa1 leon4 lau4 paai4 deoi2 waan2 waat6 tai1!',
    clueHint: '望吓熊貓同貓貓企喺鴨仔後面點樣等？'
  },
  {
    id: 'drop_blocks',
    level: 2,
    title: '唔小心撞跌積木',
    img: './assets/images/social/drop_blocks.webp',
    situation: '馬騮喺課室唔小心撞跌咗兔仔砌好嘅積木塔。',
    feelingQ: '見到積木突然跌晒落嚟，兔仔而家咩感受呀？',
    feelingTarget: 'scared',
    feelingDistractors: ['happy', 'angry'],
    feelingWhy: '因為積木「砰」一聲跌晒，兔仔嚇親又驚又失望。',
    actionQ: '馬騮唔小心撞跌人哋積木，應該講咩呀？',
    actionChoices: [
      { id: 'sorry', label: '「唔好意思！我幫你砌返呀！」', jyutping: 'm4 hou2 ji3 si1! ngo5 bong1 nei5 cai3 faan1 aa3!', icon: 'happy', isBest: true, feedback: '真係有禮貌！講唔好意思再一齊執返，好快又變返好朋友！' },
      { id: 'run', label: '唔出聲即刻走去第二度', jyutping: 'm4 ceot1 seng1 zik1 hak1 zau2 heoi3 dai6 ji6 dou6', icon: 'scared', isBest: false, feedback: '走開嘅話兔仔仲會唔開心喎，試吓負責任講對唔住。' },
      { id: 'blame', label: '大聲話：「唔關我事！」', jyutping: 'daai6 seng1 waa6: m4 gwaan1 ngo5 si6!', icon: 'angry', isBest: false, feedback: '雖然係唔小心，但誠實認錯先係好寶寶。' }
    ],
    modelSentence: '唔小心撞跌積木，要講：「對唔住，我幫你一齊執返砌返呀！」',
    modelJyut: 'deoi3 m4 zyu6, ngo5 bong1 nei5 jat1 cai4 zap1 faan1!',
    clueHint: '兔仔瞪大眼，佢係咪嚇親呀？馬騮可以點樣補救？'
  },
  {
    id: 'join_play',
    level: 2,
    title: '想一齊玩車仔',
    img: './assets/images/social/join_play.webp',
    situation: '狗狗同貓貓喺地墊玩緊玩具車，企鵝企喺隔離好想加入一齊玩。',
    feelingQ: '企鵝得自己一個企喺隔離，唔敢行埋去，佢而家咩感受呀？',
    feelingTarget: 'scared',
    feelingDistractors: ['happy', 'angry'],
    feelingWhy: '企鵝有少少怕醜又緊張，有啲驚唔知點樣開聲問。',
    actionQ: '如果你想加入一齊玩，可以點開聲呀？',
    actionChoices: [
      { id: 'ask', label: '「你哋好！可唔可以一齊玩呀？」', jyutping: 'nei5 dei6 hou2! ho2 m4 ho2 ji5 jat1 cai4 waan2 aa3?', icon: 'happy', isBest: true, feedback: '主動有禮貌咁問「可唔可以一齊玩」，朋友一定歡迎你！' },
      { id: 'grab', label: '直接搶走貓貓架玩具車', jyutping: 'zik6 zip3 coeng2 zau2 maau1 maau1 gaa3 wun6 geoi6 ce1', icon: 'angry', isBest: false, feedback: '直接搶嘢會令朋友唔開心，應該先問過佢。' },
      { id: 'hide', label: '喊住話無人同我玩', jyutping: 'haam3 zyu6 waa6 mou4 jan4 tung4 ngo5 waan2', icon: 'sad', isBest: false, feedback: '試吓勇敢行過去笑住開聲問一次先！' }
    ],
    modelSentence: '想加入朋友玩，可以笑住講：「可唔可以同你哋一齊玩呀？」',
    modelJyut: 'ho2 m4 ho2 ji5 tung4 nei5 dei6 jat1 cai4 waan2 aa3?',
    clueHint: '企鵝舉起隻手仔揮緊，佢係咪想問一件事呢？'
  },
  {
    id: 'loud_library',
    level: 2,
    title: '圖書館要靜靜',
    img: './assets/images/social/loud_library.webp',
    situation: '喺安靜嘅圖書館入面，鴨仔睇緊書，馬騮突然大聲笑同跳跳紮。',
    feelingQ: '有人喺圖書館好嘈，鴨仔專心唔到睇書，佢而家咩感受呀？',
    feelingTarget: 'sad',
    feelingDistractors: ['happy', 'scared'],
    feelingWhy: '太嘈令鴨仔睇唔到書、聽唔清楚，覺得好唔開心同困擾。',
    actionQ: '喺圖書館入面，馬騮應該點做呀？',
    actionChoices: [
      { id: 'quiet', label: '收細聲啲，行去坐低睇書', jyutping: 'sau1 sai3 seng1 di1, haang4 heoi3 co5 dai1 tai2 syu1', icon: 'happy', isBest: true, feedback: '啱晒！喺圖書館要細細聲「噓」，尊重其他睇書嘅人！' },
      { id: 'louder', label: '再大聲叫同跑嚟跑去', jyutping: 'zoi3 daai6 seng1 giu3 tung4 paau2 lai4 paau2 heoi3', icon: 'angry', isBest: false, feedback: '圖書館唔係跑跳嘅地方，會嘈親大家呀。' },
      { id: 'throw', label: '將本書掟落地下', jyutping: 'zoeng1 bun2 syu1 deng3 lok6 dei6 haa2', icon: 'sad', isBest: false, feedback: '要愛護圖書，輕輕放返上書架。' }
    ],
    modelSentence: '喺圖書館要「細細聲」，唔可以跑跳，可以講：「唔好意思，我細聲啲！」',
    modelJyut: 'hai2 tou4 syu1 gun2 jiu3 sai3 sai3 seng1!',
    clueHint: '望吓鴨仔隻手指擺喺邊？「噓——」'
  },
  {
    id: 'borrow_crayon',
    level: 1,
    title: '有禮貌借蠟筆',
    img: './assets/images/social/borrow_crayon.webp',
    situation: '貓貓想畫畫，但枱面得一枝鉛筆，兔仔隔離有一盒彩色蠟筆。',
    feelingQ: '貓貓見到兔仔肯分享蠟筆，佢哋覺得點呀？',
    feelingTarget: 'happy',
    feelingDistractors: ['angry', 'scared'],
    feelingWhy: '因為大家有禮貌借嘢同肯分享，一齊畫畫特別開心！',
    actionQ: '貓貓想用蠟筆，應該點樣講呀？',
    actionChoices: [
      { id: 'polite', label: '「唔該可唔可以借蠟筆呀？多謝！」', jyutping: 'm4 goi1 ho2 m4 ho2 ji5 ze3 laap6 bat1 aa3?', icon: 'happy', isBest: true, feedback: '講「唔該」同「多謝」，朋友最鍾意同你分享！' },
      { id: 'snatch', label: '成盒搶過嚟唔出聲', jyutping: 'seng4 hap6 coeng2 gwo3 lai4 m4 ceot1 seng1', icon: 'angry', isBest: false, feedback: '未問過就搶人哋嘢係唔禮貌㗎。' },
      { id: 'giveup', label: '乜都唔講，掉頭唔畫', jyutping: 'mat1 dou1 m4 gong2, diu6 tau4 m4 waak6', icon: 'sad', isBest: false, feedback: '試吓講「唔該借一借」，兔仔會樂意借俾你㗎！' }
    ],
    modelSentence: '借嘢要講：「唔該，可唔可以借蠟筆俾我呀？用完還返你，多謝！」',
    modelJyut: 'm4 goi1 ho2 m4 ho2 ji5 ze3 laap6 bat1 bei2 ngo5 aa3?',
    clueHint: '記住兩句魔法禮貌說話：「唔該」同「多謝」!'
  },
  {
    id: 'angry_snatch',
    level: 3,
    title: '有人搶我架車',
    img: './assets/images/social/angry_snatch.webp',
    situation: '熊貓玩緊紅色玩具車，狗狗想即刻攞去玩，熊貓谷起晒啲面珠墩。',
    feelingQ: '玩具仲玩緊被人伸手攞，熊貓而家咩感受呀？',
    feelingTarget: 'angry',
    feelingDistractors: ['happy', 'scared'],
    feelingWhy: '熊貓仲未玩完，覺得唔公平，所以佢好嬲嬲。',
    actionQ: '熊貓好嬲但唔可以打人，佢應該點講呀？',
    actionChoices: [
      { id: 'express', label: '「我仲玩緊，遲啲再輪流啦！」', jyutping: 'ngo5 zung6 waan2 gan2, ci4 di1 zoi3 leon4 lau4 laa1!', icon: 'happy', isBest: true, feedback: '超叻！用說話表達自己感受，唔出手打人，仲提出輪流方案！' },
      { id: 'hit', label: '推開同打狗狗一下', jyutping: 'teoi1 hoi1 tung4 daa2 gau2 gau2 jat1 haa5', icon: 'angry', isBest: false, feedback: '嬲嬲時都要管住對手仔，用口講唔好用打㗎。' },
      { id: 'throwcar', label: '嬲到掟走架玩具車', jyutping: 'nau1 dou3 deng3 zau2 gaa3 wun6 geoi6 ce1', icon: 'sad', isBest: false, feedback: '掟玩具可能會整爛同整親人喎，深呼吸再講。' }
    ],
    modelSentence: '雖然我好嬲，但係我會用口講：「我仲玩緊，玩完先輪到你！」',
    modelJyut: 'seoi1 jin4 ngo5 hou2 nau1, daan6 hai6 ngo5 wui5 jung6 hau2 gong2!',
    clueHint: '熊貓谷起晒腮，諗吓點樣用說話講而唔係打人？'
  },
  {
    id: 'help_grandma',
    level: 3,
    title: '幫長輩拎嘢',
    img: './assets/images/social/help_grandma.webp',
    situation: '熊熊婆婆返到屋企，狗狗主動行埋去幫婆婆拎橙籃。',
    feelingQ: '狗狗好乖咁幫手，熊熊婆婆收到幫助覺得點呀？',
    feelingTarget: 'happy',
    feelingDistractors: ['sad', 'angry'],
    feelingWhy: '有人主動關心同幫手，婆婆覺得好窩心好開心！',
    actionQ: '幫長輩拎嘢時，可以講邊句說話呀？',
    actionChoices: [
      { id: 'help', label: '「婆婆，重唔重呀？我幫你拎啦！」', jyutping: 'po4 po2, cung5 m4 cung5 aa3? ngo5 bong1 nei5 ling1 laa1!', icon: 'happy', isBest: true, feedback: '真係孝順又貼心！屋企人聽到一定笑到合唔埋口！' },
      { id: 'ignore2', label: '唔理佢，自己去睇電視', jyutping: 'm4 lei5 keoi5, zi6 gei2 heoi3 tai2 din6 si6', icon: 'scared', isBest: false, feedback: '長輩拎重嘢好辛苦，幫一幫手先玩啦。' },
      { id: 'complain', label: '「好煩呀，唔想幫！」', jyutping: 'hou2 faan4 aa3, m4 soeng2 bong1!', icon: 'angry', isBest: false, feedback: '屋企人平日照顧我哋，我哋都要錫佢哋呀。' }
    ],
    modelSentence: '見到長輩拎重嘢，可以主動講：「婆婆，等我幫你拎啦！」',
    modelJyut: 'po4 po2, dang2 ngo5 bong1 nei5 ling1 laa1!',
    clueHint: '望吓狗狗隻手幫婆婆拎緊啲咩？'
  }
];
