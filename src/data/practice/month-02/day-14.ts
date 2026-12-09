import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay14: PracticeLesson = {
  meta: { ...createPracticeMeta(14, "Ôn tuần 2 — hiện tại tiếp diễn", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(14, ""),
    vocabulary: [
      { en: "now", vi: "bây giờ" },
      { en: "every day", vi: "mỗi ngày" },
      { en: "usually", vi: "thường" },
    ],
    grammarNotes: [
      "Ôn ngày 8–13: am/is/are + V-ing, -ing, phủ định/hỏi, dấu hiệu, PS vs PC.",
      "Làm thêm bài kiểm tra trên vở (Lesson).",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match -ing forms.\nNối dạng -ing.",
      words: [
        { id: "w-run", label: "run" },
        { id: "w-write", label: "write" },
        { id: "w-sit", label: "sit" },
        { id: "w-lie", label: "lie" },
      ],
      pairs: [
        { id: "p-run", imageAlt: "running", label: "running", correctWordId: "w-run" },
        { id: "p-write", imageAlt: "writing", label: "writing", correctWordId: "w-write" },
        { id: "p-sit", imageAlt: "sitting", label: "sitting", correctWordId: "w-sit" },
        { id: "p-lie", imageAlt: "lying", label: "lying", correctWordId: "w-lie" },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match signals.\nNối dấu hiệu.",
      words: [
        { id: "w-now", label: "now" },
        { id: "w-every", label: "every day" },
        { id: "w-usually", label: "usually" },
      ],
      pairs: [
        { id: "p-now", imageAlt: "bây giờ", label: "bây giờ → tiếp diễn", correctWordId: "w-now" },
        { id: "p-every", imageAlt: "mỗi ngày", label: "mỗi ngày → hiện tại đơn", correctWordId: "w-every" },
        { id: "p-usually", imageAlt: "thường", label: "thường → hiện tại đơn", correctWordId: "w-usually" },
      ],
    },
    {
      type: "sentence-drag",
      title: "am / is / are.\nChọn to be.",
      instruction: "Drag am, is, or are.\nKéo am, is hoặc are.",
      wordBank: [
        { id: "be-am", label: "am" },
        { id: "be-is", label: "is" },
        { id: "be-are", label: "are" },
      ],
      sentences: [
        {
          id: "r1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "rb1", correctWordId: "be-am", width: "sm" },
            { kind: "text", value: " studying now." },
          ],
        },
        {
          id: "r2",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "rb2", correctWordId: "be-is", width: "sm" },
            { kind: "text", value: " cooking." },
          ],
        },
        {
          id: "r3",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "rb3", correctWordId: "be-are", width: "sm" },
            { kind: "text", value: " swimming." },
          ],
        },
        {
          id: "r4",
          parts: [
            { kind: "text", value: "It " },
            { kind: "blank", id: "rb4", correctWordId: "be-is", width: "sm" },
            { kind: "text", value: " raining." },
          ],
        },
        {
          id: "r5",
          parts: [
            { kind: "text", value: "We " },
            { kind: "blank", id: "rb5", correctWordId: "be-are", width: "sm" },
            { kind: "text", value: " not watching TV now." },
          ],
        },
        {
          id: "r6",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "rb6", correctWordId: "be-is", width: "sm" },
            { kind: "text", value: " not sleeping." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Week 2 review.\nÔn tuần 2.",
      instruction: "Choose the correct form (PS or PC).\nChọn dạng đúng (đơn hoặc tiếp diễn).",
      questions: [
        {
          id: "m1",
          parts: [
            { kind: "text", value: "I " },
            {
              kind: "select",
              id: "m1a",
              options: [
                { id: "m1-am", label: "am reading" },
                { id: "m1-read", label: "read" },
                { id: "m1-reads", label: "reads" },
              ],
              correctOptionId: "m1-am",
            },
            { kind: "text", value: " a book now." },
          ],
        },
        {
          id: "m2",
          parts: [
            {
              kind: "select",
              id: "m2a",
              options: [
                { id: "m2-is", label: "Is" },
                { id: "m2-do", label: "Do" },
                { id: "m2-does", label: "Does" },
              ],
              correctOptionId: "m2-is",
            },
            { kind: "text", value: " she sleeping?" },
          ],
        },
        {
          id: "m3",
          parts: [
            { kind: "text", value: "They " },
            {
              kind: "select",
              id: "m3a",
              options: [
                { id: "m3-play", label: "play" },
                { id: "m3-plays", label: "plays" },
                { id: "m3-ing", label: "are playing" },
              ],
              correctOptionId: "m3-play",
            },
            { kind: "text", value: " football on Sundays." },
          ],
        },
        {
          id: "m4",
          parts: [
            { kind: "text", value: "Look! It " },
            {
              kind: "select",
              id: "m4a",
              options: [
                { id: "m4-rains", label: "rains" },
                { id: "m4-rain", label: "rain" },
                { id: "m4-ing", label: "is raining" },
              ],
              correctOptionId: "m4-ing",
            },
            { kind: "text", value: "." },
          ],
        },
        { id: "m5", parts: [{ kind: "text", value: "She " }, { kind: "select", id: "m5a", correctOptionId: "m5-ok", options: [{ id: "m5-ok", label: "isn't cooking" }, { id: "m5-no", label: "doesn't cook" }, { id: "m5-no2", label: "not cooking" }] }, { kind: "text", value: " right now." }] },
        { id: "m6", parts: [{ kind: "text", value: "What " }, { kind: "select", id: "m6a", correctOptionId: "m6-ok", options: [{ id: "m6-ok", label: "are" }, { id: "m6-no", label: "is" }, { id: "m6-no2", label: "do" }] }, { kind: "text", value: " you doing?" }] },
        { id: "m7", parts: [{ kind: "text", value: "Nam " }, { kind: "select", id: "m7a", correctOptionId: "m7-ok", options: [{ id: "m7-ok", label: "studies" }, { id: "m7-no", label: "is studying" }, { id: "m7-no2", label: "study" }] }, { kind: "text", value: " English every day." }] },
        { id: "m8", parts: [{ kind: "text", value: "Nam " }, { kind: "select", id: "m8a", correctOptionId: "m8-ok", options: [{ id: "m8-ok", label: "is studying" }, { id: "m8-no", label: "studies" }, { id: "m8-no2", label: "study" }] }, { kind: "text", value: " at the moment." }] },
        { id: "m9", parts: [{ kind: "text", value: "My father " }, { kind: "select", id: "m9a", correctOptionId: "m9-ok", options: [{ id: "m9-ok", label: "is driving" }, { id: "m9-no", label: "drives" }, { id: "m9-no2", label: "drive" }] }, { kind: "text", value: " now." }] },
        { id: "m10", parts: [{ kind: "text", value: "Tom " }, { kind: "select", id: "m10a", correctOptionId: "m10-ok", options: [{ id: "m10-ok", label: "is doing his homework" }, { id: "m10-no", label: "does his homework" }, { id: "m10-no2", label: "is do his homework" }] }, { kind: "text", value: "." }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction: "Review dialogue with PC questions.\nÔn hội thoại có câu hỏi hiện tại tiếp diễn.",
      fixedFirst: true,
      lines: [
        { id: "d1", text: "Lan: Are you studying English now?" },
        { id: "d2", text: "Nam: Yes, I am." },
        { id: "d3", text: "Lan: What is your mother doing?" },
        { id: "d4", text: "Nam: She is cooking dinner." },
        { id: "d5", text: "Lan: Is it raining?" },
        { id: "d6", text: "Nam: Yes, it is. Look! It is raining hard." },
      ],
      correctOrder: ["d1", "d2", "d3", "d4", "d5", "d6"],
    },
    {
      type: "reading-fill",
      title: "Transform sentences.\nChuyển câu.",
      instruction: "Write negative or question forms.\nViết phủ định hoặc câu hỏi.",
      passage: "Week 2 grammar review.",
      prompts: [
        {
          id: "tr1",
          label: "She is reading. → negative",
          correctAnswers: ["She isn't reading.", "She is not reading."],
        },
        {
          id: "tr2",
          label: "They are playing. → Yes/No question",
          correctAnswers: ["Are they playing?"],
        },
        { id: "tr3", label: "He is sleeping. → question with Is", correctAnswers: ["Is he sleeping?"] },
        { id: "tr4", label: "I study every day. → PC with now", correctAnswers: ["I am studying now.", "I'm studying now."] },
        { id: "tr5", label: "What ___ you doing?", correctAnswers: ["are"] },
        { id: "tr6", label: "Where ___ she going?", correctAnswers: ["is"] },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Mixed PS and PC — week 2 check.\nÔn đọc hiểu tuần 2.",
      passageTitle: "Saturday afternoon",
      passage:
        "Lan studies English every day. Today is Saturday. Right now she is at home. Her brother is playing football in the garden. Lan is not playing — she is reading a story book.\n\n" +
        "Her mother usually cooks lunch at noon. At the moment her mother is talking on the phone. Lan's father watches the news every evening, but now he is helping in the kitchen.",
      questions: [
        {
          id: "wk1",
          kind: "choice",
          prompt: "How often does Lan study English?",
          options: [
            { id: "wk1-a", label: "Every day." },
            { id: "wk1-b", label: "Only on Saturday." },
            { id: "wk1-c", label: "Never." },
            { id: "wk1-d", label: "At the moment only." },
          ],
          correctOptionId: "wk1-a",
          explanation: "Lan studies English every day.",
        },
        {
          id: "wk2",
          kind: "choice",
          prompt: "What is Lan doing right now?",
          options: [
            { id: "wk2-a", label: "Playing football." },
            { id: "wk2-b", label: "Reading a story book." },
            { id: "wk2-c", label: "Cooking lunch." },
            { id: "wk2-d", label: "Talking on the phone." },
          ],
          correctOptionId: "wk2-b",
          explanation: "She is reading a story book.",
        },
        {
          id: "wk3",
          kind: "choice",
          prompt: "What is her brother doing?",
          options: [
            { id: "wk3-a", label: "Reading." },
            { id: "wk3-b", label: "Playing football." },
            { id: "wk3-c", label: "Studying every day." },
            { id: "wk3-d", label: "Watching the news." },
          ],
          correctOptionId: "wk3-b",
          explanation: "Her brother is playing football in the garden.",
        },
        {
          id: "wk4",
          kind: "choice",
          prompt: "What is her mother doing at the moment?",
          options: [
            { id: "wk4-a", label: "Cooking at noon." },
            { id: "wk4-b", label: "Talking on the phone." },
            { id: "wk4-c", label: "Playing football." },
            { id: "wk4-d", label: "Reading stories." },
          ],
          correctOptionId: "wk4-b",
          explanation: "At the moment her mother is talking on the phone.",
        },
        {
          id: "wk5",
          kind: "text",
          prompt: "What does her father usually do every evening? (short answer)",
          correctAnswers: ["He watches the news.", "Watches the news.", "watches the news"],
          explanation: "Her father watches the news every evening.",
        },
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction:
        "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "dic-1", text: "They are playing football now.", hint: "Họ đang chơi bóng bây giờ." },
        { id: "dic-2", text: "I study English every day.", hint: "Tôi học tiếng Anh mỗi ngày." },
        { id: "dic-3", text: "What are you doing?", hint: "Bạn đang làm gì?" },
        { id: "dic-4", text: "She isn't reading a book.", hint: "Cô ấy không đang đọc sách." },
        { id: "dic-5", text: "Look! It is raining.", hint: "Nhìn kìa! Trời đang mưa." },
        { id: "dic-6", text: "Tom is doing his homework.", hint: "Tom đang làm bài." },
      ],
    },
    {
      type: "self-writing",
      title: "Explain PS and PC.\nGiải thích đơn và tiếp diễn.",
      instruction:
        "Write 4 sentences: 2 Present Simple + 2 Present Continuous. Say which signal you used (every day, now…).\nViết 4 câu như gợi ý cuối tuần 2.",
      promptHints: [
        "I study English every day. (PS)",
        "I am studying English now. (PC)",
      ],
      sampleTitle: "Bài gợi ý",
      sample:
        "I go to school every day. (every day)\nMy mother usually cooks dinner. (usually)\nI am doing homework now. (now)\nShe is cooking at the moment. (at the moment)",
    },
  ],
};