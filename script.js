// ★ Apps Script「網頁應用程式」網址：
const STATS_ENDPOINT_URL = "https://script.google.com/macros/s/AKfycbw_ZKauRuMP8yFmg9igkobx9gP2bDP_coYMwlk5NjlKYOmACWgnfCuU3lnMUiOKr-hoFw/exec";

// 6 種角色代號對照：
// A: 你才土勒（情緒起伏強烈、很有生命力、很有分享欲）
// B: 發霉的土（觀察力強、默默無名、淡淡的）
// C: 這太土了（思辯型、客觀理性同時冷血）
// D: 快吐土了（實踐工藝類、荷包哭哭、行動派先做再說）
// E: 混泥土（連結設計敘事策展、通識課沒我不行）
// F: 不知名土（很神奇神秘、每個屬性都不強烈、未開發的部分）

const questions = [
  {
    question: "1. 靈感造訪你時，是以什麼形式出現？",
    options: [
      { key: "A", text: "突然閃過的畫面或影像", scores: { A: 2, C: 1 } },
      { key: "B", text: "日常生活中的某個細節", scores: { B: 2, D: 1 } },
      { key: "C", text: "一個想法或問題", scores: { C: 2, E: 1 } },
      { key: "D", text: "情緒、感受或某段記憶", scores: { A: 1, E: 2 } },
      { key: "E", text: "與人交談時意外產生", scores: { E: 2, B: 1 } },
      { key: "F", text: "靈感？我通常是被死線召喚", scores: { D: 2, F: 2 } }
    ]
  },
  {
    question: "2. 如果重新選擇一次，你還會選擇台藝大嗎？",
    options: [
      { key: "A", text: "當然，還是會選擇這裡", scores: { A: 2, E: 1 } },
      { key: "B", text: "會，但想換一種生活方式", scores: { E: 1, D: 2 } },
      { key: "C", text: "可能會，當初也沒想太多", scores: { B: 1, F: 2 } },
      { key: "D", text: "不會，想去其他學校看看", scores: { C: 2, A: 1 } },
      { key: "E", text: "不確定，人生沒有存檔點", scores: { B: 2, F: 1 } }
    ]
  },
  {
    question: "3. 如果重新選擇一次，你還會選擇現在的科系嗎？若不會，你想換到哪個科系？",
    options: [
      { key: "A", text: "會，這就是我的歸屬", scores: { D: 2, A: 1 } },
      { key: "B", text: "會，但想嘗試其他領域", scores: { E: 2, C: 1 } },
      { key: "C", text: "不會，早就有其他心儀科系", scores: { C: 2, D: 1 } },
      { key: "D", text: "不會，但還不知道想去哪裡", scores: { B: 2, F: 1 } },
      { key: "E", text: "其實我對其他科系都很好奇", scores: { A: 1, E: 2 } },
      { key: "F", text: "可以直接讓我重開一局嗎？", scores: { F: 2, B: 1 } }
    ]
  },
  {
    question: "4. 現在填表格時，你更想做的事？",
    options: [
      { key: "A", text: "認真回答每一道題目", scores: { E: 2, D: 1 } },
      { key: "B", text: "趕快填完，還有其他事情", scores: { D: 2, C: 1 } },
      { key: "C", text: "邊填邊思考人生", scores: { B: 2, C: 1 } },
      { key: "D", text: "偷偷觀察其他人在做什麼", scores: { B: 2, A: 1 } },
      { key: "E", text: "研究這份問卷到底想測什麼", scores: { C: 2, F: 1 } },
      { key: "F", text: "我只想知道什麼時候結束", scores: { A: 1, F: 2 } }
    ]
  },
  {
    question: "5. 你昨天吃幾餐？",
    options: [
      { key: "A", text: "一餐", scores: { D: 2, B: 1 } },
      { key: "B", text: "兩餐", scores: { B: 2, C: 1 } },
      { key: "C", text: "三餐", scores: { E: 2, A: 1 } },
      { key: "D", text: "四餐或以上", scores: { A: 2, E: 1 } },
      { key: "E", text: "不記得，反正有吃", scores: { D: 1, F: 2 } },
      { key: "F", text: "精神食糧算一餐嗎？", scores: { C: 1, F: 2 } }
    ]
  },
  {
    question: "6. 你傾向群體／個體？",
    options: [
      { key: "A", text: "群體，我喜歡熱鬧", scores: { A: 2, E: 1 } },
      { key: "B", text: "群體，但需要自己的空間", scores: { E: 2, B: 1 } },
      { key: "C", text: "個體，我享受獨處", scores: { B: 2, C: 1 } },
      { key: "D", text: "個體，但不排斥與人合作", scores: { C: 2, D: 1 } },
      { key: "E", text: "看對象，跟對的人都可以", scores: { A: 1, E: 1 } },
      { key: "F", text: "我比較傾向躺平", scores: { F: 2, B: 1 } }
    ]
  },
  {
    question: "7. 當你要分享一件事時，你會：",
    options: [
      { key: "A", text: "想到什麼就直接說", scores: { A: 2, D: 1 } },
      { key: "B", text: "先整理好思緒再表達", scores: { C: 2, E: 1 } },
      { key: "C", text: "先觀察對方是否有興趣", scores: { B: 2, C: 1 } },
      { key: "D", text: "透過故事或例子慢慢帶出", scores: { E: 2, A: 1 } },
      { key: "E", text: "想很多，但最後沒說出口", scores: { B: 2, F: 1 } },
      { key: "F", text: "先傳給 AI 看看怎麼說", scores: { C: 1, F: 2 } }
    ]
  },
  {
    question: "8. 你昨天睡了多久？！",
    options: [
      { key: "A", text: "少於 4 小時", scores: { D: 2, A: 1 } },
      { key: "B", text: "4～6 小時", scores: { D: 2, E: 1 } },
      { key: "C", text: "6～8 小時", scores: { E: 2, C: 1 } },
      { key: "D", text: "8～10 小時", scores: { B: 2, F: 1 } },
      { key: "E", text: "超過 10 小時", scores: { B: 1, F: 2 } },
      { key: "F", text: "我的作息不受地球時間限制", scores: { F: 2, A: 1 } }
    ]
  },
  {
    question: "9. 創作時的狀態？",
    options: [
      { key: "A", text: "一旦開始就停不下來", scores: { D: 2, A: 1 } },
      { key: "B", text: "需要先規劃好才開始", scores: { C: 2, E: 1 } },
      { key: "C", text: "邊做邊想，走一步算一步", scores: { D: 1, E: 2 } },
      { key: "D", text: "靠感覺與當下的情緒推進", scores: { A: 2, B: 1 } },
      { key: "E", text: "一直修改，直到自己滿意", scores: { C: 1, D: 2 } },
      { key: "F", text: "創作前：雄心壯志；創作後：懷疑人生", scores: { A: 1, F: 2 } }
    ]
  },
  {
    question: "10. 如果今天完全沒有課，也沒有任何作業，你最可能？",
    options: [
      { key: "A", text: "終於可以好好創作", scores: { D: 2, B: 1 } },
      { key: "B", text: "出門走走，尋找新鮮事物", scores: { A: 2, E: 1 } },
      { key: "C", text: "看書、看電影或研究感興趣的事", scores: { C: 2, B: 1 } },
      { key: "D", text: "找朋友吃飯、聊天", scores: { A: 1, E: 2 } },
      { key: "E", text: "在家休息，享受自由", scores: { B: 2, F: 1 } },
      { key: "F", text: "睡醒再決定，醒不來就算了", scores: { F: 2, B: 1 } }
    ]
  },
  {
    question: "11. 你通常在幾點開始懷疑人生？",
    options: [
      { key: "A", text: "早上 8 點以前", scores: { D: 2, C: 1 } },
      { key: "B", text: "上午 8 點～12 點", scores: { B: 2, E: 1 } },
      { key: "C", text: "下午 12 點～6 點", scores: { E: 2, B: 1 } },
      { key: "D", text: "晚上 6 點～12 點", scores: { A: 2, C: 1 } },
      { key: "E", text: "凌晨 12 點以後", scores: { D: 2, A: 1 } },
      { key: "F", text: "不固定，人生隨時都有驚喜", scores: { F: 2, A: 1 } }
    ]
  },
  {
    question: "12. 你吃飯時會不會突然忘記自己在吃飯？",
    options: [
      { key: "A", text: "不會，我很專注在食物上", scores: { A: 2, D: 1 } },
      { key: "B", text: "偶爾，想到其他事情就忘了", scores: { E: 2, C: 1 } },
      { key: "C", text: "經常，尤其是想事情的時候", scores: { C: 2, B: 1 } },
      { key: "D", text: "會，常常吃完才發現自己吃完了", scores: { B: 2, D: 1 } },
      { key: "E", text: "不會，我吃飯速度很快", scores: { D: 2, E: 1 } },
      { key: "F", text: "什麼意思？吃飯還需要專注嗎？", scores: { F: 2, A: 1 } }
    ]
  },
  {
    question: "13. 如果明天世界末日，但你還有一份作業沒交，你會？",
    options: [
      { key: "A", text: "還是完成它，責任感不能丟", scores: { D: 2, E: 1 } },
      { key: "B", text: "先睡覺，明天再說", scores: { B: 2, F: 1 } },
      { key: "C", text: "把作業改成世界末日主題", scores: { A: 1, E: 2 } },
      { key: "D", text: "找教授討論能不能延期", scores: { E: 2, C: 1 } },
      { key: "E", text: "直接放棄，享受最後一天", scores: { A: 2, B: 1 } },
      { key: "F", text: "世界末日了還交什麼作業？", scores: { C: 2, F: 2 } }
    ]
  },
  {
    question: "14. 你認為自己目前最需要被拯救的是？",
    options: [
      { key: "A", text: "錢包", scores: { D: 2, A: 1 } },
      { key: "B", text: "睡眠", scores: { D: 2, B: 1 } },
      { key: "C", text: "創作能力", scores: { C: 2, B: 1 } },
      { key: "D", text: "時間管理", scores: { E: 2, D: 1 } },
      { key: "E", text: "精神狀態", scores: { A: 2, E: 1 } },
      { key: "F", text: "我的未來，以及我的頭髮", scores: { F: 2, C: 1 } }
    ]
  },
  {
    question: "15. 如果要完成一個團體創作，你通常會擔任什麼角色？",
    options: [
      { key: "A", text: "提出創意與想法的人", scores: { A: 2, E: 1 } },
      { key: "B", text: "負責觀察、蒐集資料的人", scores: { B: 2, C: 1 } },
      { key: "C", text: "統整概念與規劃方向的人", scores: { C: 2, E: 1 } },
      { key: "D", text: "實際動手製作、執行的人", scores: { D: 2, A: 1 } },
      { key: "E", text: "負責溝通協調、整合大家的人", scores: { E: 2, A: 1 } },
      { key: "F", text: "負責問「所以我們現在要做什麼？」的人", scores: { F: 2, B: 1 } }
    ]
  }
];

