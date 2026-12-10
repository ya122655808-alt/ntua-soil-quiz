// ==========================================
// Google Apps Script 統計網址
// ==========================================

const STATS_ENDPOINT_URL =
  "https://script.google.com/macros/s/AKfycbw_ZKauRuMP8yFmg9igkobx9gP2bDP_coYMwlk5NjlKYOmACWgnfCuU3lnMUiOKr-hoFw/exec";


// ==========================================
// 六種土壤角色
// ==========================================

// A：你才土勒
// B：發霉的土
// C：這太土了
// D：快吐土了
// E：混泥土
// F：不知名土


// ==========================================
// 15 道心理測驗題目
// ==========================================

const questions = [

  // 第一題：靈感來源

  {
    question: "1. 你通常是在什麼情況下突然想到創作點子的？",

    options: [
      {
        key: "A",
        text: "腦袋突然出現一個畫面，趕快拿手機記下來。",
        scores: { A: 2, C: 1 }
      },
      {
        key: "B",
        text: "走路、搭車或吃飯時，注意到一些平常沒人在意的東西。",
        scores: { B: 2, D: 1 }
      },
      {
        key: "C",
        text: "遇到一件想不通的事情，越想越覺得可以拿來做作品。",
        scores: { C: 2, E: 1 }
      },
      {
        key: "D",
        text: "心情特別好或特別差的時候，反而最想做東西。",
        scores: { A: 1, E: 2 }
      },
      {
        key: "E",
        text: "跟朋友聊天，聊著聊著就冒出一堆奇怪的想法。",
        scores: { E: 2, B: 1 }
      },
      {
        key: "F",
        text: "通常是快要交作業了，腦袋才終於開始運作。",
        scores: { D: 2, F: 2 }
      }
    ]
  },


  // 第二題：對學校的認同

  {
    question: "2. 如果回到當初填志願的時候，你還會選台藝大嗎？",

    options: [
      {
        key: "A",
        text: "會啊，雖然常常抱怨，但還是滿喜歡這裡的。",
        scores: { A: 2, E: 1 }
      },
      {
        key: "B",
        text: "會，但這次想換一種方式過大學生活。",
        scores: { E: 1, D: 2 }
      },
      {
        key: "C",
        text: "應該會吧，當初其實也沒有想得那麼清楚。",
        scores: { B: 1, F: 2 }
      },
      {
        key: "D",
        text: "不會，想知道自己去別的學校會變成什麼樣子。",
        scores: { C: 2, A: 1 }
      },
      {
        key: "E",
        text: "很難說，畢竟也不知道另一種人生會過得比較好還是比較糟。",
        scores: { B: 2, F: 1 }
      }
    ]
  },


  // 第三題：科系認同

  {
    question: "3. 如果可以重新選一次科系，你還會讀現在的科系嗎？",

    options: [
      {
        key: "A",
        text: "會，雖然很累，但真的滿喜歡自己在做的東西。",
        scores: { D: 2, A: 1 }
      },
      {
        key: "B",
        text: "會，但希望有更多時間去學別系的東西。",
        scores: { E: 2, C: 1 }
      },
      {
        key: "C",
        text: "不會，其實心裡早就有其他想讀的科系。",
        scores: { C: 2, D: 1 }
      },
      {
        key: "D",
        text: "不太想繼續讀，但問我想去哪裡，我也答不出來。",
        scores: { B: 2, F: 1 }
      },
      {
        key: "E",
        text: "每次看到別系的成果展，都覺得自己好像也想學。",
        scores: { A: 1, E: 2 }
      },
      {
        key: "F",
        text: "我可能需要先搞清楚自己到底想做什麼。",
        scores: { F: 2, B: 1 }
      }
    ]
  },


  // 第四題：當下的心理狀態

  {
    question: "4. 填到這裡，你現在腦袋裡最接近哪個想法？",

    options: [
      {
        key: "A",
        text: "滿好奇最後會測出什麼，想認真選一下。",
        scores: { E: 2, D: 1 }
      },
      {
        key: "B",
        text: "趕快填完，我等等還有事情要做。",
        scores: { D: 2, C: 1 }
      },
      {
        key: "C",
        text: "怎麼才幾題，就開始想到自己以前的事情了。",
        scores: { B: 2, C: 1 }
      },
      {
        key: "D",
        text: "有點想知道旁邊的人都選了什麼。",
        scores: { B: 2, A: 1 }
      },
      {
        key: "E",
        text: "我在想這些選項到底是怎麼算分的。",
        scores: { C: 2, F: 1 }
      },
      {
        key: "F",
        text: "等等，現在才第四題喔？",
        scores: { A: 1, F: 2 }
      }
    ]
  },


  // 第五題：飲食與生活習慣

  {
    question: "5. 回想一下，你昨天到底吃了幾餐？",

    options: [
      {
        key: "A",
        text: "一餐，忙完才發現已經晚上了。",
        scores: { D: 2, B: 1 }
      },
      {
        key: "B",
        text: "兩餐，早餐跟午餐通常會合在一起。",
        scores: { B: 2, C: 1 }
      },
      {
        key: "C",
        text: "三餐，該吃飯的時候還是要吃飯。",
        scores: { E: 2, A: 1 }
      },
      {
        key: "D",
        text: "四餐以上，宵夜跟點心也是生活的一部分。",
        scores: { A: 2, E: 1 }
      },
      {
        key: "E",
        text: "真的不記得，有餓就找東西吃。",
        scores: { D: 1, F: 2 }
      },
      {
        key: "F",
        text: "咖啡、飲料跟幾口零食加起來算一餐嗎？",
        scores: { C: 1, F: 2 }
      }
    ]
  },


  // 第六題：群體與個人

  {
    question: "6. 今天下課後沒有其他安排，你比較想怎麼度過？",

    options: [
      {
        key: "A",
        text: "揪朋友吃飯，最好吃完還能找地方繼續聊天。",
        scores: { A: 2, E: 1 }
      },
      {
        key: "B",
        text: "跟朋友待一下，但晚上還是想留點時間給自己。",
        scores: { E: 2, B: 1 }
      },
      {
        key: "C",
        text: "自己戴耳機走走，或找個地方安靜坐著。",
        scores: { B: 2, C: 1 }
      },
      {
        key: "D",
        text: "有事情可以一起做就留下來，不然就自己回家。",
        scores: { C: 2, D: 1 }
      },
      {
        key: "E",
        text: "看是跟誰，如果是熟的人，去哪裡都可以。",
        scores: { A: 1, E: 1 }
      },
      {
        key: "F",
        text: "先回家躺著，其他事情等我躺夠再說。",
        scores: { F: 2, B: 1 }
      }
    ]
  },


  // 第七題：分享與表達

  {
    question: "7. 今天發生了一件讓你很在意的事，你通常會怎麼處理？",

    options: [
      {
        key: "A",
        text: "立刻傳訊息給朋友，可能還會附上好幾段語音。",
        scores: { A: 2, D: 1 }
      },
      {
        key: "B",
        text: "先自己想清楚發生了什麼，再決定要不要講。",
        scores: { C: 2, E: 1 }
      },
      {
        key: "C",
        text: "看對方今天有沒有心情聽，不想突然打擾別人。",
        scores: { B: 2, C: 1 }
      },
      {
        key: "D",
        text: "找個適合的時機，從事情的來龍去脈慢慢講起。",
        scores: { E: 2, A: 1 }
      },
      {
        key: "E",
        text: "在輸入框打了一大段，最後又全部刪掉。",
        scores: { B: 2, F: 1 }
      },
      {
        key: "F",
        text: "先放著，可能過兩天就忘記自己為什麼那麼在意了。",
        scores: { C: 1, F: 2 }
      }
    ]
  },


  // 第八題：睡眠狀態

  {
    question: "8. 昨天晚上，你實際睡了多久？",

    options: [
      {
        key: "A",
        text: "不到 4 小時，今天基本上是靠意志力在上課。",
        scores: { D: 2, A: 1 }
      },
      {
        key: "B",
        text: "4～6 小時，有睡，但沒有睡夠。",
        scores: { D: 2, E: 1 }
      },
      {
        key: "C",
        text: "6～8 小時，算是正常發揮。",
        scores: { E: 2, C: 1 }
      },
      {
        key: "D",
        text: "8～10 小時，睡飽比什麼都重要。",
        scores: { B: 2, F: 1 }
      },
      {
        key: "E",
        text: "超過 10 小時，醒來的時候一天已經過了一半。",
        scores: { B: 1, F: 2 }
      },
      {
        key: "F",
        text: "昨天晚上？我好像是今天早上才睡的。",
        scores: { F: 2, A: 1 }
      }
    ]
  },


  // 第九題：創作方式

  {
    question: "9. 當你開始做一件作品時，通常是哪一種狀態？",

    options: [
      {
        key: "A",
        text: "本來只想做一下，抬頭才發現外面天都黑了。",
        scores: { D: 2, A: 1 }
      },
      {
        key: "B",
        text: "先找資料、畫草圖，確定方向才比較敢開始。",
        scores: { C: 2, E: 1 }
      },
      {
        key: "C",
        text: "先做一點看看，做到哪裡再決定下一步。",
        scores: { D: 1, E: 2 }
      },
      {
        key: "D",
        text: "很看當天的心情，有感覺的時候可以做很多。",
        scores: { A: 2, B: 1 }
      },
      {
        key: "E",
        text: "明明已經差不多了，還是會忍不住一直改。",
        scores: { C: 1, D: 2 }
      },
      {
        key: "F",
        text: "想的時候覺得超棒，真的開始做又不知道自己在幹嘛。",
        scores: { A: 1, F: 2 }
      }
    ]
  },


  // 第十題：自由時間

  {
    question: "10. 難得有一天不用上課，也沒有作業要交，你會做什麼？",

    options: [
      {
        key: "A",
        text: "終於有時間做那些跟學校作業無關、自己真正想做的東西。",
        scores: { D: 2, B: 1 }
      },
      {
        key: "B",
        text: "出門逛展覽、逛街，或隨便搭車去沒去過的地方。",
        scores: { A: 2, E: 1 }
      },
      {
        key: "C",
        text: "把之前收藏的電影、書或影片拿出來看。",
        scores: { C: 2, B: 1 }
      },
      {
        key: "D",
        text: "找朋友吃飯，補一下最近沒聊到的事情。",
        scores: { A: 1, E: 2 }
      },
      {
        key: "E",
        text: "待在家裡，今天不想被任何人找到。",
        scores: { B: 2, F: 1 }
      },
      {
        key: "F",
        text: "先睡到自然醒，剩下的事情醒來再決定。",
        scores: { F: 2, B: 1 }
      }
    ]
  },


  // 第十一題：生活壓力

  {
    question: "11. 一天之中，你最容易冒出「我到底在幹嘛」的念頭是什麼時候？",

    options: [
      {
        key: "A",
        text: "早上八點以前，鬧鐘響起的那一刻。",
        scores: { D: 2, C: 1 }
      },
      {
        key: "B",
        text: "上午上課時，尤其是還沒完全清醒的時候。",
        scores: { B: 2, E: 1 }
      },
      {
        key: "C",
        text: "下午，事情開始全部擠在一起的時候。",
        scores: { E: 2, B: 1 }
      },
      {
        key: "D",
        text: "晚上回到家，終於有空想今天發生了什麼。",
        scores: { A: 2, C: 1 }
      },
      {
        key: "E",
        text: "凌晨還在趕作品，開始計算自己還能睡幾小時。",
        scores: { D: 2, A: 1 }
      },
      {
        key: "F",
        text: "沒有固定時間，有時候洗個澡也能突然懷疑人生。",
        scores: { F: 2, A: 1 }
      }
    ]
  },


  // 第十二題：日常專注狀態

  {
    question: "12. 一個人吃飯的時候，你通常在做什麼？",

    options: [
      {
        key: "A",
        text: "認真吃飯，順便想下一餐要吃什麼。",
        scores: { A: 2, D: 1 }
      },
      {
        key: "B",
        text: "滑手機，回一下訊息或看看朋友的限時動態。",
        scores: { E: 2, C: 1 }
      },
      {
        key: "C",
        text: "腦袋還在想作品或剛剛上課講到的事情。",
        scores: { C: 2, B: 1 }
      },
      {
        key: "D",
        text: "放空，吃完才發現自己剛剛好像什麼都沒想。",
        scores: { B: 2, D: 1 }
      },
      {
        key: "E",
        text: "趕快吃完，等等還有事情要處理。",
        scores: { D: 2, E: 1 }
      },
      {
        key: "F",
        text: "找影片找了二十分鐘，結果飯都快冷了。",
        scores: { F: 2, A: 1 }
      }
    ]
  },


  // 第十三題：價值觀

  {
    question: "13. 如果明天就是世界末日，但你還有一份作業沒交，你會？",

    options: [
      {
        key: "A",
        text: "都做到這裡了，至少讓我把它做完吧。",
        scores: { D: 2, E: 1 }
      },
      {
        key: "B",
        text: "先好好睡一覺，我已經很久沒有睡飽了。",
        scores: { B: 2, F: 1 }
      },
      {
        key: "C",
        text: "把作品改成世界末日主題，這題材不做太可惜了。",
        scores: { A: 1, E: 2 }
      },
      {
        key: "D",
        text: "先問一下老師還要不要交，搞不好真的要。",
        scores: { E: 2, C: 1 }
      },
      {
        key: "E",
        text: "找想見的人見面，把平常沒時間做的事情做一做。",
        scores: { A: 2, B: 1 }
      },
      {
        key: "F",
        text: "世界都要沒了，誰負責幫我打分數？",
        scores: { C: 2, F: 2 }
      }
    ]
  },


  // 第十四題：目前最需要的事物

  {
    question: "14. 如果現在可以免費幫你解決一個問題，你會選哪個？",

    options: [
      {
        key: "A",
        text: "錢。光是材料費、輸出費跟生活費就夠我煩了。",
        scores: { D: 2, A: 1 }
      },
      {
        key: "B",
        text: "睡眠。想要一覺醒來是真的有休息到。",
        scores: { D: 2, B: 1 }
      },
      {
        key: "C",
        text: "創作卡關。知道自己想做什麼，卻不知道怎麼做出來。",
        scores: { C: 2, B: 1 }
      },
      {
        key: "D",
        text: "時間。每件事都想做好，但一天真的只有二十四小時。",
        scores: { E: 2, D: 1 }
      },
      {
        key: "E",
        text: "心情。希望不要再為一些事情反覆想那麼久。",
        scores: { A: 2, E: 1 }
      },
      {
        key: "F",
        text: "未來。拜託先讓我知道畢業後到底要去哪裡。",
        scores: { F: 2, C: 1 }
      }
    ]
  },


  // 第十五題：團體中的角色

  {
    question: "15. 分組作業開始了，你通常會變成哪一種組員？",

    options: [
      {
        key: "A",
        text: "一直提出新點子，講到後來自己都覺得有點太多了。",
        scores: { A: 2, E: 1 }
      },
      {
        key: "B",
        text: "默默找資料，偶爾補充一些大家沒注意到的事情。",
        scores: { B: 2, C: 1 }
      },
      {
        key: "C",
        text: "負責把大家的想法整理清楚，順便問哪些東西其實不合理。",
        scores: { C: 2, E: 1 }
      },
      {
        key: "D",
        text: "討論太久會有點受不了，乾脆先動手做給大家看。",
        scores: { D: 2, A: 1 }
      },
      {
        key: "E",
        text: "開群組、約時間、分工作，最後還要確認大家有沒有交東西。",
        scores: { E: 2, A: 1 }
      },
      {
        key: "F",
        text: "大家討論得很熱烈，我還在確認這份作業到底要交什麼。",
        scores: { F: 2, B: 1 }
      }
    ]
  }

];


