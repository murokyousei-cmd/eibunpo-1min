// 単元：第2文型と第5文型（下書きの正本は 英語アプリ/01_問題_第2文型と第5文型.md）
// 問題：[種類, 日本語, 英文(___が空欄), 正解, まちがい, 一言]
// チャレンジ：[英文, 選択肢の配列, 正解, 一言, 下線の語(なしはnull), くらべる表]（「どっちもOK」は常に最後に出る）
// くらべる表：[入る語, 日本語の意味, どう使い分けるか, 文として正しいか]
// comp：答えが補語になる問題の種類。nouns：その中で名詞の答え（ほかは形容詞として出す）
(window.UNITS = window.UNITS || []).push({
  id: "bunkei",
  name: "第2文型・第5文型",
  desc: "look happy／make me happy",
  hint: "「○○＝△△」が成り立つかを考えよう。△△（補語）に入るのは、名詞か形容詞。",
  comp: ["第2文型", "第5文型"],
  nouns: ["a teacher", "Ken", "Pochi", "Taku"],
  q: [
    ["第2文型","眠そうだね。","You look ___.","sleepy","sleepily","あなた＝眠い。lookの後ろは様子。"],
    ["第2文型","このケーキ、おいしい！","This cake tastes ___.","good","well","ケーキ＝おいしい。"],
    ["第2文型","それ、いいね！（よさそうに聞こえる）","That sounds ___.","great","greatly","それ＝いい。soundの後ろも様子。"],
    ["第2文型","外が暗くなってきた。","It's getting ___ outside.","dark","darkly","外＝暗い。getは「〜になる」。"],
    ["第2文型","私は疲れている（疲れを感じる）。","I feel ___.","tired","tiredly","私＝疲れている。"],
    ["第2文型","彼女は先生になった。","She became ___.","a teacher","to a teacher","彼女＝先生。toは要らない。"],
    ["第2文型","葉っぱが赤くなった。","The leaves turned ___.","red","redly","葉っぱ＝赤い。turnも「〜になる」。"],
    ["第2文型","この花はいいにおいがする。","This flower smells ___.","nice","nicely","花＝いいにおい。"],
    ["第2文型","静かにしていなさい。","Stay ___.","quiet","quietly","あなた＝静か。stayは「〜のままでいる」。"],
    ["第2文型","彼は怒っているようだ。","He seems ___.","angry","angrily","彼＝怒っている。"],
    ["第5文型","その知らせで、私はうれしくなった。","The news made me ___.","happy","happily","私＝うれしい。"],
    ["第5文型","部屋をきれいにしておきなさい。","Keep your room ___.","clean","cleanly","部屋＝きれい。"],
    ["第5文型","みんなは彼をケンと呼ぶ。","People call him ___.","Ken","to Ken","彼＝ケン。toは要らない。"],
    ["第5文型","私たちはその犬をポチと名づけた。","We named the dog ___.","Pochi","for Pochi","犬＝ポチ。forは要らない。"],
    ["第5文型","その本はおもしろいと思った。","I found the book ___.","interesting","interestingly","本＝おもしろい。"],
    ["第5文型","彼は壁を青くぬった。","He painted the wall ___.","blue","bluely","壁＝青い。"],
    ["第5文型","その映画で、私は悲しくなった。","The movie made me ___.","sad","sadly","私＝悲しい。"],
    ["第5文型","手を温かくしておきなさい。","Keep your hands ___.","warm","warmly","手＝温かい。"],
    ["第5文型","その歌で、彼女は有名になった。","The song made her ___.","famous","famously","彼女＝有名。"],
    ["第5文型","ドアを開けっぱなしにしないで。","Don't leave the door ___.","open","opening","ドア＝開いている。openは「開いている」という様子も表す。"],
    ["第2文型・動詞","そのケーキ、おいしそう！（見た目）","That cake ___ delicious.","looks","sounds","目で見てそう思う → look。"],
    ["第2文型・動詞","楽しそうだね！（話を聞いて）","That ___ fun.","sounds","looks","話を聞いてそう思う → sound。"],
    ["第2文型・動詞","このスープ、しょっぱい。（飲んでみて）","This soup ___ salty.","tastes","smells","口に入れて分かる → taste。"],
    ["第2文型・動詞","このせっけん、いいにおい。","This soap ___ good.","smells","tastes","鼻で分かる → smell。"],
    ["第2文型・動詞","この毛布、やわらかい。（さわって）","This blanket ___ soft.","feels","looks","さわって分かる → feel。"],
    ["第5文型・動詞","その知らせで、私は悲しくなった。","The news ___ me sad.","made","called","「〜を…にする」→ make。"],
    ["第5文型・動詞","みんなは彼女をユキと呼ぶ。","People ___ her Yuki.","call","make","「〜を…と呼ぶ」→ call。"],
    ["第5文型・動詞","ドアを開けたままにしておいて。","Please ___ the door open.","keep","make","「〜を…のままにしておく」→ keep。"],
    ["第5文型・動詞","私たちはその猫をタマと名づけた。","We ___ the cat Tama.","named","found","「〜を…と名づける」→ name。"],
    ["第5文型・動詞","その問題は簡単だと分かった。","I ___ the question easy.","found","named","「〜が…だと分かる」→ find。"],
    ["第2文型","その話は本当らしい（本当に聞こえる）。","That story sounds ___.","true","truly","話＝本当。"],
    ["第2文型","あなたのかばん、重そうだね。","Your bag looks ___.","heavy","heavily","かばん＝重い。"],
    ["第2文型","おなかがすいた。","I got ___.","hungry","hungrily","私＝おなかがすいている。getは「〜になる」。"],
    ["第2文型","健康でいたい。","I want to stay ___.","healthy","healthily","私＝健康。stayは「〜のままでいる」。"],
    ["第2文型","彼の声は悲しそうに聞こえた。","His voice sounded ___.","sad","sadly","声＝悲しそう。"],
    ["第5文型","その知らせで、母は怒った。","The news made my mother ___.","angry","angrily","母＝怒っている。"],
    ["第5文型","友だちは私をタクと呼ぶ。","My friends call me ___.","Taku","to Taku","私＝タク。toは要らない。"],
    ["第5文型","その数学のテストは難しいと分かった。","I found the math test ___.","difficult","difficultly","テスト＝難しい。"],
    ["第5文型","その音楽で、私は眠くなった。","The music made me ___.","sleepy","sleepily","私＝眠い。"],
    ["第5文型","その歌で、私は元気になった。","The song made me ___.","cheerful","cheerfully","私＝元気。"],
    ["第2文型・動詞","このパン、いいにおい！","This bread ___ good.","smells","sounds","鼻で分かる → smell。"],
    ["第2文型・動詞","君のアイデア、おもしろそう！（話を聞いて）","Your idea ___ interesting.","sounds","tastes","話を聞いてそう思う → sound。"],
    ["第2文型・動詞","この水、冷たい。（さわって）","This water ___ cold.","feels","sounds","さわって分かる → feel。"],
    ["第2文型・動詞","彼女は今日、疲れているように見える。","She ___ tired today.","looks","sounds","目で見てそう思う → look。"],
    ["第2文型・動詞","このカレー、からい！（食べてみて）","This curry ___ spicy.","tastes","sounds","口に入れて分かる → taste。"],
    ["第5文型・動詞","その話で、私は眠くなった。","The story ___ me sleepy.","made","called","「〜を…にする」→ make。"],
    ["第5文型・動詞","私たちはそのロボットをロボと呼ぶ。","We ___ the robot Robo.","call","keep","「〜を…と呼ぶ」→ call。"],
    ["第5文型・動詞","牛乳を冷たくしておいて。","___ the milk cold.","Keep","Call","「〜を…のままにしておく」→ keep。"],
    ["第5文型・動詞","彼らはその赤ちゃんをソラと名づけた。","They ___ the baby Sora.","named","made","「〜を…と名づける」→ name。"],
    ["第5文型・動詞","その映画はつまらないと思った。","I ___ the movie boring.","found","named","「〜が…だと分かる（思う）」→ find。"]
  ],
  bonusNote: "「どっちもOK」は、どちらも英文として正しいという意味。同じ意味になるとは限らない。",
  bonus: [
    ["I found the test ___.",["easy","easily","どっちもOK"],"どっちもOK","どちらも正しい英文。でも意味がまったくちがう。",null,[
      ["easy","テストは簡単だと分かった。","テスト＝簡単（第5文型）。やってみて「簡単だった」と言いたいときはこっち。",true],
      ["easily","テスト（の紙）をすぐに見つけた。","easilyは「見つけた」の様子。探し物がすぐ見つかったときはこっち。",true]
    ]],
    ["He made her ___.",["happy","a cake","どっちもOK"],"どっちもOK","どちらも正しい英文。でも意味がまったくちがう。",null,[
      ["happy","彼は彼女を幸せにした。","彼女＝幸せ（第5文型）。made herの後ろが「彼女の様子」ならこっち。",true],
      ["a cake","彼は彼女にケーキを作った。","彼女≠ケーキ。「〜に…を」の形。made herの後ろが「あげる物」ならこっち。",true]
    ]],
    ["Keep ___ in the library.",["quiet","quietly","どっちもOK"],"quiet","こちらは「どっちもOK」ではない。正しいのはquietだけ。",null,[
      ["quiet","図書館では静かにしていなさい。","あなた＝静か。keepの後ろは様子（形容詞）。",true],
      ["quietly","（この形では使わない）","quietlyは動作の様子。Walk quietly.（静かに歩きなさい）のように、動詞にくっつけて使う。",false]
    ]]
  ]
});