const results = {
  A: {
    tag: "TYPE A · 高濃度生命力",
    emoji: "🌋",
    image: "a.png",
    title: "你才土勒",
    keywords: "#情緒起伏強烈 #生命力爆棚 #分享欲滿點",
    desc: "情緒雷達永遠開到最大，開心就大笑、崩潰就哀嚎，對生活和創作有著驚人的熱情與分享欲。",
    buddy: "同頻：混泥土 ｜ 互補：這太土了（去問問身邊誰測出「這太土了」或「混泥土」吧！）",
    aspects: {
      happiness: "【幸福】當下有被聽見、被接住，或是跟喜歡的人一起笑到停不下來的瞬間，就是最純粹的幸福。",
      unhappiness: "【不幸福】情緒被壓抑或沒人懂的時候會特別難受，容易覺得孤單或不被理解。",
      love: "【愛情】喜歡就很投入、很真誠，需要互動、回應與情緒流動；愛得熱烈，但也怕冷場。",
      work: "【麵包／工作】適合需要熱忱、表達或現場感的工作；若每天只做重複枯燥的事，很快會覺得沒靈魂。"
    }
  },
  B: {
    tag: "TYPE B · 靜默系觀察家",
    emoji: "🍄",
    image: "b.png",
    title: "發霉的土",
    keywords: "#觀察力超強 #默默無名 #淡淡的卻很致命",
    desc: "習慣安靜待在角落，表面上淡淡的、不愛搶風頭，其實心裡早就把細節與荒謬看透透。",
    buddy: "同頻：不知名土 ｜ 互補：你才土勒（看看身邊誰測出「你才土勒」，或許剛好能幫你把話說出口。）",
    aspects: {
      happiness: "【幸福】沒有被打擾的安靜時光、剛好對上頻率的微小默契，以及不必假裝熱鬧的自在。",
      unhappiness: "【不幸福】長期被過度消耗、被迫社交，或覺得自己一直在隱形、不被看見時會慢慢發霉。",
      love: "【愛情】慢熱但很專注，傾向用觀察與陪伴去理解對方；不擅長浮誇告白，但細節裡藏著在意。",
      work: "【麵包／工作】擅長需要細心觀察、研究或獨立作業的任務；給空間比給壓力更能發揮實力。"
    }
  },
  C: {
    tag: "TYPE C · 冷靜拆解者",
    emoji: "🪨",
    image: "C.png",
    title: "這太土了",
    keywords: "#思辯型大腦 #客觀理性 #同時也有點冷血",
    desc: "總能退後一步冷靜拆解結構與盲點，客觀、理性，偶爾一針見血到顯得有點冷血。",
    buddy: "同頻：混泥土 ｜ 互補：快吐土了（去跟「快吐土了」聊聊，看看理性與實作撞在一起會變怎樣。）",
    aspects: {
      happiness: "【幸福】理清混亂、找到問題核心，或是跟能理性對話的人聊出新觀點時會很有成就感。",
      unhappiness: "【不幸福】陷入沒邏輯、情緒勒索或瞎忙內耗的局裡時，會覺得既浪費時間又無力。",
      love: "【愛情】重視尊重、邊界與溝通邏輯；不容易被甜言蜜語沖昏頭，一旦認同就會很穩定。",
      work: "【麵包／工作】在分析、企劃、判斷與解決問題上很強；對沒效率或空泛口號容忍度較低。"
    }
  },
  D: {
    tag: "TYPE D · 硬派實作狂",
    emoji: "🧱",
    image: "d.png",
    title: "快吐土了",
    keywords: "#實踐工藝派 #荷包在哭泣 #先做再說行動派",
    desc: "做了再說的實踐派，買材料不手軟、熬夜趕工不喊苦，雖然常常一邊做一邊覺得快吐土了。",
    buddy: "同頻：你才土勒 ｜ 互補：混泥土（找找身邊的「混泥土」，一起把腦洞跟實作接成完整作品。）",
    aspects: {
      happiness: "【幸福】看著腦中想法變成看得到、摸得到的作品完成那一刻，成就感直接拉滿。",
      unhappiness: "【不幸福】體力透支、死線壓境又加上存款見底時，會陷入「我到底為什麼在這裡」的懷疑人生。",
      love: "【愛情】行動派付出型，喜歡用實際行動照顧對方；但忙起來時容易忽略休息與陪伴節奏。",
      work: "【麵包／工作】執行力與抗壓性高，不怕動手做；但需要留意成本控管與不要把自己操壞。"
    }
  },
  E: {
    tag: "TYPE E · 萬能黏著劑",
    emoji: "🏗️",
    image: "e.png",
    title: "混泥土",
    keywords: "#敘事策展力 #跨界連結王 #通識課沒我不行",
    desc: "擅長把不同人、不同媒材和零散點子串成完整故事，是團隊裡最會整合與黏合的角色。",
    buddy: "同頻：你才土勒 ｜ 互補：發霉的土（跟「發霉的土」聊聊天，他們常會看到你沒注意到的細節。）",
    aspects: {
      happiness: "【幸福】看到原本散亂的想法被串起來、大家因為某個企劃或故事產生連結時會很有滿足感。",
      unhappiness: "【不幸福】當所有人的情緒與爛攤子都往自己身上倒、卻沒人幫忙撐住時，會覺得很心累。",
      love: "【愛情】重視理解、共同生活感與故事共鳴；擅長磨合與照顧關係，但也容易過度承擔。",
      work: "【麵包／工作】很適合策展、企劃、溝通協調或跨領域整合；關鍵是要記得留一點給自己。"
    }
  },
  F: {
    tag: "TYPE F · 薛丁格的土",
    emoji: "🛸",
    image: "f.png",
    title: "不知名土",
    keywords: "#神秘莫測 #屬性極度平均 #未開發的隱藏版",
    desc: "不受單一標籤限制，時而佛系、時而突然神來一筆，充滿尚未被完全開發的未知潛能。",
    buddy: "同頻：發霉的土 ｜ 互補：這太土了（看看誰跟你一樣測出「不知名土」，或找「這太土了」拆解一下。）",
    aspects: {
      happiness: "【幸福】沒有被框住、可以自由切換狀態，偶爾剛好撞見驚喜或靈感火花的時候。",
      unhappiness: "【不幸福】被硬逼著立刻定義自己、選邊站或照著死板劇本走時，會覺得渾身不對勁。",
      love: "【愛情】需要自由度與新鮮感，不喜歡被過度控制；跟能接住自己怪奇節奏的人最合拍。",
      work: "【麵包／工作】適合彈性高、能探索多元嘗試的環境；太僵化的制度容易讓潛能沉睡。"
    }
  }
};

