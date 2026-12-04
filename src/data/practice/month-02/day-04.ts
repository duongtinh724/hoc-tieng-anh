import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay04: PracticeLesson = {
  meta: { ...createPracticeMeta(4, "Đọc và viết về thói quen", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(4, ""),
    vocabulary: [
      { en: "wake up", vi: "thức dậy" },
      { en: "breakfast", vi: "bữa sáng" },
      { en: "gym", vi: "phòng gym" },
      { en: "exercise", vi: "tập thể dục" },
      { en: "healthy", vi: "khỏe mạnh" },
      { en: "sleep", vi: "giấc ngủ" },
      { en: "mineral water", vi: "nước khoáng" },
    ],
    grammarNotes: [
      "Bài mẫu Daily Routines: usually · always · sometimes · never · don't usually.",
      "Khẳng định + tần suất trước động từ thường.",
      "I don't usually… · I never drink…",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-wake", label: "wake up" },
        { id: "w-breakfast", label: "breakfast" },
        { id: "w-gym", label: "gym" },
        { id: "w-exercise", label: "exercise" },
      ],
      pairs: [
        {
          id: "p-wake",
          imageAlt: "thức dậy",
          label: "thức dậy",
          correctWordId: "w-wake",
        },
        {
          id: "p-breakfast",
          imageAlt: "bữa sáng",
          label: "bữa sáng",
          correctWordId: "w-breakfast",
        },
        {
          id: "p-gym",
          imageAlt: "phòng gym",
          label: "phòng gym",
          correctWordId: "w-gym",
        },
        {
          id: "p-exercise",
          imageAlt: "tập thể dục",
          label: "tập thể dục",
          correctWordId: "w-exercise",
        },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-healthy", label: "healthy" },
        { id: "w-sleep", label: "sleep" },
        { id: "w-water", label: "mineral water" },
      ],
      pairs: [
        {
          id: "p-healthy",
          imageAlt: "khỏe mạnh",
          label: "khỏe mạnh",
          correctWordId: "w-healthy",
        },
        {
          id: "p-sleep",
          imageAlt: "giấc ngủ",
          label: "giấc ngủ",
          correctWordId: "w-sleep",
        },
        {
          id: "p-water",
          imageAlt: "nước khoáng",
          label: "nước khoáng",
          correctWordId: "w-water",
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
        "Put the lines in order. Nam and Lan share daily habits (live, study, don't…, usually, every day).\nSắp xếp hội thoại — hai bạn kể thói quen hằng ngày (khẳng định, phủ định, tần suất).",
      fixedFirst: true,
      lines: [
        { id: "r1", text: "Lan: Hi Nam! What do you usually do in the morning?" },
        { id: "r2", text: "Nam: I live in Bắc Ninh. I get up at 6 and eat breakfast." },
        { id: "r3", text: "Lan: I study English every day. I don't watch TV much in the evening." },
        { id: "r4", text: "Nam: We play football on Sunday. We work hard at school, too." },
        { id: "r5", text: "Lan: My sister goes to school at 7. She doesn't eat fast food." },
        { id: "r6", text: "Nam: I read books sometimes. I drink water — I don't drink coffee." },
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Daily Routines.\nThói quen hằng ngày.",
      instruction:
        "Read the sample passage and fill in usually, always, sometimes, never, or don't.\nĐọc bài mẫu và điền usually, always, sometimes, never hoặc don't.",
      passage:
        "Daily Routines. I usually wake up at 7 a.m. and have breakfast before going to work. I always ride my motorbike to the office because it is convenient. I sometimes go to the gym after work to exercise and stay healthy. I usually study English for 30 minutes every evening. I don't usually go to bed late because I want to get enough sleep. I never drink sugary drinks because I prefer mineral water.",
      prompts: [
        {
          id: "rf1",
          label: "I ___ wake up at 7 a.m.",
          correctAnswers: ["usually"],
        },
        {
          id: "rf2",
          label: "I ___ ride my motorbike to the office.",
          correctAnswers: ["always"],
        },
        {
          id: "rf3",
          label: "I ___ go to the gym after work.",
          correctAnswers: ["sometimes"],
        },
        {
          id: "rf4",
          label: "I ___ study English for 30 minutes every evening.",
          correctAnswers: ["usually"],
        },
        {
          id: "rf5",
          label: "I ___ usually go to bed late.",
          correctAnswers: ["don't"],
        },
        {
          id: "rf6",
          label: "I ___ drink sugary drinks.",
          correctAnswers: ["never"],
        },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read about Nam's habits (affirmative, negative, frequency, -s).\nĐọc về thói quen của Nam (khẳng định, phủ định, tần suất, -s).",
      passageTitle: "Daily Routines",
      passage:
        "I usually wake up at 7 a.m. and have breakfast before going to work. I always ride my motorbike to the office because it is convenient. I sometimes go to the gym after work to exercise and stay healthy.\n\n" +
        "I usually study English for 30 minutes every evening. I don't usually go to bed late because I want to get enough sleep. I never drink sugary drinks because I prefer mineral water.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What time does the writer usually wake up?",
          options: [
            { id: "rc1-a", label: "At 6 a.m." },
            { id: "rc1-b", label: "At 7 a.m." },
            { id: "rc1-c", label: "At 10 p.m." },
            { id: "rc1-d", label: "On Sunday only" },
          ],
          correctOptionId: "rc1-b",
          explanation: "I usually wake up at 7 a.m.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "How does the writer always go to the office?",
          options: [
            { id: "rc2-a", label: "By bus" },
            { id: "rc2-b", label: "By motorbike" },
            { id: "rc2-c", label: "On foot only" },
            { id: "rc2-d", label: "By taxi" },
          ],
          correctOptionId: "rc2-b",
          explanation: "I always ride my motorbike to the office.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "When does the writer sometimes go to the gym?",
          options: [
            { id: "rc3-a", label: "Before breakfast" },
            { id: "rc3-b", label: "After work" },
            { id: "rc3-c", label: "Never" },
            { id: "rc3-d", label: "Every morning" },
          ],
          correctOptionId: "rc3-b",
          explanation: "I sometimes go to the gym after work.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "How long does the writer usually study English every evening?",
          options: [
            { id: "rc4-a", label: "10 minutes" },
            { id: "rc4-b", label: "30 minutes" },
            { id: "rc4-c", label: "2 hours" },
            { id: "rc4-d", label: "Never" },
          ],
          correctOptionId: "rc4-b",
          explanation: "I usually study English for 30 minutes every evening.",
        },
        {
          id: "rc5",
          kind: "choice",
          prompt: "What does the writer never drink?",
          options: [
            { id: "rc5-a", label: "Mineral water" },
            { id: "rc5-b", label: "Sugary drinks" },
            { id: "rc5-c", label: "Coffee" },
            { id: "rc5-d", label: "Tea" },
          ],
          correctOptionId: "rc5-b",
          explanation: "I never drink sugary drinks.",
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
          text: "I usually wake up at 7 a.m.",
          hint: "Tôi thường thức dậy lúc 7 giờ sáng.",
        },
        {
          id: "dic-2",
          text: "I always ride my motorbike to the office.",
          hint: "Tôi luôn đi xe máy đến văn phòng.",
        },
        {
          id: "dic-3",
          text: "I sometimes go to the gym after work.",
          hint: "Tôi thỉnh thoảng đến gym sau giờ làm.",
        },
        {
          id: "dic-4",
          text: "I usually study English for 30 minutes every evening.",
          hint: "Tôi thường học tiếng Anh 30 phút mỗi tối.",
        },
        {
          id: "dic-5",
          text: "I don't usually go to bed late.",
          hint: "Tôi thường không đi ngủ muộn.",
        },
        {
          id: "dic-6",
          text: "I never drink sugary drinks.",
          hint: "Tôi không bao giờ uống nước ngọt.",
        },
      ],
    },
    {
      type: "self-writing",
      title: "Daily habits in English.\nThói quen hàng ngày bằng tiếng Anh.",
      instruction:
        "Write 4–6 sentences about your habits like the sample (affirmative, negative, usually/always/sometimes/never). You may change work → school.\nViết 4–6 câu theo bài mẫu Daily Routines (có thể đổi đi làm → đi học).",
      promptHints: [
        "I usually wake up at … and have breakfast…",
        "I always … to school.",
        "I sometimes … after school.",
        "I don't usually … / I never …",
      ],
      sampleTitle: "Daily Routines — Bài mẫu",
      sample:
        "I usually wake up at 7 a.m. and have breakfast before going to work.\nI always ride my motorbike to the office because it is convenient.\nI sometimes go to the gym after work to exercise and stay healthy.\nI usually study English for 30 minutes every evening.\nI don't usually go to bed late because I want to get enough sleep.\nI never drink sugary drinks because I prefer mineral water.",
    },
  ],
};