// ==========================================
// 六種人格測驗結果
// ==========================================

const results = {

  // ========================================
  // TYPE A：你才土勒
  // ========================================

  A: {

    tag: "TYPE A · 台藝大的 7-11",

    emoji: "🌋",

    image: "a.png",

    title: "你才土勒",

    keywords:
      "#藏不住心事 #有事一定要講 #情緒比進度還多",

    desc:
      "你是那種原本只是要跟朋友借剪刀，最後卻站在工作室門口聊了四十分鐘的人。\n\n" +

      "作品做得不順會直接寫在臉上，突然想到好點子，又恨不得讓全世界都知道。有時候事情根本沒那麼嚴重，但你就是需要先講出來，講完才有辦法繼續做事。\n\n" +

      "你很容易被別人的情緒影響，偶爾也會因為太在意對方的反應，把自己搞得很累。",

    buddy:
      "同頻：混泥土\n" +
      "互補：這太土了\n\n" +
      "混泥土願意陪你把話講完，這太土了則可能在你想太多的時候，直接告訴你事情根本沒那麼嚴重。",

    aspects: {

      happiness:
        "趕完作品後跟朋友去超商買宵夜，坐在外面聊一些毫無意義的事情。\n\n" +

        "明明今天累得要死，回家路上卻覺得今天過得還不錯。對你來說，幸福不一定要發生什麼大事，有人願意陪你浪費一點時間就很好。",

      unhappiness:
        "鼓起勇氣分享一個自己很喜歡的想法，對方卻只回了一個「喔」。\n\n" +

        "你表面上沒事，回家後還是會忍不住想，自己是不是講太多了。有時候真正讓你難過的不是事情本身，而是你以為對方會懂。",

      love:
        "喜歡一個人通常藏不了多久。看到有趣的東西就想傳給對方，連今天午餐吃什麼都想分享。\n\n" +

        "但對方突然變冷淡時，你也很容易開始胡思亂想。你想要的未必是每天黏在一起，而是知道自己在對方的生活裡有一個位置。",

      work:
        "有興趣的作品可以做到凌晨三點，沒興趣的作業連開檔案都嫌累。\n\n" +

        "比起一個人埋頭苦做，你更喜歡旁邊有人可以偶爾聊幾句。工作有沒有趣、跟誰一起做，對你來說可能跟薪水一樣重要。"

    }

  },


  // ========================================
  // TYPE B：發霉的土
  // ========================================

  B: {

    tag: "TYPE B · 角落的常駐人口",

    emoji: "🍄",

    image: "b.png",

    title: "發霉的土",

    keywords:
      "#安靜但有在聽 #默默記住很多事 #社交需要充電",

    desc:
      "分組討論時你不一定會開口，但誰講過什麼、哪裡出了問題，你通常都記得。\n\n" +

      "比起成為大家注意的對象，你更習慣坐在旁邊看事情怎麼發展。別人以為你在放空，其實你可能已經在心裡吐槽了好幾輪。\n\n" +

      "你不是不想交朋友，只是跟人相處久了真的會累。有時候想被找，又希望對方不要真的約你出門。",

    buddy:
      "同頻：不知名土\n" +
      "互補：你才土勒\n\n" +
      "跟不知名土待在一起，可以不用一直找話題。你才土勒則很可能把你從角落挖出來，帶你去一些本來不會去的地方。",

    aspects: {

      happiness:
        "下課後沒有臨時的分組會議，也沒有突然跳出來的訊息。可以慢慢走回家，買自己喜歡吃的東西，戴著耳機做自己的事。\n\n" +

        "或者跟熟悉的朋友坐在一起，各做各的，不講話也不覺得尷尬。",

      unhappiness:
        "一整天都在跟人相處，回家後還要回群組訊息，連安靜一下的時間都沒有。\n\n" +

        "更難受的是，明明自己也有在努力，卻因為不太會主動說，最後好像沒有人知道你做了什麼。",

      love:
        "你不一定會每天說想念對方，但會記得他上次說過想吃什麼、最近在忙什麼。\n\n" +

        "你希望兩個人可以各自生活，不需要隨時報備。不過你有時候太習慣把不舒服的事情放在心裡，對方可能根本不知道你正在生氣。",

      work:
        "比起整天開會、一直跟不同的人打交道，你更喜歡有一段完整的時間，安靜把事情做好。\n\n" +

        "你可能不會主動爭取功勞，但也不代表你不在意。找到一個願意看見實際成果，而不是只看誰比較會說話的工作環境，對你很重要。"

    }

  },


  // ========================================
  // TYPE C：這太土了
  // ========================================

  C: {

    tag: "TYPE C · 評圖現場的問號",

    emoji: "🪨",

    image: "C.png",

    title: "這太土了",

    keywords:
      "#先問為什麼 #不太會附和 #有話直說",

    desc:
      "大家都說作品很有感覺時，你可能是唯一問「所以這跟主題有什麼關係？」的人。\n\n" +

      "你不太喜歡為了氣氛好就假裝同意。遇到有興趣的事情，可以一路追問到大家都不知道怎麼回答。\n\n" +

      "你覺得把問題講清楚是在幫忙，但別人有時候只想抱怨一下，並沒有要你提出完整的解決方案。這大概也是你偶爾被說太冷血的原因。",

    buddy:
      "同頻：混泥土\n" +
      "互補：快吐土了\n\n" +
      "混泥土可以陪你把一個想法越聊越完整。快吐土了則會在你們討論太久的時候，直接拿出材料開始做。",

    aspects: {

      happiness:
        "原本怎麼想都想不通的事情，突然找到一個合理的解釋。或者遇到一個願意跟你認真討論的人，從作品聊到社會，再聊到一些根本沒有答案的問題。\n\n" +

        "即使最後沒有共識，你也會覺得這段時間沒有白費。",

      unhappiness:
        "最受不了的是大家開了一個小時的會，最後還是不知道下一步要做什麼。\n\n" +

        "或者明明指出了問題，卻被說不要想那麼多。你不一定是想證明自己比較厲害，只是很難假裝那些問題不存在。",

      love:
        "比起每天說一些甜言蜜語，你更在意兩個人能不能把事情講清楚。\n\n" +

        "吵架時你會想先找出問題，但有時候太急著講道理，反而忘記對方現在需要的可能只是一個擁抱。你也需要學著接受，有些感受不一定要有合理的解釋。",

      work:
        "你希望自己知道每件事情為什麼要做，而不是主管說了就照做。\n\n" +

        "比起看起來很忙，你更在意事情到底有沒有進展。你願意花時間研究問題，但如果一個環境長期只重視表面形式，你可能很快就會開始考慮離開。"

    }

  },


  // ========================================
  // TYPE D：快吐土了
  // ========================================

  D: {

    tag: "TYPE D · 材料行的熟客",

    emoji: "🧱",

    image: "d.png",

    title: "快吐土了",

    keywords:
      "#手比嘴快 #材料費好貴 #做完再睡",

    desc:
      "嘴上說下次絕對不要做這麼大，下一次還是做得更大。\n\n" +

      "比起一直討論作品應該長什麼樣子，你更想直接拿材料試試看。做壞了就重來，缺什麼就去買，買完才發現這個月的生活費又少了一截。\n\n" +

      "你很習慣把事情做完才休息，但有時候做到最後，連自己到底是喜歡這件事，還是單純不甘心放棄，都有點分不清楚。",

    buddy:
      "同頻：你才土勒\n" +
      "互補：混泥土\n\n" +
      "你才土勒可以陪你一邊趕工一邊抱怨。混泥土則能幫你整理那些做到一半才突然冒出來的想法。",

    aspects: {

      happiness:
        "原本一直失敗的東西終於成功了，作品裝好後站遠一點看，發現它真的跟自己想像中的差不多。\n\n" +

        "那個瞬間會突然覺得，前幾天熬夜、重做、跑材料行，好像都還算值得。",

      unhappiness:
        "作品快完成了，偏偏在最後一步出問題。材料又不夠，店家已經關門，明天早上還要評圖。\n\n" +

        "最讓你難受的可能不是累，而是已經花了這麼多時間和錢，最後卻還是沒有做出自己想要的樣子。",

      love:
        "你不一定很會講浪漫的話，但對方有事情需要幫忙，你通常會直接想辦法處理。\n\n" +

        "可能是幫忙搬東西、修東西，或是在對方忙到沒時間吃飯時順便帶一份過去。不過忙起來的你，有時候真的會忘記另一個人也在等你。",

      work:
        "你喜歡看得見進度的工作，今天做了什麼、完成了多少，最好都能有具體成果。\n\n" +

        "你不怕花時間學新東西，但要小心把熱情當成免費加班的理由。喜歡做一件事，不代表每次都必須犧牲睡眠和生活費。"

    }

  },


  // ========================================
  // TYPE E：混泥土
  // ========================================

  E: {

    tag: "TYPE E · 分組群組的管理員",

    emoji: "🏗️",

    image: "e.png",

    title: "混泥土",

    keywords:
      "#大家先聽我說 #很會把東西湊起來 #又是我收尾",

    desc:
      "分組群組安靜三天，你通常是先開口問大家進度的人。\n\n" +

      "你很喜歡聽不同的人講自己的想法，也常常能把原本沒什麼關係的東西湊成一個完整的作品。遇到意見不合時，還會下意識想幫大家找一個都能接受的做法。\n\n" +

      "但你也很容易從「我幫忙一下」變成「算了，全部給我做」。嘴上說沒關係，心裡其實已經記得誰又沒有交東西了。",

    buddy:
      "同頻：你才土勒\n" +
      "互補：發霉的土\n\n" +
      "你才土勒總是有新的事情可以跟你聊。發霉的土則可能在你忙著照顧所有人的時候，提醒你也可以先休息一下。",

    aspects: {

      happiness:
        "大家原本各有各的想法，討論了好幾次之後，終於找到一個每個人都願意投入的方向。\n\n" +

        "或者活動結束後，大家一起收拾場地、吃飯，回想剛剛發生的事情。你喜歡的不只是成果，也包括一起完成它的過程。",

      unhappiness:
        "你已經提醒了好幾次，還是有人在截止前才說自己做不完。最後大家都順利交了作業，只有你知道自己多花了多少時間。\n\n" +

        "你希望別人能主動負責，而不是每次都等你開口。",

      love:
        "你喜歡兩個人一起安排生活，討論去哪裡、吃什麼，甚至想像以後要住在什麼地方。\n\n" +

        "遇到問題時，你通常願意先想辦法磨合。但有時候太習慣替對方著想，反而忘記問自己，這樣的相處方式是不是自己真正想要的。",

      work:
        "你很適合需要跟不同人合作的事情，像是展覽、企劃、設計或活動製作。\n\n" +

        "你不一定要當最厲害的那個人，但希望自己參與的事情能順利完成。只是別讓自己變成那個什麼都會、所以什麼都要做的人。"

    }

  },


  // ========================================
  // TYPE F：不知名土
  // ========================================

  F: {

    tag: "TYPE F · 目前尚未分類",

    emoji: "🛸",

    image: "f.png",

    title: "不知名土",

    keywords:
      "#今天跟昨天不一樣 #先試試看 #還沒想好",

    desc:
      "看到別系的作品會想學，買了新材料也可能放半年才拆封。\n\n" +

      "你對很多事情都有一點興趣，但真的要你選一個方向，又覺得好像沒有哪個特別非做不可。有時候很想努力，有時候只想好好過完今天。\n\n" +

      "你可能還沒找到一件願意長期投入的事情，也可能只是還不想那麼早決定自己要成為什麼樣的人。",

    buddy:
      "同頻：發霉的土\n" +
      "互補：這太土了\n\n" +
      "發霉的土不會一直催你說出答案。這太土了則可能透過幾個問題，讓你發現自己其實沒有想像中那麼沒有方向。",

    aspects: {

      happiness:
        "今天沒有非完成不可的事情，可以臨時決定去哪裡、做什麼。走進一間原本沒打算去的店，看到一件很奇怪卻很喜歡的東西。\n\n" +

        "有時候沒有特別安排的一天，反而比計畫得很完整的一天更讓你開心。",

      unhappiness:
        "大家開始討論畢業後要做什麼，有人準備考研究所，有人已經找到實習，只有你還不知道自己想去哪裡。\n\n" +

        "你不一定真的沒有想法，只是當別人一直問你有什麼計畫時，會突然覺得自己是不是落後了。",

      love:
        "你喜歡跟對方一起嘗試沒做過的事情，也希望兩個人可以保留自己的生活。\n\n" +

        "但你有時候連自己的感受都還沒想清楚，就先用一句「都可以」帶過。對方可能以為你不在意，其實你只是還不知道該怎麼回答。",

      work:
        "你可能會想試試不同的工作，不一定想把自己限制在現在讀的科系裡。\n\n" +

        "比起立刻找到一份做一輩子的工作，你更想知道自己到底喜歡怎樣的生活。不過如果每件事都只試一下就放著，也可能很難累積真正屬於自己的經驗。"

    }

  }

};


