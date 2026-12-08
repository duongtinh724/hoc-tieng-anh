import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { day07Exam } from "@/data/practice/month-02/day-07-exam";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay07: PracticeLesson = {
  meta: {
    ...createPracticeMeta(7, "Kiểm tra tuần 1 — Present Simple", 2),
    totalScreens: 1,
  },
  hints: {
    rules: getRulesForDay(7, ""),
    vocabulary: [{ en: "Ôn ngày 1–6 + Tháng 1 d29–30", vi: "không học từ mới" }],
    grammarNotes: [
      "Đề Challenge Pre-A1 → A1 — 45 phút, 36 câu.",
      "Thang điểm 10. Đạt từ 6/10 trên app.",
      "Ôn: từ vựng, don't/doesn't, trả lời ngắn, Do/Does, đọc Ben, sắp xếp câu.",
    ],
  },
  screens: [day07Exam],
};