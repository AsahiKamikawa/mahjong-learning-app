import { MahjongQuestion } from '../types/mahjong';

export const mahjongQuestions: MahjongQuestion[] = [
  {
    id: 1,
    question: "門前でテンパイ時に1000点を支払って宣言する役は？",
    options: ["立直", "ダブル立直", "一発", "門前清自摸和"],
    correctAnswer: 0,
    explanation: "立直（リーチ）は門前でテンパイ時に1000点を支払って宣言する1翻役です。",
    hanValue: "1翻"
  },
  {
    id: 2,
    question: "数牌の2～8のみで構成された役は？",
    options: ["混老頭", "断么九", "清老頭", "混全帯么九"],
    correctAnswer: 1,
    explanation: "断么九（タンヤオ）は数牌の2～8のみで構成された1翻役です。",
    hanValue: "1翻"
  },
  {
    id: 3,
    question: "門前で、雀頭以外の4面子が全て順子で、待ちが両面待ちの役は？",
    options: ["一盃口", "平和", "三色同順", "一気通貫"],
    correctAnswer: 1,
    explanation: "平和（ピンフ）は門前で、雀頭以外の4面子が全て順子で構成され、待ちが両面待ちの1翻役です。",
    hanValue: "1翻"
  },
  {
    id: 4,
    question: "門前で同じ順子が2組ある役は？",
    options: ["二盃口", "一盃口", "平和", "三色同順"],
    correctAnswer: 1,
    explanation: "一盃口（イーペーコー）は門前で同じ順子が2組ある1翻役です。",
    hanValue: "1翻"
  },
  {
    id: 5,
    question: "3種類の数牌で同じ数字の順子が揃った役は？",
    options: ["三色同刻", "三色同順", "一気通貫", "混一色"],
    correctAnswer: 1,
    explanation: "三色同順（サンショクドウジュン）は萬子・筒子・索子で同じ数字の順子が揃った2翻役（鳴くと1翻）です。",
    hanValue: "2翻（鳴き1翻）"
  },
  {
    id: 6,
    question: "一種類の数牌で123・456・789を揃えた役は？",
    options: ["三色同順", "一気通貫", "清一色", "混一色"],
    correctAnswer: 1,
    explanation: "一気通貫（イッキツウカン）は一種類の数牌で123・456・789を揃えた2翻役（鳴くと1翻）です。",
    hanValue: "2翻（鳴き1翻）"
  },
  {
    id: 7,
    question: "全ての面子が刻子または槓子の役は？",
    options: ["三暗刻", "対々和", "三槓子", "四暗刻"],
    correctAnswer: 1,
    explanation: "対々和（トイトイ）は全ての面子が刻子または槓子の2翻役です。",
    hanValue: "2翻"
  },
  {
    id: 8,
    question: "3つの暗刻がある役は？",
    options: ["対々和", "三暗刻", "四暗刻", "三色同刻"],
    correctAnswer: 1,
    explanation: "三暗刻（サンアンコウ）は3つの暗刻がある2翻役です。",
    hanValue: "2翻"
  },
  {
    id: 9,
    question: "3つの槓子がある役は？",
    options: ["三暗刻", "四槓子", "三槓子", "対々和"],
    correctAnswer: 2,
    explanation: "三槓子（サンカンツ）は3つの槓子がある2翻役です。",
    hanValue: "2翻"
  },
  {
    id: 10,
    question: "字牌と老頭牌（1・9）のみで構成された役は？",
    options: ["混全帯么九", "純全帯么九", "混老頭", "清老頭"],
    correctAnswer: 2,
    explanation: "混老頭（ホンロウトウ）は字牌と老頭牌のみで構成された2翻役です。",
    hanValue: "2翻"
  },
  {
    id: 11,
    question: "小三元を構成するために必要な三元牌の刻子または槓子の数は？",
    options: ["1つ", "2つ", "3つ", "4つ"],
    correctAnswer: 1,
    explanation: "小三元（ショウサンゲン）は三元牌のうち2つを刻子または槓子、残り1つを雀頭にした2翻役です。",
    hanValue: "2翻"
  },
  {
    id: 12,
    question: "門前で同じ順子が2組×2セットある役は？",
    options: ["一盃口", "二盃口", "平和", "清一色"],
    correctAnswer: 1,
    explanation: "二盃口（リャンペーコー）は門前で同じ順子が2組×2セット（計4面子）ある3翻役です。",
    hanValue: "3翻"
  },
  {
    id: 13,
    question: "全ての面子と雀頭に么九牌が含まれている役は？",
    options: ["混全帯么九", "純全帯么九", "混老頭", "清老頭"],
    correctAnswer: 1,
    explanation: "純全帯么九（ジュンチャン）は全ての面子と雀頭に老頭牌（1・9）が含まれている3翻役（鳴くと2翻）です。",
    hanValue: "3翻（鳴き2翻）"
  },
  {
    id: 14,
    question: "字牌と一種類の数牌のみで構成された役は？",
    options: ["清一色", "混一色", "混老頭", "字一色"],
    correctAnswer: 1,
    explanation: "混一色（ホンイーソー）は字牌と一種類の数牌のみで構成された3翻役（鳴くと2翻）です。",
    hanValue: "3翻（鳴き2翻）"
  },
  {
    id: 15,
    question: "一種類の数牌のみで構成された役は？",
    options: ["混一色", "清一色", "緑一色", "九蓮宝燈"],
    correctAnswer: 1,
    explanation: "清一色（チンイーソー）は一種類の数牌のみで構成された6翻役（鳴くと5翻）です。",
    hanValue: "6翻（鳴き5翻）"
  },
  {
    id: 16,
    question: "配牌時の第一ツモでテンパイして立直を宣言した役は？",
    options: ["立直", "ダブル立直", "天和", "地和"],
    correctAnswer: 1,
    explanation: "ダブル立直（ダブルリーチ）は配牌時の第一ツモでテンパイして立直を宣言した2翻役です。",
    hanValue: "2翻"
  },
  {
    id: 17,
    question: "門前で4つの暗刻を揃えた役満は？",
    options: ["三暗刻", "対々和", "四暗刻", "大三元"],
    correctAnswer: 2,
    explanation: "四暗刻（スーアンコウ）は門前で4つの暗刻を揃えた役満です。",
    hanValue: "役満"
  },
  {
    id: 18,
    question: "三元牌（白・發・中）全てを刻子または槓子にした役満は？",
    options: ["小三元", "大三元", "字一色", "大四喜"],
    correctAnswer: 1,
    explanation: "大三元（ダイサンゲン）は三元牌全てを刻子または槓子にした役満です。",
    hanValue: "役満"
  },
  {
    id: 19,
    question: "四風牌のうち3種類を刻子または槓子、残り1種類を雀頭にした役満は？",
    options: ["大四喜", "小四喜", "字一色", "大三元"],
    correctAnswer: 1,
    explanation: "小四喜（ショウスーシー）は四風牌のうち3種類を刻子または槓子、残り1種類を雀頭にした役満です。",
    hanValue: "役満"
  },
  {
    id: 20,
    question: "字牌のみで構成された役満は？",
    options: ["混老頭", "清老頭", "字一色", "緑一色"],
    correctAnswer: 2,
    explanation: "字一色（ツーイーソー）は字牌のみで構成された役満です。",
    hanValue: "役満"
  },
  {
    id: 21,
    question: "老頭牌（1・9）のみで構成された役満は？",
    options: ["混老頭", "清老頭", "字一色", "国士無双"],
    correctAnswer: 1,
    explanation: "清老頭（チンロウトウ）は老頭牌（1・9）のみで構成された役満です。",
    hanValue: "役満"
  },
  {
    id: 22,
    question: "索子の23468と發のみで構成された役満は？",
    options: ["清一色", "緑一色", "字一色", "九蓮宝燈"],
    correctAnswer: 1,
    explanation: "緑一色（リューイーソー）は索子の23468と發のみで構成された役満です。",
    hanValue: "役満"
  },
  {
    id: 23,
    question: "13種類の么九牌を1枚ずつと、そのうち1種類を2枚揃えた役満は？",
    options: ["清老頭", "字一色", "国士無双", "九蓮宝燈"],
    correctAnswer: 2,
    explanation: "国士無双（コクシムソウ）は13種類の么九牌を1枚ずつと、そのうち1種類を2枚揃えた役満です。",
    hanValue: "役満"
  },
  {
    id: 24,
    question: "門前の清一色で1112345678999の形でテンパイした役満は？",
    options: ["清一色", "九蓮宝燈", "緑一色", "四暗刻"],
    correctAnswer: 1,
    explanation: "九蓮宝燈（チューレンポウトウ）は門前の清一色で1112345678999の形でテンパイした役満です。",
    hanValue: "役満"
  },
  {
    id: 25,
    question: "親が配牌であがった役満は？",
    options: ["地和", "天和", "人和", "四暗刻"],
    correctAnswer: 1,
    explanation: "天和（テンホウ）は親が配牌であがった役満です。",
    hanValue: "役満"
  },
  {
    id: 26,
    question: "子が第一ツモであがった役満は？",
    options: ["天和", "地和", "人和", "ダブル立直"],
    correctAnswer: 1,
    explanation: "地和（チーホウ）は子が第一ツモであがった役満です。",
    hanValue: "役満"
  },
  {
    id: 27,
    question: "4つの槓子を作った役満は？",
    options: ["三槓子", "四暗刻", "四槓子", "大三元"],
    correctAnswer: 2,
    explanation: "四槓子（スーカンツ）は4つの槓子を作った役満です。",
    hanValue: "役満"
  },
  {
    id: 28,
    question: "四風牌全てを刻子または槓子にした役満は？",
    options: ["小四喜", "大四喜", "字一色", "大三元"],
    correctAnswer: 1,
    explanation: "大四喜（ダイスーシー）は四風牌全てを刻子または槓子にした役満です。",
    hanValue: "役満"
  },
  {
    id: 29,
    question: "全ての面子と雀頭に字牌または老頭牌が含まれている役は？",
    options: ["混老頭", "混全帯么九", "純全帯么九", "清老頭"],
    correctAnswer: 1,
    explanation: "混全帯么九（チャンタ）は全ての面子と雀頭に字牌または老頭牌が含まれている2翻役（鳴くと1翻）です。",
    hanValue: "2翻（鳴き1翻）"
  },
  {
    id: 30,
    question: "3種類の字牌で同じ刻子または槓子を揃えた役は？",
    options: ["三色同順", "三色同刻", "小三元", "対々和"],
    correctAnswer: 1,
    explanation: "三色同刻（サンショクドウコウ）は3種類の数牌で同じ数字の刻子または槓子を揃えた2翻役です。",
    hanValue: "2翻"
  }
];