// ==========================================
// 測驗狀態
// ==========================================

let currentIndex = 0;

let answerHistory = [];

let currentWinnerType = "A";

let currentAspect = "happiness";

let currentScores = {
  A: 0,
  B: 0,
  C: 0,
  D: 0,
  E: 0,
  F: 0
};

let isQuizFinished = false;


// ==========================================
// 取得 HTML 元件
// ==========================================

const startScreen =
  document.getElementById("start-screen");

const quizScreen =
  document.getElementById("quiz-screen");

const resultScreen =
  document.getElementById("result-screen");


const startBtn =
  document.getElementById("start-btn");

const prevBtn =
  document.getElementById("prev-btn");

const copyBtn =
  document.getElementById("copy-btn");

const restartBtn =
  document.getElementById("restart-btn");


const progressText =
  document.getElementById("progress-text");

const progressFill =
  document.getElementById("progress-fill");

const questionText =
  document.getElementById("question-text");

const optionsList =
  document.getElementById("options-list");


const resultTag =
  document.getElementById("result-tag");

const scoreSummary =
  document.getElementById("score-summary");

const resultArt =
  document.getElementById("result-art");

const resultTitle =
  document.getElementById("result-title");

const resultKeywords =
  document.getElementById("result-keywords");

const resultDesc =
  document.getElementById("result-desc");

