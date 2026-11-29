import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay02: PracticeLesson = {
  meta: { ...createPracticeMeta(2, "Do / Does — câu hỏi Yes/No", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(2, ""),
    vocabulary: [
      { en: "do", vi: "trợ động từ (Aux) (I/you/we/they)" },
      { en: "does", vi: "trợ động từ (Aux) (he/she/it)" },
      { en: "help", vi: "giúp" },
      { en: "know", vi: "biết" },
      { en: "want", vi: "muốn" },
      { en: "need", vi: "cần" },
      { en: "understand", vi: "hiểu" },
    ],
    grammarNotes: [
      "Do + I/you/we/they + động từ (V).",
      "Does + he/she/it + động từ (V) (không thêm -s).",
      "Do you study? · Does she like music?",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-do", label: "do" },
        { id: "w-does", label: "does" },
        { id: "w-help", label: "help" },
        { id: "w-know", label: "know" },
      ],
      pairs: [
        {
          id: "p-do",
          imageAlt: "trợ động từ (Aux) (I/you/we/they)",
          label: "trợ động từ (Aux) (I/you/we/they)",
          correctWordId: "w-do",
        },
        {
          id: "p-does",
          imageAlt: "trợ động từ (Aux) (he/she/it)",
          label: "trợ động từ (Aux) (he/she/it)",
          correctWordId: "w-does",
        },
        {
          id: "p-help",
          imageAlt: "giúp",
          label: "giúp",
          correctWordId: "w-help",
        },
        {
          id: "p-know",
          imageAlt: "biết",
          label: "biết",
          correctWordId: "w-know",
        },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-want", label: "want" },
        { id: "w-need", label: "need" },
        { id: "w-understand", label: "understand" },
      ],
      pairs: [
        {
          id: "p-want",
          imageAlt: "muốn",
          label: "muốn",
          correctWordId: "w-want",
        },
        {
          id: "p-need",
          imageAlt: "cần",
          label: "cần",
          correctWordId: "w-need",
        },
        {
          id: "p-understand",
          imageAlt: "hiểu",
          label: "hiểu",
          correctWordId: "w-understand",
        },
      ],
    },
    {
      type: "sentence-drag",
      title: "Fill in Do or Does.\nĐiền Do hoặc Does.",
      instruction: "Drag do or does into the blank at the start of the question.\nKéo do hoặc does vào chỗ trống đầu câu hỏi.",
      wordBank: [
        { id: "s-do", label: "Do" },
        { id: "s-does", label: "Does" },
      ],
      sentences: [
        {
          id: "sent-1",
          parts: [
            { kind: "blank", id: "sd1", correctWordId: "s-do", width: "sm" },
            { kind: "text", value: " you study English?" },
          ],
        },
        {
          id: "sent-2",
          parts: [
            { kind: "blank", id: "sd2", correctWordId: "s-does", width: "sm" },
            { kind: "text", value: " she like music?" },
          ],
        },
        {
          id: "sent-3",
          parts: [
            { kind: "blank", id: "sd3", correctWordId: "s-do", width: "sm" },
            { kind: "text", value: " they play football?" },
          ],
        },
        {
          id: "sent-4",
          parts: [
            { kind: "blank", id: "sd4", correctWordId: "s-does", width: "sm" },
            { kind: "text", value: " he go to school?" },
          ],
        },
        {
          id: "sent-5",
          parts: [
            { kind: "blank", id: "sd5", correctWordId: "s-do", width: "sm" },
            { kind: "text", value: " you need help?" },
          ],
        },
        {
          id: "sent-6",
          parts: [
            { kind: "blank", id: "sd6", correctWordId: "s-does", width: "sm" },
            { kind: "text", value: " she understand the lesson?" },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose Do or Does.\nChọn Do hoặc Does.",
      instruction: "Complete the Present Simple question.\nHoàn thành câu hỏi Present Simple.",
      questions: [
        {
          id: "q1",
          parts: [
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1a-do", label: "Do" },
                { id: "q1a-does", label: "Does" },
                { id: "q1a-did", label: "Did" },
              ],
              correctOptionId: "q1a-do",
            },
            { kind: "text", value: " you study English?" },
          ],
        },
        {
          id: "q2",
          parts: [
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2a-do", label: "Do" },
                { id: "q2a-does", label: "Does" },
                { id: "q2a-did", label: "Did" },
              ],
              correctOptionId: "q2a-does",
            },
            { kind: "text", value: " she like music?" },
          ],
        },
        {
          id: "q3",
          parts: [
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3a-do", label: "Do" },
                { id: "q3a-does", label: "Does" },
                { id: "q3a-is", label: "Is" },
              ],
              correctOptionId: "q3a-do",
            },
            { kind: "text", value: " they play football?" },
          ],
        },
        {
          id: "q4",
          parts: [
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4a-do", label: "Do" },
                { id: "q4a-does", label: "Does" },
                { id: "q4a-are", label: "Are" },
              ],
              correctOptionId: "q4a-does",
            },
            { kind: "text", value: " he go to school?" },
          ],
        },
        { id: "q5", parts: [{ kind: "select", id: "q5a", correctOptionId: "q5-ok", options: [{ id: "q5-ok", label: "Do" }, { id: "q5-no", label: "Does" }, { id: "q5-no2", label: "Did" }] }, { kind: "text", value: " we have class today?" }] },
        { id: "q6", parts: [{ kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "Does" }, { id: "q6-no", label: "Do" }, { id: "q6-no2", label: "Did" }] }, { kind: "text", value: " it rain in summer?" }] },
        { id: "q7", parts: [{ kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "Do" }, { id: "q7-no", label: "Does" }, { id: "q7-no2", label: "Is" }] }, { kind: "text", value: " your parents live here?" }] },
        { id: "q8", parts: [{ kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "Does" }, { id: "q8-no", label: "Do" }, { id: "q8-no2", label: "Are" }] }, { kind: "text", value: " Nam like English?" }] },
        { id: "q9", parts: [{ kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "Do" }, { id: "q9-no", label: "Does" }, { id: "q9-no2", label: "Did" }] }, { kind: "text", value: " I need a book?" }] },
        { id: "q10", parts: [{ kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "Does" }, { id: "q10-no", label: "Do" }, { id: "q10-no2", label: "Is" }] }, { kind: "text", value: " your sister study here?" }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction:
        "Put the questions and answers in dialogue order.\nSắp xếp các câu hỏi và trả lời theo đúng thứ tự hội thoại.",
      fixedFirst: true,
      lines: [
        { id: "r1", text: "Lan: Do you study English?" },
        { id: "r2", text: "Nam: Yes, I do." },
        { id: "r3", text: "Lan: Does she like music?" },
        { id: "r4", text: "Nam: Yes, she does." },
        { id: "r5", text: "Lan: Does he go to school?" },
        { id: "r6", text: "Nam: No, he doesn't." },
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Questions and answers.\nHỏi và trả lời.",
      instruction:
        "Read the dialogue and fill in do, does, help, know, want, need, or understand.\nĐọc đoạn hội thoại và điền do, does, help, know, want, need hoặc understand.",
      passage:
        "Nam and Lan practice questions. Do you study English? Yes, I do. Does she like music? Yes, she does. Do they play football? Yes, they do. Does he go to school? No, he doesn't. Do you need help? I want to understand the lesson. Do you know the answer?",
      prompts: [
        {
          id: "rf1",
          label: "___ you study English?",
          correctAnswers: ["Do"],
        },
        {
          id: "rf2",
          label: "___ she like music?",
          correctAnswers: ["Does"],
        },
        {
          id: "rf3",
          label: "___ they play football?",
          correctAnswers: ["Do"],
        },
        {
          id: "rf4",
          label: "___ he go to school?",
          correctAnswers: ["Does"],
        },
        {
          id: "rf5",
          label: "Do you ___ help?",
          correctAnswers: ["need"],
        },
        {
          id: "rf6",
          label: "I want to ___ the lesson.",
          correctAnswers: ["understand"],
        },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read the dialogue. Notice Do / Does questions.\nĐọc hội thoại. Chú ý câu hỏi Do / Does.",
      passageTitle: "Practice in class",
      passage:
        "Nam and Lan practice questions in English class. The teacher asks: Do you study English every day? Nam says: Yes, I do. Does she like music? Lan answers: Yes, she does.\n\n" +
        "Do they play football after school? Yes, they do. Does he go to school on Sunday? No, he doesn't. Lan asks: Do you need help? Nam says: I want to understand the lesson. Do you know the answer? Yes, I know it.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "Does Lan like music?",
          options: [
            { id: "rc1-a", label: "No, she doesn't." },
            { id: "rc1-b", label: "Yes, she does." },
            { id: "rc1-c", label: "Yes, he does." },
            { id: "rc1-d", label: "The text does not say." },
          ],
          correctOptionId: "rc1-b",
          explanation: "Does she like music? Yes, she does.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "Do they play football after school?",
          options: [
            { id: "rc2-a", label: "No, they don't." },
            { id: "rc2-b", label: "Yes, they do." },
            { id: "rc2-c", label: "Only on Sunday" },
            { id: "rc2-d", label: "Only in class" },
          ],
          correctOptionId: "rc2-b",
          explanation: "Do they play football after school? Yes, they do.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "Does he go to school on Sunday?",
          options: [
            { id: "rc3-a", label: "Yes, he does." },
            { id: "rc3-b", label: "No, he doesn't." },
            { id: "rc3-c", label: "Yes, they do." },
            { id: "rc3-d", label: "Yes, she does." },
          ],
          correctOptionId: "rc3-b",
          explanation: "Does he go to school on Sunday? No, he doesn't.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What does Nam want to do?",
          options: [
            { id: "rc4-a", label: "Play games" },
            { id: "rc4-b", label: "Understand the lesson" },
            { id: "rc4-c", label: "Go home" },
            { id: "rc4-d", label: "Watch TV" },
          ],
          correctOptionId: "rc4-b",
          explanation: "I want to understand the lesson.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "Does Nam know the answer? (short Yes/No answer)",
          correctAnswers: ["Yes, I know it.", "Yes.", "Yes, he does.", "Yes I know it"],
          alternatives: ["Yes I do"],
          explanation: "Do you know the answer? Yes, I know it.",
        },
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction: "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        {
          id: "dic-1",
          text: "Do you study English?",
          hint: "Bạn có học tiếng Anh không?",
        },
        {
          id: "dic-2",
          text: "Does she like music?",
          hint: "Cô ấy có thích nhạc không?",
        },
        {
          id: "dic-3",
          text: "Do they play football?",
          hint: "Họ có chơi bóng không?",
        },
        {
          id: "dic-4",
          text: "Does he go to school?",
          hint: "Anh ấy có đi học không?",
        },
        {
          id: "dic-5",
          text: "Do you need help?",
          hint: "Bạn có cần giúp không?",
        },
        {
          id: "dic-6",
          text: "Does she understand?",
          hint: "Cô ấy có hiểu không?",
        },
      ],
    },
    {
      type: "self-writing",
      title: "Do / Does questions about family.\nCâu hỏi Do / Does về gia đình.",
      instruction: "Write 3 questions and short answers about you or family: 2 with Do, 1 with Does.\nViết 3 câu hỏi và trả lời ngắn về bạn hoặc gia đình: 2 câu Do, 1 câu Does.",
      promptHints: [
        "Do you study English? Yes, I do.",
        "Do your parents work? Yes, they do.",
        "Does your sister like music? Yes, she does."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "Do you study English every day? Yes, I do.\nDo your friends play football? Yes, they do.\nDoes your mother like cooking? Yes, she does.",
    },
  ],
};