let currentIndex = 0;
let answerHistory = [];
let currentWinnerType = "A";
let currentAspect = "happiness";
let currentScores = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const copyBtn = document.getElementById("copy-btn");
const restartBtn = document.getElementById("restart-btn");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");

const resultTag = document.getElementById("result-tag");
const scoreSummary = document.getElementById("score-summary");
const resultArt = document.getElementById("result-art");
const resultTitle = document.getElementById("result-title");
const resultKeywords = document.getElementById("result-keywords");
const resultDesc = document.getElementById("result-desc");
const buddyBox = document.getElementById("buddy-box");
const aspectPanel = document.getElementById("aspect-panel");
const aspectTabs = document.querySelectorAll(".aspect-tab");

function showScreen(targetScreen) {
  [startScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.classList.remove("active");
  });
  targetScreen.classList.add("active");
}

function renderQuestion() {
  const current = questions[currentIndex];
  progressText.textContent = `第 ${currentIndex + 1} / ${questions.length} 題`;
  progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  prevBtn.disabled = currentIndex === 0;

  questionText.textContent = current.question;
  optionsList.innerHTML = "";

  current.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `
      <span class="option-key">${option.key}</span>
      <span>${option.text}</span>
    `;
    btn.addEventListener("click", () => handleSelectOption(option));
    optionsList.appendChild(btn);
  });
}