const buddyBox =
  document.getElementById("buddy-box");

const aspectPanel =
  document.getElementById("aspect-panel");

const aspectTabs =
  document.querySelectorAll(".aspect-tab");


// ==========================================
// 切換頁面
// ==========================================

function showScreen(targetScreen) {

  [
    startScreen,
    quizScreen,
    resultScreen
  ].forEach((screen) => {

    if (screen) {
      screen.classList.remove("active");
    }

  });

  if (targetScreen) {
    targetScreen.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });

}


// ==========================================
// 顯示目前題目
// ==========================================

function renderQuestion() {

  const current = questions[currentIndex];

  if (!current) {
    return;
  }

  // 顯示進度文字

  progressText.textContent =
    `第 ${currentIndex + 1} / ${questions.length} 題`;


  // 更新進度條

  progressFill.style.width =
    `${((currentIndex + 1) / questions.length) * 100}%`;


  // 第一題不能返回上一題

  prevBtn.disabled = currentIndex === 0;


  // 顯示題目

  questionText.textContent = current.question;


  // 清除上一題的選項

  optionsList.innerHTML = "";


  // 取得之前選擇的答案

  const previousAnswer =
    answerHistory[currentIndex];


  // 建立每個選項按鈕

  current.options.forEach((option) => {

    const btn = document.createElement("button");

    btn.type = "button";

    btn.className = "option-btn";


    // 返回上一題時，標記原本選擇的答案

    if (
      previousAnswer &&
      previousAnswer.selectedKey === option.key
    ) {
      btn.classList.add("selected");
    }


    // 選項代號

    const keySpan =
      document.createElement("span");

    keySpan.className = "option-key";

    keySpan.textContent = option.key;


    // 選項文字

    const textSpan =
      document.createElement("span");

    textSpan.textContent = option.text;


    btn.appendChild(keySpan);

    btn.appendChild(textSpan);


    // 點擊選項

    btn.addEventListener("click", () => {

      handleSelectOption(option);

    });


    optionsList.appendChild(btn);

  });

}


