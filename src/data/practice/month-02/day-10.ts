import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay10: PracticeLesson = {
  meta: { ...createPracticeMeta(10, "Phủ định và câu hỏi — hiện tại tiếp diễn", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(10, ""),
    vocabulary: [
      { en: "isn't", vi: "không đang (he/she/it)" },
      { en: "aren't", vi: "không đang (they)" },
      { en: "What", vi: "cái gì" },
      { en: "Where", vi: "ở đâu" },
      { en: "Who", vi: "ai" },
      { en: "Why", vi: "tại sao" },
    ],
    grammarNotes: [
      "Phủ định: isn't / aren't / am not + V-ing.",
      "Hỏi: Is/Are + S + V-ing? · Wh- + am/is/are + S + V-ing?",
      "Trả lời: Yes, I am. / No, she isn't.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match Wh- words with Vietnamese.\nNối từ Wh- với tiếng Việt.",
      words: [
        { id: "w-what", label: "What" },
        { id: "w-where", label: "Where" },
        { id: "w-who", label: "Who" },
        { id: "w-why", label: "Why" },
      ],
      pairs: [
        { id: "p-what", imageAlt: "cái gì", label: "cái gì", correctWordId: "w-what" },
        { id: "p-where", imageAlt: "ở đâu", label: "ở đâu", correctWordId: "w-where" },
        { id: "p-who", imageAlt: "ai", label: "ai", correctWordId: "w-who" },
        { id: "p-why", imageAlt: "tại sao", label: "tại sao", correctWordId: "w-why" },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match negative forms.\nNối dạng phủ định.",
      words: [
        { id: "w-isnt", label: "isn't" },
        { id: "w-arent", label: "aren't" },
        { id: "w-amnot", label: "am not" },
      ],
      pairs: [
        { id: "p-isnt", imageAlt: "không đang she/he", label: "không đang (he/she/it)", correctWordId: "w-isnt" },
        { id: "p-arent", imageAlt: "không đang they", label: "không đang (we/they)", correctWordId: "w-arent" },
        { id: "p-amnot", imageAlt: "không đang I", label: "không đang (I)", correctWordId: "w-amnot" },
      ],
    },
    {
      type: "sentence-drag",
      title: "Negative PC.\nPhủ định hiện tại tiếp diễn.",
      instruction: "Drag isn't, aren't, or am not.\nKéo isn't, aren't hoặc am not.",
      wordBank: [
        { id: "neg-isnt", label: "isn't" },
        { id: "neg-arent", label: "aren't" },
        { id: "neg-amnot", label: "am not" },
      ],
      sentences: [
        {
          id: "n1",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "nb1", correctWordId: "neg-isnt", width: "sm" },
            { kind: "text", value: " reading a book." },
          ],
        },
        {
          id: "n2",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "nb2", correctWordId: "neg-arent", width: "sm" },
            { kind: "text", value: " playing football." },
          ],
        },
        {
          id: "n3",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "nb3", correctWordId: "neg-amnot", width: "md" },
            { kind: "text", value: " watching TV." },
          ],
        },
        {
          id: "n4",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "nb4", correctWordId: "neg-isnt", width: "sm" },
            { kind: "text", value: " cooking dinner." },
          ],
        },
        {
          id: "n5",
          parts: [
            { kind: "text", value: "We " },
            { kind: "blank", id: "nb5", correctWordId: "neg-arent", width: "sm" },
            { kind: "text", value: " studying English." },
          ],
        },
        {
          id: "n6",
          parts: [
            { kind: "text", value: "My father " },
            { kind: "blank", id: "nb6", correctWordId: "neg-isnt", width: "sm" },
            { kind: "text", value: " driving." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Questions — Is / Are.\nCâu hỏi — Is / Are.",
      instruction:
        "Choose Is, Are, or the correct Wh- + am/is/are.\nChọn Is, Are hoặc từ Wh- + am/is/are đúng.",
      questions: [
        {
          id: "q1",
          parts: [
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1-is", label: "Is" },
                { id: "q1-do", label: "Do" },
                { id: "q1-does", label: "Does" },
              ],
              correctOptionId: "q1-is",
            },
            { kind: "text", value: " she watching TV?" },
          ],
        },
        {
          id: "q2",
          parts: [
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2-are", label: "Are" },
                { id: "q2-is", label: "Is" },
                { id: "q2-do", label: "Do" },
              ],
              correctOptionId: "q2-are",
            },
            { kind: "text", value: " they playing football?" },
          ],
        },
        {
          id: "q3",
          parts: [
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3-is", label: "Is" },
                { id: "q3-do", label: "Do" },
                { id: "q3-does", label: "Does" },
              ],
              correctOptionId: "q3-is",
            },
            { kind: "text", value: " your mother cooking?" },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "What " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4-are", label: "are" },
                { id: "q4-is", label: "is" },
                { id: "q4-do", label: "do" },
              ],
              correctOptionId: "q4-are",
            },
            { kind: "text", value: " you doing?" },
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "No, he " },
            {
              kind: "select",
              id: "q5a",
              options: [
                { id: "q5-isnt", label: "isn't" },
                { id: "q5-dont", label: "don't" },
                { id: "q5-arent", label: "aren't" },
              ],
              correctOptionId: "q5-isnt",
            },
            { kind: "text", value: "." },
          ],
        },
        { id: "q6", parts: [{ kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "Are" }, { id: "q6-no", label: "Do" }, { id: "q6-no2", label: "Is" }] }, { kind: "text", value: " you studying English?" }] },
        { id: "q7", parts: [{ kind: "text", value: "Where " }, { kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "is" }, { id: "q7-no", label: "does" }, { id: "q7-no2", label: "are" }] }, { kind: "text", value: " she going?" }] },
        { id: "q8", parts: [{ kind: "text", value: "Who " }, { kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "is" }, { id: "q8-no", label: "does" }, { id: "q8-no2", label: "do" }] }, { kind: "text", value: " playing football?" }] },
        { id: "q9", parts: [{ kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "Is" }, { id: "q9-no", label: "Does" }, { id: "q9-no2", label: "Do" }] }, { kind: "text", value: " the dog running?" }] },
        { id: "q10", parts: [{ kind: "text", value: "Why " }, { kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "are" }, { id: "q10-no", label: "do" }, { id: "q10-no2", label: "is" }] }, { kind: "text", value: " they laughing?" }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction:
        "Put the lines in order — Present Continuous questions and answers.\nSắp xếp hội thoại (câu hỏi và trả lời hiện tại tiếp diễn).",
      fixedFirst: true,
      lines: [
        { id: "d1", text: "A: What are you doing now?" },
        { id: "d2", text: "B: I am doing my homework." },
        { id: "d3", text: "A: Are you studying English?" },
        { id: "d4", text: "B: Yes, I am." },
        { id: "d5", text: "A: Is your mother cooking?" },
        { id: "d6", text: "B: Yes, she is." },
        { id: "d7", text: "A: Where is Lan going?" },
        { id: "d8", text: "B: She is going to the market." },
      ],
      correctOrder: ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"],
    },
    {
      type: "reading-fill",
      title: "Wh- questions.\nCâu hỏi Wh-.",
      instruction: "Fill in What, Where, Who, or Why.\nĐiền What, Where, Who hoặc Why.",
      passage:
        "Friends ask: What are you doing? Where is your mother going? Who is playing football? Why are they laughing? Are you studying? Is she cooking? I am not sleeping.",
      prompts: [
        { id: "rf1", label: "___ are you doing?", correctAnswers: ["What", "what"] },
        { id: "rf2", label: "___ is your mother going?", correctAnswers: ["Where", "where"] },
        { id: "rf3", label: "___ is playing football?", correctAnswers: ["Who", "who"] },
        { id: "rf4", label: "___ are they laughing?", correctAnswers: ["Why", "why"] },
        { id: "rf5", label: "___ you studying?", correctAnswers: ["Are", "are"] },
        { id: "rf6", label: "She ___ cooking.", correctAnswers: ["is"] },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Read the dialogue after class.\nĐọc hội thoại sau giờ học.",
      passageTitle: "After class",
      passage:
        "Nam: What are you doing now?\nLan: I am doing my homework.\nNam: Are you studying English?\nLan: Yes, I am. What is your mother doing?\nNam: She is cooking dinner. Are your parents at home?\nLan: Yes, they are. My father isn't watching TV. He is reading a book.\n\n" +
        "Nam: Is Lan cooking? No, she isn't. She is studying.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What is Lan doing?",
          options: [
            { id: "rc1-a", label: "Cooking dinner." },
            { id: "rc1-b", label: "Doing homework." },
            { id: "rc1-c", label: "Watching TV." },
            { id: "rc1-d", label: "Reading a book." },
          ],
          correctOptionId: "rc1-b",
          explanation: "Lan: I am doing my homework.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "Is Lan studying English?",
          options: [
            { id: "rc2-a", label: "Yes, she is." },
            { id: "rc2-b", label: "No, she isn't." },
            { id: "rc2-c", label: "Yes, she does." },
            { id: "rc2-d", label: "No, she doesn't." },
          ],
          correctOptionId: "rc2-a",
          explanation: "Are you studying English? — Yes, I am.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "What is Nam's mother doing?",
          options: [
            { id: "rc3-a", label: "Reading." },
            { id: "rc3-b", label: "Cooking dinner." },
            { id: "rc3-c", label: "Doing homework." },
            { id: "rc3-d", label: "Playing football." },
          ],
          correctOptionId: "rc3-b",
          explanation: "She is cooking dinner.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "Is Lan's father watching TV?",
          options: [
            { id: "rc4-a", label: "Yes, he is." },
            { id: "rc4-b", label: "No, he isn't." },
            { id: "rc4-c", label: "Yes, he does." },
            { id: "rc4-d", label: "The text does not say." },
          ],
          correctOptionId: "rc4-b",
          explanation: "My father isn't watching TV.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What is Nam's father doing? (short answer)",
          correctAnswers: ["He is reading a book.", "Reading a book.", "reading a book"],
          explanation: "He is reading a book.",
        },
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction:
        "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "dic-1", text: "She isn't reading a book.", hint: "Cô ấy không đang đọc sách." },
        { id: "dic-2", text: "Are you studying English?", hint: "Bạn có đang học tiếng Anh không?" },
        { id: "dic-3", text: "What are you doing?", hint: "Bạn đang làm gì?" },
        { id: "dic-4", text: "Is she cooking dinner?", hint: "Cô ấy có đang nấu bữa tối không?" },
        { id: "dic-5", text: "They aren't playing football.", hint: "Họ không đang chơi bóng." },
        { id: "dic-6", text: "Yes, I am.", hint: "Vâng, tôi có (đang…)." },
      ],
    },
    {
      type: "self-writing",
      title: "Mini dialogue.\nHội thoại nhỏ.",
      instruction:
        "Write 4–6 lines: 2 Yes/No questions + 2 Wh- questions + short answers (Present Continuous).\nViết hội thoại ngắn như bài học.",
      promptHints: [
        "What are you doing now?",
        "Are you studying English?",
        "Yes, I am.",
        "Where is your sister?",
        "She is in the kitchen.",
      ],
      sampleTitle: "Bài gợi ý",
      sample:
        "A: What are you doing now?\nB: I am doing my homework.\nA: Are you studying English?\nB: Yes, I am.\nA: Where is your mother?\nB: She is cooking in the kitchen.",
    },
  ],
};