function handleSelectOption(option) {
  answerHistory[currentIndex] = {
    selectedKey: option.key,
    scores: option.scores
  };
  currentIndex += 1;

  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function calculateScoresAndType() {
  const totalScores = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };

  answerHistory.forEach((entry) => {
    if (!entry || !entry.scores) return;
    Object.entries(entry.scores).forEach(([type, points]) => {
      totalScores[type] += points;
    });
  });

  const coreScores = [totalScores.A, totalScores.B, totalScores.C, totalScores.D, totalScores.E];
  const maxCore = Math.max(...coreScores);
  const minCore = Math.min(...coreScores);

  if (maxCore - minCore <= 3 && totalScores.F >= maxCore - 2) {
    return { winnerType: "F", totalScores };
  }

  let winnerType = "A";
  let highestScore = -Infinity;

  Object.entries(totalScores).forEach(([type, score]) => {
    if (score > highestScore) {
      highestScore = score;
      winnerType = type;
    }
  });

  return { winnerType, totalScores };
}

function sendQuizStats(winnerType, totalScores) {
  if (!STATS_ENDPOINT_URL || STATS_ENDPOINT_URL.includes("你的網址")) return;

  const answersText = answerHistory
    .map((item, idx) => `Q${idx + 1}:${item?.selectedKey || "-"}`)
    .join(", ");

  fetch(STATS_ENDPOINT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      winnerType,
      winnerTitle: results[winnerType]?.title || "",
      scores: totalScores,
      answersText
    })
  }).catch((err) => console.error("統計送出失敗：", err));
}

