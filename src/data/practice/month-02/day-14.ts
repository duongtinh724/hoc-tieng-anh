import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { day14Exam } from "@/data/practice/month-02/day-14-exam";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay14: PracticeLesson = {
  meta: {
    ...createPracticeMeta(14, "Kiểm tra tuần 2 — Present Simple & Present Continuous", 2),
    totalScreens: 1,
  },
  hints: {
    rules: getRulesForDay(14, ""),
    vocabulary: [{ en: "Ôn ngày 8–13", vi: "không học từ mới" }],
    grammarNotes: [
      "Đề 60 phút, 39 câu, thang điểm 10. Đạt từ 6/10 trên app.",
      "Ôn: phát âm -s/es, PS, PC, PS vs PC, đọc Peter, viết lại câu.",
    ],
  },
  screens: [day14Exam],
};
