import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay18: PracticeLesson = {
  meta: { ...createPracticeMeta(18, "Quá khứ đơn — Did/didn't — câu hỏi và phủ định", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(18, ""),
    vocabulary: [
      { en: "did", vi: "trợ động từ quá khứ" },
      { en: "didn't", vi: "không (quá khứ)" },
      { en: "Did you...?", vi: "Bạn có đã...?" },
      { en: "Yes, I did.", vi: "Có." },
      { en: "No, I didn't.", vi: "Không." }
    ],
    grammarNotes: [
      "Phủ định: S + didn't + V1.",
      "Câu hỏi: Did + S + V1? Sau did/didn't không dùng V2."
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match did/didn't phrases.\nNối cụm did/didn't.",
      words: [
        { id: "w-did", label: "did" },
        { id: "w-didnt", label: "didn't" },
        { id: "w-q", label: "Did you...?" },
        { id: "w-yes", label: "Yes, I did." }
      ],
      pairs: [
        { id: "p-did", imageAlt: "hỏi quá khứ", label: "trợ động từ quá khứ", correctWordId: "w-did" },
        { id: "p-didnt", imageAlt: "không quá khứ", label: "không (quá khứ)", correctWordId: "w-didnt" },
        { id: "p-q", imageAlt: "bạn có đã", label: "Bạn có đã...?", correctWordId: "w-q" },
        { id: "p-yes", imageAlt: "có", label: "Có.", correctWordId: "w-yes" }
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match short answers.\nNối trả lời ngắn.",
      words: [
        { id: "w-no", label: "No, I didn't." },
        { id: "w-she", label: "Yes, she did." },
        { id: "w-they", label: "No, they didn't." }
      ],
      pairs: [
        { id: "p-no", imageAlt: "không tôi", label: "Không.", correctWordId: "w-no" },
        { id: "p-she", imageAlt: "có cô ấy", label: "Có, cô ấy đã.", correctWordId: "w-she" },
        { id: "p-they", imageAlt: "không họ", label: "Không, họ không.", correctWordId: "w-they" }
      ],
    },
    {
      type: "sentence-drag",
      title: "Did or didn't.\nDid hay didn't.",
      instruction: "Drag did/didn't or the base verb.\nKéo did/didn't hoặc động từ nguyên mẫu.",
      wordBank: [
        { id: "v-did", label: "did" },
        { id: "v-didnt", label: "didn't" },
        { id: "v-go", label: "go" },
        { id: "v-watch", label: "watch" },
        { id: "v-visit", label: "visit" },
        { id: "v-buy", label: "buy" }
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "b1", correctWordId: "v-didnt", width: "md" },
            { kind: "text", value: " go to school yesterday." }
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "" },
            { kind: "blank", id: "b2", correctWordId: "v-did", width: "sm" },
            { kind: "text", value: " you do your homework?" }
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "She didn't " },
            { kind: "blank", id: "b3", correctWordId: "v-go", width: "sm" },
            { kind: "text", value: " to the market." }
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "Did he " },
            { kind: "blank", id: "b4", correctWordId: "v-watch", width: "md" },
            { kind: "text", value: " TV yesterday?" }
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "They didn't " },
            { kind: "blank", id: "b5", correctWordId: "v-visit", width: "md" },
            { kind: "text", value: " their aunt." }
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "Did you " },
            { kind: "blank", id: "b6", correctWordId: "v-buy", width: "sm" },
            { kind: "text", value: " a new book?" }
          ],
        }
      ],
    },
    {
      type: "dropdown",
      title: "Choose the correct form.\nChọn dạng đúng.",
      instruction: "After did/didn't, use the base verb.\nSau did/didn't dùng động từ nguyên mẫu.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "He " },
            { kind: "select", id: "q1a", correctOptionId: "ok", options: [{ id: "ok", label: "didn't" }, { id: "no", label: "doesn't" }, { id: "no2", label: "wasn't" }] },
            { kind: "text", value: " go yesterday." }
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "Did you " },
            { kind: "select", id: "q2a", correctOptionId: "ok", options: [{ id: "ok", label: "do" }, { id: "no", label: "did" }, { id: "no2", label: "does" }] },
            { kind: "text", value: " your homework?" }
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "She didn't " },
            { kind: "select", id: "q3a", correctOptionId: "ok", options: [{ id: "ok", label: "go" }, { id: "no", label: "went" }, { id: "no2", label: "goes" }] },
            { kind: "text", value: " to the market." }
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "Did he " },
            { kind: "select", id: "q4a", correctOptionId: "ok", options: [{ id: "ok", label: "watch" }, { id: "no", label: "watched" }, { id: "no2", label: "watching" }] },
            { kind: "text", value: " TV?" }
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "" },
            { kind: "select", id: "q5a", correctOptionId: "ok", options: [{ id: "ok", label: "Did" }, { id: "no", label: "Was" }, { id: "no2", label: "Do" }] },
            { kind: "text", value: " they visit their aunt?" }
          ],
        },
        {
          id: "q6",
          parts: [
            { kind: "text", value: "I " },
            { kind: "select", id: "q6a", correctOptionId: "ok", options: [{ id: "ok", label: "didn't" }, { id: "no", label: "wasn't" }, { id: "no2", label: "don't" }] },
            { kind: "text", value: " see the film last night." }
          ],
        }
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction: "Put the Did dialogue in order.\nSắp xếp hội thoại Did.",
      fixedFirst: false,
      lines: [
        { id: "r1", text: "Lan: Did you study yesterday?" },
        { id: "r2", text: "Nam: Yes, I did." },
        { id: "r3", text: "Lan: Did you watch TV?" },
        { id: "r4", text: "Nam: No, I didn't." },
        { id: "r5", text: "Lan: Did your sister go out?" },
        { id: "r6", text: "Nam: Yes, she did." }
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Did and didn't.\nDid và didn't.",
      instruction: "Type did, didn't, or the base verb.\nGõ did, didn't hoặc động từ nguyên mẫu.",
      passage: "Remember: didn't + V1, Did + S + V1?",
      prompts: [
        { id: "f1", label: "She ___ go to school.", correctAnswers: ["didn't", "did not"] },
        { id: "f2", label: "___ you study yesterday?", correctAnswers: ["Did", "did"] },
        { id: "f3", label: "Did he ___ TV?", correctAnswers: ["watch"] },
        { id: "f4", label: "They didn't ___ their aunt.", correctAnswers: ["visit"] },
        { id: "f5", label: "I ___ see the film.", correctAnswers: ["didn't", "did not"] },
        { id: "f6", label: "Did she ___ a new book?", correctAnswers: ["buy"] }
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Read questions and negatives.\nĐọc câu hỏi và phủ định.",
      passageTitle: "Did Nam go out?",
      passage: "Yesterday Nam didn't go out. He didn't play football. Did he study English? Yes, he did. Did he watch TV? No, he didn't. He did his homework and went to bed early.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "Did Nam go out yesterday?",
          options: [
            { id: "a", label: "Yes, he did." },
            { id: "b", label: "No, he didn't." },
            { id: "c", label: "Yes, he was." },
            { id: "d", label: "No, he wasn't." }
          ],
          correctOptionId: "b",
          explanation: "Nam didn't go out.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "Did he play football?",
          options: [
            { id: "a", label: "Yes, he did." },
            { id: "b", label: "No, he didn't." },
            { id: "c", label: "Yes, they did." },
            { id: "d", label: "No, she didn't." }
          ],
          correctOptionId: "b",
          explanation: "He didn't play football.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "Did he study English?",
          options: [
            { id: "a", label: "Yes, he did." },
            { id: "b", label: "No, he didn't." },
            { id: "c", label: "Yes, he was." },
            { id: "d", label: "No, he wasn't." }
          ],
          correctOptionId: "a",
          explanation: "Yes, he did.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "Did he watch TV?",
          options: [
            { id: "a", label: "Yes, he did." },
            { id: "b", label: "No, he didn't." },
            { id: "c", label: "Yes, he was." },
            { id: "d", label: "No, they didn't." }
          ],
          correctOptionId: "b",
          explanation: "No, he didn't.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What did he do in the evening?",
          correctAnswers: ["He did his homework.", "Did his homework."],
          explanation: "He did his homework and went to bed early.",
        }
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction: "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "d1", text: "She went to school.", hint: "Cô ấy đã đi học." },
        { id: "d2", text: "She didn't go to school.", hint: "Cô ấy không đi học." },
        { id: "d3", text: "Did she go to school?", hint: "Cô ấy có đi học không?" },
        { id: "d4", text: "Yes, she did.", hint: "Có." },
        { id: "d5", text: "Did you do your homework last night?", hint: "Tối qua bạn có làm bài không?" },
        { id: "d6", text: "They didn't visit their aunt.", hint: "Họ không thăm dì." }
      ],
    },
    {
      type: "self-writing",
      title: "Did questions.\nCâu hỏi Did.",
      instruction: "Write 5 Did questions and short answers.\nViết 5 câu hỏi Did và trả lời ngắn.",
      promptHints: [
        "Did you study yesterday?",
        "Yes, I did.",
        "No, I didn't."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "Did you study yesterday? Yes, I did.\nDid you play football? No, I didn't.\nDid your mother cook dinner? Yes, she did.\nDid your father watch TV? No, he didn't.\nDid you go to bed early? Yes, I did.",
    }
  ],
};