// ==========================================
// 玩家選擇答案
// ==========================================

function handleSelectOption(option) {

  if (isQuizFinished) {
    return;
  }


  // 紀錄答案及分數

  answerHistory[currentIndex] = {

    selectedKey: option.key,

    scores: option.scores

  };


  // 進入下一題

  currentIndex += 1;


  if (currentIndex < questions.length) {

    renderQuestion();

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

  } else {

    showResult();

  }

}


// ==========================================
// 計算六種人格分數
// ==========================================

function calculateScoresAndType() {

  const totalScores = {

    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0,
    F: 0

  };


  // 累加每一道題目的分數

  answerHistory.forEach((entry) => {

    if (!entry || !entry.scores) {
      return;
    }

    Object.entries(entry.scores).forEach(
      ([type, points]) => {

        totalScores[type] += points;

      }
    );

  });


  // 判斷 A～E 是否接近

  const coreScores = [

    totalScores.A,
    totalScores.B,
    totalScores.C,
    totalScores.D,
    totalScores.E

  ];


  const maxCore = Math.max(...coreScores);

  const minCore = Math.min(...coreScores);


  // F 型特殊判定
  // 保留原本的計分機制

  if (
    maxCore - minCore <= 3 &&
    totalScores.F >= maxCore - 2
  ) {

    return {

      winnerType: "F",

      totalScores

    };

  }


  // 尋找最高分的人格

  let winnerType = "A";

  let highestScore = -Infinity;


  Object.entries(totalScores).forEach(
    ([type, score]) => {

      if (score > highestScore) {

        highestScore = score;

        winnerType = type;

      }

    }
  );


  return {

    winnerType,

    totalScores

  };

}


