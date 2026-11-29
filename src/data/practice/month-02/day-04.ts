import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay04: PracticeLesson = {
  meta: { ...createPracticeMeta(4, "Đọc và viết về thói quen", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(4, ""),
    vocabulary: [
      { en: "live", vi: "sống" },
      { en: "work", vi: "làm việc" },
      { en: "play", vi: "chơi" },
      { en: "eat", vi: "ăn" },
      { en: "drink", vi: "uống" },
      { en: "read", vi: "đọc" },
      { en: "watch", vi: "xem" },
    ],
    grammarNotes: [
      "Viết câu khẳng định, phủ định và trạng từ tần suất về thói quen.",
      "I usually study. · I don't watch TV much.",
      "She goes to school. · We play football on Sunday.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the verbs (1).\nNối động từ (V) (1).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-live", label: "live" },
        { id: "w-work", label: "work" },
        { id: "w-play", label: "play" },
        { id: "w-eat", label: "eat" },
      ],
      pairs: [
        {
          id: "p-live",
          imageAlt: "sống",
          label: "sống",
          correctWordId: "w-live",
        },
        {
          id: "p-work",
          imageAlt: "làm việc",
          label: "làm việc",
          correctWordId: "w-work",
        },
        {
          id: "p-play",
          imageAlt: "chơi",
          label: "chơi",
          correctWordId: "w-play",
        },
        {
          id: "p-eat",
          imageAlt: "ăn",
          label: "ăn",
          correctWordId: "w-eat",
        },
      ],
    },
    {
      type: "match",
      title: "Match the verbs (2).\nNối động từ (V) (2).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-drink", label: "drink" },
        { id: "w-read", label: "read" },
        { id: "w-watch", label: "watch" },
      ],
      pairs: [
        {
          id: "p-drink",
          imageAlt: "uống",
          label: "uống",
          correctWordId: "w-drink",
        },
        {
          id: "p-read",
          imageAlt: "đọc",
          label: "đọc",
          correctWordId: "w-read",
        },
        {
          id: "p-watch",
          imageAlt: "xem",
          label: "xem",
          correctWordId: "w-watch",
        },
      ],
    },
    {
      type: "sentence-drag",
      title: "Habit sentences.\nCâu thói quen.",
      instruction:
        "Drag the word into the blank (verb, don't, doesn't, or usually).\nKéo từ vào chỗ trống (động từ, don't, doesn't hoặc usually).",
      wordBank: [
        { id: "s-usually", label: "usually" },
        { id: "s-dont", label: "don't" },
        { id: "s-doesnt", label: "doesn't" },
        { id: "s-study", label: "study" },
        { id: "s-goes", label: "goes" },
        { id: "s-play", label: "play" },
      ],
      sentences: [
        {
          id: "sent-1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "sd1", correctWordId: "s-usually", width: "md" },
            { kind: "text", value: " get up at 6." },
          ],
        },
        {
          id: "sent-2",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "sd2", correctWordId: "s-study", width: "md" },
            { kind: "text", value: " English every day." },
          ],
        },
        {
          id: "sent-3",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "sd3", correctWordId: "s-dont", width: "sm" },
            { kind: "text", value: " watch TV much." },
          ],
        },
        {
          id: "sent-4",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "sd4", correctWordId: "s-goes", width: "md" },
            { kind: "text", value: " to school." },
          ],
        },
        {
          id: "sent-5",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "sd5", correctWordId: "s-doesnt", width: "sm" },
            { kind: "text", value: " eat meat." },
          ],
        },
        {
          id: "sent-6",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "sd6", correctWordId: "s-play", width: "md" },
            { kind: "text", value: " football on Sunday." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose the correct word.\nChọn từ đúng.",
      instruction:
        "Complete habit sentences (affirmative, negative, frequency, or -s).\nHoàn thành câu thói quen (khẳng định, phủ định, tần suất hoặc -s).",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "I " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1a-live", label: "live" },
                { id: "q1a-lives", label: "lives" },
                { id: "q1a-living", label: "living" },
              ],
              correctOptionId: "q1a-live",
            },
            { kind: "text", value: " in Bắc Ninh." },
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "You " },
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2a-work", label: "work" },
                { id: "q2a-works", label: "works" },
                { id: "q2a-working", label: "working" },
              ],
              correctOptionId: "q2a-work",
            },
            { kind: "text", value: " hard." },
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "They " },
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3a-play", label: "play" },
                { id: "q3a-plays", label: "plays" },
                { id: "q3a-played", label: "played" },
              ],
              correctOptionId: "q3a-play",
            },
            { kind: "text", value: " football." },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "We " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4a-watch", label: "watch" },
                { id: "q4a-watches", label: "watches" },
                { id: "q4a-watched", label: "watched" },
              ],
              correctOptionId: "q4a-watch",
            },
            { kind: "text", value: " TV in the evening." },
          ],
        },
        { id: "q5", parts: [{ kind: "text", value: "I " }, { kind: "select", id: "q5a", correctOptionId: "q5-ok", options: [{ id: "q5-ok", label: "study" }, { id: "q5-no", label: "studies" }, { id: "q5-no2", label: "studying" }] }, { kind: "text", value: " English." }] },
        { id: "q6", parts: [{ kind: "text", value: "You " }, { kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "go" }, { id: "q6-no", label: "goes" }, { id: "q6-no2", label: "going" }] }, { kind: "text", value: " to school." }] },
        { id: "q7", parts: [{ kind: "text", value: "We " }, { kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "like" }, { id: "q7-no", label: "likes" }, { id: "q7-no2", label: "liking" }] }, { kind: "text", value: " music." }] },
        { id: "q8", parts: [{ kind: "text", value: "They " }, { kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "live" }, { id: "q8-no", label: "lives" }, { id: "q8-no2", label: "living" }] }, { kind: "text", value: " in Hanoi." }] },
        { id: "q9", parts: [{ kind: "text", value: "I " }, { kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "have" }, { id: "q9-no", label: "has" }, { id: "q9-no2", label: "having" }] }, { kind: "text", value: " breakfast at 6." }] },
        { id: "q10", parts: [{ kind: "text", value: "We " }, { kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "don't" }, { id: "q10-no", label: "doesn't" }, { id: "q10-no2", label: "didn't" }] }, { kind: "text", value: " study on Sunday." }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction:
        "Put the lines in order. Nam talks about daily habits.\nSắp xếp các câu theo đúng thứ tự hội thoại về thói quen.",
      fixedFirst: true,
      lines: [
        { id: "r1", text: "Nam: I usually get up at 6." },
        { id: "r2", text: "Lan: I study English every day." },
        { id: "r3", text: "Nam: I don't watch TV much." },
        { id: "r4", text: "Lan: She goes to school at 7." },
        { id: "r5", text: "Nam: They play football on Sunday." },
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5"],
    },
    {
      type: "reading-fill",
      title: "Nam's habits.\nThói quen của Nam.",
      instruction:
        "Read and fill in: usually, every day, don't, doesn't, study, goes, play.\nĐọc và điền: usually, every day, don't, doesn't, study, goes, play.",
      passage:
        "Nam writes about his routine. I usually get up at 6. I study English every day. I don't like coffee and I don't watch TV much. My sister goes to school at 7 a.m. She doesn't eat fast food. We play football on Sunday with friends.",
      prompts: [
        {
          id: "rf1",
          label: "I ___ get up at 6.",
          correctAnswers: ["usually"],
        },
        {
          id: "rf2",
          label: "I ___ English every day.",
          correctAnswers: ["study"],
        },
        {
          id: "rf3",
          label: "I ___ like coffee.",
          correctAnswers: ["don't"],
        },
        {
          id: "rf4",
          label: "My sister ___ to school at 7.",
          correctAnswers: ["goes"],
        },
        {
          id: "rf5",
          label: "She ___ eat fast food.",
          correctAnswers: ["doesn't"],
        },
        {
          id: "rf6",
          label: "We ___ football on Sunday.",
          correctAnswers: ["play"],
        },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read about Nam's habits (affirmative, negative, frequency, -s).\nĐọc về thói quen của Nam (khẳng định, phủ định, tần suất, -s).",
      passageTitle: "Nam's routine",
      passage:
        "My name is Nam. I live in Bắc Ninh. I usually get up at 6 a.m. I study English every day. I don't like coffee. My mother doesn't eat fast food. My sister goes to school at 7.\n\n" +
        "We don't watch TV much. They play football on Sunday. Sometimes I read books before bed.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What does Nam usually do at 6 a.m.?",
          options: [
            { id: "rc1-a", label: "He plays football" },
            { id: "rc1-b", label: "He gets up" },
            { id: "rc1-c", label: "He watches TV" },
            { id: "rc1-d", label: "He goes to bed" },
          ],
          correctOptionId: "rc1-b",
          explanation: "I usually get up at 6 a.m.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "Does Nam like coffee?",
          options: [
            { id: "rc2-a", label: "Yes, he does" },
            { id: "rc2-b", label: "No, he doesn't" },
            { id: "rc2-c", label: "Yes, she does" },
            { id: "rc2-d", label: "The text doesn't say" },
          ],
          correctOptionId: "rc2-b",
          explanation: "I don't like coffee.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "When does his sister go to school?",
          options: [
            { id: "rc3-a", label: "At 6" },
            { id: "rc3-b", label: "At 7" },
            { id: "rc3-c", label: "On Sunday" },
            { id: "rc3-d", label: "At night" },
          ],
          correctOptionId: "rc3-b",
          explanation: "My sister goes to school at 7.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "When do they play football?",
          options: [
            { id: "rc4-a", label: "Every morning" },
            { id: "rc4-b", label: "On Sunday" },
            { id: "rc4-c", label: "Never" },
            { id: "rc4-d", label: "At school only" },
          ],
          correctOptionId: "rc4-b",
          explanation: "They play football on Sunday.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What does Nam study every day? (one word)",
          correctAnswers: ["English", "english"],
          alternatives: [],
          explanation: "I study English every day.",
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
          text: "I usually get up at 6.",
          hint: "Tôi thường dậy lúc 6 giờ.",
        },
        {
          id: "dic-2",
          text: "I study English every day.",
          hint: "Tôi học tiếng Anh mỗi ngày.",
        },
        {
          id: "dic-3",
          text: "I don't watch TV much.",
          hint: "Tôi không xem TV nhiều.",
        },
        {
          id: "dic-4",
          text: "She goes to school.",
          hint: "Cô ấy đi học.",
        },
        {
          id: "dic-5",
          text: "He doesn't eat meat.",
          hint: "Anh ấy không ăn thịt.",
        },
        {
          id: "dic-6",
          text: "They play football on Sunday.",
          hint: "Họ chơi bóng vào Chủ nhật.",
        },
      ],
    },
    {
      type: "self-writing",
      title: "Daily habits in English.\nThói quen hàng ngày bằng tiếng Anh.",
      instruction: "Write 4–6 Present Simple sentences about your daily habits (usually, sometimes, every day, don't…).\nViết 4–6 câu Present Simple về thói quen (usually, every day, don't…).",
      promptHints: [
        "I usually get up at 6.",
        "I study English every day.",
        "I don't watch TV much.",
        "We play football on Sunday."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "I usually get up at 6 a.m.\nI study English every day.\nI don't like coffee.\nWe play football on Sunday.\nMy sister sometimes reads books.\nSchool starts at 7 a.m.",
    },
  ],
};
