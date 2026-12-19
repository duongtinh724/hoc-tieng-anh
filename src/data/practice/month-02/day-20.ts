import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay20: PracticeLesson = {
  meta: { ...createPracticeMeta(20, "Quá khứ đơn — Đọc/viết về ngày hôm qua", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(20, ""),
    vocabulary: [
      { en: "housework", vi: "việc nhà" },
      { en: "spent", vi: "đã dành" },
      { en: "relaxing", vi: "thư giãn" },
      { en: "in the morning", vi: "vào buổi sáng" },
      { en: "yesterday was...", vi: "hôm qua là..." }
    ],
    grammarNotes: [
      "was/were: trạng thái, vị trí.",
      "did/didn't: động từ thường. Không dùng did với was/were."
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match yesterday words.\nNối từ về ngày hôm qua.",
      words: [
        { id: "w-house", label: "housework" },
        { id: "w-spent", label: "spent" },
        { id: "w-relax", label: "relaxing" },
        { id: "w-morning", label: "in the morning" }
      ],
      pairs: [
        { id: "p-house", imageAlt: "việc nhà", label: "việc nhà", correctWordId: "w-house" },
        { id: "p-spent", imageAlt: "đã dành", label: "đã dành thời gian", correctWordId: "w-spent" },
        { id: "p-relax", imageAlt: "thư giãn", label: "thư giãn", correctWordId: "w-relax" },
        { id: "p-morning", imageAlt: "buổi sáng", label: "vào buổi sáng", correctWordId: "w-morning" }
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match was/were and did.\nNối was/were và did.",
      words: [
        { id: "w-were", label: "Were you...?" },
        { id: "w-did", label: "Did you...?" },
        { id: "w-wasnt", label: "I wasn't tired." }
      ],
      pairs: [
        { id: "p-were", imageAlt: "bạn có ở", label: "Bạn có ở...? (vị trí)", correctWordId: "w-were" },
        { id: "p-did", imageAlt: "bạn có làm", label: "Bạn có làm...? (hành động)", correctWordId: "w-did" },
        { id: "p-wasnt", imageAlt: "tôi không mệt", label: "Tôi không mệt.", correctWordId: "w-wasnt" }
      ],
    },
    {
      type: "sentence-drag",
      title: "Was/were or did.\nWas/were hay did.",
      instruction: "Drag Were, Did, wasn't or didn't.\nKéo Were, Did, wasn't hoặc didn't.",
      wordBank: [
        { id: "v-were", label: "Were" },
        { id: "v-did", label: "Did" },
        { id: "v-wasnt", label: "wasn't" },
        { id: "v-didnt", label: "didn't" },
        { id: "v-was", label: "was" },
        { id: "v-went", label: "went" }
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "" },
            { kind: "blank", id: "b1", correctWordId: "v-were", width: "md" },
            { kind: "text", value: " you at home last night?" }
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "" },
            { kind: "blank", id: "b2", correctWordId: "v-did", width: "sm" },
            { kind: "text", value: " you watch TV yesterday?" }
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "b3", correctWordId: "v-wasnt", width: "md" },
            { kind: "text", value: " tired." }
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "b4", correctWordId: "v-didnt", width: "md" },
            { kind: "text", value: " go out." }
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "Yesterday " },
            { kind: "blank", id: "b5", correctWordId: "v-was", width: "sm" },
            { kind: "text", value: " Saturday." }
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "b6", correctWordId: "v-went", width: "sm" },
            { kind: "text", value: " to the park." }
          ],
        }
      ],
    },
    {
      type: "dropdown",
      title: "Choose was/were or did.\nChọn was/were hoặc did.",
      instruction: "Pick the correct past form.\nChọn dạng quá khứ đúng.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "" },
            { kind: "select", id: "q1a", correctOptionId: "ok", options: [{ id: "ok", label: "Were" }, { id: "no", label: "Did" }, { id: "no2", label: "Was" }] },
            { kind: "text", value: " you at home last night?" }
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "" },
            { kind: "select", id: "q2a", correctOptionId: "ok", options: [{ id: "ok", label: "Did" }, { id: "no", label: "Were" }, { id: "no2", label: "Was" }] },
            { kind: "text", value: " you watch TV yesterday?" }
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "I " },
            { kind: "select", id: "q3a", correctOptionId: "ok", options: [{ id: "ok", label: "wasn't" }, { id: "no", label: "didn't was" }, { id: "no2", label: "didn't" }] },
            { kind: "text", value: " tired." }
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "" },
            { kind: "select", id: "q4a", correctOptionId: "ok", options: [{ id: "ok", label: "Were" }, { id: "no", label: "Did" }, { id: "no2", label: "Was" }] },
            { kind: "text", value: " they late?" }
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "Yesterday " },
            { kind: "select", id: "q5a", correctOptionId: "ok", options: [{ id: "ok", label: "was" }, { id: "no", label: "were" }, { id: "no2", label: "did" }] },
            { kind: "text", value: " Saturday." }
          ],
        },
        {
          id: "q6",
          parts: [
            { kind: "text", value: "I " },
            { kind: "select", id: "q6a", correctOptionId: "ok", options: [{ id: "ok", label: "went" }, { id: "no", label: "was go" }, { id: "no2", label: "did went" }] },
            { kind: "text", value: " to the park." }
          ],
        }
      ],
    },
    {
      type: "reorder",
      title: "Order the story.\nSắp xếp câu chuyện.",
      instruction: "Put A Busy Saturday in order.\nSắp xếp câu chuyện thứ Bảy.",
      fixedFirst: false,
      lines: [
        { id: "r1", text: "Yesterday was Saturday." },
        { id: "r2", text: "I was at home in the morning because I was tired." },
        { id: "r3", text: "I cleaned my bedroom and helped my mother." },
        { id: "r4", text: "In the afternoon, I went to the park with my friends." },
        { id: "r5", text: "We played badminton for an hour." },
        { id: "r6", text: "In the evening, I did my homework. I was happy." }
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Was/were and did.\nWas/were và did.",
      instruction: "Type the missing word.\nGõ từ còn thiếu.",
      passage: "Use was, were, did, didn't, wasn't.",
      prompts: [
        { id: "f1", label: "___ you at home last night?", correctAnswers: ["Were", "were"] },
        { id: "f2", label: "___ you watch TV yesterday?", correctAnswers: ["Did", "did"] },
        { id: "f3", label: "I ___ tired.", correctAnswers: ["wasn't", "was not"] },
        { id: "f4", label: "___ they late?", correctAnswers: ["Were", "were"] },
        { id: "f5", label: "Yesterday ___ Saturday.", correctAnswers: ["was"] },
        { id: "f6", label: "I ___ to the park.", correctAnswers: ["went"] }
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Read about yesterday.\nĐọc về ngày hôm qua.",
      passageTitle: "A Busy Saturday",
      passage: "Yesterday was Saturday. I was at home in the morning because I was tired. I cleaned my bedroom and helped my mother with the housework. In the afternoon, I went to the park with my friends. We played badminton for an hour and then bought some drinks. In the evening, I did my homework and watched a short film. I wasn't very busy, but I was happy because I spent time with my family and friends.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What day was it yesterday?",
          options: [
            { id: "a", label: "Friday." },
            { id: "b", label: "Saturday." },
            { id: "c", label: "Sunday." },
            { id: "d", label: "Monday." }
          ],
          correctOptionId: "b",
          explanation: "Yesterday was Saturday.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "Why was the writer at home in the morning?",
          options: [
            { id: "a", label: "Because it was raining." },
            { id: "b", label: "Because the writer was tired." },
            { id: "c", label: "Because there was no school." },
            { id: "d", label: "Because the writer was busy." }
          ],
          correctOptionId: "b",
          explanation: "The writer was tired.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "What did the writer do in the afternoon?",
          options: [
            { id: "a", label: "Went to the park." },
            { id: "b", label: "Went shopping alone." },
            { id: "c", label: "Studied English." },
            { id: "d", label: "Visited a teacher." }
          ],
          correctOptionId: "a",
          explanation: "The writer went to the park.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "Did the writer play badminton?",
          options: [
            { id: "a", label: "Yes." },
            { id: "b", label: "No." },
            { id: "c", label: "The writer was at school." },
            { id: "d", label: "The writer cooked lunch." }
          ],
          correctOptionId: "a",
          explanation: "We played badminton for an hour.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "How did the writer feel at the end?",
          correctAnswers: ["Happy.", "The writer was happy.", "I was happy."],
          explanation: "I was happy.",
        }
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction: "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "d1", text: "Yesterday was Saturday.", hint: "Hôm qua là thứ Bảy." },
        { id: "d2", text: "I was at home in the morning.", hint: "Buổi sáng tôi ở nhà." },
        { id: "d3", text: "I went to the park with my friends.", hint: "Tôi đã đi công viên với bạn." },
        { id: "d4", text: "Were you at home last night?", hint: "Tối qua bạn có ở nhà không?" },
        { id: "d5", text: "Did you watch TV yesterday?", hint: "Hôm qua bạn có xem TV không?" },
        { id: "d6", text: "I was happy.", hint: "Tôi đã vui." }
      ],
    },
    {
      type: "self-writing",
      title: "My yesterday.\nNgày hôm qua của em.",
      instruction: "Write 60-80 words about yesterday. Use was/were, 3 past verbs, and 2 time markers.\nViết 60-80 từ về ngày hôm qua.",
      promptHints: [
        "Yesterday was Sunday.",
        "I was at home in the morning.",
        "In the afternoon, I went to the park."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "Yesterday was Sunday. I was at home in the morning and helped my mother cook breakfast. After that, I cleaned my room and studied English. In the afternoon, I went to the park with my friends. We played badminton and talked together. In the evening, I watched a film and went to bed early. I was happy because I had a relaxing day.",
    }
  ],
};