// ==========================================
// 將測驗結果傳送到 Google 試算表
// ==========================================

function sendQuizStats(winnerType, totalScores) {

  if (
    !STATS_ENDPOINT_URL ||
    STATS_ENDPOINT_URL.includes("你的網址")
  ) {

    return;

  }


  // 整理每題的選項

  const answersText = answerHistory

    .map((item, idx) => {

      return `Q${idx + 1}:${item?.selectedKey || "-"}`;

    })

    .join(", ");


  // 傳送資料

  fetch(STATS_ENDPOINT_URL, {

    method: "POST",

    mode: "no-cors",

    headers: {

      "Content-Type": "text/plain;charset=UTF-8"

    },

    body: JSON.stringify({

      winnerType,

      winnerTitle: results[winnerType]?.title || "",

      scores: totalScores,

      answersText

    })

  })

  .catch((err) => {

    console.error("統計送出失敗：", err);

  });

}


// ==========================================
// 顯示四個人生面向
// ==========================================

function renderAspectPanel(type, aspect) {

  aspectTabs.forEach((tab) => {

    const isActive =
      tab.dataset.aspect === aspect;

    tab.classList.toggle(
      "active",
      isActive
    );

  });


  if (
    aspectPanel &&
    results[type]?.aspects?.[aspect]
  ) {

    aspectPanel.textContent =
      results[type].aspects[aspect];

  }

}


