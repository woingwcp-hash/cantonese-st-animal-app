/* =========================================================================
   Module 7: 動物找不同（視覺搜尋＋拖放放大＋粵語對比句式） — v3.3
   6 pixel-exact 960x720 storybook pairs:
     - Lv 1 (2–3歲): 公園野餐派對 (3 diffs), 動物玩具房 (3 diffs)
     - Lv 2 (3–4歲): 香港茶樓飲茶 (4 diffs), 陽光沙灘 (4 diffs)
     - Lv 3 (4–6歲): 彩虹幼稚園 (5 diffs), 公園滑梯遊樂場 (5 diffs)
   Coordinates match scripts/build_spotdiff_assets.py 1-to-1.
   ========================================================================= */

export const SPOT_DIFF_ITEMS = [
  {
    id: 'sd_picnic',
    level: 1,
    title: '公園野餐派對',
    imgA: './assets/images/spotdiff/sd_picnic_a.webp',
    imgB: './assets/images/spotdiff/sd_picnic_b.webp',
    prompt: '搵出兩幅圖入面 3 個唔同嘅地方！睇唔清可以撳 ➕ 放大拖動呀！',
    diffs: [
      {
        id: 'd1', x: 55, y: 76, r: 9, tag: '有／冇',
        regionHint: '望吓紅白格仔野餐墊中間！',
        clueHint: '圖一野餐墊有件甜嘢，圖二冇咗喎。',
        sentence: '圖一野餐墊上有個蛋糕，圖二冇蛋糕！',
        jyutping: 'tou4 jat1 je5 caan1 zin3 soeng6 jau5 go3 daan6 gou1, tou4 ji6 mou5 daan6 gou1!'
      },
      {
        id: 'd2', x: 26, y: 63, r: 11, tag: '動物唔同',
        regionHint: '望吓左邊大樹下面！',
        clueHint: '大樹下面嗰隻小動物唔一樣呀！',
        sentence: '圖一大樹下面係狗狗，圖二變咗貓貓！',
        jyutping: 'tou4 jat1 daai6 syu6 haa6 min6 hai6 gau2 gau2, tou4 ji6 bin3 zo2 maau1 maau1!'
      },
      {
        id: 'd3', x: 15, y: 84, r: 8, tag: '顏色唔同',
        regionHint: '望吓左下角嘅花花草地！',
        clueHint: '左下角有個波波，顏色變咗喎。',
        sentence: '圖一個波波顏色唔同，圖二變咗藍綠色！',
        jyutping: 'tou4 jat1 go3 bo1 bo1 ngaan4 sik1 m4 tung4, tou4 ji6 bin3 zo2 laam4 luk6 sik1!'
      }
    ]
  },
  {
    id: 'sd_playroom',
    level: 1,
    title: '動物玩具房',
    imgA: './assets/images/spotdiff/sd_playroom_a.webp',
    imgB: './assets/images/spotdiff/sd_playroom_b.webp',
    prompt: '幫手喺玩具房搵出 3 個唔同嘅地方啦！',
    diffs: [
      {
        id: 'd1', x: 68, y: 41, r: 9, tag: '物件唔同',
        regionHint: '望吓右邊木枱上面！',
        clueHint: '枱上面擺住唔同嘅生果喎！',
        sentence: '圖一枱上面有個蘋果，圖二變咗條香蕉！',
        jyutping: 'tou4 jat1 toi2 soeng6 min6 jau5 go3 ping4 gwo2, tou4 ji6 bin3 zo2 tiu4 hoeng1 ziu1!'
      },
      {
        id: 'd2', x: 21, y: 28, r: 9, tag: '有／冇',
        regionHint: '望吓左上角書架頂！',
        clueHint: '書架上面有本書唔見咗喎。',
        sentence: '圖一書架上有本故事書，圖二唔見咗！',
        jyutping: 'tou4 jat1 syu1 gaa2 soeng6 jau5 bun2 gu3 si6 syu1, tou4 ji6 m4 gin3 zo2!'
      },
      {
        id: 'd3', x: 72, y: 79, r: 11, tag: '動物唔同',
        regionHint: '望吓右下角圓形地墊上面！',
        clueHint: '地墊上面坐住唔同嘅動物喎！',
        sentence: '圖一地墊上面係兔仔，圖二變咗熊貓！',
        jyutping: 'tou4 jat1 dei6 zin3 soeng6 min6 hai6 tou3 zai2, tou4 ji6 bin3 zo2 hung4 maau1!'
      }
    ]
  },
  {
    id: 'sd_teahouse',
    level: 2,
    title: '香港茶樓飲茶',
    imgA: './assets/images/spotdiff/sd_teahouse_a.webp',
    imgB: './assets/images/spotdiff/sd_teahouse_b.webp',
    prompt: '去茶樓搵吓 4 個唔同嘅地方！放大睇會更清楚呀！',
    diffs: [
      {
        id: 'd1', x: 27, y: 80, r: 11, tag: '動物唔同',
        regionHint: '望吓左邊圓枱隔離！',
        clueHint: '左邊嗰隻去飲茶嘅動物唔同喎。',
        sentence: '圖一左邊枱旁係貓貓，圖二變咗鴨仔！',
        jyutping: 'tou4 jat1 zo2 bin1 toi2 pong4 hai6 maau1 maau1, tou4 ji6 bin3 zo2 aap3 zai2!'
      },
      {
        id: 'd2', x: 66, y: 72, r: 9, tag: '物件唔同',
        regionHint: '望吓右下角張圓枱！',
        clueHint: '枱面上嘅飲品同生果唔一樣！',
        sentence: '圖一枱上面有杯牛奶，圖二變咗個橙！',
        jyutping: 'tou4 jat1 toi2 soeng6 min6 jau5 bui1 ngau4 naai5, tou4 ji6 bin3 zo2 go3 caang2!'
      },
      {
        id: 'd3', x: 88, y: 76, r: 10, tag: '有／冇',
        regionHint: '望吓最右邊張圓枱！',
        clueHint: '圖一右邊有把落雨用品，圖二冇咗。',
        sentence: '圖一右邊枱上有把雨遮，圖二冇雨遮！',
        jyutping: 'tou4 jat1 jau6 bin1 toi2 soeng6 jau5 baa2 jyu5 ze1, tou4 ji6 mou5 jyu5 ze1!'
      },
      {
        id: 'd4', x: 52, y: 58, r: 10, tag: '方向相反',
        regionHint: '望吓中間後面隻熊貓！',
        clueHint: '熊貓舉起手嘅方向唔一樣呀！',
        sentence: '圖一隻熊貓望向右邊舉手，圖二轉咗向另一邊！',
        jyutping: 'tou4 jat1 zek3 hung4 maau1 mong6 hoeng3 jau6 bin1 geoi2 sau2, tou4 ji6 zyun2 zo2!'
      }
    ]
  },
  {
    id: 'sd_beach',
    level: 2,
    title: '陽光沙灘',
    imgA: './assets/images/spotdiff/sd_beach_a.webp',
    imgB: './assets/images/spotdiff/sd_beach_b.webp',
    prompt: '陽光沙灘有 4 個唔同嘅地方，一齊做偵探搵出嚟！',
    diffs: [
      {
        id: 'd1', x: 24, y: 66, r: 11, tag: '動物唔同',
        regionHint: '望吓左邊太陽傘隔離！',
        clueHint: '企喺太陽傘下面隻動物換咗人喎！',
        sentence: '圖一沙灘左邊係馬騮，圖二變咗企鵝！',
        jyutping: 'tou4 jat1 saa1 taan1 zo2 bin1 hai6 maa5 lau1, tou4 ji6 bin3 zo2 kei5 ngo4!'
      },
      {
        id: 'd2', x: 36.2, y: 83, r: 10, tag: '數量唔同',
        regionHint: '望吓條紋沙灘墊上面！',
        clueHint: '數吓沙灘墊上面有幾多粒紅色生果？',
        sentence: '圖一得一粒士多啤梨，圖二有兩粒士多啤梨！',
        jyutping: 'tou4 jat1 dak1 jat1 nap1 si6 do1 be1 lei2, tou4 ji6 jau5 loeng5 nap1 si6 do1 be1 lei2!'
      },
      {
        id: 'd3', x: 72, y: 86, r: 9, tag: '有／冇',
        regionHint: '望吓右下角嘅沙地！',
        clueHint: '圖一右下角有個玩具波，圖二冇咗。',
        sentence: '圖一右邊有個波波，圖二冇波波！',
        jyutping: 'tou4 jat1 jau6 bin1 jau5 go3 bo1 bo1, tou4 ji6 mou5 bo1 bo1!'
      },
      {
        id: 'd4', x: 54, y: 74, r: 9, tag: '物件唔同',
        regionHint: '望吓中間海浪隔離嘅沙灘！',
        clueHint: '中間擺咗唔同嘅沙灘用品喎！',
        sentence: '圖一有杯水，圖二變咗條毛巾！',
        jyutping: 'tou4 jat1 jau5 bui1 seoi2, tou4 ji6 bin3 zo2 tiu4 mou4 gan1!'
      }
    ]
  },
  {
    id: 'sd_kindergarten',
    level: 3,
    title: '彩虹幼稚園',
    imgA: './assets/images/spotdiff/sd_kindergarten_a.webp',
    imgB: './assets/images/spotdiff/sd_kindergarten_b.webp',
    prompt: '挑戰 5 個唔同！彩虹幼稚園門口有邊啲變化呀？',
    diffs: [
      {
        id: 'd1', x: 49, y: 71, r: 11, tag: '動物唔同',
        regionHint: '望吓中間彩虹閘門下面！',
        clueHint: '企喺閘門中間返學嘅動物唔同喎。',
        sentence: '圖一彩虹門下係鴨仔，圖二變咗兔仔！',
        jyutping: 'tou4 jat1 coi2 hung4 mun4 haa6 hai6 aap3 zai2, tou4 ji6 bin3 zo2 tou3 zai2!'
      },
      {
        id: 'd2', x: 84, y: 85, r: 10, tag: '有／冇',
        regionHint: '望吓右下角嘅草地！',
        clueHint: '圖一右邊草地有架玩具車，圖二冇咗。',
        sentence: '圖一右邊草地有架車仔，圖二冇車仔！',
        jyutping: 'tou4 jat1 jau6 bin1 cou2 dei6 jau5 gaa3 ce1 zai2, tou4 ji6 mou5 ce1 zai2!'
      },
      {
        id: 'd3', x: 17, y: 82, r: 10, tag: '顏色唔同',
        regionHint: '望吓左邊圍欄前面！',
        clueHint: '左邊把雨遮嘅顏色唔一樣呀！',
        sentence: '圖一把雨遮顏色唔同，圖二變咗另一種色！',
        jyutping: 'tou4 jat1 baa2 jyu5 ze1 ngaan4 sik1 m4 tung4, tou4 ji6 bin3 zo2 ling6 jat1 zung2 sik1!'
      },
      {
        id: 'd4', x: 33, y: 86, r: 9, tag: '物件唔同',
        regionHint: '望吓左下角石頭路隔離！',
        clueHint: '地下擺住兩本唔同嘅書簿喎。',
        sentence: '圖一係故事書，圖二變咗畫簿！',
        jyutping: 'tou4 jat1 hai6 gu3 si6 syu1, tou4 ji6 bin3 zo2 waak6 bou2!'
      },
      {
        id: 'd5', x: 68.2, y: 86, r: 9, tag: '數量唔同',
        regionHint: '望吓右邊草地同石路中間！',
        clueHint: '數清楚有幾多粒糖果？',
        sentence: '圖一得一粒糖果，圖二有兩粒糖果！',
        jyutping: 'tou4 jat1 dak1 jat1 nap1 tong4 gwo2, tou4 ji6 jau5 loeng5 nap1 tong4 gwo2!'
      }
    ]
  },
  {
    id: 'sd_park',
    level: 3,
    title: '公園滑梯遊樂場',
    imgA: './assets/images/spotdiff/sd_park_a.webp',
    imgB: './assets/images/spotdiff/sd_park_b.webp',
    prompt: '終極挑戰 5 個唔同！放大拖動仔細搵呀！',
    diffs: [
      {
        id: 'd1', x: 27, y: 68, r: 12, tag: '方向相反',
        regionHint: '望吓左邊大草地隻大笨象！',
        clueHint: '大笨象個身同個鼻望緊邊邊呀？',
        sentence: '圖一大笨象望向右邊，圖二轉咗望向左邊！',
        jyutping: 'tou4 jat1 daai6 ban6 zoeng6 mong6 hoeng3 jau6 bin1, tou4 ji6 zyun2 zo2 mong6 hoeng3 zo2 bin1!'
      },
      {
        id: 'd2', x: 48, y: 84, r: 9, tag: '物件唔同',
        regionHint: '望吓中間最下面嘅草地！',
        clueHint: '地下擺咗唔同嘅嘢食喎。',
        sentence: '圖一小路上有個麵包，圖二變咗條紅蘿蔔！',
        jyutping: 'tou4 jat1 siu2 lou6 soeng6 jau5 go3 min6 baau1, tou4 ji6 bin3 zo2 tiu4 hung4 lo4 baak6!'
      },
      {
        id: 'd3', x: 85, y: 80, r: 10, tag: '有／冇',
        regionHint: '望吓右邊滑梯樓梯下面！',
        clueHint: '圖一滑梯隔離有隻毛公仔，圖二冇咗。',
        sentence: '圖一滑梯旁有隻公仔，圖二唔見咗公仔！',
        jyutping: 'tou4 jat1 waat6 tai1 pong4 jau5 zek3 gung1 zai2, tou4 ji6 m4 gin3 zo2 gung1 zai2!'
      },
      {
        id: 'd4', x: 54, y: 63, r: 9, tag: '數量唔同',
        regionHint: '望吓中間偏右嘅草地！',
        clueHint: '數吓嗰度有幾個蘋果？',
        sentence: '圖一得一個蘋果，圖二有兩個蘋果！',
        jyutping: 'tou4 jat1 dak1 jat1 go3 ping4 gwo2, tou4 ji6 jau5 loeng5 go3 ping4 gwo2!'
      },
      {
        id: 'd5', x: 42, y: 50, r: 10, tag: '動物唔同',
        regionHint: '望吓中間較遠嘅小山坡！',
        clueHint: '遠啲草坡上面隻動物唔同喎！',
        sentence: '圖一遠處草坡係狗狗，圖二變咗馬騮！',
        jyutping: 'tou4 jat1 jyun5 cyu3 cou2 bo1 hai6 gau2 gau2, tou4 ji6 bin3 zo2 maa5 lau1!'
      }
    ]
  },
  {
    id: 'sd_kitchen',
    level: 1,
    title: '屋企溫馨廚房',
    imgA: './assets/images/spotdiff/sd_kitchen_a.webp',
    imgB: './assets/images/spotdiff/sd_kitchen_b.webp',
    prompt: '入到屋企廚房，搵出 3 個唔同嘅地方！',
    diffs: [
      {
        id: 'd1', x: 47, y: 68, r: 9, tag: '有／冇',
        regionHint: '望吓中間張木餐枱！',
        clueHint: '圖一餐枱上面有件生日甜品，圖二冇咗。',
        sentence: '圖一餐枱上有個蛋糕，圖二冇蛋糕！',
        jyutping: 'tou4 jat1 caan1 toi2 soeng6 jau5 go3 daan6 gou1, tou4 ji6 mou5 daan6 gou1!'
      },
      {
        id: 'd2', x: 20, y: 82, r: 11, tag: '動物唔同',
        regionHint: '望吓左下角嘅地磚！',
        clueHint: '喺廚房地下等食嘢隻動物唔同喎！',
        sentence: '圖一廚房左下係貓貓，圖二變咗狗狗！',
        jyutping: 'tou4 jat1 cyu4 fong2 zo2 haa6 hai6 maau1 maau1, tou4 ji6 bin3 zo2 gau2 gau2!'
      },
      {
        id: 'd3', x: 22, y: 42, r: 9, tag: '物件唔同',
        regionHint: '望吓左邊洗手盤隔離！',
        clueHint: '洗手盤旁邊擺住唔同嘅生果！',
        sentence: '圖一洗手盤旁有個蘋果，圖二變咗條香蕉！',
        jyutping: 'tou4 jat1 sai2 sau2 pun4 pong4 jau5 go3 ping4 gwo2, tou4 ji6 bin3 zo2 tiu4 hoeng1 ziu1!'
      }
    ]
  },
  {
    id: 'sd_market',
    level: 2,
    title: '香港街市生果檔',
    imgA: './assets/images/spotdiff/sd_market_a.webp',
    imgB: './assets/images/spotdiff/sd_market_b.webp',
    prompt: '去街市買生果！搵出 4 個唔同嘅地方啦！',
    diffs: [
      {
        id: 'd1', x: 44, y: 79, r: 11, tag: '動物唔同',
        regionHint: '望吓街市中間條路！',
        clueHint: '行街買生果嗰隻小動物唔一樣！',
        sentence: '圖一街市中間係兔仔，圖二變咗馬騮！',
        jyutping: 'tou4 jat1 gaai1 si5 zung1 gaan1 hai6 tou3 zai2, tou4 ji6 bin3 zo2 maa5 lau1!'
      },
      {
        id: 'd2', x: 58.2, y: 84, r: 10, tag: '數量唔同',
        regionHint: '望吓地下偏右邊嘅磚路！',
        clueHint: '數吓有幾多個橙碌咗喺地下？',
        sentence: '圖一得一個橙，圖二有兩個橙！',
        jyutping: 'tou4 jat1 dak1 jat1 go3 caang2, tou4 ji6 jau5 loeng5 go3 caang2!'
      },
      {
        id: 'd3', x: 80, y: 74, r: 10, tag: '顏色唔同',
        regionHint: '望吓右邊果欄前面！',
        clueHint: '嗰把雨遮嘅顏色變咗喎！',
        sentence: '圖一右邊把雨遮顏色唔同，圖二變咗第二隻色！',
        jyutping: 'tou4 jat1 baa2 jyu5 ze1 ngaan4 sik1 m4 tung4!'
      },
      {
        id: 'd4', x: 20, y: 84, r: 10, tag: '有／冇',
        regionHint: '望吓左下角生果籃隔離！',
        clueHint: '圖一有架手推買餸車，圖二冇咗。',
        sentence: '圖一左邊有架車仔，圖二冇車仔！',
        jyutping: 'tou4 jat1 zo2 bin1 jau5 gaa3 ce1 zai2, tou4 ji6 mou5 ce1 zai2!'
      }
    ]
  },
  {
    id: 'sd_mtr',
    level: 2,
    title: '香港港鐵車廂',
    imgA: './assets/images/spotdiff/sd_mtr_a.webp',
    imgB: './assets/images/spotdiff/sd_mtr_b.webp',
    prompt: '搭港鐵搵出 4 個唔同！可以用放大鏡細睇呀！',
    diffs: [
      {
        id: 'd1', x: 29, y: 77, r: 11, tag: '動物唔同',
        regionHint: '望吓左邊座位前面！',
        clueHint: '左邊企喺車廂入面嗰隻動物唔同喎。',
        sentence: '圖一港鐵左邊係鴨仔，圖二變咗企鵝！',
        jyutping: 'tou4 jat1 gong2 tit3 zo2 bin1 hai6 aap3 zai2, tou4 ji6 bin3 zo2 kei5 ngo4!'
      },
      {
        id: 'd2', x: 76, y: 66, r: 9, tag: '物件唔同',
        regionHint: '望吓右邊銀色長凳！',
        clueHint: '凳上面放住唔同嘅書簿喎！',
        sentence: '圖一凳上有本故事書，圖二變咗本畫簿！',
        jyutping: 'tou4 jat1 dang3 soeng6 jau5 bun2 gu3 si6 syu1, tou4 ji6 bin3 zo2 bun2 waak6 bou2!'
      },
      {
        id: 'd3', x: 60, y: 75, r: 11, tag: '方向相反',
        regionHint: '望吓中間扶手柱隔離隻熊貓！',
        clueHint: '熊貓舉起手嘅方向唔一樣呀！',
        sentence: '圖一隻熊貓望向右邊舉手，圖二轉咗向另一邊！',
        jyutping: 'tou4 jat1 zek3 hung4 maau1 mong6 hoeng3 jau6 bin1 geoi2 sau2!'
      },
      {
        id: 'd4', x: 44, y: 86, r: 9, tag: '有／冇',
        regionHint: '望吓車廂中間最下面地板！',
        clueHint: '圖一有杯牛奶擺喺地下，圖二冇咗。',
        sentence: '圖一地下有杯牛奶，圖二冇牛奶！',
        jyutping: 'tou4 jat1 dei6 haa2 jau5 bui1 ngau4 naai5, tou4 ji6 mou5 ngau4 naai5!'
      }
    ]
  },
  {
    id: 'sd_clinic',
    level: 3,
    title: '兒科小診所',
    imgA: './assets/images/spotdiff/sd_clinic_a.webp',
    imgB: './assets/images/spotdiff/sd_clinic_b.webp',
    prompt: '終極挑戰 5 個唔同！睇清楚診所每個角落！',
    diffs: [
      {
        id: 'd1', x: 22, y: 81, r: 11, tag: '動物唔同',
        regionHint: '望吓左邊長頸鹿高度尺隔離！',
        clueHint: '左下角排隊睇醫生隻動物換咗人！',
        sentence: '圖一左邊係狗狗，圖二變咗貓貓！',
        jyutping: 'tou4 jat1 zo2 bin1 hai6 gau2 gau2, tou4 ji6 bin3 zo2 maau1 maau1!'
      },
      {
        id: 'd2', x: 39, y: 44, r: 9, tag: '有／冇',
        regionHint: '望吓左後方檢查床上面！',
        clueHint: '圖一檢查床上有隻陪診毛公仔，圖二冇咗。',
        sentence: '圖一床上有隻熊公仔，圖二唔見咗！',
        jyutping: 'tou4 jat1 cong4 soeng6 jau5 zek3 hung4 gung1 zai2, tou4 ji6 m4 gin3 zo2!'
      },
      {
        id: 'd3', x: 53.1, y: 84, r: 9, tag: '數量唔同',
        regionHint: '望吓中間下面嘅地板！',
        clueHint: '數吓有幾多粒獎勵糖果？',
        sentence: '圖一得一粒糖果，圖二有兩粒糖果！',
        jyutping: 'tou4 jat1 dak1 jat1 nap1 tong4 gwo2, tou4 ji6 jau5 loeng5 nap1 tong4 gwo2!'
      },
      {
        id: 'd4', x: 81, y: 83, r: 9, tag: '顏色唔同',
        regionHint: '望吓右下角玩具籃前面！',
        clueHint: '右下角個玩具波變咗顏色！',
        sentence: '圖一右下個波波顏色唔同，圖二變咗藍綠色！',
        jyutping: 'tou4 jat1 go3 bo1 bo1 ngaan4 sik1 m4 tung4!'
      },
      {
        id: 'd5', x: 64, y: 71, r: 12, tag: '方向相反',
        regionHint: '望吓右邊隻大笨象！',
        clueHint: '大笨象個身望向邊一邊呀？',
        sentence: '圖一大笨象望向右邊，圖二轉咗望向左邊！',
        jyutping: 'tou4 jat1 daai6 ban6 zoeng6 mong6 hoeng3 jau6 bin1, tou4 ji6 zyun2 zo2!'
      }
    ]
  }
];
