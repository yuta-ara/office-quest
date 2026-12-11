// Original hand-authored lessons: goals, constraints, examples and correction before the generated practice puzzle.
import {sceneArt} from './scene.mjs';
import {drawLessonDiagram} from './tutorial-diagram.mjs';
export const lessons=[
 {
  "goal": "全員のハンコを集め、最短日数で社長へ",
  "steps": [
   {
    "title": "まず承認者の席へ",
    "story": "線の数字は移動日数。自席Aから承認者Bへ1日、社長Dへ2日。まだ承認はありません。",
    "choices": [
     {
      "label": "Bへ移動",
      "detail": "1日・承認者",
      "art": "person"
     },
     {
      "label": "Dへ直行",
      "detail": "2日・社長",
      "art": "person"
     }
    ],
    "correct": 0,
    "why": [
     "条件を満たした承認者の席で、自動的にハンコを獲得します。",
     "社長へは必要な承認を集めてから。先にBへ行きましょう。"
    ]
   },
   {
    "title": "承認の条件を読む",
    "story": "Bは承認済み。CはBの承認が必要で、偶数日だけ承認します。今日はCの席で1日目。",
    "choices": [
     {
      "label": "1日待機",
      "detail": "2日目になる",
      "art": "calendar"
     },
     {
      "label": "すぐ社長へ",
      "detail": "Cの承認なし",
      "art": "stamp"
     }
    ],
    "correct": 0,
    "why": [
     "待機でも承認条件は再判定されます。偶数日になりCのハンコがもらえます。",
     "Cが未承認です。曜日条件が合うまで待ちましょう。"
    ]
   },
   {
    "title": "取消と期限に注意",
    "story": "別の承認者は新規承認時にBのハンコを取り消すことがあります。期限6日、今4日、Bは未承認です。",
    "choices": [
     {
      "label": "Bを再訪→社長",
      "detail": "合計2日",
      "art": "route"
     },
     {
      "label": "社長に直行",
      "detail": "1日・Bなし",
      "art": "stamp"
     }
    ],
    "correct": 0,
    "why": [
     "取消済みのハンコを取り直せば全承認です。6日以内の最短を探します。",
     "日数が短くても全承認がなければクリアできません。"
    ]
   }
  ]
 },
 {
  "goal": "全員を配属し、部署の数を最小に",
  "steps": [
   {
    "title": "社員を部署に置く",
    "story": "AとBは不仲。Aは第1部署にいます。Bをどちらの部署に置きますか？",
    "choices": [
     {
      "label": "第1部署",
      "detail": "Aがいる",
      "art": "room"
     },
     {
      "label": "第2部署",
      "detail": "空室",
      "art": "room"
     }
    ],
    "correct": 1,
    "why": [
     "不仲な社員を同じ部署に置くことはできません。",
     "社員をタップし、配置可能な部署へタップまたはドラッグします。"
    ]
   },
   {
    "title": "定員も守る",
    "story": "部署の定員は2人。第1部署にはA・Cがいます。残るDは全員と仲良しです。",
    "choices": [
     {
      "label": "第1部署",
      "detail": "2 / 2人",
      "art": "room"
     },
     {
      "label": "第2部署",
      "detail": "0 / 2人",
      "art": "room"
     }
    ],
    "correct": 1,
    "why": [
     "仲良しでも定員を超えられません。",
     "空きのある部署に配置します。"
    ]
   },
   {
    "title": "部署を節約する",
    "story": "全員4人、定員2人。不仲の組を分けられる配置が2通りあります。",
    "choices": [
     {
      "label": "2部署",
      "detail": "2人＋2人",
      "art": "team"
     },
     {
      "label": "4部署",
      "detail": "1人ずつ",
      "art": "team"
     }
    ],
    "correct": 0,
    "why": [
     "制約を守りつつ使う部署数を最小に。配置済みの社員は移動・解除できます。",
     "条件を満たしても、もっと少ない部署を使えるなら最適解ではありません。"
    ]
   }
  ]
 },
 {
  "goal": "全日2人を配置し、勤務費を最小に",
  "steps": [
   {
    "title": "勤務枠を埋める",
    "story": "1日目の第1枠にはA。第2枠を埋めます。Bは休み、Cは出勤可能でAと相性も問題なし。",
    "choices": [
     {
      "label": "社員A",
      "detail": "同じ日に重複",
      "art": "person"
     },
     {
      "label": "社員B",
      "detail": "休み",
      "art": "person"
     },
     {
      "label": "社員C",
      "detail": "出勤可能",
      "art": "person"
     }
    ],
    "correct": 2,
    "why": [
     "同じ社員を1日に2回配置できません。",
     "休みの社員は配置不可です。",
     "社員を選び、勤務枠へ配置します。"
    ]
   },
   {
    "title": "連勤と不仲を守る",
    "story": "連勤上限2日。Aは直前2日勤務、BとCは不仲。今日はBが第1枠にいます。",
    "choices": [
     {
      "label": "A",
      "detail": "3連勤になる",
      "art": "person"
     },
     {
      "label": "C",
      "detail": "Bと不仲",
      "art": "person"
     },
     {
      "label": "D",
      "detail": "休養済・出勤可",
      "art": "person"
     }
    ],
    "correct": 2,
    "why": [
     "連勤上限を超えています。",
     "同日に不仲な組は置けません。",
     "連勤、休み、同日の相性を守った配置です。"
    ]
   },
   {
    "title": "勤務費を比べる",
    "story": "どちらも全枠を正しく埋めています。日ごとの勤務費の合計で評価します。",
    "choices": [
     {
      "label": "勤務表A",
      "detail": "合計18",
      "art": "calendar"
     },
     {
      "label": "勤務表B",
      "detail": "合計14",
      "art": "calendar"
     }
    ],
    "correct": 1,
    "why": [
     "より安い勤務表を探しましょう。",
     "勤務費を最小化するとクリア。空き枠があると無効です。"
    ]
   }
  ]
 },
 {
  "goal": "予算内で成果点を最大に",
  "steps": [
   {
    "title": "予算内の備品を買う",
    "story": "残り予算10万円。備品を押すとかごに入ります。",
    "choices": [
     {
      "label": "PC",
      "detail": "12万円・成果20",
      "art": "computer"
     },
     {
      "label": "プリンタ",
      "detail": "6万円・成果9",
      "art": "printer"
     }
    ],
    "correct": 1,
    "why": [
     "予算を超えると無効です。",
     "費用は残り予算から引かれ、成果点が加算されます。"
    ]
   },
   {
    "title": "同時購入の相性",
    "story": "AとBは同時購入NG。AとCの組み合わせは追加成果+5。Aはかごに入っています。",
    "choices": [
     {
      "label": "備品B",
      "detail": "Aと排他",
      "art": "phone"
     },
     {
      "label": "備品C",
      "detail": "Aと相乗効果+5",
      "art": "server"
     }
    ],
    "correct": 1,
    "why": [
     "排他の組は買えません。",
     "組み合わせでボーナスがつきます。かごをタップして取り消せます。"
    ]
   },
   {
    "title": "費用より成果を優先",
    "story": "予算10万円。どちらも購入可能です。費用を最小にするゲームではありません。",
    "choices": [
     {
      "label": "セットA",
      "detail": "費用5・成果8",
      "art": "calculator"
     },
     {
      "label": "セットB",
      "detail": "費用10・成果17",
      "art": "calculator"
     }
    ],
    "correct": 1,
    "why": [
     "安いだけでは勝てません。",
     "予算を守って成果点が最大の組を選びます。"
    ]
   }
  ]
 },
 {
  "goal": "全製品の加工を終え、完了時刻を最短に",
  "steps": [
   {
    "title": "製品の次工程を動かす",
    "story": "製品Aの順番は設備Xで2時間 → 設備Yで3時間。まだ何も加工していません。",
    "choices": [
     {
      "label": "Xで加工",
      "detail": "最初の工程",
      "art": "machine"
     },
     {
      "label": "Yで加工",
      "detail": "第2工程",
      "art": "machine"
     }
    ],
    "correct": 0,
    "why": [
     "製品を押すと次の工程が自動で最早の空き時間に配置されます。",
     "工程の順番は飛ばせません。"
    ]
   },
   {
    "title": "設備は同時に1工程",
    "story": "Xは0～2時まで製品Aを加工中。製品BもXで2時間加工します。",
    "choices": [
     {
      "label": "0～2時",
      "detail": "同時加工",
      "art": "machine"
     },
     {
      "label": "2～4時",
      "detail": "Xが空いた後",
      "art": "machine"
     }
    ],
    "correct": 1,
    "why": [
     "同じ設備は同時に2製品を処理できません。",
     "設備と製品の両方が空いた最早の時刻に配置します。"
    ]
   },
   {
    "title": "全体の終了時刻を縮める",
    "story": "別設備なら並行加工が可能。すべての製品が終わった時刻を比較します。",
    "choices": [
     {
      "label": "計画A",
      "detail": "全製品完了 9h",
      "art": "calendar"
     },
     {
      "label": "計画B",
      "detail": "全製品完了 6h",
      "art": "calendar"
     }
    ],
    "correct": 1,
    "why": [
     "合計工数ではなく最後の完了時刻を短くします。",
     "全工程を終えたうえで、全体の完了時刻を最小にします。"
    ]
   }
  ]
 },
 {
  "goal": "本社から全訪問先を回り、最小費用で帰社",
  "steps": [
   {
    "title": "順序制約を守る",
    "story": "本社からB、C、Dへ。Bより先にCを訪問してはいけません。",
    "choices": [
     {
      "label": "Bへ",
      "detail": "順序条件OK",
      "art": "room"
     },
     {
      "label": "Cへ",
      "detail": "Bより先になる",
      "art": "room"
     }
    ],
    "correct": 0,
    "why": [
     "地図で行き先を選びます。各訪問先は1回だけです。",
     "CはBの後で訪問します。"
    ]
   },
   {
    "title": "帰りの費用も考える",
    "story": "全訪問先を回り終える最後の行き先を選びます。",
    "choices": [
     {
      "label": "経路A",
      "detail": "移動3＋帰社7＝10",
      "art": "route"
     },
     {
      "label": "経路B",
      "detail": "移動5＋帰社1＝6",
      "art": "route"
     }
    ],
    "correct": 1,
    "why": [
     "最後の帰社費用も含みます。",
     "見かけの安い移動より総費用を比較します。帰社は最後に自動加算されます。"
    ]
   },
   {
    "title": "全件訪問でクリア",
    "story": "費用を比べる前に全訪問先を訪問する必要があります。",
    "choices": [
     {
      "label": "一部だけ訪問",
      "detail": "費用4",
      "art": "route"
     },
     {
      "label": "全訪問して帰社",
      "detail": "費用8",
      "art": "route"
     }
    ],
    "correct": 1,
    "why": [
     "未訪問先が残るため無効。",
     "順序制約を守り、全訪問＋帰社の費用が最小ならクリアです。"
    ]
   }
  ]
 },
 {
  "goal": "真実の件数に合う唯一の犯人を特定",
  "steps": [
   {
    "title": "証言を仮定して考える",
    "story": "証言：『犯人はAかBのどちらか』。いまAが犯人だと仮定します。",
    "choices": [
     {
      "label": "真",
      "detail": "Aは証言の集合にいる",
      "art": "clue"
     },
     {
      "label": "偽",
      "detail": "Aは集合にいない",
      "art": "clue"
     }
    ],
    "correct": 0,
    "why": [
     "Aが犯人ならこの証言は真です。証言を押して？→真→偽と切り替えます。",
     "犯人の仮定と証言の内容を照合します。"
    ]
   },
   {
    "title": "否定の証言",
    "story": "証言：『犯人はA・Bのどちらでもない』。Aが犯人だと仮定します。",
    "choices": [
     {
      "label": "真",
      "detail": "否定が成立",
      "art": "clue"
     },
     {
      "label": "偽",
      "detail": "Aは否定された集合内",
      "art": "clue"
     }
    ],
    "correct": 1,
    "why": [
     "Aは否定された集合に含まれるので偽です。",
     "否定の証言では集合の外なら真、内なら偽です。"
    ]
   },
   {
    "title": "真実の件数で絞る",
    "story": "真実はちょうど1件。証言①『犯人はA』、②『犯人はAかB』。容疑者はA・B・C。",
    "choices": [
     {
      "label": "A",
      "detail": "真が2件",
      "art": "person"
     },
     {
      "label": "B",
      "detail": "真が1件",
      "art": "person"
     },
     {
      "label": "C",
      "detail": "真が0件",
      "art": "person"
     }
    ],
    "correct": 1,
    "why": [
     "真が2件になり条件と矛盾。",
     "Bなら真が1件。仮説の印で矛盾する候補を絞り、最後に指名します。",
     "真が0件で条件と矛盾します。"
    ]
   }
  ]
 },
 {
  "goal": "需要を過不足なく満たし、調達費を最小に",
  "steps": [
   {
    "title": "仕入先から配送する",
    "story": "仕入先Aは在庫4個。拠点Bは3個必要で、まだ0個です。",
    "choices": [
     {
      "label": "Bへ3個",
      "detail": "需要3・在庫4",
      "art": "box"
     },
     {
      "label": "Bへ4個",
      "detail": "1個超過",
      "art": "box"
     }
    ],
    "correct": 0,
    "why": [
     "仕入先を選び、拠点を押すと1個ずつ配送します。一括搬入も可能です。",
     "必要量を超えてはいけません。"
    ]
   },
   {
    "title": "在庫を超えない",
    "story": "Aの残り在庫1個。拠点Cには2個足りません。Bの仕入先には在庫が残っています。",
    "choices": [
     {
      "label": "Aから2個",
      "detail": "在庫不足",
      "art": "warehouse"
     },
     {
      "label": "Aから1・Bから1",
      "detail": "合計2個",
      "art": "warehouse"
     }
    ],
    "correct": 1,
    "why": [
     "仕入先の供給上限を超えます。",
     "複数の仕入先を組み合わせて需要をぴったり満たします。"
    ]
   },
   {
    "title": "単価×数量を比較",
    "story": "同じ需要を満たす案。Aから3個を単価4、Bから3個を単価2で配送できます。",
    "choices": [
     {
      "label": "Aから3個",
      "detail": "合計12",
      "art": "truck"
     },
     {
      "label": "Bから3個",
      "detail": "合計6",
      "art": "truck"
     }
    ],
    "correct": 1,
    "why": [
     "さらに安い仕入先が使えます。",
     "全拠点の需要と在庫制約を守り、総費用を最小にします。"
    ]
   }
  ]
 },
 {
  "goal": "全会議を割り当て、使う会議室を最少に",
  "steps": [
   {
    "title": "人数に合う部屋へ",
    "story": "6人の会議A。小会議室は4席、大会議室は8席です。",
    "choices": [
     {
      "label": "小会議室",
      "detail": "定員4人",
      "art": "room"
     },
     {
      "label": "大会議室",
      "detail": "定員8人",
      "art": "room"
     }
    ],
    "correct": 1,
    "why": [
     "人数が定員を超えます。",
     "会議カードを選び、定員を満たす部屋へ配置します。"
    ]
   },
   {
    "title": "時間の重複を避ける",
    "story": "会議Aは9～11時に部屋Xを使用。会議Bは10～12時。",
    "choices": [
     {
      "label": "部屋X",
      "detail": "10～11時が重複",
      "art": "room"
     },
     {
      "label": "空き部屋Y",
      "detail": "重複なし",
      "art": "room"
     }
    ],
    "correct": 1,
    "why": [
     "重なる時間があれば同室不可です。",
     "同時刻の会議は別室に。11時終了→11時開始は同室可能です。"
    ]
   },
   {
    "title": "同じ部屋を使い回す",
    "story": "会議Aは9～11時、Bは11～13時。定員を満たす部屋Xがあります。",
    "choices": [
     {
      "label": "2会議を部屋Xへ",
      "detail": "使用1室",
      "art": "meeting"
     },
     {
      "label": "XとYに分ける",
      "detail": "使用2室",
      "art": "meeting"
     }
    ],
    "correct": 0,
    "why": [
     "全会議を割り当てたうえで、使う部屋を最少にします。",
     "時間が重ならない会議は同室にでき、部屋を節約できます。"
    ]
   }
  ]
 },
 {
  "goal": "全社員を異なる業務に配属し、適性合計を最大に",
  "steps": [
   {
    "title": "適性を確認する",
    "story": "社員Aを選びました。業務Xは適性8、業務Yは不可。",
    "choices": [
     {
      "label": "業務X",
      "detail": "適性+8",
      "art": "computer"
     },
     {
      "label": "業務Y",
      "detail": "不可",
      "art": "computer"
     }
    ],
    "correct": 0,
    "why": [
     "社員を選ぶと配置先の適性点が表示されます。",
     "不可の業務には配属できません。"
    ]
   },
   {
    "title": "業務は一人一つ",
    "story": "業務XにはすでにAがいます。Bを配置します。",
    "choices": [
     {
      "label": "業務X",
      "detail": "Aが配属済み",
      "art": "computer"
     },
     {
      "label": "空き業務Y",
      "detail": "Bは適性7",
      "art": "computer"
     }
    ],
    "correct": 1,
    "why": [
     "同じ業務に2人は置けません。",
     "全員に異なる業務を1つずつ割り当てます。"
    ]
   },
   {
    "title": "全員の合計で選ぶ",
    "story": "適性は A→X=9、A→Y=8、B→X=8、B→Y=1。",
    "choices": [
     {
      "label": "A→X / B→Y",
      "detail": "合計10点",
      "art": "assignment"
     },
     {
      "label": "A→Y / B→X",
      "detail": "合計16点",
      "art": "assignment"
     }
    ],
    "correct": 1,
    "why": [
     "Aだけの最高点では全体が悪化します。",
     "社員全員の適性合計を最大にするとクリアです。"
    ]
   }
  ]
 },
 {
  "goal": "必要な全技能を確保し、人件費を最小に",
  "steps": [
   {
    "title": "技能をカバーする",
    "story": "必要技能はA・B・C。今のチームはA・Bをカバーしています。",
    "choices": [
     {
      "label": "社員X",
      "detail": "技能A・B",
      "art": "person"
     },
     {
      "label": "社員Y",
      "detail": "技能C",
      "art": "person"
     }
    ],
    "correct": 1,
    "why": [
     "すでにある技能だけでは不足を埋められません。",
     "社員を選ぶと持っている技能が点灯します。"
    ]
   },
   {
    "title": "一人で複数の技能",
    "story": "まだ技能BとCが必要。どちらを選べば不足を一度に埋められますか？",
    "choices": [
     {
      "label": "社員X",
      "detail": "技能Bのみ",
      "art": "person"
     },
     {
      "label": "社員Y",
      "detail": "技能B・C",
      "art": "person"
     }
    ],
    "correct": 1,
    "why": [
     "技能Cが残ります。",
     "一人が複数技能を持てるため、組み合わせで費用を節約できます。"
    ]
   },
   {
    "title": "人件費を節約する",
    "story": "どちらのチームも全技能をカバーしています。人数ではなく人件費で評価。",
    "choices": [
     {
      "label": "チームA",
      "detail": "1人・費用12",
      "art": "team"
     },
     {
      "label": "チームB",
      "detail": "2人・費用8",
      "art": "team"
     }
    ],
    "correct": 1,
    "why": [
     "人数が少なくても高い場合があります。",
     "必要技能をすべて満たし、費用の最小を目指します。"
    ]
   }
  ]
 },
 {
  "goal": "全荷物を容量内に積み、使用車両を最少に",
  "steps": [
   {
    "title": "荷物を車両へ",
    "story": "荷物Aの容量は4。トラックXの残容量3、Yの残容量6。",
    "choices": [
     {
      "label": "車両X",
      "detail": "残り3",
      "art": "truck"
     },
     {
      "label": "車両Y",
      "detail": "残り6",
      "art": "truck"
     }
    ],
    "correct": 1,
    "why": [
     "荷物が入りません。分割は不可です。",
     "荷物をタップし、車両へ配置します。"
    ]
   },
   {
    "title": "積載の組み合わせ",
    "story": "容量10のトラックが2台。荷物は6、6、4、4です。",
    "choices": [
     {
      "label": "6と4を組にする",
      "detail": "10＋10",
      "art": "truck"
     },
     {
      "label": "4と4を先に積む",
      "detail": "残りの6が別々",
      "art": "box"
     }
    ],
    "correct": 0,
    "why": [
     "6＋4の組を2台に積めば全荷物が入ります。",
     "4＋4の車に6は入らず、3台必要になります。"
    ]
   },
   {
    "title": "全荷物を積む",
    "story": "荷物4個を運びます。台数が少なくても置き忘れは不可。",
    "choices": [
     {
      "label": "1台・荷物2個",
      "detail": "未積載2個",
      "art": "truck"
     },
     {
      "label": "2台・荷物4個",
      "detail": "全て積載",
      "art": "truck"
     }
    ],
    "correct": 1,
    "why": [
     "全荷物を積まないと無効です。",
     "容量内で全荷物を積み、最少台数ならクリアです。"
    ]
   }
  ]
 },
 {
  "goal": "開始から終了までの最長依存経路を見つける",
  "steps": [
   {
    "title": "矢印に沿って進む",
    "story": "工程AからBへ3h、BからDへ4h。矢印の向きはA→B→Dです。",
    "choices": [
     {
      "label": "A→B→D",
      "detail": "矢印と同じ方向",
      "art": "critical"
     },
     {
      "label": "A→D→B",
      "detail": "矢印を逆に進む",
      "art": "critical"
     }
    ],
    "correct": 0,
    "why": [
     "工程を順に押して経路を作ります。",
     "依存関係の矢印を逆向きには進めません。"
    ]
   },
   {
    "title": "長い経路を探す",
    "story": "このゲームは最短ではなく、全体を遅らせる最長経路を探します。",
    "choices": [
     {
      "label": "経路A",
      "detail": "3＋4＝7h",
      "art": "critical"
     },
     {
      "label": "経路B",
      "detail": "2＋2＝4h",
      "art": "critical"
     }
    ],
    "correct": 0,
    "why": [
     "最長の依存経路がクリティカルパスです。",
     "短い経路ではなく、長い経路が全体の所要時間を決めます。"
    ]
   },
   {
    "title": "最後までつなぐ",
    "story": "開始から最終工程Dへの経路を完成させます。",
    "choices": [
     {
      "label": "A→Bで停止",
      "detail": "途中まで8h",
      "art": "critical"
     },
     {
      "label": "A→C→D",
      "detail": "終了まで7h",
      "art": "critical"
     }
    ],
    "correct": 1,
    "why": [
     "途中で止まると無効です。",
     "最終工程まで到達した経路の中で最長を探します。"
    ]
   }
  ]
 },
 {
  "goal": "重複しない契約を選び、利益の合計を最大に",
  "steps": [
   {
    "title": "時間帯を確認する",
    "story": "案件Aは9～11時、案件Bは10～12時。1人で対応するため同時受注できません。",
    "choices": [
     {
      "label": "AとBを受注",
      "detail": "10～11時が重複",
      "art": "contract"
     },
     {
      "label": "Aだけ受注",
      "detail": "重複なし",
      "art": "contract"
     }
    ],
    "correct": 1,
    "why": [
     "時間が重なる案件は同時受注不可。",
     "時間帯の行を押して選択し、もう一度押すと解除します。"
    ]
   },
   {
    "title": "終了と開始が同じ時刻",
    "story": "案件Aは9～11時、Cは11～13時。",
    "choices": [
     {
      "label": "AとCを受注",
      "detail": "終了と開始が同じ",
      "art": "contract"
     },
     {
      "label": "Cを諦める",
      "detail": "Aだけ",
      "art": "contract"
     }
    ],
    "correct": 0,
    "why": [
     "終了と次の開始が同じ時刻なら受注できます。",
     "同時刻に重なっていないので両方選べます。"
    ]
   },
   {
    "title": "利益合計で判断",
    "story": "重複しない案を比較します。",
    "choices": [
     {
      "label": "案件1件",
      "detail": "利益9",
      "art": "contract"
     },
     {
      "label": "案件2件",
      "detail": "利益6＋5＝11",
      "art": "contract"
     }
    ],
    "correct": 1,
    "why": [
     "件数ではなく利益の合計を見ましょう。",
     "重複なしで利益の合計を最大にします。"
    ]
   }
  ]
 },
 {
  "goal": "全拠点をつなぎ、回線費用を最小に",
  "steps": [
   {
    "title": "拠点を接続する",
    "story": "拠点A・B・Cがあります。AとBを結ぶ回線を選びます。",
    "choices": [
     {
      "label": "A↔B",
      "detail": "接続費2",
      "art": "server"
     },
     {
      "label": "B↔C",
      "detail": "Aは未接続",
      "art": "server"
     }
    ],
    "correct": 0,
    "why": [
     "線を押すか、拠点を2つ順に押すと回線を追加・解除できます。",
     "ここではまずAとBの回線を選びます。"
    ]
   },
   {
    "title": "全員がつながるように",
    "story": "AとBが接続済み。Cが孤立しています。",
    "choices": [
     {
      "label": "A↔Bを追加",
      "detail": "同じ回線",
      "art": "network"
     },
     {
      "label": "B↔Cを追加",
      "detail": "Cも接続",
      "art": "network"
     }
    ],
    "correct": 1,
    "why": [
     "同じ回線を押すと解除されます。",
     "全拠点が直接または間接的につながるようにします。"
    ]
   },
   {
    "title": "余計な回線は不要",
    "story": "3拠点を接続します。AB=2、BC=3、AC=8万円。",
    "choices": [
     {
      "label": "AB＋BC",
      "detail": "2本・5万円",
      "art": "network"
     },
     {
      "label": "AB＋BC＋AC",
      "detail": "3本・13万円",
      "art": "network"
     }
    ],
    "correct": 0,
    "why": [
     "拠点数−1本が必要。全拠点をつなぐ最安の回線を選びます。",
     "輪を作る余分な回線は不可です。"
    ]
   }
  ]
 },
 {
  "goal": "入口から出口へ流せる量を最大に",
  "steps": [
   {
    "title": "管の容量を読む",
    "story": "A→Bの容量5、B→Cの容量3。入口Aから出口Cへ1経路で流します。",
    "choices": [
     {
      "label": "3個流す",
      "detail": "小さい容量に合わせる",
      "art": "flow"
     },
     {
      "label": "5個流す",
      "detail": "B→Cが容量超過",
      "art": "flow"
     }
    ],
    "correct": 0,
    "why": [
     "経路上の空き容量の最小値が、一度に流せる上限です。",
     "途中の管に3個しか通せないので5個は不可です。"
    ]
   },
   {
    "title": "途中に物を残さない",
    "story": "中間拠点Bへ3個入れました。出口方向へ何個出しますか？",
    "choices": [
     {
      "label": "2個",
      "detail": "Bに1個残る",
      "art": "warehouse"
     },
     {
      "label": "3個",
      "detail": "流入＝流出",
      "art": "flow"
     }
    ],
    "correct": 1,
    "why": [
     "中間拠点の流入と流出が一致する必要があります。",
     "入口から出口まで経路を選ぶと一括で流量を設定できます。"
    ]
   },
   {
    "title": "逆流で組み替える",
    "story": "以前の配分が邪魔で新しい経路に流せません。逆流は、使用済みの管の流量を減らす操作です。",
    "choices": [
     {
      "label": "逆向きの空きも使う",
      "detail": "以前の配分を組み替え",
      "art": "flow"
     },
     {
      "label": "容量を無視して流す",
      "detail": "容量超過",
      "art": "flow"
     }
    ],
    "correct": 0,
    "why": [
     "逆流を含む経路で配分を組み替えられます。入口から出口の総流量を最大にします。",
     "容量超過や中間拠点の不均衡は無効です。"
    ]
   }
  ]
 }
];
const visuals=[[["自席A","1日 → B","承認 → 社長"],["1日目 ×","待機 +1日","2日目 ✓"],["Bの印 ×","再訪 → ✓","期限6日"]],[["A ↔ B","同室 ×","別室 ✓"],["部署1 2/2","部署2 0/2","Dを配置"],["4人","2人＋2人","2部署"]],[["第1枠 A","第2枠 ？","休み B"],["A 2連勤","B × C","D 出勤可"],["全枠 ✓","費用18","費用14"]],[["予算10","PC 12","プリンタ 6"],["A＋B ×","A＋C +5"],["成果8","成果17","費用≤10"]],[["製品A","X 2h → Y 3h"],["設備X 0–2h","次は2–4h"],["設備X・Y","並行加工","最後の時刻"]],[["本社","B → C","D"],["帰社込み","3＋7=10","5＋1=6"],["本社 → 全件","全件 → 本社"]],[["仮定 A","A∈{A,B}","真 ✓"],["仮定 A","A∉{A,B}","偽 ×"],["真実1件","A:2件","B:1件","C:0件"]],[["在庫4","→ 拠点需要3"],["A 残1","B 在庫あり","C 需要2"],["単価4×3=12","単価2×3=6"]],[["会議6人","小4席","大8席"],["A 9–11","B 10–12","重複1h"],["A 9–11","B 11–13","同室OK"]],[["社員A","X +8","Y ×"],["X: A","Y: 空き","社員B"],["A→X 9 / Y 8","B→X 8 / Y 1"]],[["必要 A B C","確保 A B","不足 C"],["不足 B C","一人で B＋C"],["技能は全て ✓","費用12 vs 8"]],[["箱4","残3 ×","残6 ✓"],["6＋4=10","6＋4=10"],["荷物4個","全て積載 ✓"]],[["A → B → D","3h ＋ 4h"],["経路A 7h","経路B 4h","最長を選ぶ"],["開始A","最終D"]],[["A 9–11","B 10–12","重複 ×"],["A 9–11","C 11–13","接続 ✓"],["利益9","利益6＋5=11"]],[["A — B","C 未接続"],["A — B — C","全拠点 ✓"],["3拠点","必要2本"]],[["A → B:5","B → C:3","上限3"],["流入3 → B","B → 流出3"],["使った管","逆向きに減らす","別経路に流す"]]];
export const quickRules=[["全員の承認を集めて社長へ","必要な印・曜日・取消を確認","期限以内で日数を最小に"],["不仲な組は同じ部署に置けない","部署の定員以内で全員を配属","使用部署数を最小に"],["1日2人・同じ社員の重複不可","休み・連勤上限・不仲を守る","全勤務枠の費用を最小に"],["予算内で備品を各1個購入","同時購入NG・相乗効果を確認","成果点を最大に"],["製品ごとの工程順を守る","各設備は同時に1工程","全製品の完了時刻を最小に"],["各訪問先を1回ずつ訪問","訪問順の条件を守り本社に帰る","帰社込みの費用を最小に"],["犯人は1人・真実の件数は固定","証言を真／偽で整理する","件数が一致する犯人を指名"],["全拠点の需要をぴったり満たす","仕入先の在庫を超えない","単価×数量の合計を最小に"],["全会議を定員内の部屋へ","重なる時間帯は同室不可","使用する会議室を最小に"],["社員全員を配属する","1業務1人・不可の割当は禁止","適性点の合計を最大に"],["必要技能をすべてカバー","1人で複数技能を持てる","人数でなく人件費を最小に"],["全荷物を分割せず積載","車両の容量以内に収める","使用する車両数を最小に"],["矢印の向きに沿って終了へ","各経路の時間を合計","最短ではなく最長の経路"],["重複する時間帯は同時受注不可","終了と開始が同時刻なら可","利益合計を最大に"],["全拠点が直接・間接につながる","回線は拠点数−1本","接続費用を最小に"],["入口から出口まで流す","管の容量・中間の流入＝流出","出口到達量を最大に"]];
export function lessonAt(mode,index){return lessons[mode-1]?.steps[index]||null;}
export function tryLesson(mode,index,choice){const step=lessonAt(mode,index);if(!step||!Number.isInteger(choice)||!step.choices[choice])return null;return {correct:choice===step.correct,explanation:step.why[choice]};}
export function renderLesson(root,mode,index,{onCorrect,onSound}={}){
 const lesson=lessons[mode-1],step=lessonAt(mode,index);if(!step)return false;
 root.replaceChildren();const make=(tag,text,cls,parent=root)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;parent.append(x);return x;};
 make("p",lesson.goal,"lesson-goal");const meter=make("div",undefined,"lesson-meter");for(let i=0;i<lesson.steps.length;i++)make("i",undefined,i<=index?"done":"",meter);
 make("span","STEP "+(index+1)+" / "+lesson.steps.length,"lesson-counter");make("h2",step.title,"lesson-title");make("p",step.story,"lesson-story");const diagram=make("div",undefined,"lesson-diagram");const tokens=visuals[mode-1][index];drawLessonDiagram(diagram,mode,index,tokens);
 const setup=[2,9,10,12].includes(mode)&&index===0;let selected=!setup,source=null;if(setup){source=make("button",undefined,"lesson-source");source.type="button";source.dataset.lessonSource="true";sceneArt(source,mode===12?"box":mode===9?"document":"person",0);make("strong",mode===12?"荷物A":mode===9?"会議A":mode===2?"社員B":"社員A","",source);make("span","まずここを選ぶ","lesson-detail",source);}const grid=make("div",undefined,"lesson-choices"),feedback=make("div","実際に操作してみよう","lesson-feedback");feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");
 let completed=false;const buttons=step.choices.map((choice,i)=>{let btn=make("button",undefined,"lesson-choice",grid);btn.type="button";btn.dataset.choice=String(i);btn.disabled=setup;sceneArt(btn,choice.art,i);make("strong",choice.label,"",btn);make("span",choice.detail,"lesson-detail",btn);btn.onclick=()=>{if(completed||!selected)return;const outcome=tryLesson(mode,index,i);for(let b of buttons)b.classList.remove("wrong");btn.classList.add(outcome.correct?"right":"wrong");feedback.className="lesson-feedback "+(outcome.correct?"right":"wrong");feedback.textContent=(outcome.correct?"✓ ":"↶ ")+outcome.explanation;diagram.classList.toggle("lesson-diagram-ok",outcome.correct);diagram.classList.toggle("lesson-diagram-bad",!outcome.correct);onSound?.(outcome.correct?"partial":"bad");if(outcome.correct){completed=true;for(let b of buttons)b.disabled=true;onCorrect?.();}};return btn;});if(source){source.onclick=()=>{if(completed)return;selected=true;source.classList.add("picked");source.setAttribute("aria-pressed","true");source.querySelector(".lesson-detail").textContent="配置先を選ぶ";for(const btn of buttons)btn.disabled=false;feedback.textContent="次に配置先を選ぼう";onSound?.("tap");};}return true;
}
