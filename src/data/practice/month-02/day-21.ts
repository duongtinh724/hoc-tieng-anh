import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { day21Exam } from "@/data/practice/month-02/day-21-exam";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay21: PracticeLesson = {
  meta: {
    ...createPracticeMeta(21, "Quá khứ đơn — Kiểm tra tuần 3", 2),
    totalScreens: 1,
  },
  hints: {
    rules: getRulesForDay(21, ""),
    vocabulary: [{ en: "Ôn ngày 15–20", vi: "không học từ mới" }],
    grammarNotes: [
      "Đề 40 phút, 18 câu, thang điểm 10. Đạt từ 6/10 trên app.",
      "Ôn: was/were, -ed, V2, did/didn't, đọc Lan, viết cuối tuần.",
    ],
  },
  screens: [day21Exam],
};
