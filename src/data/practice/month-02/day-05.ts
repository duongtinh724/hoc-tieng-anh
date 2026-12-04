import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay05: PracticeLesson = {
  meta: { ...createPracticeMeta(5, "Câu hỏi Present Simple", 2), totalScreens: 8 },
  hints: {
    rules: getRulesForDay(5, ""),
    vocabulary: [
      { en: "what", vi: "cái gì" },
      { en: "where", vi: "ở đâu" },
      { en: "when", vi: "khi nào" },
      { en: "why", vi: "tại sao" },
      { en: "who", vi: "ai" },
      { en: "how", vi: "như thế nào" },
      { en: "improve", vi: "cải thiện / tiến bộ" },
      { en: "how often", vi: "bao lâu một lần" },
      { en: "what time", vi: "mấy giờ" },
    ],
    grammarNotes: [
      "Wh-word + Do/Does + S + V (nguyên mẫu)?",
      "Do → I/you/we/they · Does → he/she/it",
      "Sau Does: Where does he work? (không *works*)",
      "What time…? · How often…? — vẫn dùng do/does.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-what", label: "what" },
        { id: "w-where", label: "where" },
        { id: "w-when", label: "when" },
        { id: "w-why", label: "why" },
      ],
      pairs: [
        {
          id: "p-what",
          imageAlt: "cái gì",
          label: "cái gì",
          correctWordId: "w-what",
        },
        {
          id: "p-where",
          imageAlt: "ở đâu",
          label: "ở đâu",
          correctWordId: "w-where",
        },
        {
          id: "p-when",
          imageAlt: "khi nào",
          label: "khi nào",
          correctWordId: "w-when",
        },
        {
          id: "p-why",
          imageAlt: "tại sao",
          label: "tại sao",
          correctWordId: "w-why",
        },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-who", label: "who" },
        { id: "w-how", label: "how" },
        { id: "w-improve", label: "improve" },
      ],
      pairs: [
        {
          id: "p-who",
          imageAlt: "ai",
          label: "ai",
          correctWordId: "w-who",
        },
        {
          id: "p-how",
          imageAlt: "như thế nào",
          label: "như thế nào",
          correctWordId: "w-how",
        },
        {
          id: "p-improve",
          imageAlt: "cải thiện / tiến bộ",
          label: "cải thiện / tiến bộ",
          correctWordId: "w-improve",
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose do or does.\nChọn do hoặc does.",
      instruction:
        "Choose do or does in each Wh- question.\nChọn do hoặc does trong từng câu Wh-.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "What " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1a-do", label: "do" },
                { id: "q1a-does", label: "does" },
                { id: "q1a-did", label: "did" },
              ],
              correctOptionId: "q1a-do",
            },
            { kind: "text", value: " you study?" },
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "Where " },
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2a-do", label: "do" },
                { id: "q2a-does", label: "does" },
                { id: "q2a-is", label: "is" },
              ],
              correctOptionId: "q2a-does",
            },
            { kind: "text", value: " she live?" },
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "When " },
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3a-do", label: "do" },
                { id: "q3a-does", label: "does" },
                { id: "q3a-did", label: "did" },
              ],
              correctOptionId: "q3a-do",
            },
            { kind: "text", value: " they play football?" },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "What time " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4a-do", label: "do" },
                { id: "q4a-does", label: "does" },
                { id: "q4a-is", label: "is" },
              ],
              correctOptionId: "q4a-does",
            },
            { kind: "text", value: " school start?" },
          ],
        },
        { id: "q5", parts: [{ kind: "text", value: "Where " }, { kind: "select", id: "q5a", correctOptionId: "q5-ok", options: [{ id: "q5-ok", label: "do" }, { id: "q5-no", label: "does" }, { id: "q5-no2", label: "did" }] }, { kind: "text", value: " you live?" }] },
        { id: "q6", parts: [{ kind: "text", value: "What " }, { kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "does" }, { id: "q6-no", label: "do" }, { id: "q6-no2", label: "is" }] }, { kind: "text", value: " he study?" }] },
        { id: "q7", parts: [{ kind: "text", value: "When " }, { kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "does" }, { id: "q7-no", label: "do" }, { id: "q7-no2", label: "did" }] }, { kind: "text", value: " she get up?" }] },
        { id: "q8", parts: [{ kind: "text", value: "Why " }, { kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "do" }, { id: "q8-no", label: "does" }, { id: "q8-no2", label: "did" }] }, { kind: "text", value: " they learn English?" }] },
        { id: "q9", parts: [{ kind: "text", value: "How " }, { kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "does" }, { id: "q9-no", label: "do" }, { id: "q9-no2", label: "is" }] }, { kind: "text", value: " Nam go to school?" }] },
        { id: "q10", parts: [{ kind: "text", value: "What time " }, { kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "do" }, { id: "q10-no", label: "does" }, { id: "q10-no2", label: "is" }] }, { kind: "text", value: " you have lunch?" }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction:
        "Put the lines in order. Lan asks Wh- questions; Nam answers (do/does + short answers in full sentences).\nSắp xếp hội thoại — Lan hỏi Wh- (What, Where, When, What time, How often…), Nam trả lời.",
      fixedFirst: true,
      lines: [
        { id: "r1", text: "Lan: Hi Nam! What do you study?" },
        { id: "r2", text: "Nam: I study English and math." },
        { id: "r3", text: "Lan: Where do you live?" },
        { id: "r4", text: "Nam: I live in Bắc Ninh." },
        { id: "r5", text: "Lan: What time does school start?" },
        { id: "r6", text: "Nam: It starts at 7 a.m." },
        { id: "r7", text: "Lan: Why do you study English?" },
        { id: "r8", text: "Nam: I want to improve my English for the exam." },
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8"],
    },
    {
      type: "reading-fill",
      title: "Wh- questions.\nCâu hỏi Wh-.",
      instruction:
        "Read the passage and fill in a word (how often, what time, start, finish, begin, end, exercise).\nĐọc đoạn văn và điền từ (how often, what time, start, finish, begin, end, exercise).",
      passage:
        "Nam asks questions in class. What do you study? I study English. Where does she live? She lives in Bắc Ninh. When do they play football? On Sunday. What time does school start? School starts at 7 a.m. What time does school finish? School finishes at 5 p.m. How often do you exercise? I exercise every day. Why does he study English? For the exam.",
      prompts: [
        {
          id: "rf1",
          label: "___ do you exercise?",
          correctAnswers: ["How often"],
          alternatives: ["how often"],
        },
        {
          id: "rf2",
          label: "___ does school start?",
          correctAnswers: ["What time"],
          alternatives: ["what time"],
        },
        {
          id: "rf3",
          label: "School ___ at 7 a.m.",
          correctAnswers: ["starts", "start"],
        },
        {
          id: "rf4",
          label: "School ___ at 5 p.m.",
          correctAnswers: ["finishes", "finish", "ends", "end"],
        },
        {
          id: "rf5",
          label: "I ___ every day.",
          correctAnswers: ["exercise"],
        },
        {
          id: "rf6",
          label: "What ___ you study?",
          correctAnswers: ["do"],
        },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read the questions in class. Answer from the passage.\nĐọc các câu hỏi trong lớp. Trả lời theo đoạn văn.",
      passageTitle: "Questions in class",
      passage:
        "Nam asks and answers questions in English class. What do you study? I study English. Where does she live? She lives in Bắc Ninh. When do they play football? They play on Sunday.\n\n" +
        "What time does school start? School starts at seven in the morning. What time does school finish? School finishes at five in the afternoon. How often do you exercise? I exercise every day. Why does he study English? He studies for the exam.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "Where does she live?",
          options: [
            { id: "rc1-a", label: "In Hanoi" },
            { id: "rc1-b", label: "In Bắc Ninh" },
            { id: "rc1-c", label: "In Da Nang" },
            { id: "rc1-d", label: "In Japan" },
          ],
          correctOptionId: "rc1-b",
          explanation: "She lives in Bắc Ninh.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "When do they play football?",
          options: [
            { id: "rc2-a", label: "Every morning" },
            { id: "rc2-b", label: "On Sunday" },
            { id: "rc2-c", label: "At 7 a.m." },
            { id: "rc2-d", label: "At school start" },
          ],
          correctOptionId: "rc2-b",
          explanation: "They play on Sunday.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "What time does school start?",
          options: [
            { id: "rc3-a", label: "At five" },
            { id: "rc3-b", label: "At seven in the morning" },
            { id: "rc3-c", label: "At ten at night" },
            { id: "rc3-d", label: "On Sunday" },
          ],
          correctOptionId: "rc3-b",
          explanation: "School starts at seven in the morning.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "How often does Nam exercise?",
          options: [
            { id: "rc4-a", label: "Never" },
            { id: "rc4-b", label: "Sometimes" },
            { id: "rc4-c", label: "Every day" },
            { id: "rc4-d", label: "On Sunday only" },
          ],
          correctOptionId: "rc4-c",
          explanation: "I exercise every day.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "Why does he study English? (short answer)",
          correctAnswers: ["For the exam.", "for the exam", "He studies for the exam."],
          alternatives: ["For exam"],
          explanation: "He studies for the exam.",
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
          text: "What do you study?",
          hint: "Bạn học gì?",
        },
        {
          id: "dic-2",
          text: "Where does she live?",
          hint: "Cô ấy sống ở đâu?",
        },
        {
          id: "dic-3",
          text: "When do they play football?",
          hint: "Họ chơi bóng khi nào?",
        },
        {
          id: "dic-4",
          text: "What time does school start?",
          hint: "Trường bắt đầu mấy giờ?",
        },
        {
          id: "dic-5",
          text: "How often do you exercise?",
          hint: "Bạn tập thể dục bao lâu một lần?",
        },
        {
          id: "dic-6",
          text: "Why does he study English?",
          hint: "Tại sao anh ấy học tiếng Anh?",
        },
      ],
    },
    {
      type: "self-writing",
      title: "Wh- questions about you.\nCâu hỏi Wh- về bạn.",
      instruction: "Write 3 Wh- questions with do/does about you or family, then answer each in one sentence.\nViết 3 câu hỏi Wh- với do/does về bạn hoặc gia đình, mỗi câu kèm một câu trả lời.",
      promptHints: [
        "What do you study? I study English.",
        "Who do you live with? I live with my parents.",
        "How do you go to school? I go by bike.",
        "Why do you want to improve your English?"
      ],
      sampleTitle: "Bài gợi ý",
      sample: "What do you study? I study English.\nWhere does your mother work? She works at a hospital.\nHow often do you play football? I play twice a week.",
    },
  ],
};