// ==========================================
// 顯示測驗結果
// ==========================================

function showResult() {

  // 避免重複送出測驗結果

  if (isQuizFinished) {
    return;
  }

  isQuizFinished = true;


  // 計算人格分數

  const {
    winnerType,
    totalScores
  } = calculateScoresAndType();


  currentWinnerType = winnerType;

  currentScores = totalScores;

  currentAspect = "happiness";


  // 重設複製按鈕

  if (copyBtn) {

    copyBtn.textContent =
      "複製結果去跟同學對照";

  }


  const result = results[winnerType];


  // 人格分類

  if (resultTag) {

    resultTag.textContent = result.tag;

  }


  // 顯示六種人格分數

  if (scoreSummary) {

    scoreSummary.textContent =

      `A:${totalScores.A} ` +
      `B:${totalScores.B} ` +
      `C:${totalScores.C} ` +
      `D:${totalScores.D} ` +
      `E:${totalScores.E} ` +
      `F:${totalScores.F}`;

  }


  // 顯示人格圖片

  if (resultArt) {

    resultArt.innerHTML = "";


    if (result.image) {

      const img = document.createElement("img");

      img.src = result.image;

      img.alt = result.title;

      img.className = "art-img";


      // 如果圖片載入失敗，改用 Emoji

      img.onerror = () => {

        resultArt.textContent = result.emoji;

      };


      resultArt.appendChild(img);

    } else {

      resultArt.textContent = result.emoji;

    }

  }


  // 人格名稱

  if (resultTitle) {

    resultTitle.textContent = result.title;

  }


  // 人格關鍵字

  if (resultKeywords) {

    resultKeywords.textContent =
      result.keywords;

  }


  // 人格描述

  if (resultDesc) {

    resultDesc.textContent =
      result.desc;

  }


  // 同頻與互補

  if (buddyBox) {

    buddyBox.textContent =
      result.buddy;

  }


  // 預設顯示幸福面向

  renderAspectPanel(
    currentWinnerType,
    currentAspect
  );


  // 傳送統計資料

  sendQuizStats(
    winnerType,
    totalScores
  );


  // 切換到結果頁

  showScreen(resultScreen);

}


