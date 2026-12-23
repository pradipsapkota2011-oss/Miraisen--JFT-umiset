// questions.js
const questions = [

{
  id: 1,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q1.png",
  options: ["うみ", "そら", "こうえん"],
  answer: 0,
  marks: 4
},
{
  id: 2,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q2.png",
  options: ["かけます", "つけます", "あげます"],
  answer: 1,
  marks: 3
},
{
  id: 3,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q3.png",
  options: ["スマホ", "カメラ", "コラジオ"],
  answer: 1,
  marks: 3
},
{
  id: 4,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q4.png",
  options: ["やさい", "にく", "くだもの"],
  answer: 2,
  marks: 3
},
{
  id: 5,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q5.png",
  options: ["やすみます", "つかれます", "はしります"],
  answer: 1,
  marks: 3
},
{
  id: 6,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q6.png",
  options: ["くろい", "くらい", "からい"],
  answer: 1,
  marks: 3
},
{
  id: 7,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q7.png",
  options: ["はり", "みち", "はし"],
  answer: 2,
  marks: 3
},
{
  id: 8,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q8.png",
  options: ["こわします", "われます", "こわれます"],
  answer:2,
  marks: 3
},
{
  id: 9,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "(                 )ででんしゃに乗ります。",
  options: ["町", "駅", "公園"],
  answer: 1,
  marks: 4
},
{
  id:10,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "このテーブルの上に（   　　　）ものをおかないでください。",
  options: ["おもい", "あまい", "かるい"],
  answer: 0,
  marks: 4
},
{
  id: 11,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  subtitle: "Choose the correct one.",
  question: "あまいのは（   　　　）なのでこのチョコレートはいらないです。",
  options: ["すき", "おいしい", "にがて"],
  answer: 2,
  marks: 4
},
{
  id: 12,
  section: "Grammar",
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "タクシー乗り場は<span style='text-decoration:underline;'>東口</span>にあります。",
  options: ["ひがしくち", "ひかしぐち", "ひがしぐち"],
  answer: 2,
  marks: 4
},
{
  id: 13,
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "きょねんから日本で<span style='text-decoration:underline;'>働いて</span>います。",
  options: ["ばからいて", "はたらいて", "はたらいで"],
  answer: 1,
  marks: 4
},
{
  id: 14,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "ふたりで<span style='text-decoration:underline;'>幸せな</span>かていをつくってください。",
  options: ["しあわせ", "しあわせな", "あわせな"],
  answer: 1,
  marks: 4
},
{
  id: 15,
section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  subtitle: "Choose the correct one.",
  question: "トマトは１つ　８０（　　）です。",
    options: ["円", "百", "千"],
  answer: 0,
  marks:4
},
{
  id: 16,
section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  subtitle: "Choose the correct one.",
  question: "おおあめがふったらしあいが<span style='text-decoration:underline;'>中止</span>になります。",
  options: ["ていし", "ちゅうしゃ", "ちゅうし"],
  answer: 2,
  marks:4
},
{
  id: 17,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",

  dialog: `A: これわたしが作ったかれです。どうぞ！<br>
B: ほんどうですか。カレーは私の...........食べ物ですよ。<br>
A: そうですか。どうぞ食べてください。`,

 sideImage: "1.png",
  options: [
    "すき",
    "すきな",
    "すきだ",
    "すきです"
  ],
  answer: 1,
  marks: 5
},
{
  id: 18,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",

  dialog: `A: もうすぐたんじょうびですね。なにがほしいですか?<br>
B: えーと、わたしはぼうしが...........です。<br>
A: ぼうしですね。プレゼントします。`,

sideImage: "2.png",

  options: [
    "ほしい",
    "ほしくない", 
    "ほしかった",
    "ほしいだ"
  ],

  answer: 0,
  marks: 5
},
{
  id: 19,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `A: 新しいじてんしゃ、どうですか。<br>
B: かるくて...........です。<br>
A: いいね！わたしも同じようなじてんしゃかいたいですね。<br>
B: こんどいっしょにお店見に行こう。`,

  options: [
    "のりにくい",
    "のりやすい",
    "のれる",
    "のる"
  ],
  answer: 1,
  marks: 5
},
{
  id: 20,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: よくネットショッピングをしますか?<br>
B: ときどきします。先週スーツケースをかったばっかりです。<br>
A: そうですか。...........どのぐらいかかりますか。<br>
B: 二日しかかかりませんでした`,
sideImage: "4.png",

  options: [
    "届くまで",
    "届くと",
    "届けたら",
    "届け"
  ],
  answer: 0,
  marks: 5
},
{
  id: 21,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: ...........。ことしもよろしく！<br>
B: ことしもよろしく！`,
  options: [
    "こちらこそよろしく",
    "おたんじょうびおめでとう",
    "あけましておめでとうございます",
    "ありがとうございます"
  ],
  answer: 2,
  marks: 5
},
{
  id: 22,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: あのう、...........。<br>
B: どうぞ！`,

sideImage: "6.png",
  options: [
    "いいですか",
    "けっこうです",
    "よかったです"
  ],
  answer: 0,
  marks: 5
},
{
  id: 23,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: このチョコレートお酒入ってますか。<br>
B: いいえ、お酒は入っていないです。<br>
A: そうですか。じゃ...........。`,

sideImage: "7.png",

  options: [
    "それがいい",
    "それをいい",
    "それにします"
  ],
  answer: 2,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: お正月にどこへ行きましたか?<br>
B: ほっかいどうへ行ってきました。<br>とってもたのしかったです。あなたはどこか行きましたか？<br>
A: 私はお正月...........いえにいました。<br>お正月は忙しくていえですごしました。<br>`,
  options: [
    "きっと",
    "ずっと",
    "やっと"
  ],
  answer: 1,
  marks: 5
},
{
  id: 25,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A：日本語の勉強はどうですか。<br>
B：………………、かんじの勉強はすこしむずかしいです。<br>
A：私もかんじがにがてです。<br>書くのも読むのもあまりすきじゃありません。<br>
B：そうですね。たいへんですね。`,

sideImage: "10.png",
  options: [
    "たのしいけど",
    "たのしいです",
    "たのしいとき"
  ],
  answer: 0,
  marks: 5
},
{
  id: 26,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: 明日のよるなにかしていますか。コンサート見にいこうとおもっていますが。<br>
B: あしたですか。とくになにもありません。いきましょう！<br>
A: じゃ、あしたのよる7時にいきましょう。<br>
B: わかりました、………………。`,
  options: [
    "けっこうです",
    "たのしみです",
    "行ってください"
  ],
  answer: 1,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: この人の絵がいいですね?<br>
B: そうですか。とくにふじさんの絵が………………。<br>
A: そうですね。私もそう思います。`,
  options: [
    "すばらしいとおもいます",
    "すばらしいそうです",
    "すばらしくないです"
  ],
  answer: 0,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A:  こんど、ともだちとおきなわに行ってみたいんですが、いつ行ったらいいですか？<br>
B：なつはいいですが、すごく暑いです。<br>
A：9月はどうですか?<br>
B：9月は..............行かないほうがいいと思いますよ。たいふうのシーズンなので。<br>
A：たいへんですね。`,
  options: [
    "よかったら",
    "できたら",
    "できれば",
    "よろしければ"
  ],
  answer: 2,
  marks: 5
},
{
  id: 25,
  nepaliPrompt: "फोनमा दुई जनाको कुराकानी सुन्नुहोस्।<br>पुरुष अहिले कहाँ छन्?",
  section: "Listening",
  question: `You will hear two people talking on the phone.<br>
Where is the man now?`,
  audio: "Q1.mp3",
  options: [
    { image: "L11.png" },
    { image: "L12.png" },
    { image: "L13.png" }
  ],
  answer: 1,
  marks: 5
},
{
  id: 26,
  nepaliPrompt: "खाना तयार गर्ने बारे दुई जनाको कुराकानी सुन्नुहोस्।<br>महिलाले सबैभन्दा पहिले के गर्छिन्?",
  section: "Listening",
  question: `You will hear two people talking about preparing a meal.<br>
What will the man do first?`,
  audio: "Q2.mp3",
  options: [
    { image: "L21.png" },
    { image: "L22.png" },
    { image: "L23.png" }
  ],
  answer: 2,
  marks: 5
},
{
  id: 27,
  nepaliPrompt: "औषधि किन्ने बारे दुई जनाको कुराकानी सुन्नुहोस्।<br>ठूलो बट्टाको औषधिको मूल्य कति हो?",
  section: "Listening",
  question: `You will hear two people talking about buying medicine.<br>
How much does the large box of medicine cost?`,
  audio: "Q3.mp3",
    options: ["500", "1000", "1500"],
  answer: 2,
  marks: 5
},
{
  id: 28,
  nepaliPrompt: "औषधि खाने तरिकाबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>औषधि कसरी खानुपर्छ?",
  section: "Listening",
  question: `You will hear two people talking about how to take medicine.<br>
How should the medicine be taken?`,
  audio: "Q4.mp3",
  options: [
    { image: "L41.png" },
    { image: "L42.png" },
    { image: "L43.png" }
  ],
  answer: 2,
  marks: 5
},
{
  id: 29,
  nepaliPrompt: "बसोबास गर्ने ठाउँबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>पुरुष कहाँ बस्छन्?",
  section: "Listening",
  question: `You will hear two people talking about where they live.<br>
Where does the man live?`,
  audio: "Q5.mp3",
  options: [
    { image: "L51.png" },
    { image: "L52.png" },
    { image: "L53.png" }
  ],

  answer: 1,
  marks: 5
},
{
  id: 30,
  nepaliPrompt: "सहरको अन्तर्राष्ट्रिय आदानप्रदान केन्द्रमा विदेशीहरूका लागि उपलब्ध सेवाबारे सूचना सुन्नुहोस्।<br>कुन सेवाका लागि पैसा तिर्नुपर्छ?",
  section: "Listening",
  question: `You will hear an announcement about services for foreigners at a city's international exchange center.<br>
Which service costs money?`,
  audio: "Q6.mp3",
  options: [
    { image: "L61.png" },
    { image: "L62.png" },
    { image: "L63.png" }
  ],
  answer: 1,
  marks: 5
},
{
  type: "double",
  id: "31",
  nepaliPrompt: "पेय पदार्थबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>(a)पुरुषले के लिएर आउँछन्?<br>(b)पुरुषले कति वटा लिएर आउँछन्",
  section: "Listening",
  question: `You will hear two people talking about drinks.<br>
(a) What will the man bring?<br>
(b) How many will the man bring?`,
  audio: "Q7.mp3",
  parts: [
    {
      title: "(a)",
      options:  [
    { image: "L71.png" },
    { image: "L72.png" },
    { image: "L73.png" }
  ],

      answer: 0,
      marks: 6
    },
    {
      title: "(b)",
      options: ["3", "6", "8"],
      answer: 0,
      marks: 5
    }
  ]
},
{
  type: "double",
  id: "32-33",
  nepaliPrompt: "फूलदानीबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>(a)यो फूलदानी कहिले बनाइएको थियो?<br>(b) फूलदानी केका लागि बनाइएको थियो?",
  section: "Listening",
  question: `You will hear an announcement about a summer festival.<br>
(a) You will hear two people talking about a vase?<br>
(b) What was the vase originally made for?`,
  audio: "Q8.mp3",
  parts: [
    {
      title: "(a)",
      options: ["15世紀", "16世紀", "17世紀"],
      answer: 1,
      marks: 6
    },
    {
      title: "(b)",
      options: [
        { image: "L81.png" },
        { image: "L82.png" },
        { image: "L83.png" }
      ],
      answer: 0,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "34-35",
  nepaliPrompt: "कार्यालयका सामान कहाँ राखिएका छन् भन्ने दुई सहकर्मीको कुराकानी सुन्नुहोस्।<br>(a) कैंची र बलपेन कहाँ छन्?<br>(b) कार्यालयका सामान सकिएमा ती पुरुषले के गर्नुपर्छ?",
  section: "Listening",
  question: `You will hear two coworkers talking about where office supplies are kept.<br>
(a) Where are the scissors and ballpoint pens?<br>
(b) What should the man do when the office supplies run out?`,
  audio: "Q9.mp3",
  parts: [
    {
      title: "(a)",
      options: [
        { image: "L91.png" },
        { image: "L92.png" },
        { image: "L93.png" }
      ],
      answer: 1,
      marks: 6
    },
    {
      title: "(b)",
      options: [
        { image: "L911.png" },
        { image: "L921.png" },
        { image: "L931.png" }
      ],
      answer: 1,
      marks: 6
    }
  ]
},{
  type: "double",
  id: "36-37",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ1.png",
  parts: [
    {
      title: "(a) こんばん何がありますか？",
      options: [
        "パーティー",
        "コンサート",
        "たいかい"
      ],
      answer: 0,
      marks: 6
    },
    {
      title: "(b)今日は何がありますか?",
      options: [
        { image: "R21.png" },
        { image: "R22.png" },
        { image: "R23.png" }
      ],
      answer: 1,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "38-39",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ2.png",
  parts: [
    {
      title: "(a) かいぎはどこでしますか？",
      options: [
     　  "じむしょう",
         "かいぎしつ１",
         "かいぎしつ２"
      ],
      answer: 2,
      marks: 7
    },
    {
      title: "(ｂ) かいぎはいつありますか？",
      options: [
　　　　 "15日",
        "21日",
        "22日"　
       ],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "40-41",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ3.png",
  parts: [
    {
      title: "(a)　おにく、はいっているりょうりはどれですか？",
      options: [
        "ロースカツランチ",
        "さんま焼きランチ",
        "あさりの酒むし"
      ],
      answer: 0,
      marks: 7
    },
    {
      title: "(b)ランチセットをちゅうもんしたらなんのサービスがありますか？",
      options: [
        "サービスクーポン",
        "デザート",
        "食後ドリンク"
      ],
      answer: 2,
      marks: 7
    }
  ]
},
{
  type: "double",
  id: "42-43",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ4.png",
  parts: [
    {
      title: "(a)大人のりょうきんはいくらですか？",
      options: [
        "1300円",
        "1500円",
        "1800円"
      ],
      answer: 2,
      marks: 7
    },
    {
      title: "(b)いつがいちばんやすいですか?",
      options: [
        "ハッピー1日",
        "ハッピー月曜日",
        "毎日20時から"
      ],
      answer: 0,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "44-45",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ5.png",
  parts: [
    {
      title: "(a)この本はだれにおすすめですか？",
      options: [
        "じかんあるひとに",
        "日本のぶんかしりたい人に",
        "しゃしんをみたい人"
      ],
      answer: 1,
      marks: 6
    },
    {
      title: "(b)この本のいいところはなんですか？",
      options: [
        "じしょいらない",
        "たくさんかんじある",
        "日本人がよめる"
      ],
      answer: 0,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "46-47",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ6.png",
  parts: [
    {
      title: "(a)おんがくのばんぐみは何時からですか？",
      options: [
        "20時",
        "21時",
        "21時45分"
      ],
      answer: 1,
      marks: 6
    },
    {
      title: "(b)りょうりのばんぐみはどのテレビででますか?",
      options: [
        "大山テレビ",
        "さくらテレビ",
        "ふじテレビ"
      ],
      answer: 1,
      marks: 6
    }
  ]
}
]
