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
    { text: "Trạng từ tần suất trước động từ thường.", example: "I usually study." },
    { text: "always, usually, sometimes, never.", example: "She never eats meat." },
  ],
  4: [
    { text: "Viết 4–6 câu về thói quen (PS).", example: "I usually get up at 6." },
    { text: "Dùng khẳng định, phủ định, trạng từ tần suất.", example: "I don't watch TV much." },
  ],
  5: [
    { text: "Wh- + do/does + chủ ngữ (S) + động từ (V)?", example: "What do you study?" },
    { text: "Where does she live?", example: "She lives in Bắc Ninh." },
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
    { text: "Present Continuous = am/is/are + động từ (V-ing).", example: "I am studying now." },
    { text: "Dùng khi đang làm NGAY BÂY GIỜ.", example: "She is reading at the moment." },
  ],
  9: [
    { text: "I am + động từ (V-ing).", example: "I am doing my homework." },
    { text: "V-ing: write → writing, run → running.", example: "I am writing in my notebook." },
  ],
  10: [
    { text: "He / She / It + is + động từ (V-ing).", example: "He is studying." },
    { text: "She is cooking dinner.", example: "Cô ấy đang nấu bữa tối." },
  ],
  11: [
    { text: "You / We / They + are + động từ (V-ing).", example: "They are playing games." },
    { text: "We are learning English.", example: "Chúng tôi đang học tiếng Anh." },
  ],
  12: [
    { text: "Phủ định: am not / isn't / aren't + động từ (V-ing).", example: "She isn't studying." },
    { text: "They aren't playing.", example: "Họ không đang chơi." },
  ],
  13: [
    { text: "Am/Is/Are + chủ ngữ (S) + động từ (V-ing)?", example: "Are you studying?" },
    { text: "What is she doing?", example: "She is cooking." },
  ],
  14: [
    { text: "PS = thói quen (every day). PC = now.", example: "I study every day. / I am studying now." },
    { text: "Kiểm tra — ≥ 14/20 ý.", example: "Sai nhiều → ôn ngày 8, 12, 13." },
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