// ==========================================
// 建立分享文字
// ==========================================

function buildShareText() {

  const result =
    results[currentWinnerType];


  return [

    "【你是哪一種土？】",

    "",

    `我是「${result.title}」`,

    result.tag,

    result.keywords,

    "",

    "【我的土壤樣貌】",

    result.desc,

    "",

    "【幸福】",

    result.aspects.happiness,

    "",

    "【不幸福】",

    result.aspects.unhappiness,

    "",

    "【愛情】",

    result.aspects.love,

    "",

    "【麵包】",

    result.aspects.work,

    "",

    "【同頻與互補】",

    result.buddy,

    "",

    "【人格分數】",

    `A=${currentScores.A} / ` +
    `B=${currentScores.B} / ` +
    `C=${currentScores.C} / ` +
    `D=${currentScores.D} / ` +
    `E=${currentScores.E} / ` +
    `F=${currentScores.F}`,

    "",

    "台藝大｜大學幸福課 GROUP 1",

    window.location.href

  ].join("\n");

}


// ==========================================
// 開始測驗
// ==========================================

function startQuiz() {

  // 重設所有測驗資料

  currentIndex = 0;

  answerHistory = [];

  currentWinnerType = "A";

  currentAspect = "happiness";

  isQuizFinished = false;


  currentScores = {

    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0,
    F: 0

  };


  // 切換到題目頁

  showScreen(quizScreen);


  // 顯示第一題

  renderQuestion();

}


// ==========================================
// 開始測驗按鈕
// ==========================================

if (startBtn) {

  startBtn.addEventListener(
    "click",
    startQuiz
  );

}


// ==========================================
// 返回上一題
// ==========================================

if (prevBtn) {

  prevBtn.addEventListener("click", () => {

    if (currentIndex > 0) {

      currentIndex -= 1;

      renderQuestion();

      window.scrollTo({
        top: 0,
        behavior: "auto"
      });

    }

  });

}


// ==========================================
// 重新測驗按鈕
// ==========================================

if (restartBtn) {

  restartBtn.addEventListener(
    "click",
    startQuiz
  );

}


// ==========================================
// 複製測驗結果
// ==========================================

if (copyBtn) {

  copyBtn.addEventListener("click", async () => {

    const text = buildShareText();


    try {

      await navigator.clipboard.writeText(text);

      copyBtn.textContent =
        "已複製！快去跟同學對照";

    } catch (error) {

      // 如果瀏覽器不支援 Clipboard API
      // 使用備用複製方式

      const textarea =
        document.createElement("textarea");

      textarea.value = text;

      textarea.style.position = "fixed";

      textarea.style.opacity = "0";

      document.body.appendChild(textarea);

      textarea.select();

      let copied = false;


      try {

        copied = document.execCommand("copy");

      } catch {

        copied = false;

      }


      textarea.remove();


      if (copied) {

        copyBtn.textContent =
          "已複製！快去跟同學對照";

      } else {

        copyBtn.textContent =
          "複製失敗，請再試一次";

      }

    }

  });

}


// ==========================================
// 幸福、不幸福、愛情、麵包切換
// ==========================================

aspectTabs.forEach((tab) => {

  tab.addEventListener("click", () => {

    currentAspect =
      tab.dataset.aspect;


    renderAspectPanel(

      currentWinnerType,

      currentAspect

    );

  });

});