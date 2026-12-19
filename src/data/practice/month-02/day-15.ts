import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay15: PracticeLesson = {
  meta: { ...createPracticeMeta(15, "Quá khứ đơn — Was/were: khẳng định, phủ định, câu hỏi", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(15, ""),
    vocabulary: [
      { en: "was", vi: "đã là/ở" },
      { en: "were", vi: "đã là/ở" },
      { en: "wasn't", vi: "không phải" },
      { en: "weren't", vi: "không phải" },
      { en: "tired", vi: "mệt" }
    ],
    grammarNotes: [
      "I/he/she/it → was. You/we/they → were.",
      "Câu hỏi: Was/Were + chủ ngữ? Không dùng did."
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match was/were words.\nNối từ was/were.",
      words: [
        { id: "w-was", label: "was" },
        { id: "w-were", label: "were" },
        { id: "w-tired", label: "tired" },
        { id: "w-home", label: "at home" }
      ],
      pairs: [
        { id: "p-was", imageAlt: "đã là/ở", label: "đã là/ở (I/he/she/it)", correctWordId: "w-was" },
        { id: "p-were", imageAlt: "đã là/ở", label: "đã là/ở (you/we/they)", correctWordId: "w-were" },
        { id: "p-tired", imageAlt: "mệt", label: "mệt", correctWordId: "w-tired" },
        { id: "p-home", imageAlt: "ở nhà", label: "ở nhà", correctWordId: "w-home" }
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match negative and answers.\nNối phủ định và trả lời.",
      words: [
        { id: "w-wasnt", label: "wasn't" },
        { id: "w-werent", label: "weren't" },
        { id: "w-yes", label: "Yes, I was." }
      ],
      pairs: [
        { id: "p-wasnt", imageAlt: "không", label: "không (was)", correctWordId: "w-wasnt" },
        { id: "p-werent", imageAlt: "không số nhiều", label: "không (were)", correctWordId: "w-werent" },
        { id: "p-yes", imageAlt: "có", label: "Có, tôi đã...", correctWordId: "w-yes" }
      ],
    },
    {
      type: "sentence-drag",
      title: "Was or were.\nWas hay were.",
      instruction: "Drag was/were into the sentence.\nKéo was/were vào câu.",
      wordBank: [
        { id: "b-was", label: "was" },
        { id: "b-were", label: "were" },
        { id: "b-wasnt", label: "wasn't" },
        { id: "b-werent", label: "weren't" }
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "b1", correctWordId: "b-was", width: "sm" },
            { kind: "text", value: " at home yesterday." }
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "b2", correctWordId: "b-were", width: "sm" },
            { kind: "text", value: " happy last weekend." }
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "b3", correctWordId: "b-wasnt", width: "md" },
            { kind: "text", value: " at home last night." }
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "We " },
            { kind: "blank", id: "b4", correctWordId: "b-werent", width: "md" },
            { kind: "text", value: " late." }
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "b5", correctWordId: "b-was", width: "sm" },
            { kind: "text", value: " tired." }
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "You " },
            { kind: "blank", id: "b6", correctWordId: "b-were", width: "sm" },
            { kind: "text", value: " at school." }
          ],
        }
      ],
    },
    {
      type: "dropdown",
      title: "Choose was or were.\nChọn was hoặc were.",
      instruction: "Pick the correct past form of be.\nChọn dạng quá khứ của to be.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "select", id: "q1a", correctOptionId: "ok", options: [{ id: "ok", label: "was" }, { id: "no", label: "were" }, { id: "no2", label: "am" }] },
            { kind: "text", value: " at school yesterday." }
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "They " },
            { kind: "select", id: "q2a", correctOptionId: "ok", options: [{ id: "ok", label: "were" }, { id: "no", label: "was" }, { id: "no2", label: "are" }] },
            { kind: "text", value: " busy." }
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "" },
            { kind: "select", id: "q3a", correctOptionId: "ok", options: [{ id: "ok", label: "Was" }, { id: "no", label: "Were" }, { id: "no2", label: "Did" }] },
            { kind: "text", value: " she at the cinema?" }
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "" },
            { kind: "select", id: "q4a", correctOptionId: "ok", options: [{ id: "ok", label: "Were" }, { id: "no", label: "Was" }, { id: "no2", label: "Did" }] },
            { kind: "text", value: " you tired yesterday?" }
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "He " },
            { kind: "select", id: "q5a", correctOptionId: "ok", options: [{ id: "ok", label: "wasn't" }, { id: "no", label: "weren't" }, { id: "no2", label: "didn't" }] },
            { kind: "text", value: " at school." }
          ],
        },
        {
          id: "q6",
          parts: [
            { kind: "text", value: "My friends " },
            { kind: "select", id: "q6a", correctOptionId: "ok", options: [{ id: "ok", label: "were" }, { id: "no", label: "was" }, { id: "no2", label: "did" }] },
            { kind: "text", value: " at the library." }
          ],
        }
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction: "Put the was/were dialogue in order.\nSắp xếp hội thoại was/were.",
      fixedFirst: false,
      lines: [
        { id: "r1", text: "Lan: Were you at home yesterday?" },
        { id: "r2", text: "Nam: Yes, I was." },
        { id: "r3", text: "Lan: Was your sister tired?" },
        { id: "r4", text: "Nam: No, she wasn't." },
        { id: "r5", text: "Lan: Were your parents busy?" },
        { id: "r6", text: "Nam: Yes, they were." }
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Was and were.\nWas và were.",
      instruction: "Type was, were, wasn't or weren't.\nGõ was, were, wasn't hoặc weren't.",
      passage: "Yesterday Nam's family talked about where they were.",
      prompts: [
        { id: "f1", label: "I ___ at home.", correctAnswers: ["was"] },
        { id: "f2", label: "They ___ happy.", correctAnswers: ["were"] },
        { id: "f3", label: "She ___ not at school.", correctAnswers: ["was"] },
        { id: "f4", label: "We ___ late.", correctAnswers: ["were"] },
        { id: "f5", label: "He ___ tired.", correctAnswers: ["was"] },
        { id: "f6", label: "You ___ busy.", correctAnswers: ["were"] }
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Read and answer about yesterday.\nĐọc và trả lời về hôm qua.",
      passageTitle: "Yesterday evening",
      passage: "Yesterday evening Nam was at home. He was tired after school. His sister was in her room. His parents were in the kitchen. They weren't busy. Nam wasn't hungry, but he was happy.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "Where was Nam yesterday evening?",
          options: [
            { id: "a", label: "At school." },
            { id: "b", label: "At home." },
            { id: "c", label: "At the cinema." },
            { id: "d", label: "At the library." }
          ],
          correctOptionId: "b",
          explanation: "Nam was at home.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "How did Nam feel after school?",
          options: [
            { id: "a", label: "Happy only." },
            { id: "b", label: "Hungry." },
            { id: "c", label: "Tired." },
            { id: "d", label: "Busy." }
          ],
          correctOptionId: "c",
          explanation: "He was tired after school.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "Where were his parents?",
          options: [
            { id: "a", label: "In the kitchen." },
            { id: "b", label: "At school." },
            { id: "c", label: "In Nam's room." },
            { id: "d", label: "At the cinema." }
          ],
          correctOptionId: "a",
          explanation: "His parents were in the kitchen.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "Were his parents busy?",
          options: [
            { id: "a", label: "Yes, they were." },
            { id: "b", label: "No, they weren't." },
            { id: "c", label: "Yes, he was." },
            { id: "d", label: "No, she wasn't." }
          ],
          correctOptionId: "b",
          explanation: "They weren't busy.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "Was Nam hungry? (short answer)",
          correctAnswers: ["No, he wasn't.", "No, he was not."],
          explanation: "Nam wasn't hungry.",
        }
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction: "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "d1", text: "I was at school yesterday.", hint: "Hôm qua tôi ở trường." },
        { id: "d2", text: "They were happy last weekend.", hint: "Cuối tuần trước họ đã vui." },
        { id: "d3", text: "She wasn't at home last night.", hint: "Tối qua cô ấy không ở nhà." },
        { id: "d4", text: "Were you tired yesterday?", hint: "Hôm qua bạn có mệt không?" },
        { id: "d5", text: "Yes, I was.", hint: "Có." },
        { id: "d6", text: "No, I wasn't.", hint: "Không." }
      ],
    },
    {
      type: "self-writing",
      title: "Yesterday with was/were.\nHôm qua với was/were.",
      instruction: "Write 5 sentences about where people were yesterday.\nViết 5 câu về nơi ở hoặc trạng thái hôm qua.",
      promptHints: [
        "I was at home yesterday.",
        "My mother was tired.",
        "We were happy."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "I was at home yesterday.\nMy mother was tired.\nMy father was at work.\nMy sister was in her room.\nWe were happy in the evening.",
    }
  ],
};
