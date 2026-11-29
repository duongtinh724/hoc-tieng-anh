import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson, QuizQuestion } from "@/types/practice";

function choice(
  id: string,
  prompt: string,
  correct: string,
  wrong: [string, string],
  explanation: string,
  section: QuizQuestion["section"],
  extra?: Partial<QuizQuestion>,
): QuizQuestion {
  return {
    id,
    prompt,
    explanation,
    section,
    correctOptionId: `${id}-a`,
    options: [
      { id: `${id}-a`, label: correct },
      { id: `${id}-b`, label: wrong[0] },
      { id: `${id}-c`, label: wrong[1] },
    ],
    ...extra,
  };
}

const questions: QuizQuestion[] = [
  choice(
    "g1",
    "I ___ like coffee.",
    "don't",
    ["doesn't", "not"],
    "I/you/we/they dùng don't.",
    "grammar",
  ),
  choice(
    "g2",
    "She ___ play games.",
    "doesn't",
    ["don't", "not"],
    "He/she/it dùng doesn't.",
    "grammar",
  ),
  choice(
    "g3",
    "They ___ study on Sunday.",
    "don't",
    ["doesn't", "not"],
    "They → don't.",
    "grammar",
  ),
  choice(
    "g4",
    "He ___ eat meat.",
    "doesn't",
    ["don't", "doesn't not"],
    "He → doesn't + động từ nguyên mẫu.",
    "grammar",
  ),
  choice(
    "g5",
    "___ you study English?",
    "Do",
    ["Does", "Are"],
    "You → Do …?",
    "grammar",
  ),
  choice(
    "g6",
    "___ she like music?",
    "Does",
    ["Do", "Is"],
    "She → Does …?",
    "grammar",
  ),
  choice(
    "g7",
    "Do you study English? (Yes)",
    "Yes, I do.",
    ["Yes, I does.", "Yes, you do."],
    "Do you…? trả lời Yes, I do.",
    "grammar",
  ),
  choice(
    "g8",
    "Does he go to school? (No)",
    "No, he doesn't.",
    ["No, he don't.", "No, he does not go."],
    "Does he…? trả lời No, he doesn't.",
    "grammar",
  ),
  choice(
    "g9",
    "I ___ get up at 6.",
    "usually",
    ["usually get", "get usually always"],
    "Trạng từ tần suất trước động từ thường.",
    "grammar",
  ),
  choice(
    "g10",
    "She ___ goes to school.",
    "usually",
    ["goes usually", "usual"],
    "usually + goes (động từ có -s).",
    "grammar",
  ),
  choice(
    "g11",
    "He ___ to school.",
    "goes",
    ["go", "going"],
    "He/she/it thêm -s: go → goes.",
    "grammar",
  ),
  choice(
    "g12",
    "She ___ English.",
    "studies",
    ["study", "studys"],
    "study → studies với he/she/it.",
    "grammar",
  ),
  choice(
    "g13",
    "He ___ TV at night.",
    "watches",
    ["watch", "watchs"],
    "watch → watches.",
    "grammar",
  ),
  choice(
    "g14",
    "What ___ you study?",
    "do",
    ["does", "are"],
    "You → What do you…?",
    "grammar",
  ),
  choice(
    "g15",
    "Where ___ she live?",
    "does",
    ["do", "is"],
    "She → Where does she live?",
    "grammar",
  ),
  choice(
    "g16",
    "How often ___ you exercise?",
    "do",
    ["does", "are"],
    "You + động từ nguyên mẫu sau do.",
    "grammar",
  ),
  choice(
    "g17",
    "Does she like music? Động từ like sau does…",
    "nguyên mẫu (like)",
    ["thêm -s (likes)", "V-ing (liking)"],
    "Does + she + like (không likes).",
    "grammar",
  ),
  choice(
    "g18",
    "I never ___ to bed late.",
    "go",
    ["goes", "going"],
    "I → go (never trước go).",
    "grammar",
  ),
  choice(
    "g19",
    "School ___ at 7 a.m.",
    "starts",
    ["start", "starting"],
    "School = it → starts.",
    "grammar",
  ),
  choice(
    "g20",
    "We ___ watch TV much.",
    "don't",
    ["doesn't", "not"],
    "We → don't.",
    "grammar",
  ),
];

export const practiceDay07: PracticeLesson = {
  meta: {
    ...createPracticeMeta(7, "Kiểm tra tuần 1 — Present Simple", 2),
    totalScreens: 1,
  },
  hints: {
    rules: getRulesForDay(7, ""),
    vocabulary: [
      { en: "Ôn ngày 1–6 + Tháng 1 d29–30", vi: "không học từ mới" },
    ],
    grammarNotes: [
      "Ôn Tháng 1 ngày 29–30 (khẳng định, -s) và ngày 1–6 Tháng 2.",
      "Does + she + like (không likes).",
      "≥ 14/20 ý đạt.",
    ],
  },
  screens: [
    {
      type: "quiz",
      title: "Kiểm tra tuần 1 — Present Simple\nKiểm tra",
      instruction:
        "20 questions. 25 minutes. 14 correct answers is a pass.\n20 câu, 25 phút. Đúng từ 14 câu là đạt.",
      passScore: 14,
      timeLimitSeconds: 25 * 60,
      questions,
    },
  ],
};