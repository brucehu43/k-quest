/* K-Quest v2.0.0 韓語課程資料：6 章 × 4 關 × 13 題 = 312 題。拼音依實際發音標示（含連音、鼻音化、激音化）。 */
window.KQUEST_CURRICULUM_KO = {
 "version": "2.0.0",
 "language": "ko-KR",
 "chapters": [
  {
   "id": 1,
   "title": "40 音與發音規則",
   "titleKo": "한글과 발음",
   "desc": "從零開始認識韓文字母",
   "icon": "🔤",
   "stages": [
    {
     "id": "s01",
     "number": 1,
     "chapter": 1,
     "title": "基本母音 10 音",
     "subtitle": "ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ 一次搞懂",
     "icon": "🌱",
     "accent": "from-azure to-skyGlow",
     "points": ["韓文字是「拼」出來的：子音＋母音組成一個方塊字。母音單獨出現時，前面要放不發音的 ㅇ，例如 ㅏ → 아。", "長豎類母音（ㅏㅑㅓㅕㅣ）寫在子音右邊；長橫類母音（ㅗㅛㅜㅠㅡ）寫在子音下面。", "短橫多一劃就多一個 y 音：ㅏ a → ㅑ ya、ㅓ eo → ㅕ yeo、ㅗ o → ㅛ yo、ㅜ u → ㅠ yu。", "最容易混淆的是 ㅓ（嘴巴放鬆張開）和 ㅗ（嘴唇嘟圓），先學會看嘴型就分得開。"],
     "questions": [
      {
       "id": "s01-q01",
       "type": "write",
       "prompt": "描寫「ㅏ」",
       "targetChar": "ㅏ",
       "text": "아",
       "meaning": "母音 ㅏ（a）",
       "tip": "先寫長豎，再寫右邊短橫。嘴巴自然張大，唸「啊」。",
       "romanization": "a"
      },
      {
       "id": "s01-q02",
       "type": "listen",
       "text": "아",
       "meaning": "母音 ㅏ",
       "tip": "ㅏ 的嘴巴張得最大，唸「啊」；短橫在直線右邊。",
       "options": ["우", "어", "아", "오"],
       "answer": 2,
       "prompt": "聽到的是哪一個？",
       "romanization": "a"
      },
      {
       "id": "s01-q03",
       "type": "write",
       "prompt": "描寫「ㅓ」",
       "targetChar": "ㅓ",
       "text": "어",
       "meaning": "母音 ㅓ（eo）",
       "tip": "先寫左邊短橫，再寫長豎。嘴巴放鬆微張、嘴唇不要嘟圓，介於「喔」與「呃」之間。",
       "romanization": "eo"
      },
      {
       "id": "s01-q04",
       "type": "listen",
       "text": "어",
       "meaning": "母音 ㅓ",
       "tip": "ㅓ 嘴唇放鬆張開；ㅗ 要把嘴唇嘟圓往前，這是初學者最常混淆的一組。",
       "options": ["어", "오", "우", "으"],
       "answer": 0,
       "prompt": "聽到的是哪一個？注意嘴唇有沒有嘟圓",
       "romanization": "eo"
      },
      {
       "id": "s01-q05",
       "type": "write",
       "prompt": "描寫「ㅗ」",
       "targetChar": "ㅗ",
       "text": "오",
       "meaning": "母音 ㅗ（o）",
       "tip": "先寫上方短豎，再寫長橫。嘴唇嘟圓，唸「喔」。",
       "romanization": "o"
      },
      {
       "id": "s01-q06",
       "type": "read",
       "text": "야",
       "meaning": "母音 ㅑ",
       "tip": "ㅏ 多一劃短橫變成 ㅑ，前面就多一個 y 音：a → ya。",
       "options": ["a", "ya", "yeo", "yu"],
       "answer": 1,
       "stem": "야",
       "prompt": "這個母音怎麼唸？",
       "hideRom": true,
       "romanization": "ya"
      },
      {
       "id": "s01-q07",
       "type": "write",
       "prompt": "描寫「ㅜ」",
       "targetChar": "ㅜ",
       "text": "우",
       "meaning": "母音 ㅜ（u）",
       "tip": "先寫長橫，再寫下方短豎。嘴唇嘟得比 ㅗ 更小，唸「屋」。",
       "romanization": "u"
      },
      {
       "id": "s01-q08",
       "type": "listen",
       "text": "여",
       "meaning": "母音 ㅕ",
       "tip": "ㅕ 是 ㅓ 加一劃，嘴型同 ㅓ 不嘟圓，前面多一個 y 音。",
       "options": ["요", "유", "여", "야"],
       "answer": 2,
       "prompt": "聽到的是哪一個？",
       "romanization": "yeo"
      },
      {
       "id": "s01-q09",
       "type": "write",
       "prompt": "描寫「ㅡ」",
       "targetChar": "ㅡ",
       "text": "으",
       "meaning": "母音 ㅡ（eu）",
       "tip": "從左到右一橫。牙齒輕合、嘴角往兩邊拉平，發「ㄜ」但嘴型扁平，中文沒有完全一樣的音。",
       "romanization": "eu"
      },
      {
       "id": "s01-q10",
       "type": "read",
       "text": "유",
       "meaning": "母音 ㅠ",
       "tip": "ㅜ 有一條短豎唸 u；ㅠ 有兩條短豎唸 yu。",
       "options": ["여", "요", "유", "우"],
       "answer": 2,
       "stem": "yu",
       "prompt": "「牛奶」是 우유，下面哪個字的羅馬拼音是 yu？",
       "hideRom": true,
       "romanization": "yu"
      },
      {
       "id": "s01-q11",
       "type": "listen",
       "text": "아이",
       "meaning": "小孩",
       "tip": "아이（小孩）＝ 아 + 이。오이 是小黃瓜、여우 是狐狸、우유 是牛奶。",
       "options": ["여우", "오이", "우유", "아이"],
       "answer": 3,
       "prompt": "聽聽看，這個單字是什麼？",
       "romanization": "a-i"
      },
      {
       "id": "s01-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "우유",
       "meaning": "牛奶",
       "tip": "우유 兩個音嘴唇都要嘟圓，第二個字多一個 y 音。",
       "tiles": ["우", "유", "여", "오"],
       "romanization": "u-yu"
      },
      {
       "id": "s01-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "오이",
       "meaning": "小黃瓜",
       "tip": "先把嘴唇嘟圓唸 오，再把嘴角往兩側拉開唸 이。",
       "romanization": "o-i"
      }
     ]
    },
    {
     "id": "s02",
     "number": 2,
     "chapter": 1,
     "title": "基本子音 14 音",
     "subtitle": "ㄱ～ㅎ 與平音／送氣音辨別",
     "icon": "🔤",
     "accent": "from-violetGlow to-azure",
     "points": ["14 個基本子音：ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ。每個都要配母音才能唸出來，練習時一律先配 ㅏ：가 나 다 라…", "平音 ㄱㄷㅂㅈ 氣流很輕；送氣音 ㅋㅌㅍㅊ 會噴出明顯氣流。把手放在嘴巴前面就能感覺差別。", "ㅇ 放在字頭不發音（아），放在字尾才唸 ng（앙）。", "ㅅ 遇到 ㅣ、ㅑ、ㅕ、ㅛ、ㅠ 時唸起來像 shi：시 = si（近似「西」）。"],
     "questions": [
      {
       "id": "s02-q01",
       "type": "write",
       "prompt": "描寫「가」",
       "targetChar": "가",
       "text": "가",
       "meaning": "子音 ㄱ ＋ 母音 ㅏ",
       "tip": "ㄱ 一筆寫完：橫折往左下。平音 ㄱ 氣流很輕，介於 g 與 k 之間。",
       "romanization": "ga"
      },
      {
       "id": "s02-q02",
       "type": "listen",
       "text": "카",
       "meaning": "送氣音 ㅋ＋ㅏ",
       "tip": "카 會噴出明顯氣流；가 幾乎沒有。ㅋ 就是 ㄱ 中間多一橫。",
       "options": ["하", "타", "가", "카"],
       "answer": 3,
       "prompt": "送氣還是不送氣？聽聽看",
       "romanization": "ka"
      },
      {
       "id": "s02-q03",
       "type": "write",
       "prompt": "描寫「나」",
       "targetChar": "나",
       "text": "나",
       "meaning": "我（半語）",
       "tip": "ㄴ 一筆寫完：豎折向右。나 也是「我」的半語說法。",
       "romanization": "na"
      },
      {
       "id": "s02-q04",
       "type": "read",
       "text": "다",
       "meaning": "子音 ㄷ＋ㅏ",
       "tip": "ㄷ 是平音 d；ㅌ 多一橫變送氣音 t；ㄹ 是彈舌音 r/l。",
       "options": ["타", "나", "라", "다"],
       "answer": 3,
       "stem": "da",
       "prompt": "哪一個字的發音是 da？",
       "hideRom": true,
       "romanization": "da"
      },
      {
       "id": "s02-q05",
       "type": "write",
       "prompt": "描寫「라」",
       "targetChar": "라",
       "text": "라",
       "meaning": "子音 ㄹ ＋ 母音 ㅏ",
       "tip": "ㄹ 分三筆：ㄱ、橫、ㄴ。在母音前舌尖輕彈上顎一下，不要捲舌。",
       "romanization": "ra"
      },
      {
       "id": "s02-q06",
       "type": "listen",
       "text": "바",
       "meaning": "平音 ㅂ＋ㅏ",
       "tip": "바 是平音，氣流輕；파 是送氣音，氣流強；마 是鼻音。",
       "options": ["파", "마", "바", "하"],
       "answer": 2,
       "prompt": "聽到的是哪一個？",
       "romanization": "ba"
      },
      {
       "id": "s02-q07",
       "type": "write",
       "prompt": "描寫「마」",
       "targetChar": "마",
       "text": "마",
       "meaning": "子音 ㅁ ＋ 母音 ㅏ",
       "tip": "ㅁ 分三筆：左豎、橫折、底橫，寫成方形。",
       "romanization": "ma"
      },
      {
       "id": "s02-q08",
       "type": "listen",
       "text": "나무",
       "meaning": "樹木",
       "tip": "나무 樹木、나라 國家、나비 蝴蝶、구두 皮鞋。",
       "options": ["樹木", "國家", "鞋子", "蝴蝶"],
       "answer": 0,
       "prompt": "聽聽看，這個單字是什麼意思？",
       "romanization": "na-mu"
      },
      {
       "id": "s02-q09",
       "type": "read",
       "text": "하",
       "meaning": "子音 ㅎ＋ㅏ",
       "tip": "ㅎ 是從喉嚨輕吐的 h。看起來像戴帽子的 ㅇ。",
       "options": ["ha", "a", "ga", "ba"],
       "answer": 0,
       "stem": "하",
       "prompt": "這個字怎麼唸？",
       "hideRom": true,
       "romanization": "ha"
      },
      {
       "id": "s02-q10",
       "type": "write",
       "prompt": "描寫「하」",
       "targetChar": "하",
       "text": "하다",
       "meaning": "做（動詞原形）",
       "tip": "ㅎ 分三筆：上短劃、長橫、圓圈。하다（做）是韓文最常用的動詞之一。",
       "romanization": "ha-da"
      },
      {
       "id": "s02-q11",
       "type": "listen",
       "text": "자다",
       "meaning": "睡覺（原形）",
       "tip": "자다 睡、차다 踢／冰冷、사다 買。ㅈ 平音、ㅊ 送氣音、ㅅ 摩擦音。",
       "options": ["사다", "하다", "차다", "자다"],
       "answer": 3,
       "prompt": "聽到的是哪一個？",
       "romanization": "ja-da"
      },
      {
       "id": "s02-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "바나나",
       "meaning": "香蕉",
       "tip": "바나나 是外來語。三個字都是「子音＋ㅏ」，剛好複習 ㅂ 和 ㄴ。",
       "tiles": ["나", "마", "바", "나", "파"],
       "romanization": "ba-na-na"
      },
      {
       "id": "s02-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "커피",
       "meaning": "咖啡",
       "tip": "兩個字都是送氣音，커 和 피 都要噴出氣流。韓文沒有 f，用 ㅍ 代替。",
       "romanization": "keo-pi"
      }
     ]
    },
    {
     "id": "s03",
     "number": 3,
     "chapter": 1,
     "title": "雙子音與複合母音",
     "subtitle": "ㄲㄸㅃㅆㅉ、ㅐㅔㅘㅝㅢ",
     "icon": "⚡",
     "accent": "from-amberGold to-violetGlow",
     "points": ["緊音 ㄲㄸㅃㅆㅉ：喉嚨先憋住再放開，完全不送氣，聽起來短促有力、音調偏高。", "同一組要三個一起練：가（輕）／카（噴氣）／까（憋緊）。", "ㅐ 和 ㅔ 在現代首爾話幾乎同音，都唸 e，靠單字記拼法即可。", "複合母音是兩個母音快速連起來：ㅗ+ㅏ=ㅘ（wa）、ㅜ+ㅓ=ㅝ（wo）、ㅡ+ㅣ=ㅢ（ui）。"],
     "questions": [
      {
       "id": "s03-q01",
       "type": "write",
       "prompt": "描寫「까」",
       "targetChar": "까",
       "text": "까",
       "meaning": "緊音 ㄲ ＋ ㅏ",
       "tip": "並排寫兩個小一點的 ㄱ。喉嚨先憋住再放開，不要噴氣。",
       "romanization": "kka"
      },
      {
       "id": "s03-q02",
       "type": "listen",
       "text": "빵",
       "meaning": "麵包",
       "tip": "빵 麵包（緊音）、방 房間（平音）。唸錯會變成「請給我房間」！",
       "options": ["빵", "망", "팡", "방"],
       "answer": 0,
       "prompt": "哪一個是「憋緊」的緊音？聽聽看",
       "romanization": "ppang"
      },
      {
       "id": "s03-q03",
       "type": "write",
       "prompt": "描寫「애」",
       "targetChar": "애",
       "text": "애",
       "meaning": "母音 ㅐ",
       "tip": "ㅐ 是 ㅏ 右邊再加一條長豎。嘴巴微張唸「ㄝ」。",
       "romanization": "ae"
      },
      {
       "id": "s03-q04",
       "type": "listen",
       "text": "딸기",
       "meaning": "草莓",
       "tip": "딸기 草莓，開頭是緊音 ㄸ。달 月亮（平音）、닭 雞、케이크 蛋糕。",
       "options": ["蛋糕", "雞", "月亮", "草莓"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ttal-gi"
      },
      {
       "id": "s03-q05",
       "type": "write",
       "prompt": "描寫「와」",
       "targetChar": "와",
       "text": "와",
       "meaning": "複合母音 ㅘ（wa）",
       "tip": "先寫 ㅗ 再寫 ㅏ。從嘟圓的嘴型快速滑到張開，唸「哇」。",
       "romanization": "wa"
      },
      {
       "id": "s03-q06",
       "type": "read",
       "text": "워",
       "meaning": "複合母音 ㅝ",
       "tip": "ㅜ + ㅓ = ㅝ。官方羅馬拼音寫 wo，實際接近「我」。",
       "options": ["we", "ui", "wo", "wa"],
       "answer": 2,
       "stem": "워",
       "prompt": "這個字怎麼唸？",
       "hideRom": true,
       "romanization": "wo"
      },
      {
       "id": "s03-q07",
       "type": "read",
       "text": "사과",
       "meaning": "蘋果",
       "tip": "과 = ㄱ + ㅘ（ㅗ+ㅏ），唸 gwa。",
       "options": ["ㄱ + ㅘ", "ㅋ + ㅘ", "ㄱ + ㅝ", "ㄲ + ㅏ"],
       "answer": 0,
       "stem": "과",
       "prompt": "「蘋果」的韓文是 사과，과 是由哪兩個部分組成？",
       "hideRom": true,
       "romanization": "sa-gwa"
      },
      {
       "id": "s03-q08",
       "type": "listen",
       "text": "의사",
       "meaning": "醫生",
       "tip": "字首的 의 要唸 ui：從扁嘴 ㅡ 快速滑到 ㅣ。이사 是搬家。",
       "options": ["의사", "와사", "이사", "외사"],
       "answer": 0,
       "prompt": "聽到的是哪一個？",
       "romanization": "ui-sa"
      },
      {
       "id": "s03-q09",
       "type": "write",
       "prompt": "描寫「씨」",
       "targetChar": "씨",
       "text": "씨",
       "meaning": "先生／小姐（稱呼）",
       "tip": "並排兩個小 ㅅ 再加 ㅣ。加在全名或名字後面：민수 씨。",
       "romanization": "ssi"
      },
      {
       "id": "s03-q10",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "아저씨",
       "meaning": "大叔、先生",
       "tip": "아저씨 最後是緊音 씨，不要唸成 시。",
       "tiles": ["시", "씨", "자", "아", "저"],
       "romanization": "a-jeo-ssi"
      },
      {
       "id": "s03-q11",
       "type": "listen",
       "text": "돼지",
       "meaning": "豬",
       "tip": "돼지 豬（ㅙ 唸 wae）、개 狗、고양이 貓、토끼 兔子。",
       "options": ["兔子", "貓", "豬", "狗"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "dwae-ji"
      },
      {
       "id": "s03-q12",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "진짜",
       "meaning": "真的",
       "tip": "짜 是緊音：憋住喉嚨再放開。韓劇裡最常聽到的一句：진짜？",
       "romanization": "jin-jja"
      },
      {
       "id": "s03-q13",
       "type": "write",
       "prompt": "描寫「왜」",
       "targetChar": "왜",
       "text": "왜",
       "meaning": "為什麼",
       "tip": "ㅙ = ㅗ + ㅐ，共五筆。單獨說 왜？就是「為什麼？」。",
       "romanization": "wae"
      }
     ]
    },
    {
     "id": "s04",
     "number": 4,
     "chapter": 1,
     "title": "收尾音 받침 與連音",
     "subtitle": "7 個代表音、한국어 怎麼連",
     "icon": "🔗",
     "accent": "from-skyGlow to-amberGold",
     "points": ["放在方塊字最下面的子音叫 받침（收尾音）。寫法很多，但只有 7 種發音：ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ。", "ㅅ ㅆ ㅈ ㅊ ㅌ ㅎ 當收尾音時都唸 ㄷ（舌尖頂住不放開）；ㅋ ㄲ 唸 ㄱ；ㅍ 唸 ㅂ。", "連音：收尾音後面遇到 ㅇ 開頭的字，收尾音會搬過去唸。한국어 → [한구거]、먹어요 → [머거요]。", "鼻音化：ㄱㄷㅂ 後面遇到 ㄴㅁ 會變鼻音。감사합니다 的 합니다 → [함니다]。"],
     "questions": [
      {
       "id": "s04-q01",
       "type": "write",
       "prompt": "描寫「한」",
       "targetChar": "한",
       "text": "한국",
       "meaning": "韓國",
       "tip": "上面 하、下面 ㄴ。收尾音 ㄴ 舌尖頂住上排牙齒後方，不能省略。",
       "romanization": "han-guk"
      },
      {
       "id": "s04-q02",
       "type": "listen",
       "text": "밥",
       "meaning": "飯",
       "tip": "收尾音 ㅂ 唸完雙唇要閉緊不放。방 房間、밤 夜晚／栗子、발 腳。",
       "options": ["방", "발", "밤", "밥"],
       "answer": 3,
       "prompt": "聽到的是哪一個？",
       "romanization": "bap"
      },
      {
       "id": "s04-q03",
       "type": "read",
       "text": "한국어",
       "meaning": "韓國語",
       "tip": "국 的收尾音 ㄱ 搬到 어 的位置，唸成 [한구거]。",
       "options": ["한구너", "한국거", "항구거", "한구거"],
       "answer": 3,
       "stem": "한국어",
       "prompt": "한국어 連音後實際怎麼唸？",
       "hideRom": true,
       "romanization": "han-gu-geo"
      },
      {
       "id": "s04-q04",
       "type": "write",
       "prompt": "描寫「국」",
       "targetChar": "국",
       "text": "국",
       "meaning": "湯",
       "tip": "由上到下：ㄱ、ㅜ、ㄱ。收尾音 ㄱ 用舌根擋住氣流，不要放開。",
       "romanization": "guk"
      },
      {
       "id": "s04-q05",
       "type": "listen",
       "text": "먹어요",
       "meaning": "吃（敬語）",
       "tip": "먹어요 連音唸 [머거요]。마셔요 喝、사요 買、봐요 看。",
       "options": ["喝", "吃", "看", "買"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "meo-geo-yo"
      },
      {
       "id": "s04-q06",
       "type": "read",
       "text": "옷",
       "meaning": "衣服",
       "tip": "ㅅ 當收尾音時唸 ㄷ，所以 옷 → [옫]。但 옷이 會連音成 [오시]。",
       "options": ["ㄷ", "ㄴ", "ㄱ", "ㅅ"],
       "answer": 0,
       "stem": "옷",
       "prompt": "옷（衣服）單獨唸時，收尾音 ㅅ 發什麼音？",
       "hideRom": true,
       "romanization": "ot"
      },
      {
       "id": "s04-q07",
       "type": "listen",
       "text": "강",
       "meaning": "江、河",
       "tip": "ㅇ 當收尾音唸 ng。간 是 n、감 是 m（雙唇閉上）、갈 是 l。",
       "options": ["간", "갈", "강", "감"],
       "answer": 2,
       "prompt": "收尾音是 ㄴ、ㅁ 還是 ㅇ？聽聽看",
       "romanization": "gang"
      },
      {
       "id": "s04-q08",
       "type": "write",
       "prompt": "描寫「물」",
       "targetChar": "물",
       "text": "물",
       "meaning": "水",
       "tip": "由上到下：ㅁ、ㅜ、ㄹ。收尾音 ㄹ 舌尖頂住上顎不放。",
       "romanization": "mul"
      },
      {
       "id": "s04-q09",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "감사합니다",
       "meaning": "謝謝（正式）",
       "tip": "寫的是 합니다，但 ㅂ 遇到 ㄴ 會鼻音化，唸 [감사함니다]。",
       "tiles": ["시", "함", "합", "니", "사", "감", "다"],
       "romanization": "gam-sa-ham-ni-da"
      },
      {
       "id": "s04-q10",
       "type": "listen",
       "text": "꽃",
       "meaning": "花",
       "tip": "꽃 花、꼭 一定、꿈 夢、끝 結尾。꽃 的收尾音 ㅊ 唸 ㄷ → [꼳]。",
       "options": ["꿈", "꽃", "끝", "꼭"],
       "answer": 1,
       "prompt": "聽到的是哪一個？",
       "romanization": "kkot"
      },
      {
       "id": "s04-q11",
       "type": "write",
       "prompt": "描寫「읽」",
       "targetChar": "읽",
       "text": "읽다",
       "meaning": "讀（原形）",
       "tip": "雙收尾音 ㄺ：先寫 ㄹ 再寫 ㄱ。읽어요 唸 [일거요]，兩個音都發出來。",
       "romanization": "ik-da"
      },
      {
       "id": "s04-q12",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "맛있어요",
       "meaning": "好吃",
       "tip": "連音唸 [마시써요]：맛 的 ㅅ 搬到 이，있 的 ㅆ 搬到 어。",
       "romanization": "ma-si-sseo-yo"
      },
      {
       "id": "s04-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "한국어",
       "meaning": "韓國語",
       "tip": "唸成 [한구거]，不要一個字一個字斷開。",
       "romanization": "han-gu-geo"
      }
     ]
    }
   ]
  },
  {
   "id": 2,
   "title": "生存溝通與數字",
   "titleKo": "인사와 숫자",
   "desc": "問候、自我介紹、數字與時間",
   "icon": "👋",
   "stages": [
    {
     "id": "s05",
     "number": 5,
     "chapter": 2,
     "title": "基礎問候與禮儀",
     "subtitle": "你好、謝謝、對不起、再見",
     "icon": "👋",
     "accent": "from-azure to-violetGlow",
     "points": ["對陌生人、長輩、店員一律用「-요」或「-니다」結尾的敬語；半語（안녕、고마워）只對好朋友或晚輩用。", "再見有兩種：對「要離開的人」說 안녕히 가세요；對「留在原地的人」說 안녕히 계세요。", "抱歉：죄송합니다 比 미안해요 更正式，撞到陌生人請用 죄송합니다。", "叫店員或引起注意：저기요！（不好意思！）"],
     "questions": [
      {
       "id": "s05-q01",
       "type": "listen",
       "text": "안녕하세요?",
       "meaning": "您好",
       "tip": "不分早中晚都能用的敬語問候。對朋友可以只說 안녕。",
       "options": ["再見", "您好", "對不起", "謝謝"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "an-nyeong-ha-se-yo?"
      },
      {
       "id": "s05-q02",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "안녕하세요?",
       "meaning": "您好",
       "tip": "하세요 的 ㅎ 在口語中很輕，自然連著唸就好。",
       "romanization": "an-nyeong-ha-se-yo?"
      },
      {
       "id": "s05-q03",
       "type": "read",
       "text": "감사합니다",
       "meaning": "謝謝",
       "tip": "正式的道謝。輕鬆一點可說 고마워요，對朋友說 고마워。",
       "options": ["沒關係", "不客氣", "謝謝", "對不起"],
       "answer": 2,
       "stem": "감사합니다",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "gam-sa-ham-ni-da"
      },
      {
       "id": "s05-q04",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "만나서 반갑습니다",
       "meaning": "很高興見到您",
       "tip": "만나서（因為見面）＋ 반갑습니다（高興）。初次見面必備。",
       "tiles": ["고마워요", "만나서", "반갑습니다", "만나"],
       "romanization": "man-na-seo ban-gap-seum-ni-da"
      },
      {
       "id": "s05-q05",
       "type": "listen",
       "text": "죄송합니다",
       "meaning": "對不起（正式）",
       "tip": "比 미안해요 正式。不小心撞到陌生人時用這句。",
       "options": ["謝謝", "沒關係", "對不起", "歡迎光臨"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "joe-song-ham-ni-da"
      },
      {
       "id": "s05-q06",
       "type": "read",
       "text": "안녕히 계세요",
       "meaning": "再見（請留步）",
       "tip": "계세요＝「請待著」，對留在原地的人說。對要走的人才說 가세요。",
       "options": ["안녕히 주무세요", "안녕히 계세요", "어서 오세요", "안녕히 가세요"],
       "answer": 1,
       "optionsRom": ["an-nyeong-hi ju-mu-se-yo", "an-nyeong-hi gye-se-yo", "eo-seo o-se-yo", "an-nyeong-hi ga-se-yo"],
       "stem": "（離開時對留下的人說）再見",
       "prompt": "你要離開店家，店員留在店裡。你該說哪一句？",
       "hideRom": true,
       "romanization": "an-nyeong-hi gye-se-yo"
      },
      {
       "id": "s05-q07",
       "type": "write",
       "prompt": "描寫「안」",
       "targetChar": "안",
       "text": "안녕",
       "meaning": "你好／再見（半語）",
       "tip": "안 = ㅇ + ㅏ + ㄴ。안녕 見面和道別都能用，只對親近的人說。",
       "romanization": "an-nyeong"
      },
      {
       "id": "s05-q08",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "괜찮아요",
       "meaning": "沒關係、還好",
       "tip": "唸 [괜차나요]：ㅎ 不發音，ㄴ 連到後面。",
       "romanization": "gwaen-cha-na-yo"
      },
      {
       "id": "s05-q09",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "처음 뵙겠습니다",
       "meaning": "初次見面",
       "tip": "很正式的初次見面用語，直譯是「第一次拜見您」。唸 [뵙껟씀니다]。",
       "tiles": ["만나서", "반가워요", "뵙겠습니다", "처음"],
       "romanization": "cheo-eum boep-get-seum-ni-da"
      },
      {
       "id": "s05-q10",
       "type": "listen",
       "text": "안녕히 가세요",
       "meaning": "再見（對要離開的人）",
       "tip": "가세요 來自 가다（走）。送別客人時用。",
       "options": ["晚安", "歡迎光臨", "請慢走，再見", "我開動了"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "an-nyeong-hi ga-se-yo"
      },
      {
       "id": "s05-q11",
       "type": "read",
       "text": "고마워",
       "meaning": "謝謝（半語）",
       "tip": "半語去掉了 요。對長輩或陌生人請用 감사합니다。",
       "options": ["고마워", "감사합니다", "죄송해요", "고맙습니다"],
       "answer": 0,
       "optionsRom": ["go-ma-wo", "gam-sa-ham-ni-da", "joe-song-hae-yo", "go-map-seum-ni-da"],
       "stem": "謝謝（半語）",
       "prompt": "對同年齡好朋友說「謝謝」，哪一句最自然？",
       "hideRom": true,
       "romanization": "go-ma-wo"
      },
      {
       "id": "s05-q12",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "저기요",
       "meaning": "不好意思（叫人）",
       "tip": "餐廳叫店員、路上問路都用這句開頭。",
       "romanization": "jeo-gi-yo"
      },
      {
       "id": "s05-q13",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "잘 부탁드립니다",
       "meaning": "請多多指教",
       "tip": "自我介紹的結尾常用。부탁＝拜託，드립니다＝「給」的謙讓語。",
       "tiles": ["부탁드립니다", "많이", "잘", "반갑습니다"],
       "romanization": "jal bu-tak-deu-rim-ni-da"
      }
     ]
    },
    {
     "id": "s06",
     "number": 6,
     "chapter": 2,
     "title": "自我介紹",
     "subtitle": "名字、國籍與職業",
     "icon": "🧑‍💼",
     "accent": "from-violetGlow to-skyGlow",
     "points": ["「我是～」：名詞有收尾音 ＋ 이에요；沒有收尾音 ＋ 예요。학생이에요（學生）、가수예요（歌手）。", "저 是謙稱的「我」，나 是對朋友的「我」。저는 ＝「我（主題）」。", "國籍＝國名＋사람：대만 사람（台灣人）、한국 사람（韓國人）。", "否定「不是～」：이／가 아니에요。저는 학생이 아니에요（我不是學生）。"],
     "questions": [
      {
       "id": "s06-q01",
       "type": "listen",
       "text": "저는 대만 사람이에요",
       "meaning": "我是台灣人",
       "tip": "대만＝台灣，사람＝人。사람 有收尾音，所以接 이에요。",
       "options": ["我是台灣人", "我是學生", "我是日本人", "我是韓國人"],
       "answer": 0,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "jeo-neun dae-man sa-ra-mi-e-yo"
      },
      {
       "id": "s06-q02",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "저는 대만 사람이에요",
       "meaning": "我是台灣人",
       "tip": "사람 有收尾音 ㅁ，接 이에요，連音唸 [사라미에요]。",
       "tiles": ["저는", "사람", "대만", "가", "예요", "이에요"],
       "romanization": "jeo-neun dae-man sa-ra-mi-e-yo"
      },
      {
       "id": "s06-q03",
       "type": "read",
       "text": "저는 가수예요",
       "meaning": "我是歌手",
       "tip": "名詞沒有收尾音 → 예요；有收尾音 → 이에요。",
       "options": ["예요", "이예요", "에요", "이에요"],
       "answer": 0,
       "optionsRom": ["ye-yo", "i-ye-yo", "e-yo", "i-e-yo"],
       "stem": "저는 가수___.",
       "prompt": "填空：가수（歌手）沒有收尾音，後面接什麼？",
       "hideRom": true,
       "romanization": "jeo-neun ga-su-ye-yo"
      },
      {
       "id": "s06-q04",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "저는 대만 사람이에요",
       "meaning": "我是台灣人",
       "tip": "中間不要停頓：[저는 대만 사라미에요]。",
       "romanization": "jeo-neun dae-man sa-ra-mi-e-yo"
      },
      {
       "id": "s06-q05",
       "type": "listen",
       "text": "이름이 뭐예요?",
       "meaning": "請問你叫什麼名字？",
       "tip": "이름＝名字，뭐＝什麼。更尊敬的問法是 성함이 어떻게 되세요？",
       "options": ["你的名字", "你的國籍", "你的職業", "你的年紀"],
       "answer": 0,
       "prompt": "對方在問你什麼？",
       "romanization": "i-reu-mi mwo-ye-yo?"
      },
      {
       "id": "s06-q06",
       "type": "read",
       "text": "저는 회사원이에요",
       "meaning": "我是上班族",
       "tip": "회사＝公司，회사원＝上班族。선생님 老師、의사 醫生、공무원 公務員。",
       "options": ["我是老師", "我是上班族", "我是醫生", "我是公務員"],
       "answer": 1,
       "stem": "저는 회사원이에요",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "jeo-neun hoe-sa-wo-ni-e-yo"
      },
      {
       "id": "s06-q07",
       "type": "write",
       "prompt": "描寫「저」",
       "targetChar": "저",
       "text": "저",
       "meaning": "我（謙稱）",
       "tip": "先寫 ㅈ，再寫 ㅓ（短橫朝左）。短橫若寫到右邊會變成 자。",
       "romanization": "jeo"
      },
      {
       "id": "s06-q08",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "저는 학생이 아니에요",
       "meaning": "我不是學生",
       "tip": "「不是」＝ 이／가 아니에요。학생 有收尾音，用 이。",
       "tiles": ["이", "이에요", "아니에요", "저는", "을", "학생"],
       "romanization": "jeo-neun hak-saeng-i a-ni-e-yo"
      },
      {
       "id": "s06-q09",
       "type": "listen",
       "text": "어느 나라 사람이에요?",
       "meaning": "你是哪一國人？",
       "tip": "어느＝哪一個，나라＝國家。回答：대만 사람이에요。",
       "options": ["你住哪裡？", "你是誰？", "你是哪一國人？", "你做什麼工作？"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "eo-neu na-ra sa-ra-mi-e-yo?"
      },
      {
       "id": "s06-q10",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "제 이름은 민수예요",
       "meaning": "我的名字是民秀",
       "tip": "제＝저의（我的）。민수 沒有收尾音，所以接 예요。",
       "romanization": "je i-reu-meun min-su-ye-yo"
      },
      {
       "id": "s06-q11",
       "type": "read",
       "text": "제 친구예요",
       "meaning": "是我的朋友",
       "tip": "친구 沒有收尾音 → 예요。韓文常省略主詞「他」。",
       "options": ["제 친구를 해요", "제 친구가 아니에요", "제 친구예요", "제 친구이에요"],
       "answer": 2,
       "optionsRom": ["je chin-gu-reul hae-yo", "je chin-gu-ga a-ni-e-yo", "je chin-gu-ye-yo", "je chin-gu-i-e-yo"],
       "stem": "他是我的朋友。",
       "prompt": "選出正確的韓文",
       "hideRom": true,
       "romanization": "je chin-gu-ye-yo"
      },
      {
       "id": "s06-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "제 직업은 요리사예요",
       "meaning": "我的職業是廚師",
       "tip": "직업 有收尾音用 은；요리사 沒有收尾音用 예요。",
       "tiles": ["직업", "요리사", "은", "제", "를", "이에요", "예요"],
       "romanization": "je ji-geo-beun yo-ri-sa-ye-yo"
      },
      {
       "id": "s06-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "저는 회사원이에요",
       "meaning": "我是上班族",
       "tip": "連音唸 [회사워니에요]。",
       "romanization": "jeo-neun hoe-sa-wo-ni-e-yo"
      }
     ]
    },
    {
     "id": "s07",
     "number": 7,
     "chapter": 2,
     "title": "數字與韓幣",
     "subtitle": "漢字數、固有數、金額",
     "icon": "💰",
     "accent": "from-amberGold to-azure",
     "points": ["漢字數（일 이 삼 사 오 육 칠 팔 구 십）：用在金額、日期、分鐘、電話、樓層。", "固有數（하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열）：用在數東西、幾點、年紀。", "固有數接量詞會變形：하나→한、둘→두、셋→세、넷→네、스물→스무。한 개、두 명、세 잔。", "金額以「萬」為單位，跟中文一樣：10,000 ＝ 만（前面不加 일）、35,000 ＝ 삼만 오천。"],
     "questions": [
      {
       "id": "s07-q01",
       "type": "listen",
       "text": "오천 원",
       "meaning": "5,000 韓元",
       "tip": "오＝5、천＝千。오만＝5 萬、사천＝4 千、구천＝9 千。",
       "options": ["4,000 韓元", "5,000 韓元", "50,000 韓元", "9,000 韓元"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "o-cheon won"
      },
      {
       "id": "s07-q02",
       "type": "read",
       "text": "일, 이, 삼",
       "meaning": "一、二、三",
       "tip": "하나, 둘, 셋 是固有數，用來數東西。",
       "options": ["열, 스물, 서른", "하나, 둘, 셋", "일, 이, 삼", "한, 두, 세"],
       "answer": 2,
       "optionsRom": ["yeol, seu-mul, seo-reun", "ha-na, dul, set", "il, i, sam", "han, du, se"],
       "stem": "1・2・3（用於金額、日期）",
       "prompt": "哪一組是「漢字數」的 1、2、3？",
       "hideRom": true,
       "romanization": "il, i, sam"
      },
      {
       "id": "s07-q03",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "하나, 둘, 셋",
       "meaning": "一、二、三（固有數）",
       "tip": "拍照時韓國人就是喊 하나, 둘, 셋！",
       "romanization": "ha-na, dul, set"
      },
      {
       "id": "s07-q04",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "커피 두 잔 주세요",
       "meaning": "請給我兩杯咖啡",
       "tip": "둘 後面接量詞要變 두。잔＝杯。",
       "tiles": ["커피", "주세요", "둘", "이", "두", "잔"],
       "romanization": "keo-pi du jan ju-se-yo"
      },
      {
       "id": "s07-q05",
       "type": "listen",
       "text": "만 이천 원",
       "meaning": "12,000 韓元",
       "tip": "만＝1 萬（前面不說 일），이천＝2 千。",
       "options": ["12,000 韓元", "10,200 韓元", "22,000 韓元", "2,000 韓元"],
       "answer": 0,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "man i-cheon won"
      },
      {
       "id": "s07-q06",
       "type": "read",
       "text": "삼만 오천 원",
       "meaning": "35,000 韓元",
       "tip": "金額用漢字數，不能用 세、다섯。",
       "options": ["사만 오천 원", "세만 다섯천 원", "삼천 오백 원", "삼만 오천 원"],
       "answer": 3,
       "optionsRom": ["sa-man o-cheon won", "se-man da-seot-cheon won", "sam-cheon o-baek won", "sam-man o-cheon won"],
       "stem": "35,000원",
       "prompt": "金額 35,000 怎麼唸？",
       "hideRom": true,
       "romanization": "sam-man o-cheon won"
      },
      {
       "id": "s07-q07",
       "type": "write",
       "prompt": "描寫「천」",
       "targetChar": "천",
       "text": "천",
       "meaning": "千",
       "tip": "ㅊ + ㅓ + ㄴ。韓幣最小紙鈔就是 천 원（1,000 韓元）。",
       "romanization": "cheon"
      },
      {
       "id": "s07-q08",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "이거 얼마예요?",
       "meaning": "這個多少錢？",
       "tip": "얼마＝多少（錢）。沒有收尾音，用 예요。",
       "tiles": ["몇", "얼마", "이에요", "예요", "이거"],
       "romanization": "i-geo eol-ma-ye-yo?"
      },
      {
       "id": "s07-q09",
       "type": "listen",
       "text": "네 명이에요",
       "meaning": "四位",
       "tip": "넷＋명 → 네 명。餐廳常問 몇 분이세요？（請問幾位？）",
       "options": ["2 位", "5 位", "3 位", "4 位"],
       "answer": 3,
       "prompt": "總共幾個人？聽聽看",
       "romanization": "ne myeong-i-e-yo"
      },
      {
       "id": "s07-q10",
       "type": "read",
       "text": "세 개",
       "meaning": "三個",
       "tip": "셋 接量詞變 세。개＝個。",
       "options": ["세 개", "네 개", "삼 개", "셋 개"],
       "answer": 0,
       "optionsRom": ["se gae", "ne gae", "sam gae", "set gae"],
       "stem": "三個",
       "prompt": "數物品時，「三個」要怎麼說？",
       "hideRom": true,
       "romanization": "se gae"
      },
      {
       "id": "s07-q11",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "얼마예요?",
       "meaning": "多少錢？",
       "tip": "購物最重要的一句。結尾語調上揚。",
       "romanization": "eol-ma-ye-yo?"
      },
      {
       "id": "s07-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "모두 만 오천 원이에요",
       "meaning": "總共是 15,000 韓元",
       "tip": "모두＝總共。원 有收尾音，用 이에요。",
       "tiles": ["이에요", "오천", "원", "모두", "천", "예요", "만"],
       "romanization": "mo-du man o-cheon wo-ni-e-yo"
      },
      {
       "id": "s07-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "한 개 주세요",
       "meaning": "請給我一個",
       "tip": "하나 變 한。手比著商品說這句就能買東西。",
       "romanization": "han gae ju-se-yo"
      }
     ]
    },
    {
     "id": "s08",
     "number": 8,
     "chapter": 2,
     "title": "時間、日期與約見面",
     "subtitle": "幾點、星期幾、什麼時候見",
     "icon": "⏰",
     "accent": "from-skyGlow to-violetGlow",
     "points": ["「幾點」用固有數、「幾分」用漢字數：세 시 십오 분（3 點 15 分）。", "半＝반：두 시 반（2 點半）。上午 오전、下午 오후。", "星期：월（一）화（二）수（三）목（四）금（五）토（六）일（日）＋ 요일。", "時間點後面加 에：세 시에 만나요（三點見）。但 오늘、내일、어제、지금 後面不加 에。"],
     "questions": [
      {
       "id": "s08-q01",
       "type": "listen",
       "text": "지금 세 시예요",
       "meaning": "現在三點",
       "tip": "세 시＝3 點、네 시＝4 點，兩者很像，注意 ㅅ 和 ㄴ。",
       "options": ["3 點", "4 點", "2 點", "5 點"],
       "answer": 0,
       "prompt": "現在幾點？聽聽看",
       "romanization": "ji-geum se si-ye-yo"
      },
      {
       "id": "s08-q02",
       "type": "read",
       "text": "두 시 반",
       "meaning": "兩點半",
       "tip": "「點」用固有數 두；「半」說 반，也可說 삼십 분。",
       "options": ["두 분 반", "둘 시 삼십 분", "이 시 반", "두 시 반"],
       "answer": 3,
       "optionsRom": ["du bun ban", "dul si sam-sip bun", "i si ban", "du si ban"],
       "stem": "2:30",
       "prompt": "「2 點 30 分」最自然的說法是？",
       "hideRom": true,
       "romanization": "du si ban"
      },
      {
       "id": "s08-q03",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "몇 시에 만나요?",
       "meaning": "幾點見面？",
       "tip": "時間點後面加助詞 에。",
       "tiles": ["무슨", "에", "요", "몇", "를", "시", "만나"],
       "romanization": "myeot si-e man-na-yo?"
      },
      {
       "id": "s08-q04",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "몇 시예요?",
       "meaning": "幾點了？",
       "tip": "몇 的收尾音 ㅊ 唸 ㄷ，後面的 시 跟著變緊音：[멷 씨예요]。",
       "romanization": "myeot si-ye-yo?"
      },
      {
       "id": "s08-q05",
       "type": "listen",
       "text": "내일 만나요",
       "meaning": "明天見",
       "tip": "내일 明天、어제 昨天、오늘 今天、다음 주 下週。",
       "options": ["今天見", "明天見", "下週見", "昨天見了"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "nae-il man-na-yo"
      },
      {
       "id": "s08-q06",
       "type": "read",
       "text": "오늘은 금요일이에요",
       "meaning": "今天是星期五",
       "tip": "금＝金 → 星期五。월 月（一）、토 土（六）。",
       "options": ["今天是星期六", "今天是星期一", "今天是星期五", "明天是星期五"],
       "answer": 2,
       "stem": "오늘은 금요일이에요",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "o-neu-reun geu-myo-i-ri-e-yo"
      },
      {
       "id": "s08-q07",
       "type": "write",
       "prompt": "描寫「월」",
       "targetChar": "월",
       "text": "월요일",
       "meaning": "星期一",
       "tip": "ㅇ + ㅝ + ㄹ。월 也是「月份」的月：일월（1 月）。",
       "romanization": "wo-ryo-il"
      },
      {
       "id": "s08-q08",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "토요일에 시간이 있어요?",
       "meaning": "星期六有空嗎？",
       "tip": "시간이 있어요？＝有時間嗎？約人時最常用。",
       "tiles": ["있어요", "이", "를", "시간", "없어요", "에", "토요일"],
       "romanization": "to-yo-i-re si-ga-ni i-sseo-yo?"
      },
      {
       "id": "s08-q09",
       "type": "listen",
       "text": "생일이 언제예요?",
       "meaning": "生日是什麼時候？",
       "tip": "생일＝生日，언제＝什麼時候。",
       "options": ["今天幾號？", "你幾歲？", "現在幾點？", "生日是什麼時候？"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "saeng-i-ri eon-je-ye-yo?"
      },
      {
       "id": "s08-q10",
       "type": "read",
       "text": "유월",
       "meaning": "六月",
       "tip": "6 月和 10 月是例外：육월→유월、십월→시월。",
       "options": ["여섯월", "유일", "육월", "유월"],
       "answer": 3,
       "optionsRom": ["yeo-seo-swol", "yu-il", "yu-gwol", "yu-wol"],
       "stem": "6 月",
       "prompt": "「六月」的正確說法是？（注意特殊變化）",
       "hideRom": true,
       "romanization": "yu-wol"
      },
      {
       "id": "s08-q11",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "내일 만나요",
       "meaning": "明天見",
       "tip": "내일 後面不用加 에。",
       "romanization": "nae-il man-na-yo"
      },
      {
       "id": "s08-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "오후 세 시에 만나요",
       "meaning": "下午三點見",
       "tip": "「點」一定用固有數：세 시，不是 삼 시。",
       "tiles": ["삼", "시", "에", "만나요", "오후", "세", "오전"],
       "romanization": "o-hu se si-e man-na-yo"
      },
      {
       "id": "s08-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "주말에 시간 있어요?",
       "meaning": "週末有空嗎？",
       "tip": "주말＝週末。口語中 시간이 的 이 常省略。",
       "romanization": "ju-ma-re si-gan i-sseo-yo?"
      }
     ]
    }
   ]
  },
  {
   "id": 3,
   "title": "韓國旅遊實戰",
   "titleKo": "한국 여행",
   "desc": "機場、地鐵、餐廳、逛街住宿",
   "icon": "✈️",
   "stages": [
    {
     "id": "s09",
     "number": 9,
     "chapter": 3,
     "title": "首爾機場入境",
     "subtitle": "入境、換錢、退稅",
     "icon": "✈️",
     "accent": "from-azure to-skyGlow",
     "points": ["入境審查常見問題：왜 오셨어요?（來做什麼）→ 관광하러 왔어요.（來觀光）", "「～在哪裡？」萬用句：地點＋이／가 어디예요?（환전소가 어디예요?）", "「請幫我～」：動詞＋아／어 주세요。바꿔 주세요（請幫我換）。", "看懂機場標示：입국（入境）、출국（出境）、세관（海關）、수하물（行李）、환전（換錢）。"],
     "questions": [
      {
       "id": "s09-q01",
       "type": "listen",
       "text": "여권 보여 주세요",
       "meaning": "請出示護照",
       "tip": "여권＝護照，보여 주세요＝請給我看。",
       "options": ["請出示護照", "請出示機票", "請排隊", "請填入境卡"],
       "answer": 0,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "yeo-gwon bo-yeo ju-se-yo"
      },
      {
       "id": "s09-q02",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "관광하러 왔어요",
       "meaning": "我來觀光",
       "tip": "動詞語幹＋(으)러 왔어요＝為了做～而來。관광＝觀光。",
       "romanization": "gwan-gwang-ha-reo wa-sseo-yo"
      },
      {
       "id": "s09-q03",
       "type": "read",
       "text": "입국 심사",
       "meaning": "入境審查",
       "tip": "입국＝入國（入境）、심사＝審查。출국 是出境。",
       "options": ["出境大廳", "海關申報", "入境審查", "行李提領"],
       "answer": 2,
       "stem": "입국 심사",
       "prompt": "這個機場標示是什麼意思？",
       "romanization": "ip-guk sim-sa"
      },
      {
       "id": "s09-q04",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "환전소가 어디예요?",
       "meaning": "換錢所在哪裡？",
       "tip": "환전소 沒有收尾音，主詞助詞用 가。",
       "tiles": ["어디", "누구", "환전소", "가", "예요", "이"],
       "romanization": "hwan-jeon-so-ga eo-di-ye-yo?"
      },
      {
       "id": "s09-q05",
       "type": "listen",
       "text": "얼마나 계실 거예요?",
       "meaning": "您會待多久？",
       "tip": "얼마나＝多久、多少；계시다 是 있다（在）的敬語。",
       "options": ["您住哪裡？", "您來做什麼？", "您會待多久？", "您一個人來嗎？"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "eol-ma-na gye-sil geo-ye-yo?"
      },
      {
       "id": "s09-q06",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "일주일 있을 거예요",
       "meaning": "我會待一個星期",
       "tip": "일주일＝一星期。3 天 3일（삼 일）、5 天 5일（오 일）。",
       "romanization": "il-ju-il i-sseul geo-ye-yo"
      },
      {
       "id": "s09-q07",
       "type": "read",
       "text": "없어요",
       "meaning": "沒有",
       "tip": "「沒有」＝없어요；아니에요 是「不是」。",
       "options": ["못 해요", "안 가요", "없어요", "아니에요"],
       "answer": 2,
       "optionsRom": ["mo-tae-yo", "an ga-yo", "eop-seo-yo", "a-ni-e-yo"],
       "stem": "沒有",
       "prompt": "海關人員問「有要申報的東西嗎？」，沒有的話要回答？",
       "hideRom": true,
       "romanization": "eop-seo-yo"
      },
      {
       "id": "s09-q08",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "한국 돈으로 바꿔 주세요",
       "meaning": "請幫我換成韓幣",
       "tip": "(으)로＝換成、朝向。돈（錢）有收尾音 ㄴ → 으로。",
       "tiles": ["한국", "돈", "를", "으로", "사", "바꿔", "주세요"],
       "romanization": "han-guk do-neu-ro ba-kkwo ju-se-yo"
      },
      {
       "id": "s09-q09",
       "type": "listen",
       "text": "짐을 못 찾았어요",
       "meaning": "我找不到行李",
       "tip": "짐＝行李，못 찾았어요＝沒能找到。",
       "options": ["我的行李到了", "請幫我寄行李", "我的行李很重", "我找不到行李"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ji-meul mot cha-ja-sseo-yo"
      },
      {
       "id": "s09-q10",
       "type": "read",
       "text": "세금 환급은 어디에서 해요?",
       "meaning": "退稅在哪裡辦理？",
       "tip": "세금＝稅金、환급＝退還。商店門口看到 Tax Free／즉시환급 就能辦退稅。",
       "options": ["退稅在哪裡辦理？", "稅金是多少？", "哪裡可以換錢？", "在哪裡結帳？"],
       "answer": 0,
       "stem": "세금 환급은 어디에서 해요?",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "se-geum hwan-geu-beun eo-di-e-seo hae-yo?"
      },
      {
       "id": "s09-q11",
       "type": "write",
       "prompt": "描寫「공」",
       "targetChar": "공",
       "text": "공항",
       "meaning": "機場",
       "tip": "ㄱ + ㅗ + ㅇ。공항＝空港（機場）。",
       "romanization": "gong-hang"
      },
      {
       "id": "s09-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "유심은 어디에서 사요?",
       "meaning": "SIM 卡在哪裡買？",
       "tip": "유심＝USIM 網卡。에서＝在（做某動作的地點）。",
       "tiles": ["유심", "어디", "를", "에서", "은", "요", "누구", "사"],
       "alts": ["어디에서 유심은 사요"],
       "romanization": "yu-si-meun eo-di-e-seo sa-yo?"
      },
      {
       "id": "s09-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "환전해 주세요",
       "meaning": "請幫我換錢",
       "tip": "환전하다＋아／어 주세요 → 환전해 주세요。",
       "romanization": "hwan-jeon-hae ju-se-yo"
      }
     ]
    },
    {
     "id": "s10",
     "number": 10,
     "chapter": 3,
     "title": "地鐵、計程車與問路",
     "subtitle": "轉乘、出口、左轉右轉",
     "icon": "🚇",
     "accent": "from-violetGlow to-azure",
     "points": ["地鐵必備字：지하철（地鐵）、역（站）、출구（出口）、갈아타다（轉乘）、교통카드（交通卡）。", "方向：오른쪽（右邊）、왼쪽（左邊）、똑바로（直直地）、앞（前）、뒤（後）、옆（旁邊）。", "搭計程車：把地址給司機看並說 여기로 가 주세요.（請到這裡）", "助詞 (으)로 表示「往、用」：왼쪽으로（往左）、지하철로（搭地鐵）。"],
     "questions": [
      {
       "id": "s10-q01",
       "type": "listen",
       "text": "다음 역은 홍대입구역입니다",
       "meaning": "下一站是弘大入口站",
       "tip": "다음＝下一個，역＝站。車內廣播固定說 다음 역은 ～역입니다。",
       "options": ["下一站是弘大入口站", "這一站是弘大入口站", "請在弘大入口站轉乘", "下一站是首爾站"],
       "answer": 0,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "da-eum yeo-geun hong-dae-ip-gu-yeo-gim-ni-da"
      },
      {
       "id": "s10-q02",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "명동역에 어떻게 가요?",
       "meaning": "明洞站怎麼去？",
       "tip": "어떻게＝怎麼。에＝去的目的地。",
       "tiles": ["어떻게", "요", "에", "를", "얼마", "명동역", "가"],
       "alts": ["어떻게 명동역에 가요"],
       "romanization": "myeong-dong-nyeo-ge eo-tteo-ke ga-yo?"
      },
      {
       "id": "s10-q03",
       "type": "read",
       "text": "갈아타는 곳",
       "meaning": "轉乘處",
       "tip": "갈아타다＝換車，곳＝地方。나가는 곳 是出口。",
       "options": ["售票處", "出口", "轉乘處", "洗手間"],
       "answer": 2,
       "stem": "갈아타는 곳",
       "prompt": "這個標示是什麼意思？",
       "romanization": "ga-ra-ta-neun got"
      },
      {
       "id": "s10-q04",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "여기로 가 주세요",
       "meaning": "請到這裡（給司機看地址）",
       "tip": "여기＝這裡，로＝往。給計程車司機看地圖時最好用。",
       "romanization": "yeo-gi-ro ga ju-se-yo"
      },
      {
       "id": "s10-q05",
       "type": "listen",
       "text": "오른쪽으로 가세요",
       "meaning": "請往右走",
       "tip": "오른쪽 右邊、왼쪽 左邊、똑바로 直走。",
       "options": ["左邊", "直走", "右邊", "往回走"],
       "answer": 2,
       "prompt": "他叫你往哪裡走？",
       "romanization": "o-reun-jjo-geu-ro ga-se-yo"
      },
      {
       "id": "s10-q06",
       "type": "read",
       "text": "왼쪽",
       "meaning": "左邊",
       "tip": "위쪽 上面、아래쪽 下面。記法：왼＝左、오른＝右。",
       "options": ["위쪽", "아래쪽", "오른쪽", "왼쪽"],
       "answer": 3,
       "optionsRom": ["wi-jjok", "a-rae-jjok", "o-reun-jjok", "oen-jjok"],
       "stem": "左邊",
       "prompt": "「左邊」是哪一個？",
       "hideRom": true,
       "romanization": "oen-jjok"
      },
      {
       "id": "s10-q07",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "여기에서 세워 주세요",
       "meaning": "請在這裡停車",
       "tip": "세우다＝停（車）。上車後快到目的地時說。",
       "tiles": ["여기", "주세요", "타", "를", "에서", "세워"],
       "romanization": "yeo-gi-e-seo se-wo ju-se-yo"
      },
      {
       "id": "s10-q08",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "지하철역이 어디예요?",
       "meaning": "地鐵站在哪裡？",
       "tip": "역 有收尾音，用 이。連音唸 [지하철려기]。",
       "romanization": "ji-ha-cheol-lyeo-gi eo-di-ye-yo?"
      },
      {
       "id": "s10-q09",
       "type": "listen",
       "text": "두 번째 역에서 내리세요",
       "meaning": "請在第二站下車",
       "tip": "두 번째＝第二個，내리다＝下車。이 호선 二號線、이 번 출구 二號出口。",
       "options": ["請在第二站下車", "請從二號出口出去", "請搭二號線", "請在第三站下車"],
       "answer": 0,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "du beon-jjae yeo-ge-seo nae-ri-se-yo"
      },
      {
       "id": "s10-q10",
       "type": "read",
       "text": "똑바로 가면 은행이 있어요",
       "meaning": "直走就會看到銀行",
       "tip": "動詞＋(으)면＝如果～就。똑바로＝直直地。",
       "options": ["銀行已經關門了", "直走就會看到銀行", "左轉就會看到銀行", "銀行在右邊"],
       "answer": 1,
       "stem": "똑바로 가면 은행이 있어요",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "ttok-ba-ro ga-myeon eun-haeng-i i-sseo-yo"
      },
      {
       "id": "s10-q11",
       "type": "write",
       "prompt": "描寫「역」",
       "targetChar": "역",
       "text": "역",
       "meaning": "車站",
       "tip": "ㅇ + ㅕ + ㄱ。看到地圖上地名後面有 역 就是地鐵站或火車站。",
       "romanization": "yeok"
      },
      {
       "id": "s10-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "명동에서 갈아타세요",
       "meaning": "請在明洞轉乘",
       "tip": "에서＝在（動作發生地點）。갈아타세요＝請轉乘。",
       "tiles": ["에서", "을", "내려", "명동", "갈아타", "세요"],
       "romanization": "myeong-dong-e-seo ga-ra-ta-se-yo"
      },
      {
       "id": "s10-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "얼마나 걸려요?",
       "meaning": "要花多久時間？",
       "tip": "걸리다＝花費（時間）。十分鐘 십 분、一小時 한 시간。",
       "romanization": "eol-ma-na geol-lyeo-yo?"
      }
     ]
    },
    {
     "id": "s11",
     "number": 11,
     "chapter": 3,
     "title": "咖啡廳與烤肉餐廳",
     "subtitle": "點餐、不吃辣、結帳",
     "icon": "🍖",
     "accent": "from-amberGold to-coralRed",
     "points": ["點餐公式：餐點＋數量＋주세요。삼겹살 이 인분 주세요（五花肉兩人份）。", "「～人份」用漢字數：일 인분、이 인분。飲料杯數用固有數：한 잔、두 잔。", "不吃辣：안 맵게 해 주세요（請做不辣的）；問辣不辣：이거 매워요?", "結帳：계산해 주세요；內用 여기서 먹을게요、外帶 포장이에요／테이크아웃이요。"],
     "questions": [
      {
       "id": "s11-q01",
       "type": "listen",
       "text": "주문하시겠어요?",
       "meaning": "請問要點餐嗎？",
       "tip": "주문＝點餐，하시겠어요 是很有禮貌的詢問。계산 是結帳。",
       "options": ["請問要結帳嗎？", "請問要袋子嗎？", "請問有訂位嗎？", "請問要點餐嗎？"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ju-mun-ha-si-ge-sseo-yo?"
      },
      {
       "id": "s11-q02",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "아이스 아메리카노 한 잔 주세요",
       "meaning": "請給我一杯冰美式",
       "tip": "한 잔＝一杯。韓國人連冬天都愛喝，朋友間簡稱 아아。",
       "romanization": "a-i-seu a-me-ri-ka-no han jan ju-se-yo"
      },
      {
       "id": "s11-q03",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "안 맵게 해 주세요",
       "meaning": "請做不辣的",
       "tip": "안＋맵게（辣地）＋해 주세요（請做）。不吃辣必背。",
       "tiles": ["안", "못", "맵게", "해", "매워요", "주세요"],
       "romanization": "an maep-ge hae ju-se-yo"
      },
      {
       "id": "s11-q04",
       "type": "read",
       "text": "물은 셀프예요",
       "meaning": "水請自取",
       "tip": "셀프＝self（自助）。韓國餐廳常見標語，水和小菜常要自己拿。",
       "options": ["水請自取", "水要付費", "沒有水了", "請給我水"],
       "answer": 0,
       "stem": "물은 셀프예요",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "mu-reun sel-peu-ye-yo"
      },
      {
       "id": "s11-q05",
       "type": "listen",
       "text": "여기서 드실 거예요?",
       "meaning": "您要內用嗎？",
       "tip": "드시다 是 먹다（吃）的敬語。外帶可回答 포장이요 或 테이크아웃이요。",
       "options": ["您要外帶嗎？", "您要加辣嗎？", "您要內用嗎？", "您要喝什麼？"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "yeo-gi-seo deu-sil geo-ye-yo?"
      },
      {
       "id": "s11-q06",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "삼겹살 이 인분 주세요",
       "meaning": "請給我兩人份五花肉",
       "tip": "「～人份」用漢字數：이 인분，不是 두 인분。",
       "tiles": ["이", "주세요", "삼겹살", "개", "두", "인분"],
       "romanization": "sam-gyeop-sal i in-bun ju-se-yo"
      },
      {
       "id": "s11-q07",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "계산해 주세요",
       "meaning": "請幫我結帳",
       "tip": "계산＝結帳。很多店要自己拿帳單到櫃台付款。",
       "romanization": "gye-san-hae ju-se-yo"
      },
      {
       "id": "s11-q08",
       "type": "read",
       "text": "이거 매워요?",
       "meaning": "這個會辣嗎？",
       "tip": "맵다→매워요 辣、달아요 甜、짜요 鹹、싸요 便宜。",
       "options": ["이거 매워요?", "이거 달아요?", "이거 짜요?", "이거 싸요?"],
       "answer": 0,
       "optionsRom": ["i-geo mae-wo-yo?", "i-geo da-ra-yo?", "i-geo jja-yo?", "i-geo ssa-yo?"],
       "stem": "這個會辣嗎？",
       "prompt": "想問「這個會辣嗎？」要怎麼說？",
       "hideRom": true,
       "romanization": "i-geo mae-wo-yo?"
      },
      {
       "id": "s11-q09",
       "type": "write",
       "prompt": "描寫「맛」",
       "targetChar": "맛",
       "text": "맛있다",
       "meaning": "好吃（原形）",
       "tip": "ㅁ + ㅏ + ㅅ。맛＝味道；맛있다＝有味道＝好吃。",
       "romanization": "ma-sit-da"
      },
      {
       "id": "s11-q10",
       "type": "listen",
       "text": "반찬 더 주세요",
       "meaning": "請再給我一些小菜",
       "tip": "더＝再、更多。韓國餐廳的小菜通常可以免費續。",
       "options": ["請給我水", "請再給我一些小菜", "請給我菜單", "請給我一碗飯"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ban-chan deo ju-se-yo"
      },
      {
       "id": "s11-q11",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "메뉴판 좀 주세요",
       "meaning": "請給我菜單",
       "tip": "좀 讓語氣更柔和，像中文的「麻煩一下」。",
       "tiles": ["많이", "메뉴판", "이", "주세요", "좀"],
       "romanization": "me-nyu-pan jom ju-se-yo"
      },
      {
       "id": "s11-q12",
       "type": "read",
       "text": "고기가 다 익었어요",
       "meaning": "肉已經烤熟了",
       "tip": "익다＝熟。烤肉時店員會說這句，表示可以吃了。",
       "options": ["肉還沒熟", "肉很好吃", "肉已經烤熟了", "肉賣完了"],
       "answer": 2,
       "stem": "고기가 다 익었어요",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "go-gi-ga da i-geo-sseo-yo"
      },
      {
       "id": "s11-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "맛있게 드세요",
       "meaning": "請慢用",
       "tip": "店員上菜時會說，也能對同桌的人說。唸 [마시께 드세요]。",
       "romanization": "ma-sit-ge deu-se-yo"
      }
     ]
    },
    {
     "id": "s12",
     "number": 12,
     "chapter": 3,
     "title": "逛街殺價與飯店入住",
     "subtitle": "試穿、打折、Check-in",
     "icon": "🛍️",
     "accent": "from-skyGlow to-violetGlow",
     "points": ["試穿：입어 봐도 돼요?（可以試穿嗎？）動詞＋아／어 봐도 돼요?＝可以試試看～嗎？", "換尺寸：더 큰 사이즈（更大的）、더 작은 사이즈（更小的）、다른 색（別的顏色）。", "殺價：좀 깎아 주세요（請算便宜一點）。適用傳統市場、地攤；百貨與連鎖店不二價。", "飯店：예약했어요（我有訂房）、체크인、체크아웃、와이파이 비밀번호（Wi-Fi 密碼）。"],
     "questions": [
      {
       "id": "s12-q01",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "이거 입어 봐도 돼요?",
       "meaning": "這件可以試穿嗎？",
       "tip": "입다＝穿（衣服）。鞋子要用 신다：신어 봐도 돼요?",
       "romanization": "i-geo i-beo bwa-do dwae-yo?"
      },
      {
       "id": "s12-q02",
       "type": "listen",
       "text": "더 큰 사이즈 있어요?",
       "meaning": "有更大的尺寸嗎？",
       "tip": "더＝更，큰＝大的。작은 小的、다른 색 別的顏色。",
       "options": ["有更便宜的嗎？", "有更小的尺寸嗎？", "有別的顏色嗎？", "有更大的尺寸嗎？"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "deo keun sa-i-jeu i-sseo-yo?"
      },
      {
       "id": "s12-q03",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "좀 깎아 주세요",
       "meaning": "請算便宜一點",
       "tip": "깎다＝削、減價。先笑著說 너무 비싸요（太貴了）再接這句。",
       "tiles": ["사", "주세요", "비싸요", "깎아", "좀"],
       "romanization": "jom kka-kka ju-se-yo"
      },
      {
       "id": "s12-q04",
       "type": "read",
       "text": "세일 중이에요",
       "meaning": "正在打折",
       "tip": "세일＝sale，중＝中（進行中）。품절 是賣完了。",
       "options": ["已經賣完了", "不打折", "正在打折", "準備中"],
       "answer": 2,
       "stem": "세일 중이에요",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "se-il jung-i-e-yo"
      },
      {
       "id": "s12-q05",
       "type": "listen",
       "text": "너무 비싸요",
       "meaning": "太貴了",
       "tip": "비싸다 貴 ↔ 싸다 便宜。너무＝太。",
       "options": ["很便宜", "太大了", "很漂亮", "太貴了"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "neo-mu bi-ssa-yo"
      },
      {
       "id": "s12-q06",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "다른 색도 있어요?",
       "meaning": "也有別的顏色嗎？",
       "tip": "다른＝別的，색＝顏色，도＝也。",
       "tiles": ["더", "색", "도", "다른", "를", "있어요"],
       "romanization": "da-reun saek-do i-sseo-yo?"
      },
      {
       "id": "s12-q07",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "예약했어요",
       "meaning": "我有預約",
       "tip": "到飯店或餐廳報到時用，後面可以再補上 제 이름은 ～예요／이에요（我的名字是～）。唸 [예야캐써요]。",
       "romanization": "ye-ya-kae-sseo-yo"
      },
      {
       "id": "s12-q08",
       "type": "read",
       "text": "예약하셨어요?",
       "meaning": "您有預約嗎？",
       "tip": "예약＝預約。하셨어요 是 했어요 的敬語。",
       "options": ["您有預約嗎？", "您住幾天？", "您要退房嗎？", "您要加床嗎？"],
       "answer": 0,
       "stem": "예약하셨어요?",
       "prompt": "飯店櫃台問這句，是在問什麼？",
       "romanization": "ye-ya-ka-syeo-sseo-yo?"
      },
      {
       "id": "s12-q09",
       "type": "listen",
       "text": "체크아웃은 열한 시까지예요",
       "meaning": "退房時間是到 11 點",
       "tip": "열하나＋시 → 열한 시（11 點）。까지＝到～為止。",
       "options": ["11 點前要退房", "11 點可以入住", "12 點前要退房", "10 點前要退房"],
       "answer": 0,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "che-keu-a-u-seun yeol-han si-kka-ji-ye-yo"
      },
      {
       "id": "s12-q10",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "와이파이 비밀번호가 뭐예요?",
       "meaning": "Wi-Fi 密碼是什麼？",
       "tip": "비밀번호＝密碼，沒有收尾音，用 가。",
       "tiles": ["이", "비밀번호", "누구", "와이파이", "가", "예요", "뭐"],
       "romanization": "wa-i-pa-i bi-mil-beon-ho-ga mwo-ye-yo?"
      },
      {
       "id": "s12-q11",
       "type": "write",
       "prompt": "描寫「방」",
       "targetChar": "방",
       "text": "방",
       "meaning": "房間",
       "tip": "ㅂ + ㅏ + ㅇ。빈 방 있어요?＝有空房嗎？",
       "romanization": "bang"
      },
      {
       "id": "s12-q12",
       "type": "read",
       "text": "짐 좀 맡겨도 돼요?",
       "meaning": "可以寄放一下行李嗎？",
       "tip": "맡기다＝寄放、버리다＝丟掉、찾다＝找、領取、사다＝買。",
       "options": ["짐 좀 맡겨도 돼요?", "짐 좀 버려도 돼요?", "짐 좀 찾아도 돼요?", "짐 좀 사도 돼요?"],
       "answer": 0,
       "optionsRom": ["jim jom mat-gyeo-do dwae-yo?", "jim jom beo-ryeo-do dwae-yo?", "jim jom cha-ja-do dwae-yo?", "jim jom sa-do dwae-yo?"],
       "stem": "可以寄放行李嗎？",
       "prompt": "想把行李寄放在櫃台，該說哪一句？",
       "hideRom": true,
       "romanization": "jim jom mat-gyeo-do dwae-yo?"
      },
      {
       "id": "s12-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "수건 좀 더 주세요",
       "meaning": "請再給我一些毛巾",
       "tip": "수건＝毛巾。換成 물（水）、베개（枕頭）、이불（棉被）都能用。",
       "romanization": "su-geon jom deo ju-se-yo"
      }
     ]
    }
   ]
  },
  {
   "id": 4,
   "title": "核心文法與造句",
   "titleKo": "핵심 문법",
   "desc": "助詞、時態、請求與願望",
   "icon": "🧩",
   "stages": [
    {
     "id": "s13",
     "number": 13,
     "chapter": 4,
     "title": "必學助詞",
     "subtitle": "은/는・이/가・을/를・에/에서",
     "icon": "🧩",
     "accent": "from-azure to-violetGlow",
     "points": ["看有沒有收尾音選助詞：有 → 은、이、을；沒有 → 는、가、를。", "은／는 標出「主題、對比」；이／가 標出「主詞、新資訊」；을／를 標出「受詞」。", "에：去的目的地、存在的地點、時間點。에서：做動作的地點、從哪裡來。", "口訣：「在哪裡做事」用 에서；「在哪裡、去哪裡」用 에。"],
     "questions": [
      {
       "id": "s13-q01",
       "type": "read",
       "text": "커피를 마셔요",
       "meaning": "喝咖啡",
       "tip": "咖啡是受詞且沒有收尾音 → 를。",
       "options": ["가", "에서", "을", "를"],
       "answer": 3,
       "optionsRom": ["ga", "e-seo", "eul", "reul"],
       "stem": "커피___ 마셔요.",
       "prompt": "填空：我喝咖啡。",
       "hideRom": true,
       "romanization": "keo-pi-reul ma-syeo-yo"
      },
      {
       "id": "s13-q02",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "저는 밥을 먹어요",
       "meaning": "我吃飯",
       "tip": "저 沒有收尾音 → 는；밥 有收尾音 → 을。",
       "tiles": ["을", "은", "저", "밥", "를", "는", "먹어요", "가"],
       "alts": ["밥을 저는 먹어요"],
       "romanization": "jeo-neun ba-beul meo-geo-yo"
      },
      {
       "id": "s13-q03",
       "type": "listen",
       "text": "도서관에서 공부해요",
       "meaning": "在圖書館讀書",
       "tip": "讀書是動作，地點用 에서。",
       "options": ["去圖書館", "圖書館很安靜", "在學校讀書", "在圖書館讀書"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "do-seo-gwa-ne-seo gong-bu-hae-yo"
      },
      {
       "id": "s13-q04",
       "type": "read",
       "text": "저는 학교에 가요",
       "meaning": "我去學校",
       "tip": "去的目的地用 에。에서 則是「在學校（做某事）」。",
       "options": ["에서", "에", "는", "를"],
       "answer": 1,
       "optionsRom": ["e-seo", "e", "neun", "reul"],
       "stem": "저는 학교___ 가요.",
       "prompt": "填空：我去學校。",
       "hideRom": true,
       "romanization": "jeo-neun hak-gyo-e ga-yo"
      },
      {
       "id": "s13-q05",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "날씨가 좋아요",
       "meaning": "天氣很好",
       "tip": "날씨 沒有收尾音，主詞用 가。",
       "tiles": ["는", "을", "가", "날씨", "좋", "아요", "이"],
       "romanization": "nal-ssi-ga jo-a-yo"
      },
      {
       "id": "s13-q06",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "집에서 영화를 봐요",
       "meaning": "在家看電影",
       "tip": "「看」是動作 → 집에서；영화 沒有收尾音 → 를。",
       "romanization": "ji-be-seo yeong-hwa-reul bwa-yo"
      },
      {
       "id": "s13-q07",
       "type": "listen",
       "text": "동생이 있어요",
       "meaning": "我有弟弟（或妹妹）",
       "tip": "있어요＝有，前面用 이／가。동생 有收尾音 → 이。",
       "options": ["弟弟（妹妹）來了", "我是弟弟（妹妹）", "我沒有弟弟（妹妹）", "我有弟弟（妹妹）"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "dong-saeng-i i-sseo-yo"
      },
      {
       "id": "s13-q08",
       "type": "read",
       "text": "책이 책상 위에 있어요",
       "meaning": "書在桌子上",
       "tip": "「存在」用 에 있어요。위＝上面。",
       "options": ["를", "에서", "가", "에"],
       "answer": 3,
       "optionsRom": ["reul", "e-seo", "ga", "e"],
       "stem": "책이 책상 위___ 있어요.",
       "prompt": "填空：書在桌子上。",
       "hideRom": true,
       "romanization": "chae-gi chaek-sang wi-e i-sseo-yo"
      },
      {
       "id": "s13-q09",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "친구를 카페에서 만나요",
       "meaning": "在咖啡廳見朋友",
       "tip": "만나다（見面）前面用 을／를；地點有動作用 에서。",
       "tiles": ["카페", "를", "친구", "에", "만나요", "을", "에서"],
       "alts": ["카페에서 친구를 만나요"],
       "romanization": "chin-gu-reul ka-pe-e-seo man-na-yo"
      },
      {
       "id": "s13-q10",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "이것은 제 가방이에요",
       "meaning": "這是我的包包",
       "tip": "이것 有收尾音 → 은。口語常縮成 이건。",
       "romanization": "i-geo-seun je ga-bang-i-e-yo"
      },
      {
       "id": "s13-q11",
       "type": "read",
       "text": "동생이 공원에서 운동해요",
       "meaning": "弟弟（妹妹）在公園運動",
       "tip": "동생 有收尾音 → 이；運動是動作 → 에서。",
       "options": ["동생이 공원에 운동해요", "동생을 공원에서 운동해요", "동생가 공원에서 운동해요", "동생이 공원에서 운동해요"],
       "answer": 3,
       "optionsRom": ["dong-saeng-i gong-wo-ne un-dong-hae-yo", "dong-saeng-eul gong-wo-ne-seo un-dong-hae-yo", "dong-saeng-ga gong-wo-ne-seo un-dong-hae-yo", "dong-saeng-i gong-wo-ne-seo un-dong-hae-yo"],
       "stem": "弟弟在公園運動。",
       "prompt": "選出助詞全部正確的句子",
       "hideRom": true,
       "romanization": "dong-saeng-i gong-wo-ne-seo un-dong-hae-yo"
      },
      {
       "id": "s13-q12",
       "type": "write",
       "prompt": "描寫「를」",
       "targetChar": "를",
       "text": "를",
       "meaning": "受詞助詞（無收尾音時）",
       "tip": "ㄹ + ㅡ + ㄹ，上下各一個 ㄹ，中間一橫。",
       "romanization": "reul"
      },
      {
       "id": "s13-q13",
       "type": "listen",
       "text": "대만에서 왔어요",
       "meaning": "我從台灣來",
       "tip": "에서 除了「在」，也表示「從～」。왔어요＝來了。",
       "options": ["我要去台灣", "我想去台灣", "我從台灣來", "我住在台灣"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "dae-ma-ne-seo wa-sseo-yo"
      }
     ]
    },
    {
     "id": "s14",
     "number": 14,
     "chapter": 4,
     "title": "敬語現在式與否定",
     "subtitle": "-아요/어요/해요、안、-지 않아요",
     "icon": "💬",
     "accent": "from-violetGlow to-skyGlow",
     "points": ["語幹母音是 ㅏ 或 ㅗ → 아요；其他 → 어요；하다 → 해요。", "縮寫：가＋아요＝가요、보＋아요＝봐요、마시＋어요＝마셔요、배우＋어요＝배워요。", "否定短式：안＋動詞（안 가요）；長式：語幹＋지 않아요（가지 않아요）。兩者意思相同。", "名詞＋하다 的動詞，안 要放在 하다 前面：공부 안 해요（不讀書）。"],
     "questions": [
      {
       "id": "s14-q01",
       "type": "read",
       "text": "먹어요",
       "meaning": "吃",
       "tip": "먹 的母音是 ㅓ，不是 ㅏ／ㅗ → 接 어요。",
       "options": ["먹해요", "먹요", "먹어요", "먹아요"],
       "answer": 2,
       "optionsRom": ["meo-kae-yo", "meo-gyo", "meo-geo-yo", "meo-ga-yo"],
       "stem": "먹다 → ?",
       "prompt": "「먹다（吃）」的敬語現在式是？",
       "hideRom": true,
       "romanization": "meo-geo-yo"
      },
      {
       "id": "s14-q02",
       "type": "listen",
       "text": "저는 커피를 안 마셔요",
       "meaning": "我不喝咖啡",
       "tip": "안 放在動詞前面表示「不」。",
       "options": ["我喝咖啡", "我不喝咖啡", "我喝了咖啡", "我想喝咖啡"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "jeo-neun keo-pi-reul an ma-syeo-yo"
      },
      {
       "id": "s14-q03",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "저는 고기를 안 먹어요",
       "meaning": "我不吃肉",
       "tip": "안 緊接在動詞前面。고기＝肉。",
       "tiles": ["을", "먹어요", "않아요", "고기", "저", "는", "를", "안"],
       "alts": ["고기를 저는 안 먹어요"],
       "romanization": "jeo-neun go-gi-reul an meo-geo-yo"
      },
      {
       "id": "s14-q04",
       "type": "read",
       "text": "봐요",
       "meaning": "看",
       "tip": "보＋아요 縮成 봐요。",
       "options": ["봐요", "버요", "보어요", "보해요"],
       "answer": 0,
       "optionsRom": ["bwa-yo", "beo-yo", "bo-eo-yo", "bo-hae-yo"],
       "stem": "보다 → ?",
       "prompt": "「보다（看）」的敬語現在式是？",
       "hideRom": true,
       "romanization": "bwa-yo"
      },
      {
       "id": "s14-q05",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "한국어를 공부해요",
       "meaning": "我在學韓文",
       "tip": "공부하다 → 공부해요。現在式也能表示「正在做」。",
       "romanization": "han-gu-geo-reul gong-bu-hae-yo"
      },
      {
       "id": "s14-q06",
       "type": "listen",
       "text": "오늘은 춥지 않아요",
       "meaning": "今天不冷",
       "tip": "-지 않아요 是較書面的否定。춥다＝冷。",
       "options": ["今天很冷", "昨天不冷", "今天很熱", "今天不冷"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "o-neu-reun chup-ji a-na-yo"
      },
      {
       "id": "s14-q07",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "저는 운동을 좋아해요",
       "meaning": "我喜歡運動",
       "tip": "좋아해요（喜歡）前面用 을／를；좋아요（好）前面用 이／가。",
       "tiles": ["는", "을", "좋아해요", "운동", "를", "좋아요", "저"],
       "alts": ["운동을 저는 좋아해요"],
       "romanization": "jeo-neun un-dong-eul jo-a-hae-yo"
      },
      {
       "id": "s14-q08",
       "type": "read",
       "text": "공부 안 해요",
       "meaning": "不讀書",
       "tip": "名詞＋하다 動詞，안 插在名詞和 하다 中間。",
       "options": ["안 공부해요", "공부해 안 요", "공부 않아요", "공부 안 해요"],
       "answer": 3,
       "optionsRom": ["an gong-bu-hae-yo", "gong-bu-hae an yo", "gong-bu a-na-yo", "gong-bu an hae-yo"],
       "stem": "不讀書",
       "prompt": "「不讀書」哪一句正確？",
       "hideRom": true,
       "romanization": "gong-bu an hae-yo"
      },
      {
       "id": "s14-q09",
       "type": "write",
       "prompt": "描寫「봐」",
       "targetChar": "봐",
       "text": "봐요",
       "meaning": "看（敬語）",
       "tip": "ㅂ + ㅘ。보＋아 縮寫而成，先寫 ㅂ，再寫 ㅗ、ㅏ。",
       "romanization": "bwa-yo"
      },
      {
       "id": "s14-q10",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "김치를 좋아해요",
       "meaning": "我喜歡泡菜",
       "tip": "좋아해요 唸 [조아해요]，ㅎ 遇到母音不發音。",
       "romanization": "gim-chi-reul jo-a-hae-yo"
      },
      {
       "id": "s14-q11",
       "type": "listen",
       "text": "저는 매일 아침에 커피를 마셔요",
       "meaning": "我每天早上喝咖啡",
       "tip": "매일＝每天，아침＝早上／早餐。",
       "options": ["運動", "看新聞", "喝咖啡", "吃早餐"],
       "answer": 2,
       "prompt": "他每天做什麼？",
       "romanization": "jeo-neun mae-il a-chi-me keo-pi-reul ma-syeo-yo"
      },
      {
       "id": "s14-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "이 영화는 재미있지 않아요",
       "meaning": "這部電影不好看",
       "tip": "語幹 재미있 ＋ 지 않아요。영화 沒有收尾音 → 는。",
       "tiles": ["않아요", "영화", "재미있", "은", "지", "는", "이", "안"],
       "romanization": "i yeong-hwa-neun jae-mi-it-ji a-na-yo"
      },
      {
       "id": "s14-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "저는 술을 안 마셔요",
       "meaning": "我不喝酒",
       "tip": "聚餐時很實用。술＝酒。",
       "romanization": "jeo-neun su-reul an ma-syeo-yo"
      }
     ]
    },
    {
     "id": "s15",
     "number": 15,
     "chapter": 4,
     "title": "過去式與未來式",
     "subtitle": "-았/었어요、-(으)ㄹ 거예요",
     "icon": "⏳",
     "accent": "from-amberGold to-violetGlow",
     "points": ["過去式：把現在式的 요 去掉，加 ㅆ어요。가요→갔어요、먹어요→먹었어요、해요→했어요。", "未來／計畫：沒有收尾音 → ㄹ 거예요（갈 거예요）；有收尾音 → 을 거예요（먹을 거예요）。", "時間詞：어제（昨天）、지난주（上週）、오늘（今天）、내일（明天）、다음 주（下週）。", "거예요 實際唸 [꺼예요]，但拼字一定寫 거예요。"],
     "questions": [
      {
       "id": "s15-q01",
       "type": "read",
       "text": "갔어요",
       "meaning": "去了",
       "tip": "가＋았어요 縮成 갔어요。",
       "options": ["갔어요", "갈 거예요", "가었어요", "가요"],
       "answer": 0,
       "optionsRom": ["ga-sseo-yo", "gal geo-ye-yo", "ga-eo-sseo-yo", "ga-yo"],
       "stem": "가다 → ?",
       "prompt": "「가다（去）」的過去式是？",
       "hideRom": true,
       "romanization": "ga-sseo-yo"
      },
      {
       "id": "s15-q02",
       "type": "listen",
       "text": "어제 친구를 만났어요",
       "meaning": "昨天見了朋友",
       "tip": "어제＋만났어요（過去式）。",
       "options": ["昨天", "今天", "現在", "明天"],
       "answer": 0,
       "prompt": "這件事什麼時候發生？",
       "romanization": "eo-je chin-gu-reul man-na-sseo-yo"
      },
      {
       "id": "s15-q03",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "어제 영화를 봤어요",
       "meaning": "昨天看了電影",
       "tip": "봐요 → 봤어요。어제 後面不加 에。",
       "tiles": ["내일", "를", "어제", "봤어요", "영화", "봐요"],
       "alts": ["영화를 어제 봤어요"],
       "romanization": "eo-je yeong-hwa-reul bwa-sseo-yo"
      },
      {
       "id": "s15-q04",
       "type": "read",
       "text": "먹을 거예요",
       "meaning": "要吃",
       "tip": "먹 有收尾音 → 을 거예요。",
       "options": ["먹 거예요", "먹을 거예요", "먹었어요", "먹ㄹ 거예요"],
       "answer": 1,
       "optionsRom": ["meok geo-ye-yo", "meo-geul geo-ye-yo", "meo-geo-sseo-yo", "meokㄹ geo-ye-yo"],
       "stem": "먹다 → ?",
       "prompt": "「먹다（吃）」的未來式是？",
       "hideRom": true,
       "romanization": "meo-geul geo-ye-yo"
      },
      {
       "id": "s15-q05",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "내일 부산에 갈 거예요",
       "meaning": "明天要去釜山",
       "tip": "가＋ㄹ 거예요。거 唸成緊音 [꺼]。",
       "romanization": "nae-il bu-sa-ne gal geo-ye-yo"
      },
      {
       "id": "s15-q06",
       "type": "listen",
       "text": "주말에 뭐 했어요?",
       "meaning": "週末做了什麼？",
       "tip": "했어요 是過去式；要問未來是 뭐 할 거예요?",
       "options": ["週末在哪裡？", "週末要做什麼？", "週末有空嗎？", "週末做了什麼？"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ju-ma-re mwo hae-sseo-yo?"
      },
      {
       "id": "s15-q07",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "다음 주에 한국에 갈 거예요",
       "meaning": "下週要去韓國",
       "tip": "다음 주에（時間）＋한국에（目的地）＋갈 거예요。",
       "tiles": ["주", "다음", "에", "를", "갔어요", "갈", "에", "한국", "거예요"],
       "alts": ["한국에 다음 주에 갈 거예요"],
       "romanization": "da-eum ju-e han-gu-ge gal geo-ye-yo"
      },
      {
       "id": "s15-q08",
       "type": "read",
       "text": "어제 안 잤어요",
       "meaning": "昨天沒睡",
       "tip": "자다 → 잤어요。過去的否定也是在動詞前加 안。",
       "options": ["어제 안 자요", "어제 잤어요", "내일 안 잘 거예요", "어제 안 잤어요"],
       "answer": 3,
       "optionsRom": ["eo-je an ja-yo", "eo-je ja-sseo-yo", "nae-il an jal geo-ye-yo", "eo-je an ja-sseo-yo"],
       "stem": "我昨天沒睡覺",
       "prompt": "哪一句是「我昨天沒有睡覺」？",
       "hideRom": true,
       "romanization": "eo-je an ja-sseo-yo"
      },
      {
       "id": "s15-q09",
       "type": "write",
       "prompt": "描寫「했」",
       "targetChar": "했",
       "text": "했어요",
       "meaning": "做了",
       "tip": "ㅎ + ㅐ + ㅆ。收尾音 ㅆ 單獨唸 ㄷ，後面接 어 時連音成 [해써요]。",
       "romanization": "hae-sseo-yo"
      },
      {
       "id": "s15-q10",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "어제 뭐 먹었어요?",
       "meaning": "昨天吃了什麼？",
       "tip": "먹었어요 連音唸 [머거써요]。",
       "romanization": "eo-je mwo meo-geo-sseo-yo?"
      },
      {
       "id": "s15-q11",
       "type": "listen",
       "text": "열심히 공부할 거예요",
       "meaning": "我會努力讀書",
       "tip": "열심히＝努力地。할 거예요 表示未來或決心。",
       "options": ["我正在讀書", "我不想讀書", "我會努力讀書", "我很努力讀書了"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "yeol-sim-hi gong-bu-hal geo-ye-yo"
      },
      {
       "id": "s15-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "작년에 한국어를 배웠어요",
       "meaning": "去年學了韓文",
       "tip": "배우다 → 배웠어요。작년＝去年，唸 [장년]。",
       "tiles": ["에", "작년", "를", "배웠어요", "한국어", "을", "배울 거예요"],
       "alts": ["한국어를 작년에 배웠어요"],
       "romanization": "jang-nyeo-ne han-gu-geo-reul bae-wo-sseo-yo"
      },
      {
       "id": "s15-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "재미있었어요",
       "meaning": "很有趣（過去）",
       "tip": "있어요 → 있었어요。旅行回來、看完電影都能用。",
       "romanization": "jae-mi-i-sseo-sseo-yo"
      }
     ]
    },
    {
     "id": "s16",
     "number": 16,
     "chapter": 4,
     "title": "請求、願望與能力",
     "subtitle": "-주세요・-고 싶어요・-(으)ㄹ 수 있어요",
     "icon": "🌟",
     "accent": "from-skyGlow to-amberGold",
     "points": ["請求：動詞＋아／어 주세요（도와주세요 請幫我）；名詞＋주세요（물 주세요 請給我水）。", "想做：語幹＋고 싶어요。가고 싶어요（想去）、먹고 싶어요（想吃）。", "能／不能：(으)ㄹ 수 있어요／없어요。할 수 있어요（會、能）。「不能」口語也常用 못：못 가요。", "可以～嗎（請求許可）：아／어도 돼요? 사진 찍어도 돼요?（可以拍照嗎？）"],
     "questions": [
      {
       "id": "s16-q01",
       "type": "read",
       "text": "비빔밥을 먹고 싶어요",
       "meaning": "想吃拌飯",
       "tip": "語幹 먹 直接接 고 싶어요。",
       "options": ["비빔밥을 먹을 싶어요", "비빔밥을 먹고 싶어요", "비빔밥을 먹어고 싶어요", "비빔밥을 먹었어요"],
       "answer": 1,
       "optionsRom": ["bi-bim-ba-beul meo-geul si-peo-yo", "bi-bim-ba-beul meok-go si-peo-yo", "bi-bim-ba-beul meo-geo-go si-peo-yo", "bi-bim-ba-beul meo-geo-sseo-yo"],
       "stem": "想吃拌飯",
       "prompt": "「想吃拌飯」哪一句正確？",
       "hideRom": true,
       "romanization": "bi-bim-ba-beul meok-go si-peo-yo"
      },
      {
       "id": "s16-q02",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "한국에 가고 싶어요",
       "meaning": "我想去韓國",
       "tip": "싶어요 連音唸 [시퍼요]。",
       "romanization": "han-gu-ge ga-go si-peo-yo"
      },
      {
       "id": "s16-q03",
       "type": "listen",
       "text": "사진 좀 찍어 주세요",
       "meaning": "請幫我拍照",
       "tip": "찍다＝拍。찍어도 돼요? 才是問「可以拍照嗎？」",
       "options": ["請不要拍照", "可以拍照嗎？", "想拍照", "請幫我拍照"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "sa-jin jom jji-geo ju-se-yo"
      },
      {
       "id": "s16-q04",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "한국말을 할 수 있어요",
       "meaning": "我會說韓語",
       "tip": "할 수 있어요＝能做、會做。唸 [할 쑤 이써요]。",
       "tiles": ["수", "를", "한국말", "을", "없어요", "있어요", "할"],
       "romanization": "han-gung-ma-reul hal su i-sseo-yo"
      },
      {
       "id": "s16-q05",
       "type": "read",
       "text": "수영할 수 없어요",
       "meaning": "不能（不會）游泳",
       "tip": "수 없어요＝不能。也可說 수영 못 해요。",
       "options": ["會游泳", "想游泳", "正在游泳", "不能游泳"],
       "answer": 3,
       "stem": "수영할 수 없어요",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "su-yeong-hal su eop-seo-yo"
      },
      {
       "id": "s16-q06",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "천천히 말해 주세요",
       "meaning": "請說慢一點",
       "tip": "천천히＝慢慢地。聽不懂時的救命句。",
       "romanization": "cheon-cheon-hi mal-hae ju-se-yo"
      },
      {
       "id": "s16-q07",
       "type": "listen",
       "text": "여기 앉아도 돼요?",
       "meaning": "可以坐這裡嗎？",
       "tip": "앉다＝坐。-아도 돼요?＝可以～嗎？",
       "options": ["請坐這裡", "想坐這裡", "不要坐這裡", "可以坐這裡嗎？"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "yeo-gi an-ja-do dwae-yo?"
      },
      {
       "id": "s16-q08",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "다시 한번 말해 주세요",
       "meaning": "請再說一次",
       "tip": "다시＝再，한번＝一次。",
       "tiles": ["주세요", "말하고", "한번", "싶어요", "말해", "다시"],
       "romanization": "da-si han-beon mal-hae ju-se-yo"
      },
      {
       "id": "s16-q09",
       "type": "write",
       "prompt": "描寫「싶」",
       "targetChar": "싶",
       "text": "싶어요",
       "meaning": "想要～",
       "tip": "ㅅ + ㅣ + ㅍ。收尾音 ㅍ 在 싶다 唸 ㅂ，在 싶어요 連音成 [시퍼요]。",
       "romanization": "si-peo-yo"
      },
      {
       "id": "s16-q10",
       "type": "read",
       "text": "저 좀 도와주세요",
       "meaning": "請幫幫我",
       "tip": "돕다（幫助）→ 도와주세요。是不規則變化，直接背起來。",
       "options": ["고 싶어요", "주세요", "해요", "수 있어요"],
       "answer": 1,
       "optionsRom": ["go si-peo-yo", "ju-se-yo", "hae-yo", "su i-sseo-yo"],
       "stem": "저 좀 도와___.",
       "prompt": "填空：請幫幫我。",
       "hideRom": true,
       "romanization": "jeo jom do-wa-ju-se-yo"
      },
      {
       "id": "s16-q11",
       "type": "listen",
       "text": "바다에서 쉬고 싶어요",
       "meaning": "想在海邊休息",
       "tip": "바다＝海，쉬다＝休息。",
       "options": ["在海邊休息", "在海邊游泳", "在家休息", "去爬山"],
       "answer": 0,
       "prompt": "他想做什麼？",
       "romanization": "ba-da-e-seo swi-go si-peo-yo"
      },
      {
       "id": "s16-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "창문을 열어도 돼요?",
       "meaning": "可以開窗嗎？",
       "tip": "창문＝窗戶，열다＝開，닫다＝關。",
       "tiles": ["을", "열", "어도", "를", "창문", "닫", "돼요"],
       "romanization": "chang-mu-neul yeo-reo-do dwae-yo?"
      },
      {
       "id": "s16-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "사진 찍어도 돼요?",
       "meaning": "可以拍照嗎？",
       "tip": "在博物館或店家拍照前先問。",
       "romanization": "sa-jin jji-geo-do dwae-yo?"
      }
     ]
    }
   ]
  },
  {
   "id": 5,
   "title": "日常與韓劇對話",
   "titleKo": "일상과 드라마",
   "desc": "天氣、情緒、電話與緊急求助",
   "icon": "🎭",
   "stages": [
    {
     "id": "s17",
     "number": 17,
     "chapter": 5,
     "title": "天氣、季節與休閒",
     "subtitle": "今天天氣如何、週末做什麼",
     "icon": "🌤️",
     "accent": "from-azure to-skyGlow",
     "points": ["天氣：날씨가 좋아요（好）、더워요（熱）、추워요（冷）、비가 와요（下雨）、눈이 와요（下雪）。", "季節：봄（春）、여름（夏）、가을（秋）、겨울（冬）。", "ㅂ 不規則：덥다→더워요、춥다→추워요、맵다→매워요、쉽다→쉬워요。", "頻率：매일（每天）、자주（常常）、가끔（偶爾）、전혀（完全不，接否定）。"],
     "questions": [
      {
       "id": "s17-q01",
       "type": "listen",
       "text": "오늘은 비가 와요",
       "meaning": "今天下雨",
       "tip": "비＝雨，눈＝雪。韓文說「雨來」：비가 와요。",
       "options": ["今天颳風", "今天下雨", "今天很熱", "今天下雪"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "o-neu-reun bi-ga wa-yo"
      },
      {
       "id": "s17-q02",
       "type": "read",
       "text": "밖이 추우니까 따뜻하게 입으세요",
       "meaning": "外面冷，請穿暖一點",
       "tip": "-(으)니까＝因為。따뜻하게＝暖和地。",
       "options": ["外面熱，請穿少一點", "外面冷，請穿暖一點", "外面下雨，請帶傘", "外面風大，請不要出門"],
       "answer": 1,
       "stem": "밖이 추우니까 따뜻하게 입으세요",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "ba-kki chu-u-ni-kka tta-tteu-ta-ge i-beu-se-yo"
      },
      {
       "id": "s17-q03",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "저는 봄을 제일 좋아해요",
       "meaning": "我最喜歡春天",
       "tip": "제일＝最（同 가장）。봄 有收尾音 → 을。",
       "tiles": ["저", "을", "더", "봄", "제일", "를", "는", "좋아해요"],
       "alts": ["봄을 저는 제일 좋아해요", "저는 제일 봄을 좋아해요"],
       "romanization": "jeo-neun bo-meul je-il jo-a-hae-yo"
      },
      {
       "id": "s17-q04",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "날씨가 정말 좋네요",
       "meaning": "天氣真好呢",
       "tip": "-네요 表示當下的感嘆。좋네요 唸 [존네요]。",
       "romanization": "nal-ssi-ga jeong-mal jon-ne-yo"
      },
      {
       "id": "s17-q05",
       "type": "listen",
       "text": "주말에 보통 뭐 해요?",
       "meaning": "週末通常做什麼？",
       "tip": "보통＝通常。평일 是平日。",
       "options": ["週末做了什麼？", "週末通常做什麼？", "週末要去哪裡？", "平日通常做什麼？"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ju-ma-re bo-tong mwo hae-yo?"
      },
      {
       "id": "s17-q06",
       "type": "read",
       "text": "등산이에요",
       "meaning": "是登山",
       "tip": "취미＝嗜好。回答可用名詞或 -는 거예요。",
       "options": ["대만이에요", "등산이에요", "두 시예요", "회사원이에요"],
       "answer": 1,
       "optionsRom": ["dae-ma-ni-e-yo", "deung-sa-ni-e-yo", "du si-ye-yo", "hoe-sa-wo-ni-e-yo"],
       "stem": "취미가 뭐예요?",
       "prompt": "朋友說「취미가 뭐예요?」，哪個回答最合適？",
       "hideRom": true,
       "romanization": "deung-sa-ni-e-yo"
      },
      {
       "id": "s17-q07",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "시간이 있으면 등산을 가요",
       "meaning": "有空的話就去爬山",
       "tip": "-(으)면＝如果～的話。등산을 가다＝去爬山。",
       "tiles": ["이", "가", "있어서", "있으면", "을", "시간", "가요", "등산"],
       "romanization": "si-ga-ni i-sseu-myeon deung-sa-neul ga-yo"
      },
      {
       "id": "s17-q08",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "주말에 배드민턴을 쳐요",
       "meaning": "週末打羽毛球",
       "tip": "치다 用於用球拍打的運動：배드민턴을 치다、테니스를 치다。",
       "romanization": "ju-ma-re bae-deu-min-teo-neul chyeo-yo"
      },
      {
       "id": "s17-q09",
       "type": "read",
       "text": "저는 한국 드라마를 자주 봐요",
       "meaning": "我常看韓劇",
       "tip": "자주 常常、가끔 偶爾、전혀 完全不（接否定）、아직 還沒。",
       "options": ["전혀", "아직", "가끔", "자주"],
       "answer": 3,
       "optionsRom": ["jeon-hyeo", "a-jik", "ga-kkeum", "ja-ju"],
       "stem": "저는 한국 드라마를 ___ 봐요.",
       "prompt": "填空：我常常看韓劇。",
       "hideRom": true,
       "romanization": "jeo-neun han-guk deu-ra-ma-reul ja-ju bwa-yo"
      },
      {
       "id": "s17-q10",
       "type": "listen",
       "text": "가을에는 단풍이 예뻐요",
       "meaning": "秋天楓葉很美",
       "tip": "가을＝秋天，단풍＝楓葉／紅葉。벚꽃 是櫻花。",
       "options": ["冬天雪景很美", "夏天大海很美", "春天櫻花很美", "秋天楓葉很美"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ga-eu-re-neun dan-pung-i ye-ppeo-yo"
      },
      {
       "id": "s17-q11",
       "type": "write",
       "prompt": "描寫「봄」",
       "targetChar": "봄",
       "text": "봄",
       "meaning": "春天",
       "tip": "ㅂ + ㅗ + ㅁ。季節：봄 여름 가을 겨울。",
       "romanization": "bom"
      },
      {
       "id": "s17-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "비가 오니까 우산을 가져가세요",
       "meaning": "因為下雨，請帶傘",
       "tip": "後半句是命令或建議時，原因要用 -(으)니까，不能用 -아서。",
       "tiles": ["와서", "을", "니까", "우산", "비", "가", "이", "가져가세요", "오"],
       "romanization": "bi-ga o-ni-kka u-sa-neul ga-jyeo-ga-se-yo"
      },
      {
       "id": "s17-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "우리 같이 갈까요?",
       "meaning": "我們要不要一起去？",
       "tip": "-(으)ㄹ까요?＝要不要一起～？같이 唸 [가치]。",
       "romanization": "u-ri ga-chi gal-kka-yo?"
      }
     ]
    },
    {
     "id": "s18",
     "number": 18,
     "chapter": 5,
     "title": "情緒、稱讚與韓劇口頭禪",
     "subtitle": "대박、화이팅、진짜요?",
     "icon": "🎭",
     "accent": "from-violetGlow to-coralRed",
     "points": ["情緒：기뻐요（開心）、슬퍼요（難過）、화났어요（生氣了）、무서워요（害怕）、피곤해요（累）。", "稱讚：잘했어요（做得好）、멋있어요（帥、很酷）、예뻐요（漂亮）、최고예요（最棒）。", "口頭禪：대박（太扯、太讚）、진짜?／정말?（真的？）、어떡해（怎麼辦）、화이팅（加油）。", "韓劇多半用半語，學起來時記得：對長輩要加 요。"],
     "questions": [
      {
       "id": "s18-q01",
       "type": "listen",
       "text": "정말 피곤해요",
       "meaning": "真的好累",
       "tip": "피곤하다＝疲倦。심심하다 無聊、화나다 生氣。",
       "options": ["真的很開心", "真的好累", "真的很無聊", "真的很生氣"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "jeong-mal pi-gon-hae-yo"
      },
      {
       "id": "s18-q02",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "진짜요?",
       "meaning": "真的嗎？",
       "tip": "聽到驚訝的事時的回應。對朋友說 진짜?",
       "romanization": "jin-jja-yo?"
      },
      {
       "id": "s18-q03",
       "type": "read",
       "text": "대박!",
       "meaning": "太扯了！／太讚了！",
       "tip": "原意是「大發、大賣」，現在用來表示驚訝或讚嘆。",
       "options": ["完蛋了！", "快跑！", "太讚了！", "閉嘴！"],
       "answer": 2,
       "stem": "대박!",
       "prompt": "韓劇主角驚訝大喊「대박!」，最接近的中文是？",
       "romanization": "dae-bak!"
      },
      {
       "id": "s18-q04",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "너무 걱정하지 마세요",
       "meaning": "請不要太擔心",
       "tip": "-지 마세요＝請不要～。걱정하다＝擔心。",
       "tiles": ["안", "않아요", "지", "너무", "걱정하", "마세요"],
       "romanization": "neo-mu geok-jeong-ha-ji ma-se-yo"
      },
      {
       "id": "s18-q05",
       "type": "listen",
       "text": "화이팅!",
       "meaning": "加油！",
       "tip": "來自 fighting，韓文是「加油」。也寫 파이팅。건배 乾杯、축하해요 恭喜。",
       "options": ["乾杯！", "救命！", "恭喜！", "加油！"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "hwa-i-ting!"
      },
      {
       "id": "s18-q06",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "정말 멋있어요",
       "meaning": "真的很帥、很棒",
       "tip": "人、景、作品都能稱讚。連音唸 [머시써요]。",
       "romanization": "jeong-mal meo-si-sseo-yo"
      },
      {
       "id": "s18-q07",
       "type": "read",
       "text": "어떡해!",
       "meaning": "怎麼辦！",
       "tip": "어떡해＝怎麼辦（어떻게 해 的縮寫）。어떻게 是「如何」，別拼錯。",
       "options": ["想睡覺", "覺得無聊", "慌張、不知所措", "感到驕傲"],
       "answer": 2,
       "stem": "어떡해!",
       "prompt": "劇中角色說「어떡해!」時，心情是？",
       "romanization": "eo-tteo-kae!"
      },
      {
       "id": "s18-q08",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "한국어를 정말 잘하시네요",
       "meaning": "您韓文說得真好",
       "tip": "잘하다＝擅長。-시네요＝對對方的敬意＋感嘆。稱讚技能前用 을／를。",
       "tiles": ["잘하", "한국어", "를", "못", "을", "시네요", "정말"],
       "alts": ["정말 한국어를 잘하시네요"],
       "romanization": "han-gu-geo-reul jeong-mal jal-ha-si-ne-yo"
      },
      {
       "id": "s18-q09",
       "type": "listen",
       "text": "시험에 합격해서 너무 기뻐요",
       "meaning": "考試合格了，非常開心",
       "tip": "합격＝合格，-아／어서＝因為。기쁘다 → 기뻐요。",
       "options": ["很難過", "很緊張", "很開心", "很生氣"],
       "answer": 2,
       "prompt": "說話的人現在心情如何？",
       "romanization": "si-heo-me hap-gyeo-kae-seo neo-mu gi-ppeo-yo"
      },
      {
       "id": "s18-q10",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "생일 축하해요",
       "meaning": "生日快樂",
       "tip": "축하해요 唸 [추카해요]。更正式：생일 축하드립니다。",
       "romanization": "saeng-il chu-ka-hae-yo"
      },
      {
       "id": "s18-q11",
       "type": "write",
       "prompt": "描寫「빨」",
       "targetChar": "빨",
       "text": "빨리",
       "meaning": "快點",
       "tip": "ㅃ + ㅏ + ㄹ。빨리빨리 是韓國人的代表口頭禪。",
       "romanization": "ppal-li"
      },
      {
       "id": "s18-q12",
       "type": "read",
       "text": "아직 멀었어요",
       "meaning": "還差得遠呢",
       "tip": "直譯「還很遠」，謙虛回應稱讚時很道地。",
       "options": ["아직 멀었어요", "잘 지내세요?", "맛있게 드세요", "조심하세요"],
       "answer": 0,
       "optionsRom": ["a-jik meo-reo-sseo-yo", "jal ji-nae-se-yo?", "ma-sit-ge deu-se-yo", "jo-sim-ha-se-yo"],
       "stem": "（被稱讚時）還差得遠呢",
       "prompt": "別人稱讚你韓文好，最得體的謙虛回答是？",
       "hideRom": true,
       "romanization": "a-jik meo-reo-sseo-yo"
      },
      {
       "id": "s18-q13",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "기분이 안 좋아 보여요",
       "meaning": "看起來心情不好",
       "tip": "形容詞＋아／어 보여요＝看起來～。기분＝心情。",
       "tiles": ["봐요", "안", "보여요", "좋", "가", "아", "이", "기분"],
       "romanization": "gi-bu-ni an jo-a bo-yeo-yo"
      }
     ]
    },
    {
     "id": "s19",
     "number": 19,
     "chapter": 5,
     "title": "電話、改期與道歉",
     "subtitle": "여보세요、연락、늦어서 미안해요",
     "icon": "📱",
     "accent": "from-skyGlow to-azure",
     "points": ["接電話第一句：여보세요?（喂？）。", "改時間：약속（約會）、시간을 바꾸다（改時間）、미루다（延後）、취소하다（取消）。", "道歉並說原因：-아／어서 미안해요／죄송합니다。늦어서 죄송합니다（抱歉遲到了）。", "表示原因的 -아／어서 後面不能接命令句；道歉、感謝一定用 -아／어서。"],
     "questions": [
      {
       "id": "s19-q01",
       "type": "listen",
       "text": "여보세요?",
       "meaning": "喂？（接電話）",
       "tip": "只在講電話時用。面對面叫人請用 저기요。",
       "options": ["請問是誰？", "請稍等", "再見", "喂？"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "yeo-bo-se-yo?"
      },
      {
       "id": "s19-q02",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "지금 통화 괜찮아요?",
       "meaning": "現在方便講電話嗎？",
       "tip": "통화＝通話。괜찮아요?＝可以嗎？",
       "romanization": "ji-geum tong-hwa gwaen-cha-na-yo?"
      },
      {
       "id": "s19-q03",
       "type": "read",
       "text": "지금은 전화를 받을 수 없습니다",
       "meaning": "現在無法接聽電話",
       "tip": "전화를 받다＝接電話。這是語音信箱常聽到的句子。",
       "options": ["現在無法接聽電話", "電話號碼錯誤", "請稍後掛斷", "電話沒電了"],
       "answer": 0,
       "stem": "지금은 전화를 받을 수 없습니다",
       "prompt": "這句韓文是什麼意思？",
       "romanization": "ji-geu-meun jeon-hwa-reul ba-deul su eop-seum-ni-da"
      },
      {
       "id": "s19-q04",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "늦어서 정말 죄송합니다",
       "meaning": "真的很抱歉我遲到了",
       "tip": "道歉的理由要用 -아／어서，不能用 -(으)니까。",
       "tiles": ["죄송합니다", "늦", "으니까", "정말", "어서", "고"],
       "romanization": "neu-jeo-seo jeong-mal joe-song-ham-ni-da"
      },
      {
       "id": "s19-q05",
       "type": "listen",
       "text": "약속 시간을 좀 바꿀 수 있을까요?",
       "meaning": "可以改一下約定時間嗎？",
       "tip": "바꾸다＝改變。-(으)ㄹ 수 있을까요?＝可以～嗎？（很委婉）",
       "options": ["取消約定", "確認地點", "多約一個人", "改約定時間"],
       "answer": 3,
       "prompt": "對方想做什麼？",
       "romanization": "yak-sok si-ga-neul jom ba-kkul su i-sseul-kka-yo?"
      },
      {
       "id": "s19-q06",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "잠깐만 기다려 주세요",
       "meaning": "請稍等一下",
       "tip": "잠깐만＝一會兒。電話、店面都通用。",
       "romanization": "jam-kkan-man gi-da-ryeo ju-se-yo"
      },
      {
       "id": "s19-q07",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "다음 주로 미뤄도 돼요?",
       "meaning": "可以延到下週嗎？",
       "tip": "(으)로＝改到～。미루다＝延後。",
       "tiles": ["취소해", "다음", "로", "미뤄", "를", "주", "도", "돼요"],
       "romanization": "da-eum ju-ro mi-rwo-do dwae-yo?"
      },
      {
       "id": "s19-q08",
       "type": "read",
       "text": "차가 막혀서 십 분쯤 늦을 것 같아요",
       "meaning": "塞車，大概會晚十分鐘到",
       "tip": "차가 막히다＝塞車、쯤＝大約、-(으)ㄹ 것 같아요＝好像會～。",
       "options": ["塞車會晚到", "車子壞了要取消", "想提早十分鐘", "已經到了"],
       "answer": 0,
       "stem": "차가 막혀서 십 분쯤 늦을 것 같아요",
       "prompt": "朋友傳來「차가 막혀서 십 분쯤 늦을 것 같아요」，他怎麼了？",
       "romanization": "cha-ga ma-kyeo-seo sip bun-jjeum neu-jeul geot ga-ta-yo"
      },
      {
       "id": "s19-q09",
       "type": "listen",
       "text": "나중에 다시 전화할게요",
       "meaning": "我晚點再打給你",
       "tip": "-(으)ㄹ게요＝我會～（承諾）。나중에＝以後、晚點。",
       "options": ["請你晚點再打來", "我剛剛打給你了", "我現在打給你", "我晚點再打給你"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "na-jung-e da-si jeon-hwa-hal-ge-yo"
      },
      {
       "id": "s19-q10",
       "type": "write",
       "prompt": "描寫「늦」",
       "targetChar": "늦",
       "text": "늦다",
       "meaning": "遲到、晚",
       "tip": "ㄴ + ㅡ + ㅈ。늦어서 連音唸 [느저서]。",
       "romanization": "neut-da"
      },
      {
       "id": "s19-q11",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "도착하면 연락할게요",
       "meaning": "到了我會聯絡你",
       "tip": "연락 唸 [열락]。도착하다＝抵達。",
       "romanization": "do-cha-ka-myeon yeol-la-kal-ge-yo"
      },
      {
       "id": "s19-q12",
       "type": "read",
       "text": "아파서 못 갔어요",
       "meaning": "因為生病沒能去",
       "tip": "-아／어서＝因為。면 如果、고 而且、지만 但是。",
       "options": ["고", "서", "지만", "면"],
       "answer": 1,
       "optionsRom": ["go", "seo", "ji-man", "myeon"],
       "stem": "아파___ 못 갔어요.",
       "prompt": "填空：因為生病所以沒能去。",
       "hideRom": true,
       "romanization": "a-pa-seo mot ga-sseo-yo"
      },
      {
       "id": "s19-q13",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "급한 일이 생겨서 못 갈 것 같아요",
       "meaning": "突然有急事，好像不能去了",
       "tip": "급한 일이 생기다＝發生急事。取消約定時很好用。",
       "tiles": ["갈", "생겨서", "있으면", "못", "을", "것", "같아요", "이", "급한", "일"],
       "romanization": "geu-pan i-ri saeng-gyeo-seo mot gal geot ga-ta-yo"
      }
     ]
    },
    {
     "id": "s20",
     "number": 20,
     "chapter": 5,
     "title": "醫院、藥局與緊急求助",
     "subtitle": "身體不舒服、遺失物品、報警",
     "icon": "🚑",
     "accent": "from-coralRed to-amberGold",
     "points": ["哪裡痛：身體部位＋이／가 아파요。머리（頭）、배（肚子）、목（喉嚨）、이（牙齒）。", "緊急電話：警察 112、消防與救護車 119、觀光諮詢 1330（有中文服務）。", "遺失：～을／를 잃어버렸어요（把～弄丟了）。被偷則說 도둑맞았어요。", "買藥：감기약（感冒藥）、진통제（止痛藥）、소화제（消化藥）。"],
     "questions": [
      {
       "id": "s20-q01",
       "type": "listen",
       "text": "배가 아파요",
       "meaning": "肚子痛",
       "tip": "배＝肚子（也是「船、梨子」）。머리 頭、목 喉嚨、이 牙齒。",
       "options": ["喉嚨痛", "肚子痛", "牙齒痛", "頭痛"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "bae-ga a-pa-yo"
      },
      {
       "id": "s20-q02",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "도와주세요!",
       "meaning": "請幫幫我！救命！",
       "tip": "緊急時大聲喊。遇危險也可喊 살려 주세요!",
       "romanization": "do-wa-ju-se-yo!"
      },
      {
       "id": "s20-q03",
       "type": "read",
       "text": "어디가 아프세요?",
       "meaning": "您哪裡不舒服？",
       "tip": "아프세요 是 아파요 的敬語。",
       "options": ["有過敏嗎？", "哪裡不舒服？", "有吃藥嗎？", "什麼時候開始的？"],
       "answer": 1,
       "stem": "어디가 아프세요?",
       "prompt": "護理師問「어디가 아프세요?」，是在問什麼？",
       "romanization": "eo-di-ga a-peu-se-yo?"
      },
      {
       "id": "s20-q04",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "여권을 잃어버렸어요",
       "meaning": "我弄丟護照了",
       "tip": "잃어버리다＝遺失。여권 有收尾音 → 을。",
       "tiles": ["여권", "찾았어요", "를", "잃어버렸어요", "을"],
       "romanization": "yeo-gwo-neul i-reo-beo-ryeo-sseo-yo"
      },
      {
       "id": "s20-q05",
       "type": "listen",
       "text": "하루에 세 번 식후에 드세요",
       "meaning": "一天三次，飯後服用",
       "tip": "하루＝一天、세 번＝三次、식후＝飯後（식전 飯前）。",
       "options": ["一天三次飯前服用", "三天吃一次", "一天兩次飯後服用", "一天三次飯後服用"],
       "answer": 3,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ha-ru-e se beon si-ku-e deu-se-yo"
      },
      {
       "id": "s20-q06",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "감기약 있어요?",
       "meaning": "有感冒藥嗎？",
       "tip": "在藥局（약국）用。止痛藥是 진통제。",
       "romanization": "gam-gi-yak i-sseo-yo?"
      },
      {
       "id": "s20-q07",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "머리가 아프고 열이 나요",
       "meaning": "頭痛而且發燒",
       "tip": "-고＝而且。열이 나다＝發燒。",
       "tiles": ["가", "아프", "고", "열", "나요", "머리", "지만", "이", "를"],
       "romanization": "meo-ri-ga a-peu-go yeo-ri na-yo"
      },
      {
       "id": "s20-q08",
       "type": "read",
       "text": "구급차를 불러 주세요",
       "meaning": "請叫救護車",
       "tip": "119 是消防與救護、112 是報警、1330 是觀光諮詢、114 是查號台。",
       "options": ["119", "112", "114", "1330"],
       "answer": 0,
       "stem": "구급차를 불러 주세요!",
       "prompt": "在韓國遇到有人昏倒，要叫救護車該打？",
       "hideRom": true,
       "romanization": "gu-geup-cha-reul bul-leo ju-se-yo"
      },
      {
       "id": "s20-q09",
       "type": "listen",
       "text": "가방을 지하철에 두고 내렸어요",
       "meaning": "我把包包忘在地鐵上了",
       "tip": "두고 내리다＝放著就下車了。可聯絡 유실물 센터（失物招領中心）。",
       "options": ["在地鐵買了包包", "包包忘在地鐵上", "在地鐵撿到包包", "包包在地鐵被偷"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "ga-bang-eul ji-ha-cheo-re du-go nae-ryeo-sseo-yo"
      },
      {
       "id": "s20-q10",
       "type": "write",
       "prompt": "描寫「약」",
       "targetChar": "약",
       "text": "약국",
       "meaning": "藥局",
       "tip": "ㅇ + ㅑ + ㄱ。약＝藥，약국＝藥局 [약꾹]。",
       "romanization": "yak-guk"
      },
      {
       "id": "s20-q11",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "병원에 가고 싶어요",
       "meaning": "我想去醫院",
       "tip": "병원＝醫院（診所也叫 병원）。",
       "romanization": "byeong-wo-ne ga-go si-peo-yo"
      },
      {
       "id": "s20-q12",
       "type": "read",
       "text": "졸음 주의",
       "meaning": "小心嗜睡",
       "tip": "졸음＝睏意、주의＝注意。看到這個標示就不要開車。",
       "options": ["要冷藏保存", "飯前服用", "服藥後可能想睡", "小孩不可服用"],
       "answer": 2,
       "stem": "졸음 주의",
       "prompt": "藥局標示「졸음 주의」是提醒什麼？",
       "romanization": "jo-reum ju-ui"
      },
      {
       "id": "s20-q13",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "가까운 경찰서가 어디예요?",
       "meaning": "最近的警察局在哪裡？",
       "tip": "가깝다（近）→ 가까운（近的）。경찰서＝警察局。",
       "tiles": ["이", "예요", "가", "경찰서", "어디", "얼마", "가까운"],
       "romanization": "ga-kka-un gyeong-chal-seo-ga eo-di-ye-yo?"
      }
     ]
    }
   ]
  },
  {
   "id": 6,
   "title": "TOPIK I 初級總檢定",
   "titleKo": "토픽 I 총정리",
   "desc": "單字、聽力、閱讀與畢業考",
   "icon": "👑",
   "stages": [
    {
     "id": "s21",
     "number": 21,
     "chapter": 6,
     "title": "TOPIK I 高頻動詞與形容詞",
     "subtitle": "反義詞、易混淆詞辨析",
     "icon": "📚",
     "accent": "from-azure to-violetGlow",
     "points": ["TOPIK I 滿分 200 分：80 分＝1 級、140 分＝2 級，考聽力與閱讀。", "形容詞成對背：크다／작다、많다／적다、길다／짧다、높다／낮다、빠르다／느리다。", "易混淆動詞：입다（穿衣）、신다（穿鞋襪）、쓰다（戴帽、眼鏡）、끼다（戴戒指、手套）。", "으 脫落與 르 不規則：바쁘다→바빠요、모르다→몰라요、빠르다→빨라요。"],
     "questions": [
      {
       "id": "s21-q01",
       "type": "read",
       "text": "적다",
       "meaning": "少",
       "tip": "적다 是「數量少」，작다 是「體積小」，考題常拿來當陷阱。",
       "options": ["작다", "낮다", "적다", "짧다"],
       "answer": 2,
       "optionsRom": ["jak-da", "nat-da", "jeok-da", "jjal-da"],
       "stem": "많다 ↔ ?",
       "prompt": "「많다」的反義詞是？",
       "hideRom": true,
       "romanization": "jeok-da"
      },
      {
       "id": "s21-q02",
       "type": "listen",
       "text": "신발을 신어요",
       "meaning": "穿鞋子",
       "tip": "鞋襪用 신다、衣服用 입다、帽子眼鏡用 쓰다。",
       "options": ["穿衣服", "戴帽子", "穿鞋子", "戴眼鏡"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "sin-ba-reul si-neo-yo"
      },
      {
       "id": "s21-q03",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "이 가방은 무겁지만 예뻐요",
       "meaning": "這個包包很重，但很漂亮",
       "tip": "-지만＝雖然～但是。무겁다＝重 ↔ 가볍다＝輕。",
       "tiles": ["예뻐요", "이", "지만", "고", "는", "은", "무겁", "가방"],
       "romanization": "i ga-bang-eun mu-geop-ji-man ye-ppeo-yo"
      },
      {
       "id": "s21-q04",
       "type": "read",
       "text": "저는 그 사람 이름을 몰라요",
       "meaning": "我不知道那個人的名字",
       "tip": "모르다 是 르 不規則：모르＋아요 → 몰라요。",
       "options": ["모라요", "모르어요", "알아요", "몰라요"],
       "answer": 3,
       "optionsRom": ["mo-ra-yo", "mo-reu-eo-yo", "a-ra-yo", "mol-la-yo"],
       "stem": "저는 그 사람 이름을 ___.",
       "prompt": "填空：我不知道那個人的名字。",
       "hideRom": true,
       "romanization": "jeo-neun geu sa-ram i-reu-meul mol-la-yo"
      },
      {
       "id": "s21-q05",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "요즘 너무 바빠요",
       "meaning": "最近太忙了",
       "tip": "바쁘다 → 바빠요（ㅡ 脫落）。요즘＝最近。",
       "romanization": "yo-jeum neo-mu ba-ppa-yo"
      },
      {
       "id": "s21-q06",
       "type": "listen",
       "text": "버스보다 지하철이 더 빨라요",
       "meaning": "地鐵比公車快",
       "tip": "A보다 B가 더＝B 比 A 更～。빠르다 → 빨라요。",
       "options": ["地鐵和公車一樣快", "地鐵比公車快", "公車比地鐵快", "地鐵比公車貴"],
       "answer": 1,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "beo-seu-bo-da ji-ha-cheo-ri deo ppal-la-yo"
      },
      {
       "id": "s21-q07",
       "type": "read",
       "text": "친구에게 책을 빌렸어요",
       "meaning": "向朋友借了書",
       "tip": "빌리다＝借入、빌려주다＝借出給別人、버리다＝丟、팔다＝賣。",
       "options": ["친구에게 책을 팔았어요", "친구에게 책을 빌렸어요", "친구에게 책을 빌려줬어요", "친구에게 책을 버렸어요"],
       "answer": 1,
       "optionsRom": ["chin-gu-e-ge chae-geul pa-ra-sseo-yo", "chin-gu-e-ge chae-geul bil-lyeo-sseo-yo", "chin-gu-e-ge chae-geul bil-lyeo-jwo-sseo-yo", "chin-gu-e-ge chae-geul beo-ryeo-sseo-yo"],
       "stem": "向朋友借了書",
       "prompt": "「借（入）」和「借出」要分清楚。「我向朋友借了書」是？",
       "hideRom": true,
       "romanization": "chin-gu-e-ge chae-geul bil-lyeo-sseo-yo"
      },
      {
       "id": "s21-q08",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "모자를 쓴 사람이 제 동생이에요",
       "meaning": "戴帽子的人是我弟弟",
       "tip": "動詞＋(으)ㄴ＝修飾名詞（過去／狀態）。帽子用 쓰다。",
       "tiles": ["모자", "예요", "동생", "쓴", "이에요", "사람", "을", "이", "를", "제", "입은"],
       "romanization": "mo-ja-reul sseun sa-ra-mi je dong-saeng-i-e-yo"
      },
      {
       "id": "s21-q09",
       "type": "read",
       "text": "짧다",
       "meaning": "短",
       "tip": "짧다 短、얇다 薄、좁다 窄、낮다 低。짧다 唸 [짤따]。",
       "options": ["짧다", "낮다", "얇다", "좁다"],
       "answer": 0,
       "optionsRom": ["jjal-da", "nat-da", "yal-da", "jop-da"],
       "stem": "길다 ↔ ?",
       "prompt": "「길다（長）」的反義詞是？",
       "hideRom": true,
       "romanization": "jjal-da"
      },
      {
       "id": "s21-q10",
       "type": "listen",
       "text": "문을 닫아 주세요",
       "meaning": "請關門",
       "tip": "닫다＝關 ↔ 열다＝開。",
       "options": ["請等門開", "請開門", "請關門", "請敲門"],
       "answer": 2,
       "prompt": "聽聽看，這句是什麼意思？",
       "romanization": "mu-neul da-da ju-se-yo"
      },
      {
       "id": "s21-q11",
       "type": "write",
       "prompt": "描寫「많」",
       "targetChar": "많",
       "text": "많다",
       "meaning": "多",
       "tip": "雙收尾音 ㄶ：ㄴ + ㅎ。많아요 唸 [마나요]，ㅎ 不發音。",
       "romanization": "man-ta"
      },
      {
       "id": "s21-q12",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "이 문제는 어렵지 않아요",
       "meaning": "這個問題不難",
       "tip": "어렵다 難 ↔ 쉽다 容易。",
       "tiles": ["지", "쉬워요", "어렵", "는", "문제", "않아요", "은", "이"],
       "romanization": "i mun-je-neun eo-ryeop-ji a-na-yo"
      },
      {
       "id": "s21-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "한국어가 어렵지만 재미있어요",
       "meaning": "韓文很難但很有趣",
       "tip": "語幹＋지만。어렵지만 唸 [어렵찌만]。",
       "romanization": "han-gu-geo-ga eo-ryeop-ji-man jae-mi-i-sseo-yo"
      }
     ]
    },
    {
     "id": "s22",
     "number": 22,
     "chapter": 6,
     "title": "TOPIK I 聽力盲聽",
     "subtitle": "相似音、數字、語境陷阱",
     "icon": "🎧",
     "accent": "from-skyGlow to-violetGlow",
     "points": ["先看選項再聽：題目通常在問「誰、哪裡、什麼時候、做什麼」。", "小心陷阱：對話裡先出現的答案常常被後面的 아니요、그런데 推翻。", "先用正常速度聽一次，真的聽不出來才按慢速。考場沒有慢速鍵！", "相似音複習：平音 氣流輕、送氣音 噴氣、緊音 憋住。"],
     "questions": [
      {
       "id": "s22-q01",
       "type": "listen",
       "text": "가: 몇 시에 만날까요? 나: 두 시는 바빠요. 세 시에 만나요.",
       "meaning": "幾點見面？兩點我忙。三點見吧。",
       "tip": "先出現的 두 시 被「바빠요（忙）」推翻，正確答案是 세 시。",
       "options": ["一點", "四點", "三點", "兩點"],
       "answer": 2,
       "prompt": "兩人幾點見面？",
       "say": "몇 시에 만날까요? 두 시는 바빠요. 세 시에 만나요.",
       "romanization": "myeot si-e man-nal-kka-yo? du si-neun ba-ppa-yo. se si-e man-na-yo."
      },
      {
       "id": "s22-q02",
       "type": "listen",
       "text": "달",
       "meaning": "月亮",
       "tip": "달 月亮（平音）、딸 女兒（緊音）、탈 面具（送氣音）、닭 雞 [닥]。",
       "options": ["달", "닭", "탈", "딸"],
       "answer": 0,
       "optionsRom": ["dal", "dak", "tal", "ttal"],
       "prompt": "哪一個是「月亮」？聽聽看",
       "romanization": "dal"
      },
      {
       "id": "s22-q03",
       "type": "listen",
       "text": "가: 어떻게 오셨어요? 나: 어제부터 목이 아프고 기침이 나요.",
       "meaning": "怎麼了？從昨天開始喉嚨痛、咳嗽。",
       "tip": "어떻게 오셨어요? 在醫院＝「怎麼不舒服？」。기침＝咳嗽。",
       "options": ["醫院", "機場", "學校", "餐廳"],
       "answer": 0,
       "prompt": "對話發生在哪裡？",
       "say": "어떻게 오셨어요? 어제부터 목이 아프고 기침이 나요.",
       "romanization": "eo-tteo-ke o-syeo-sseo-yo? eo-je-bu-teo mo-gi a-peu-go gi-chi-mi na-yo."
      },
      {
       "id": "s22-q04",
       "type": "read",
       "text": "누구, 어디, 언제, 왜",
       "meaning": "誰、哪裡、何時、為什麼",
       "tip": "聽力題第一步就是抓疑問詞，抓到就知道要聽人、地、時還是原因。",
       "options": ["什麼、哪裡、誰、怎麼", "誰、哪裡、何時、為什麼", "為什麼、哪裡、何時、誰", "誰、何時、哪裡、多少"],
       "answer": 1,
       "stem": "누구, 어디, 언제, 왜",
       "prompt": "聽力選項預習：「누구」「어디」「언제」「왜」分別問什麼？",
       "romanization": "nu-gu, eo-di, eon-je, wae"
      },
      {
       "id": "s22-q05",
       "type": "listen",
       "text": "가: 사과 드릴까요? 나: 아니요, 배 세 개 주세요.",
       "meaning": "要給您蘋果嗎？不，請給我三個梨子。",
       "tip": "아니요 之後才是答案。배＝梨子，세 개＝三個。",
       "options": ["四個梨子", "三個蘋果", "三個梨子", "兩個蘋果"],
       "answer": 2,
       "prompt": "女生要買什麼？",
       "say": "사과 드릴까요? 아니요, 배 세 개 주세요.",
       "romanization": "sa-gwa deu-ril-kka-yo? a-ni-yo, bae se gae ju-se-yo."
      },
      {
       "id": "s22-q06",
       "type": "listen",
       "text": "방이 커요",
       "meaning": "房間很大",
       "tip": "방 房間（平音）、빵 麵包（緊音）。커요 是 크다（大）。",
       "options": ["방이 커요", "방이 추워요", "빵이 커요", "밤이 길어요"],
       "answer": 0,
       "optionsRom": ["bang-i keo-yo", "bang-i chu-wo-yo", "ppang-i keo-yo", "ba-mi gi-reo-yo"],
       "prompt": "聽到的句子是哪一個？",
       "romanization": "bang-i keo-yo"
      },
      {
       "id": "s22-q07",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "가방 안에 책이 있어요",
       "meaning": "包包裡有書",
       "tip": "안에＝裡面。책이 連音唸 [채기]。",
       "romanization": "ga-bang a-ne chae-gi i-sseo-yo"
      },
      {
       "id": "s22-q08",
       "type": "listen",
       "text": "비가 와서 오늘은 버스를 안 타고 지하철을 탔어요.",
       "meaning": "因為下雨，今天沒搭公車，搭了地鐵。",
       "tip": "안 타고＝沒有搭，而是～。聽到 안 要特別小心。",
       "options": ["搭公車", "搭計程車", "搭地鐵", "走路"],
       "answer": 2,
       "prompt": "這個人怎麼去公司？",
       "romanization": "bi-ga wa-seo o-neu-reun beo-seu-reul an ta-go ji-ha-cheo-reul ta-sseo-yo."
      },
      {
       "id": "s22-q09",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "잘 못 들었는데 다시 말해 주세요",
       "meaning": "我沒聽清楚，請再說一次",
       "tip": "못 들었다＝沒聽到。듣다 → 들었다（ㄷ 不規則）。",
       "tiles": ["못", "다시", "잘", "주세요", "싶어요", "들었는데", "말해", "안"],
       "romanization": "jal mot deu-reon-neun-de da-si mal-hae ju-se-yo"
      },
      {
       "id": "s22-q10",
       "type": "listen",
       "text": "공일이삼",
       "meaning": "0123",
       "tip": "電話號碼一個一個唸漢字數，0 唸 공。",
       "options": ["1023", "0123", "0132", "0213"],
       "answer": 1,
       "prompt": "電話號碼的後四碼是？",
       "romanization": "gong-i-ri-sam"
      },
      {
       "id": "s22-q11",
       "type": "listen",
       "text": "가: 내일 같이 영화 볼래요? 나: 미안해요. 내일은 시험이 있어서 못 가요.",
       "meaning": "明天要一起看電影嗎？抱歉，明天有考試不能去。",
       "tip": "있어서＝因為有。시험＝考試。",
       "options": ["要工作", "身體不舒服", "有考試", "沒有錢"],
       "answer": 2,
       "prompt": "男生為什麼不能去？",
       "say": "내일 같이 영화 볼래요? 미안해요. 내일은 시험이 있어서 못 가요.",
       "romanization": "nae-il ga-chi yeong-hwa bol-lae-yo? mi-an-hae-yo. nae-i-reun si-heo-mi i-sseo-seo mot ga-yo."
      },
      {
       "id": "s22-q12",
       "type": "listen",
       "text": "불을 켜 주세요",
       "meaning": "請開燈",
       "tip": "불을 켜다＝開燈、불을 끄다＝關燈。불（火、燈）和 물（水）要分清楚。",
       "options": ["請關燈", "請開燈", "請給我水", "請給我棉被"],
       "answer": 1,
       "prompt": "聽到的是哪一句？",
       "romanization": "bu-reul kyeo ju-se-yo"
      },
      {
       "id": "s22-q13",
       "type": "write",
       "prompt": "描寫「듣」",
       "targetChar": "듣",
       "text": "듣다",
       "meaning": "聽（原形）",
       "tip": "ㄷ + ㅡ + ㄷ。ㄷ 不規則：들어요（聽）。",
       "romanization": "deut-da"
      }
     ]
    },
    {
     "id": "s23",
     "number": 23,
     "chapter": 6,
     "title": "TOPIK I 短文閱讀",
     "subtitle": "公告、簡訊、菜單、對話",
     "icon": "📰",
     "accent": "from-amberGold to-skyGlow",
     "points": ["先看問題，再回頭找關鍵字（時間、地點、금지、무료），不用每個字都看懂。", "公告常用語：휴무（公休）、금지（禁止）、무료（免費）、품절（售完）、영업시간（營業時間）。", "連接詞決定方向：그래서（所以）、하지만／그런데（但是）、그리고（而且）。", "-지 마세요、-(으)면 안 돼요 都是「不可以」。"],
     "questions": [
      {
       "id": "s23-q01",
       "type": "read",
       "text": "매주 월요일은 쉽니다",
       "meaning": "每週一公休",
       "tip": "쉽니다＝休息（쉬다）。매주 월요일＝每週一。",
       "options": ["星期二", "沒有休息", "星期一", "星期日"],
       "answer": 2,
       "stem": "[영업 안내]\n영업시간: 10:00 ~ 21:00\n매주 월요일은 쉽니다.",
       "prompt": "這家店星期幾休息？",
       "hideRom": true,
       "passage": true,
       "romanization": "mae-ju wo-ryo-i-reun swim-ni-da"
      },
      {
       "id": "s23-q02",
       "type": "read",
       "text": "길이 막혀서 이십 분 늦을 것 같아요",
       "meaning": "塞車，可能晚 20 分鐘",
       "tip": "길이 막히다＝塞車。먼저 커피 마시고 있어요＝你先喝咖啡等我。",
       "options": ["因為加班", "因為在喝咖啡", "因為塞車", "因為生病"],
       "answer": 2,
       "stem": "[문자 메시지]\n지은 씨, 미안해요. 길이 막혀서 20분 늦을 것 같아요. 카페에서 먼저 커피 마시고 있어요. - 민수",
       "prompt": "民秀為什麼會晚到？",
       "hideRom": true,
       "passage": true,
       "romanization": "gi-ri ma-kyeo-seo i-sip bun neu-jeul geot ga-ta-yo"
      },
      {
       "id": "s23-q03",
       "type": "read",
       "text": "아메리카노 두 잔하고 치즈케이크 하나 주세요",
       "meaning": "請給我兩杯美式和一個起司蛋糕",
       "tip": "4,000 × 2 ＋ 6,000 ＝ 14,000（만 사천 원）。",
       "options": ["16,000 韓元", "10,000 韓元", "15,000 韓元", "14,000 韓元"],
       "answer": 3,
       "stem": "[메뉴]\n아메리카노 4,000원\n카페라테 5,000원\n치즈케이크 6,000원",
       "prompt": "買兩杯美式咖啡和一塊蛋糕，共多少錢？",
       "hideRom": true,
       "passage": true,
       "romanization": "a-me-ri-ka-no du jan-ha-go chi-jeu-ke-i-keu ha-na ju-se-yo"
      },
      {
       "id": "s23-q04",
       "type": "listen",
       "text": "잠시 후 문이 닫힙니다",
       "meaning": "車門即將關閉",
       "tip": "잠시 후＝稍後、닫힙니다＝關上（닫히다），唸 [다침니다]。",
       "options": ["車門即將關閉", "請小心台階", "車門即將開啟", "列車即將進站"],
       "answer": 0,
       "prompt": "聽聽看，這則廣播在說什麼？",
       "romanization": "jam-si hu mu-ni da-chim-ni-da"
      },
      {
       "id": "s23-q05",
       "type": "read",
       "text": "사진을 찍지 마세요",
       "meaning": "請勿拍照",
       "tip": "-지 마세요＝請勿。맡겨 주세요 是「請寄放」，是要你做的事。",
       "options": ["拍照", "看展覽", "寄放包包", "說話"],
       "answer": 0,
       "stem": "[박물관 안내]\n- 사진을 찍지 마세요.\n- 음식을 먹지 마세요.\n- 큰 가방은 맡겨 주세요.",
       "prompt": "在這裡不可以做什麼？",
       "hideRom": true,
       "passage": true,
       "romanization": "sa-ji-neul jjik-ji ma-se-yo"
      },
      {
       "id": "s23-q06",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "박물관에서 사진을 찍지 마세요",
       "meaning": "請不要在博物館拍照",
       "tip": "在博物館「做動作」→ 에서。-지 마세요＝請不要。",
       "tiles": ["안", "마세요", "지", "을", "찍", "에", "사진", "를", "박물관", "에서"],
       "romanization": "bang-mul-gwa-ne-seo sa-ji-neul jjik-ji ma-se-yo"
      },
      {
       "id": "s23-q07",
       "type": "read",
       "text": "주말에는 한국 친구하고 등산을 합니다",
       "meaning": "週末和韓國朋友去爬山",
       "tip": "작년＝去年、회사에 다니다＝在公司上班、-하고＝和。",
       "options": ["他週末和朋友爬山", "他覺得生活無聊", "他今年來韓國", "他是學生"],
       "answer": 0,
       "stem": "저는 작년에 한국에 왔습니다. 지금 회사에 다닙니다. 주말에는 한국 친구하고 등산을 합니다. 한국 생활이 아주 재미있습니다.",
       "prompt": "根據文章，哪一項正確？",
       "hideRom": true,
       "passage": true,
       "romanization": "ju-ma-re-neun han-guk chin-gu-ha-go deung-sa-neul ham-ni-da"
      },
      {
       "id": "s23-q08",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "매주 월요일은 쉽니다",
       "meaning": "每週一公休",
       "tip": "쉬다 → 쉽니다（正式）。店門口告示常見。",
       "romanization": "mae-ju wo-ryo-i-reun swim-ni-da"
      },
      {
       "id": "s23-q09",
       "type": "read",
       "text": "계단을 이용해 주세요",
       "meaning": "請使用樓梯",
       "tip": "엘리베이터 공사＝電梯施工、계단＝樓梯、이용하다＝使用。",
       "options": ["通知樓梯封閉", "通知搬家", "通知電梯施工，請走樓梯", "通知停水"],
       "answer": 2,
       "stem": "[안내]\n이번 주 토요일에 엘리베이터 공사가 있습니다. 불편하시겠지만 계단을 이용해 주세요.",
       "prompt": "這則公告的主要目的是？",
       "hideRom": true,
       "passage": true,
       "romanization": "gye-da-neul i-yong-hae ju-se-yo"
      },
      {
       "id": "s23-q10",
       "type": "read",
       "text": "배가 고팠어요. 그래서 빵을 먹었어요",
       "meaning": "肚子餓了，所以吃了麵包",
       "tip": "그래서 所以、하지만／그런데 但是、그러면 那麼。",
       "options": ["그런데", "그래서", "하지만", "그러면"],
       "answer": 1,
       "optionsRom": ["geu-reon-de", "geu-rae-seo", "ha-ji-man", "geu-reo-myeon"],
       "stem": "배가 고팠어요. ___ 빵을 먹었어요.",
       "prompt": "填空：因為肚子餓，所以吃了麵包。",
       "hideRom": true,
       "romanization": "bae-ga go-pa-sseo-yo. geu-rae-seo ppang-eul meo-geo-sseo-yo"
      },
      {
       "id": "s23-q11",
       "type": "read",
       "text": "신청은 전화로 하세요",
       "meaning": "請用電話報名",
       "tip": "신청＝申請、報名。참가비 무료＝參加費免費。",
       "options": ["寄電子郵件", "直接到現場付款", "上網填表", "打電話報名"],
       "answer": 3,
       "stem": "[한국 요리 교실]\n일시: 토요일 오후 2시\n장소: 문화센터 3층\n참가비: 무료\n신청: 전화로 하세요.",
       "prompt": "想參加的人該怎麼做？",
       "hideRom": true,
       "passage": true,
       "romanization": "sin-cheong-eun jeon-hwa-ro ha-se-yo"
      },
      {
       "id": "s23-q12",
       "type": "write",
       "prompt": "描寫「쉽」",
       "targetChar": "쉽",
       "text": "쉽니다",
       "meaning": "休息（正式）",
       "tip": "ㅅ + ㅟ + ㅂ。注意：쉽다 是「容易」，쉽니다 可以是「休息」，看上下文判斷。",
       "romanization": "swim-ni-da"
      },
      {
       "id": "s23-q13",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "음식을 가지고 들어가면 안 돼요",
       "meaning": "不可以帶食物進去",
       "tip": "-(으)면 안 돼요＝不可以～。가지고 들어가다＝帶進去。",
       "tiles": ["들어가", "안", "면", "가지고", "을", "음식", "고", "돼요", "를"],
       "romanization": "eum-si-geul ga-ji-go deu-reo-ga-myeon an dwae-yo"
      }
     ]
    },
    {
     "id": "s24",
     "number": 24,
     "chapter": 6,
     "title": "綜合畢業考",
     "subtitle": "聽說讀寫大魔王關",
     "icon": "👑",
     "accent": "from-coralRed to-violetGlow",
     "points": ["恭喜走到最後一關！這裡混合前 23 關所有重點：發音、助詞、時態、數字、對話與閱讀。", "目標：正確率 80% 以上，代表初級重點大致都記住了，低於 80% 就先回去複習錯題。", "答錯的題目會自動進入錯題複習庫，照著 1、3、7、14 天的節奏複習才會真正記住。", "畢業後建議每天維持 10 題複習，並開始看有韓文字幕的韓劇。"],
     "questions": [
      {
       "id": "s24-q01",
       "type": "listen",
       "text": "내일은 친구하고 명동에 가서 옷을 살 거예요.",
       "meaning": "明天要跟朋友去明洞買衣服。",
       "tip": "가서＝去了然後。옷을 살 거예요＝要買衣服（未來）。",
       "options": ["去明洞買衣服", "去明洞吃飯", "在家休息", "去弘大買衣服"],
       "answer": 0,
       "prompt": "這個人明天要做什麼？",
       "romanization": "nae-i-reun chin-gu-ha-go myeong-dong-e ga-seo o-seul sal geo-ye-yo."
      },
      {
       "id": "s24-q02",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "저는 대만에서 온 여행객이에요",
       "meaning": "我是從台灣來的旅客",
       "tip": "온＝來的（오다 的修飾形）。여행객＝旅客。",
       "romanization": "jeo-neun dae-ma-ne-seo on yeo-haeng-gae-gi-e-yo"
      },
      {
       "id": "s24-q03",
       "type": "read",
       "text": "어제 카페에서 친구를 만났어요",
       "meaning": "昨天在咖啡廳見了朋友",
       "tip": "地點動作 → 에서、受詞 → 를、昨天 → 過去式 만났어요。",
       "options": ["어제 카페에서 친구를 만났어요", "어제 카페에 친구를 만나요", "어제 카페에서 친구가 만났어요", "내일 카페에서 친구를 만났어요"],
       "answer": 0,
       "optionsRom": ["eo-je ka-pe-e-seo chin-gu-reul man-na-sseo-yo", "eo-je ka-pe-e chin-gu-reul man-na-yo", "eo-je ka-pe-e-seo chin-gu-ga man-na-sseo-yo", "nae-il ka-pe-e-seo chin-gu-reul man-na-sseo-yo"],
       "stem": "昨天在咖啡廳見了朋友。",
       "prompt": "選出文法完全正確的句子",
       "hideRom": true,
       "romanization": "eo-je ka-pe-e-seo chin-gu-reul man-na-sseo-yo"
      },
      {
       "id": "s24-q04",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "불고기 이 인분하고 물을 주세요",
       "meaning": "請給我兩人份烤肉和水",
       "tip": "人份用漢字數 이。하고＝和。물 有收尾音 → 을。",
       "tiles": ["물", "주세요", "인분하고", "를", "불고기", "이", "을", "두"],
       "romanization": "bul-go-gi i in-bun-ha-go mu-reul ju-se-yo"
      },
      {
       "id": "s24-q05",
       "type": "listen",
       "text": "가: 모두 얼마예요? 나: 이만 오천 원입니다.",
       "meaning": "總共多少？25,000 韓元。",
       "tip": "이만＝2 萬、오천＝5 千。",
       "options": ["20,500 韓元", "35,000 韓元", "25,000 韓元", "15,000 韓元"],
       "answer": 2,
       "prompt": "總共多少錢？",
       "say": "모두 얼마예요? 이만 오천 원입니다.",
       "romanization": "mo-du eol-ma-ye-yo? i-man o-cheon wo-nim-ni-da."
      },
      {
       "id": "s24-q06",
       "type": "write",
       "prompt": "描寫「꿈」",
       "targetChar": "꿈",
       "text": "꿈",
       "meaning": "夢、夢想",
       "tip": "ㄲ + ㅜ + ㅁ。緊音＋收尾音，前 4 關的總複習。꿈을 꾸다＝做夢。",
       "romanization": "kkum"
      },
      {
       "id": "s24-q07",
       "type": "read",
       "text": "자막 없이 드라마를 보고 싶어서 한국어를 배웁니다",
       "meaning": "想不看字幕看韓劇，所以學韓文",
       "tip": "자막 없이＝沒有字幕、-고 싶어서＝因為想～。",
       "options": ["想交韓國朋友", "為了考試", "想不看字幕看韓劇", "想在韓國工作"],
       "answer": 2,
       "stem": "저는 한국 드라마를 좋아합니다. 자막 없이 드라마를 보고 싶어서 한국어를 배웁니다. 매일 한 시간씩 공부합니다.",
       "prompt": "這個人為什麼學韓文？",
       "hideRom": true,
       "passage": true,
       "romanization": "ja-mak eop-si deu-ra-ma-reul bo-go si-peo-seo han-gu-geo-reul bae-um-ni-da"
      },
      {
       "id": "s24-q08",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "방에 수건이 없어요. 좀 가져다주세요",
       "meaning": "房間沒有毛巾，請幫我拿來",
       "tip": "가져다주다＝拿來給。飯店客房服務必用。",
       "romanization": "bang-e su-geo-ni eop-seo-yo. jom ga-jyeo-da-ju-se-yo"
      },
      {
       "id": "s24-q09",
       "type": "build",
       "prompt": "用詞塊組出這句韓文",
       "text": "한국어를 배운 지 일 년이 됐어요",
       "meaning": "學韓文已經一年了",
       "tip": "-(으)ㄴ 지 ＋ 時間＋이／가 되다＝做～已經（多久）了。",
       "tiles": ["있어요", "일", "을", "가", "한국어", "를", "됐어요", "지", "배운", "이", "년"],
       "romanization": "han-gu-geo-reul bae-un ji il nyeo-ni dwae-sseo-yo"
      },
      {
       "id": "s24-q10",
       "type": "listen",
       "text": "가: 경복궁에 어떻게 가요? 나: 버스는 막히니까 지하철 삼 호선을 타세요.",
       "meaning": "景福宮怎麼去？公車會塞車，請搭地鐵三號線。",
       "tip": "막히니까＝因為會塞車，後面接建議句。景福宮站確實在 3 號線。",
       "options": ["走路去", "搭地鐵二號線", "搭地鐵三號線", "搭公車"],
       "answer": 2,
       "prompt": "他推薦怎麼去？",
       "say": "경복궁에 어떻게 가요? 버스는 막히니까 지하철 삼 호선을 타세요.",
       "romanization": "gyeong-bok-gung-e eo-tteo-ke ga-yo? beo-seu-neun ma-ki-ni-kka ji-ha-cheol sam ho-seo-neul ta-se-yo."
      },
      {
       "id": "s24-q11",
       "type": "write",
       "prompt": "描寫「끝」",
       "targetChar": "끝",
       "text": "끝",
       "meaning": "結束、終點",
       "tip": "ㄲ + ㅡ + ㅌ。收尾音 ㅌ 單獨唸 ㄷ → [끋]。恭喜你快到終點了！",
       "romanization": "kkeut"
      },
      {
       "id": "s24-q12",
       "type": "read",
       "text": "덕분에 잘 지냈어요",
       "meaning": "託你的福，我過得很好",
       "tip": "덕분에＝託您的福。回應 잘 지냈어요?（過得好嗎？）時很得體。",
       "options": ["好久不見", "最近過得不太好", "請多保重", "託你的福，過得很好"],
       "answer": 3,
       "stem": "덕분에 잘 지냈어요",
       "prompt": "朋友說「덕분에 잘 지냈어요」，是什麼意思？",
       "romanization": "deok-bu-ne jal ji-nae-sseo-yo"
      },
      {
       "id": "s24-q13",
       "type": "speak",
       "prompt": "看著韓文大聲唸出來",
       "text": "한국어를 계속 공부할 거예요",
       "meaning": "我會繼續學韓文",
       "tip": "계속＝繼續。最後一題：對自己大聲說出承諾！",
       "romanization": "han-gu-geo-reul gye-sok gong-bu-hal geo-ye-yo"
      }
     ]
    }
   ]
  }
 ]
};