function renderAspectPanel(type, aspect) {
  aspectTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.aspect === aspect);
  });
  if (aspectPanel && results[type]?.aspects?.[aspect]) {
    aspectPanel.textContent = results[type].aspects[aspect];
  }
}

function showResult() {
  const { winnerType, totalScores } = calculateScoresAndType();
  currentWinnerType = winnerType;
  currentScores = totalScores;
  currentAspect = "happiness";
  if (copyBtn) {
    copyBtn.textContent = "複製結果去跟同學對照";
  }

  const result = results[winnerType];
  if (resultTag) resultTag.textContent = result.tag;
  if (scoreSummary) {
    scoreSummary.textContent = `A:${totalScores.A} B:${totalScores.B} C:${totalScores.C} D:${totalScores.D} E:${totalScores.E} F:${totalScores.F}`;
  }

  if (resultArt) {
    if (result.image) {
      resultArt.innerHTML = `<img src="${result.image}" alt="${result.title}" class="art-img" />`;
    } else {
      resultArt.textContent = result.emoji;
    }
  }

  if (resultTitle) resultTitle.textContent = result.title;
  if (resultKeywords) resultKeywords.textContent = result.keywords;
  if (resultDesc) resultDesc.textContent = result.desc;
  if (buddyBox) buddyBox.textContent = result.buddy;

  renderAspectPanel(currentWinnerType, currentAspect);
  sendQuizStats(winnerType, totalScores);
  showScreen(resultScreen);
}

function buildShareText() {
  const result = results[currentWinnerType];
  return [
    `我是「${result.title}」(${result.tag})`,
    result.keywords,
    `分數：A=${currentScores.A} / B=${currentScores.B} / C=${currentScores.C} / D=${currentScores.D} / E=${currentScores.E} / F=${currentScores.F}`,
    result.aspects.happiness,
    result.aspects.unhappiness,
    result.aspects.love,
    result.aspects.work
  ].join("\n");
}

function startQuiz() {
  currentIndex = 0;
  answerHistory = [];
  showScreen(quizScreen);
  renderQuestion();
}

if (startBtn) {
  startBtn.addEventListener("click", startQuiz);
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  });
}

if (restartBtn) {
  restartBtn.addEventListener("click", startQuiz);
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const text = buildShareText();
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = "已複製！快去跟同學對照";
    } catch {
      copyBtn.textContent = "可手動長按複製結果";
    }
  });
}

aspectTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentAspect = tab.dataset.aspect;
    renderAspectPanel(currentWinnerType, currentAspect);
  });
});