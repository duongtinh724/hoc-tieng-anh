import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay19: PracticeLesson = {
  meta: { ...createPracticeMeta(19, "Quá khứ đơn — Dấu hiệu quá khứ: yesterday, last..., ...ago", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(19, ""),
    vocabulary: [
      { en: "yesterday", vi: "hôm qua" },
      { en: "last night", vi: "tối qua" },
      { en: "last week", vi: "tuần trước" },
      { en: "two days ago", vi: "hai ngày trước" },
      { en: "in 2020", vi: "vào năm 2020" }
    ],
    grammarNotes: [
      "yesterday, last..., ...ago → quá khứ đơn.",
      "last đứng trước. ago đứng sau khoảng thời gian."
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match past time words.\nNối từ chỉ thời gian quá khứ.",
      words: [
        { id: "w-yes", label: "yesterday" },
        { id: "w-night", label: "last night" },
        { id: "w-week", label: "last week" },
        { id: "w-ago", label: "two days ago" }
      ],
      pairs: [
        { id: "p-yes", imageAlt: "hôm qua", label: "hôm qua", correctWordId: "w-yes" },
        { id: "p-night", imageAlt: "tối qua", label: "tối qua", correctWordId: "w-night" },
        { id: "p-week", imageAlt: "tuần trước", label: "tuần trước", correctWordId: "w-week" },
        { id: "p-ago", imageAlt: "hai ngày trước", label: "hai ngày trước", correctWordId: "w-ago" }
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match more time phrases.\nNối thêm cụm thời gian.",
      words: [
        { id: "w-2020", label: "in 2020" },
        { id: "w-month", label: "last month" },
        { id: "w-year", label: "last year" }
      ],
      pairs: [
        { id: "p-2020", imageAlt: "năm 2020", label: "vào năm 2020", correctWordId: "w-2020" },
        { id: "p-month", imageAlt: "tháng trước", label: "tháng trước", correctWordId: "w-month" },
        { id: "p-year", imageAlt: "năm ngoái", label: "năm ngoái", correctWordId: "w-year" }
      ],
    },
    {
      type: "sentence-drag",
      title: "Past time markers.\nDấu hiệu quá khứ.",
      instruction: "Drag the time phrase or past verb.\nKéo cụm thời gian hoặc động từ quá khứ.",
      wordBank: [
        { id: "t-yesterday", label: "yesterday" },
        { id: "t-last", label: "last" },
        { id: "t-ago", label: "ago" },
        { id: "v-met", label: "met" },
        { id: "v-went", label: "went" },
        { id: "v-finished", label: "finished" }
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "b1", correctWordId: "v-met", width: "sm" },
            { kind: "text", value: " my friend yesterday." }
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "We watched a movie " },
            { kind: "blank", id: "b2", correctWordId: "t-last", width: "sm" },
            { kind: "text", value: " night." }
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "My family moved here two years " },
            { kind: "blank", id: "b3", correctWordId: "t-ago", width: "sm" },
            { kind: "text", value: "." }
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "b4", correctWordId: "v-finished", width: "md" },
            { kind: "text", value: " her homework last night." }
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "b5", correctWordId: "v-went", width: "sm" },
            { kind: "text", value: " to the park three days ago." }
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "I cleaned my room " },
            { kind: "blank", id: "b6", correctWordId: "t-yesterday", width: "md" },
            { kind: "text", value: " morning." }
          ],
        }
      ],
    },
    {
      type: "dropdown",
      title: "Choose the marker or verb.\nChọn dấu hiệu hoặc động từ.",
      instruction: "Pick the past marker or past verb.\nChọn dấu hiệu hoặc động từ quá khứ.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "select", id: "q1a", correctOptionId: "ok", options: [{ id: "ok", label: "met" }, { id: "no", label: "meet" }, { id: "no2", label: "meets" }] },
            { kind: "text", value: " my friend yesterday." }
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "We watched a movie " },
            { kind: "select", id: "q2a", correctOptionId: "ok", options: [{ id: "ok", label: "last" }, { id: "no", label: "yesterday" }, { id: "no2", label: "ago" }] },
            { kind: "text", value: " night." }
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "They moved here two years " },
            { kind: "select", id: "q3a", correctOptionId: "ok", options: [{ id: "ok", label: "ago" }, { id: "no", label: "last" }, { id: "no2", label: "today" }] },
            { kind: "text", value: "." }
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "She " },
            { kind: "select", id: "q4a", correctOptionId: "ok", options: [{ id: "ok", label: "finished" }, { id: "no", label: "finish" }, { id: "no2", label: "finishes" }] },
            { kind: "text", value: " homework last night." }
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "He started school " },
            { kind: "select", id: "q5a", correctOptionId: "ok", options: [{ id: "ok", label: "in 2019" }, { id: "no", label: "ago 2019" }, { id: "no2", label: "last 2019" }] },
            { kind: "text", value: "." }
          ],
        },
        {
          id: "q6",
          parts: [
            { kind: "text", value: "I visited my cousin " },
            { kind: "select", id: "q6a", correctOptionId: "ok", options: [{ id: "ok", label: "last weekend" }, { id: "no", label: "ago weekend" }, { id: "no2", label: "yesterday weekend" }] },
            { kind: "text", value: "." }
          ],
        }
      ],
    },
    {
      type: "reorder",
      title: "Order the sentences.\nSắp xếp câu.",
      instruction: "Put last week's story in order.\nSắp xếp câu chuyện tuần trước.",
      fixedFirst: false,
      lines: [
        { id: "r1", text: "Last Monday I went to school." },
        { id: "r2", text: "On Tuesday I studied English." },
        { id: "r3", text: "Two days ago I visited my cousin." },
        { id: "r4", text: "Yesterday I cleaned my room." },
        { id: "r5", text: "Last night I watched a film." },
        { id: "r6", text: "I was tired, but I was happy." }
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Past time and verbs.\nThời gian và động từ.",
      instruction: "Type the missing word.\nGõ từ còn thiếu.",
      passage: "Use yesterday, last, ago, and past verbs.",
      prompts: [
        { id: "f1", label: "I met my friend ___.", correctAnswers: ["yesterday"] },
        { id: "f2", label: "We watched a movie ___ night.", correctAnswers: ["last"] },
        { id: "f3", label: "They moved here two years ___.", correctAnswers: ["ago"] },
        { id: "f4", label: "She ___ (finish) homework last night.", correctAnswers: ["finished"] },
        { id: "f5", label: "They ___ (go) to the park.", correctAnswers: ["went"] },
        { id: "f6", label: "He started school ___ 2019.", correctAnswers: ["in"] }
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Find past time markers.\nTìm dấu hiệu quá khứ.",
      passageTitle: "Last week",
      passage: "Last week Nam was busy. On Monday he studied English. Two days ago he visited his cousin. Yesterday morning he cleaned his room. Last night he watched a short film. He started this English course in 2026.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "When did Nam study English?",
          options: [
            { id: "a", label: "On Monday." },
            { id: "b", label: "Yesterday morning." },
            { id: "c", label: "Last night." },
            { id: "d", label: "In 2026." }
          ],
          correctOptionId: "a",
          explanation: "On Monday he studied English.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "When did he visit his cousin?",
          options: [
            { id: "a", label: "Last night." },
            { id: "b", label: "Two days ago." },
            { id: "c", label: "On Monday." },
            { id: "d", label: "Last year." }
          ],
          correctOptionId: "b",
          explanation: "Two days ago he visited his cousin.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "What did he do yesterday morning?",
          options: [
            { id: "a", label: "Watched a film." },
            { id: "b", label: "Visited his cousin." },
            { id: "c", label: "Cleaned his room." },
            { id: "d", label: "Went to the park." }
          ],
          correctOptionId: "c",
          explanation: "Yesterday morning he cleaned his room.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What did he do last night?",
          options: [
            { id: "a", label: "Studied English." },
            { id: "b", label: "Watched a short film." },
            { id: "c", label: "Cleaned his room." },
            { id: "d", label: "Visited his cousin." }
          ],
          correctOptionId: "b",
          explanation: "Last night he watched a short film.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "When did he start this English course?",
          correctAnswers: ["In 2026.", "He started in 2026."],
          explanation: "He started this English course in 2026.",
        }
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction: "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "d1", text: "I cleaned my room yesterday morning.", hint: "Sáng hôm qua tôi đã dọn phòng." },
        { id: "d2", text: "We had dinner together last night.", hint: "Tối qua chúng tôi ăn tối cùng nhau." },
        { id: "d3", text: "I visited my cousin last weekend.", hint: "Cuối tuần trước tôi đã thăm anh họ." },
        { id: "d4", text: "She called me three hours ago.", hint: "Cô ấy gọi tôi ba tiếng trước." },
        { id: "d5", text: "They moved here a week ago.", hint: "Họ chuyển đến đây một tuần trước." },
        { id: "d6", text: "He started school in 2019.", hint: "Anh ấy bắt đầu đi học năm 2019." }
      ],
    },
    {
      type: "self-writing",
      title: "Last week.\nTuần trước.",
      instruction: "Write 6 sentences about last week. Use a past time marker in each sentence.\nViết 6 câu về tuần trước.",
      promptHints: [
        "I studied English yesterday.",
        "We visited our grandparents last week.",
        "She called me two days ago."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "I studied English yesterday.\nWe watched a film last night.\nI visited my cousin last weekend.\nShe called me two days ago.\nThey moved here a week ago.\nI started this course in 2026.",
    }
  ],
};
