import type { RuleItem } from "@/types/lesson";
import { splitRuleSegments } from "@/lib/format-rule";

export const DAY_RULES: Record<number, RuleItem[]> = {
  1: [
    { text: "I/You/We/They + don't + động từ (V).", example: "I don't like coffee." },
    { text: "He/She/It + doesn't + động từ (V).", example: "She doesn't play games." },
    { text: "Đã học khẳng định và -s ở Tháng 1 ngày 29–30.", example: "She studies. / She doesn't study." },
  ],
  2: [
    {
      text: "Ôn tập: Do / Does với từng nhóm chủ ngữ (trợ động từ Present Simple)",
      example: "Do you study English?",
      exampleVi: "Bạn có học tiếng Anh không?",
      detail:
        "Trong thì hiện tại đơn (Present Simple), Do và Does đứng đầu câu hỏi Yes/No — không phải động từ chính.",
      table: {
        headers: ["Chủ ngữ", "Trợ động từ"],
        rows: [
          ["I", "Do"],
          ["You", "Do"],
          ["We", "Do"],
          ["They", "Do"],
          ["He", "Does"],
          ["She", "Does"],
          ["It", "Does"],
        ],
      },
      note: "Ghi nhớ:\nDo đi với I, You, We, They.\nDoes đi với He, She, It.",
    },
    {
      text: "Câu hỏi Yes/No\nDo / Does + chủ ngữ (S) + động từ (V) nguyên mẫu?",
      example: "Does she like music?",
      exampleVi: "Cô ấy có thích nhạc không?",
      detail:
        "Đưa Do hoặc Does lên **trước** chủ ngữ (S).\nSau Does, động từ (V) **không** thêm -s (Does she like…, không likes).",
      examples: [
        { en: "Do you study English?", vi: "Bạn có học tiếng Anh không?" },
        { en: "Do they play football?", vi: "Họ có chơi bóng không?" },
        { en: "Does he go to school?", vi: "Anh ấy có đi học không?" },
        { en: "Does she understand the lesson?", vi: "Cô ấy có hiểu bài không?" },
      ],
      note: "Sai: Does she likes music? → Đúng: Does she like music?",
    },
    {
      text: "Cách trả lời Yes/No — trả lời ngắn",
      example: "Yes, I do. / No, I don't.",
      exampleVi: "Vâng, có. / Không, không.",
      detail:
        "Trả lời ngắn: lặp lại chủ ngữ (S) trong câu hỏi + do/does hoặc don't/doesn't.\nKhông trả lời dài bằng câu đầy đủ nếu bài chỉ yêu cầu Yes/No ngắn.",
      table: {
        headers: ["Câu hỏi", "Trả lời Yes", "Trả lời No"],
        rows: [
          ["Do you like tea?", "Yes, I do.", "No, I don't."],
          ["Do they play football?", "Yes, they do.", "No, they don't."],
          ["Does he work here?", "Yes, he does.", "No, he doesn't."],
          ["Does she cook?", "Yes, she does.", "No, she doesn't."],
        ],
      },
      note: "Mẹo nhớ:\nDo → do / don't.\nDoes → does / doesn't.",
    },
  ],
  3: [
    {
      text: "Từ vựng: trạng từ tần suất (Adverbs of frequency)",
      example: "I always drink coffee in the morning.",
      exampleVi: "Tôi luôn uống cà phê buổi sáng.",
      detail:
        "Dùng trong câu Present Simple để nói «bao lâu một lần» — từ 100% (luôn) đến 0% (không bao giờ).",
      table: {
        headers: ["Từ", "Mức", "Nghĩa", "Ví dụ"],
        rows: [
          ["always", "100%", "Luôn luôn", "I always drink coffee in the morning."],
          ["usually", "80%", "Thường xuyên", "I usually study English every day."],
          ["sometimes", "50%", "Thỉnh thoảng", "I sometimes play badminton at weekends."],
          ["never", "0%", "Không bao giờ", "She never drinks coffee."],
        ],
      },
      note: "every day = mỗi ngày (cụm thời gian). Khác always/usually… nhưng hay đi chung trong câu thói quen.",
    },
    {
      text: "Quy tắc 1: Trước động từ thường (V)\nCấu trúc: Chủ ngữ (S) + trạng từ + động từ (V)",
      example: "I always study English.",
      exampleVi: "Tôi luôn học tiếng Anh.",
      table: {
        headers: ["Chủ ngữ", "Ví dụ"],
        rows: [
          ["I", "I always study English."],
          ["He / She", "He usually plays football."],
          ["We / They", "We sometimes eat out."],
          ["She", "She never drinks coffee."],
        ],
      },
      note:
        "He / She / It: trạng từ vẫn đứng trước động từ, nhưng động từ có -s: She usually goes (đúng) — không She usually go.",
    },
    {
      text: "Quy tắc 2: Sau am / is / are (to be)\nCấu trúc: S + am/is/are + trạng từ",
      example: "She is usually happy.",
      exampleVi: "Cô ấy thường vui.",
      examples: [
        { en: "I am always busy.", vi: "Tôi luôn bận." },
        { en: "She is usually happy.", vi: "Cô ấy thường vui." },
        { en: "They are sometimes late.", vi: "Họ thỉnh thoảng đến muộn." },
        { en: "He is never tired.", vi: "Anh ấy không bao giờ mệt." },
      ],
      note:
        "Mẹo ghi nhớ:\nĐộng từ thường → trạng từ đứng trước.\nam / is / are → trạng từ đứng sau.",
    },
  ],
  4: [
    {
      text: "Bài mẫu: Daily Routines — 6 câu Present Simple",
      example: "I usually study English for 30 minutes every evening.",
      exampleVi: "Tôi thường học tiếng Anh 30 phút mỗi tối.",
      detail:
        "Mỗi câu một ý. Kết hợp **khẳng định**, **phủ định** và **trạng từ tần suất** (usually, always, sometimes, never).\n" +
        "Học sinh lớp 9 có thể viết bài riêng: đổi *work / office* → *school* nếu cần.",
      table: {
        headers: ["#", "Câu mẫu (rút gọn)", "Loại"],
        rows: [
          ["1", "I usually wake up… and have breakfast…", "khẳng định + usually"],
          ["2", "I always ride my motorbike…", "khẳng định + always"],
          ["3", "I sometimes go to the gym…", "khẳng định + sometimes"],
          ["4", "I usually study English… every evening.", "khẳng định + usually"],
          ["5", "I don't usually go to bed late…", "phủ định + don't usually"],
          ["6", "I never drink sugary drinks…", "phủ định + never"],
        ],
      },
      note: "Chép từ phần Nghe · Viết 4–6 câu của em theo mẫu.",
    },
    {
      text: "Viết bài của em — checklist",
      example: "I usually get up at 6 before I go to school.",
      exampleVi: "Tôi thường dậy lúc 6 trước khi đi học.",
      examples: [
        { en: "At least 2 sentences with usually or always.", vi: "Ít nhất 2 câu có usually hoặc always." },
        { en: "At least 1 sentence with don't or never.", vi: "Ít nhất 1 câu có don't hoặc never." },
        { en: "One idea per sentence.", vi: "Mỗi câu một ý rõ." },
      ],
    },
  ],
  5: [
    {
      text: "Công thức: Wh- questions trong Present Simple",
      example: "What do you do?",
      exampleVi: "Bạn làm gì?",
      detail:
        "**Wh-word + Do/Does + S + V (nguyên mẫu) + …?**\n" +
        "Dùng **do** với I / you / we / they.\nDùng **does** với he / she / it.",
      table: {
        headers: ["Aux", "Chủ ngữ", "Ví dụ"],
        rows: [
          ["Do", "I / You / We / They", "What do you study? · Where do they live?"],
          ["Does", "He / She / It", "What does he do? · Where does she work?"],
        ],
      },
      note: "Sai: Where does he works? → Đúng: Where does he work?",
    },
    {
      text: "Sáu từ để hỏi thường gặp (Wh- words)",
      example: "When do you study English?",
      exampleVi: "Khi nào bạn học tiếng Anh?",
      table: {
        headers: ["Wh-word", "Nghĩa", "Ví dụ"],
        rows: [
          ["What", "Cái gì", "What do you eat?"],
          ["Where", "Ở đâu", "Where do you live?"],
          ["When", "Khi nào", "When do you wake up?"],
          ["Why", "Tại sao", "Why do you study English?"],
          ["Who", "Ai", "Who do you live with?"],
          ["How", "Như thế nào", "How do you go to work?"],
        ],
      },
    },
    {
      text: "Ví dụ về thói quen / đời sống hằng ngày",
      example: "What time do you wake up?",
      exampleVi: "Mấy giờ bạn thức dậy?",
      detail:
        "What time do you wake up?\nWhere do you work? (học sinh: *go to school*)\nHow do you go to the office?\nWhat do you usually do after work?\nWhen do you study English?\nWhy do you want to improve your English?",
      examples: [
        {
          en: "After Does, verb is always base form (no -s).",
          vi: "Sau Does, động từ luôn ở dạng nguyên mẫu (không -s).",
        },
        {
          en: "One Wh- word at the start of the question.",
          vi: "Một từ Wh- đứng đầu câu hỏi.",
        },
      ],
    },
  ],
  6: [
    { text: "He / She / It + động từ (V-s) — ôn nhanh.", example: "He goes. She studies." },
    { text: "watch → watches, study → studies.", example: "She watches TV." },
  ],
  7: [
    { text: "Kiểm tra Present Simple — không mở vở.", example: "≥ 14/20 ý để sang tuần 2." },
    { text: "Sai nhiều → ôn Tháng 1 d29–30 và ngày 1–5.", example: "Chép lại câu đúng 2 lần." },
  ],
  8: [
    {
      text: "Thì hiện tại tiếp diễn (Present Continuous)",
      example: "I am studying English now.",
      exampleVi: "Tôi đang học tiếng Anh bây giờ.",
      detail:
        "Thì hiện tại tiếp diễn (Present Continuous) được sử dụng để diễn tả một hành động đang xảy ra tại thời điểm nói.",
      examples: [
        { en: "I am doing my homework.", vi: "Tôi đang làm bài tập." },
        { en: "She is cooking dinner.", vi: "Cô ấy đang nấu bữa tối." },
        { en: "They are playing football.", vi: "Họ đang chơi bóng đá." },
      ],
    },
    {
      text: "Câu khẳng định — công thức",
      example: "I am reading a book.",
      exampleVi: "Tôi đang đọc sách.",
      detail: "S + am/is/are + V-ing",
      table: {
        headers: ["Chủ ngữ", "To be", "Ví dụ"],
        rows: [
          ["I", "am", "I am studying."],
          ["He / She / It", "is", "She is cooking."],
          ["You / We / They", "are", "They are playing football."],
        ],
      },
      note: "Động từ chính luôn có đuôi **-ing**.",
    },
  ],
  9: [
    {
      text: "Quy tắc thêm -ing (spelling)",
      example: "write → writing, run → running",
      table: {
        headers: ["Quy tắc", "Ví dụ"],
        rows: [
          ["Thông thường: +ing", "play → playing, watch → watching"],
          ["Kết -e: bỏ e", "make → making, dance → dancing (see → seeing)"],
          ["CVC ngắn: gấp đôi phụ âm cuối", "run → running, sit → sitting, stop → stopping"],
          ["-ie → y + ing", "lie → lying, die → dying, tie → tying"],
        ],
      },
    },
  ],
  10: [
    {
      text: "Phủ định: S + am/is/are + not + V-ing",
      example: "She isn't cooking dinner.",
      exampleVi: "Cô ấy không đang nấu bữa tối.",
      table: {
        headers: ["Dạng đầy đủ", "Viết tắt"],
        rows: [
          ["is not", "isn't"],
          ["are not", "aren't"],
          ["am not", "(không viết tắt thông dụng)"],
        ],
      },
    },
    {
      text: "Câu hỏi Yes/No và Wh-",
      example: "What are you doing?",
      exampleVi: "Bạn đang làm gì?",
      detail: "**Am/Is/Are + S + V-ing?**\n**Wh-word + am/is/are + S + V-ing?**",
      table: {
        headers: ["Câu hỏi", "Trả lời Yes", "Trả lời No"],
        rows: [
          ["Are you reading?", "Yes, I am.", "No, I'm not."],
          ["Is she cooking?", "Yes, she is.", "No, she isn't."],
          ["Are they playing?", "Yes, they are.", "No, they aren't."],
        ],
      },
      note: "Không trả lời Yes, I do cho câu hỏi PC.",
    },
  ],
  11: [
    {
      text: "Dấu hiệu nhận biết thì hiện tại tiếp diễn (Present Continuous)",
      example: "I am studying now.",
      table: {
        headers: ["Dấu hiệu", "Nghĩa", "Ví dụ"],
        rows: [
          ["now", "bây giờ", "She is cooking now."],
          ["right now", "ngay bây giờ", "They are playing right now."],
          ["at the moment", "vào lúc này", "I am busy at the moment."],
          ["Look! / Listen!", "nhìn / nghe", "Look! The dog is running."],
        ],
      },
    },
  ],
  12: [
    {
      text: "So sánh Hiện tại đơn (Present Simple) và Hiện tại tiếp diễn (Present Continuous)",
      example: "I play football every day. / I am playing football now.",
      table: {
        headers: ["", "Hiện tại đơn (Present Simple)", "Hiện tại tiếp diễn (Present Continuous)"],
        rows: [
          ["Cách dùng", "Thói quen, sự thật", "Hành động đang diễn ra"],
          ["Công thức", "S + V(s/es)", "am/is/are + V-ing"],
          ["Dấu hiệu", "every day, usually, often", "now, at the moment, Look!"],
        ],
      },
      note: "Sai hay gặp: *She is play* → playing · *I am study every day* → I study every day.",
    },
  ],
  13: [
    {
      text: "Mô tả hoạt động trong tranh",
      example: "The mother is cooking dinner.",
      examples: [
        { en: "The father is reading a newspaper.", vi: "Bố đang đọc báo." },
        { en: "The children are playing in the garden.", vi: "Các em đang chơi trong vườn." },
        { en: "The dog is sleeping under the table.", vi: "Chó đang ngủ dưới bàn." },
      ],
    },
    {
      text: "Đọc hiểu — A Busy Afternoon (tóm tắt)",
      example: "What is Tom doing?",
      detail:
        "4 p.m. · Mother is cooking · Father is reading · Tom is doing homework · Sister is watching cartoons · Dog is sleeping · Today Tom stays home because it is raining.",
    },
  ],
  14: [
    {
      text: "Kiểm tra tuần 2 — hiện tại tiếp diễn (Present Continuous) + so với hiện tại đơn",
      example: "≥ 14/20 ý là đạt.",
    },
    { text: "Sai nhiều → ôn ngày 8 (cấu trúc), 9 (-ing), 10 (hỏi), 12 (PS/PC).", example: "Chép lại câu đúng 2 lần." },
  ],
  15: [
    { text: "Past Simple = việc đã xong trong quá khứ.", example: "I studied yesterday." },
    { text: "Dấu hiệu: yesterday, last week, ago.", example: "She went to school last week." },
  ],
  16: [
    { text: "Regular verbs: thêm -ed.", example: "play → played, study → studied" },
    { text: "live → lived, stop → stopped.", example: "I visited my friend." },
  ],
  17: [
    { text: "Irregular verbs — học thuộc.", example: "go → went, eat → ate, see → saw" },
    { text: "come → came, get → got, have → had, do → did.", example: "I went to school." },
  ],
  18: [
    { text: "Động từ to be (V tobe) quá khứ: I/He/She/It → was.", example: "I was tired." },
    { text: "You/We/They → were.", example: "They were happy." },
  ],
  19: [
    { text: "Did + chủ ngữ (S) + động từ (V) nguyên mẫu? — mọi chủ ngữ (S).", example: "Did you study?" },
    { text: "Trả lời: Yes, I did. / No, I didn't.", example: "Did she go? — Yes, she did." },
  ],
  20: [
    { text: "Chủ ngữ (S) + didn't + động từ (V) nguyên mẫu.", example: "I didn't study." },
    { text: "She didn't go to school.", example: "Cô ấy không đi học." },
  ],
  21: [
    { text: "Kiểm tra Past Simple — không mở vở.", example: "≥ 14/20 ý sang tuần 4." },
    { text: "Sai nhiều → ôn ngày 16, 17, 18.", example: "Chép lại câu đúng 2 lần." },
  ],
  22: [
    { text: "Will + động từ (V) = tương lai.", example: "I will study tomorrow." },
    { text: "Quyết định lúc nói hoặc dự đoán.", example: "It will rain." },
  ],
  23: [
    { text: "Won't = will not.", example: "I won't go." },
    { text: "Chủ ngữ (S) + won't + động từ (V).", example: "She won't study tonight." },
  ],
  24: [
    { text: "Will + chủ ngữ (S) + động từ (V)?", example: "Will you study?" },
    { text: "What will you do?", example: "I will study English." },
  ],
  25: [
    { text: "Be going to + động từ (V) = kế hoạch đã định.", example: "I am going to study tonight." },
    { text: "She is going to visit her friend.", example: "Cô ấy sắp thăm bạn." },
  ],
  26: [
    { text: "Will = quyết định/dự đoán.", example: "I'll help you!" },
    { text: "Going to = kế hoạch đã có.", example: "I am going to study tonight." },
  ],
  27: [
    { text: "PC + thời gian tương lai = kế hoạch cố định.", example: "I am meeting Tom tomorrow." },
    { text: "She is leaving next week.", example: "Cô ấy sẽ đi tuần sau." },
  ],
  28: [
    { text: "Ôn 4 cách tương lai: will, won't, going to, PC.", example: "≥ 16/20 ý trước ngày 29–30." },
  ],
  29: [
    { text: "30 câu tổng hợp tháng 2.", example: "≥ 24/30 trước ngày 30." },
    { text: "PS · PC · Past · Future.", example: "Làm chậm, đúng cấu trúc." },
  ],
  30: [
    { text: "Không mở vở.", example: "Gấp vở trước khi làm bài kiểm tra." },
    { text: "Chỉ kiến thức tháng 2.", example: "≥ 12/20 sang tháng 3." },
    { text: "Dưới 12: ôn ngày 3, 8, 16, 22.", example: "Chữa bài 10 phút sáng hôm sau." },
  ],
};

export function getRulesForDay(day: number, fallbackRule: string): RuleItem[] {
  const rules = DAY_RULES[day];
  if (rules) return rules;

  return splitRuleSegments(fallbackRule).map((text) => ({
    text,
    example: "—",
  }));
}
