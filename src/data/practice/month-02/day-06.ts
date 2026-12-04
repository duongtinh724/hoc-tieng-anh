import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay06: PracticeLesson = {
  meta: { ...createPracticeMeta(6, "Ôn nhanh He/She/It + -s", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(6, ""),
    vocabulary: [
      { en: "goes", vi: "đi (he/she/it)" },
      { en: "studies", vi: "học (he/she/it)" },
      { en: "watches", vi: "xem (he/she/it)" },
      { en: "likes", vi: "thích (he/she/it)" },
      { en: "plays", vi: "chơi (he/she/it)" },
      { en: "works", vi: "làm việc (he/she/it)" },
      { en: "teaches", vi: "dạy (he/she/it)" },
    ],
    grammarNotes: [
      "Ôn nhanh: He / She / It + động từ (V-s) (đã học Tháng 1 ngày 30).",
      "watch → watches, go → goes, study → studies.",
      "Does she like…? → like (không likes sau does).",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match -s verbs (1).\nNối động từ (V) -s (1).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-goes", label: "goes" },
        { id: "w-studies", label: "studies" },
        { id: "w-watches", label: "watches" },
        { id: "w-likes", label: "likes" },
      ],
      pairs: [
        {
          id: "p-goes",
          imageAlt: "đi (he/she/it)",
          label: "đi (he/she/it)",
          correctWordId: "w-goes",
        },
        {
          id: "p-studies",
          imageAlt: "học (he/she/it)",
          label: "học (he/she/it)",
          correctWordId: "w-studies",
        },
        {
          id: "p-watches",
          imageAlt: "xem (he/she/it)",
          label: "xem (he/she/it)",
          correctWordId: "w-watches",
        },
        {
          id: "p-likes",
          imageAlt: "thích (he/she/it)",
          label: "thích (he/she/it)",
          correctWordId: "w-likes",
        },
      ],
    },
    {
      type: "match",
      title: "Match -s verbs (2).\nNối động từ (V) -s (2).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-plays", label: "plays" },
        { id: "w-works", label: "works" },
        { id: "w-teaches", label: "teaches" },
      ],
      pairs: [
        {
          id: "p-plays",
          imageAlt: "chơi (he/she/it)",
          label: "chơi (he/she/it)",
          correctWordId: "w-plays",
        },
        {
          id: "p-works",
          imageAlt: "làm việc (he/she/it)",
          label: "làm việc (he/she/it)",
          correctWordId: "w-works",
        },
        {
          id: "p-teaches",
          imageAlt: "dạy (he/she/it)",
          label: "dạy (he/she/it)",
          correctWordId: "w-teaches",
        },
      ],
    },
    {
      type: "sentence-drag",
      title: "Fill in the -s/-es verb.\nĐiền động từ (V) -s/-es.",
      instruction: "Drag the correct verb into the blank. The subject is He, She, or It.\nKéo động từ (V) đúng vào chỗ trống. Chủ ngữ (S) là He, She hoặc It.",
      wordBank: [
        { id: "s-goes", label: "goes" },
        { id: "s-studies", label: "studies" },
        { id: "s-watches", label: "watches" },
        { id: "s-likes", label: "likes" },
        { id: "s-plays", label: "plays" },
        { id: "s-teaches", label: "teaches" },
      ],
      sentences: [
        {
          id: "sent-1",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "sd1", correctWordId: "s-goes", width: "md" },
            { kind: "text", value: " to school." },
          ],
        },
        {
          id: "sent-2",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "sd2", correctWordId: "s-studies", width: "md" },
            { kind: "text", value: " English." },
          ],
        },
        {
          id: "sent-3",
          parts: [
            { kind: "text", value: "My teacher " },
            { kind: "blank", id: "sd3", correctWordId: "s-teaches", width: "md" },
            { kind: "text", value: " English." },
          ],
        },
        {
          id: "sent-4",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "sd4", correctWordId: "s-watches", width: "md" },
            { kind: "text", value: " TV at night." },
          ],
        },
        {
          id: "sent-5",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "sd5", correctWordId: "s-likes", width: "md" },
            { kind: "text", value: " music." },
          ],
        },
        {
          id: "sent-6",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "sd6", correctWordId: "s-plays", width: "md" },
            { kind: "text", value: " football on Sunday." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose the correct -s verb.\nChọn động từ (V) -s đúng.",
      instruction: "Complete the sentence: He / She / It + verb-s.\nHoàn thành câu với He / She / It + động từ (V-s).",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "He " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1a-goes", label: "goes" },
                { id: "q1a-go", label: "go" },
                { id: "q1a-going", label: "going" },
              ],
              correctOptionId: "q1a-goes",
            },
            { kind: "text", value: " to school." },
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "She " },
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2a-studies", label: "studies" },
                { id: "q2a-study", label: "study" },
                { id: "q2a-studying", label: "studying" },
              ],
              correctOptionId: "q2a-studies",
            },
            { kind: "text", value: " English." },
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "He " },
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3a-watches", label: "watches" },
                { id: "q3a-watch", label: "watch" },
                { id: "q3a-watched", label: "watched" },
              ],
              correctOptionId: "q3a-watches",
            },
            { kind: "text", value: " TV at night." },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "My teacher " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4a-teaches", label: "teaches" },
                { id: "q4a-teach", label: "teach" },
                { id: "q4a-teaching", label: "teaching" },
              ],
              correctOptionId: "q4a-teaches",
            },
            { kind: "text", value: " math." },
          ],
        },
        { id: "q5", parts: [{ kind: "text", value: "She " }, { kind: "select", id: "q5a", correctOptionId: "q5-ok", options: [{ id: "q5-ok", label: "goes" }, { id: "q5-no", label: "go" }, { id: "q5-no2", label: "going" }] }, { kind: "text", value: " home at 5." }] },
        { id: "q6", parts: [{ kind: "text", value: "He " }, { kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "likes" }, { id: "q6-no", label: "like" }, { id: "q6-no2", label: "liking" }] }, { kind: "text", value: " football." }] },
        { id: "q7", parts: [{ kind: "text", value: "It " }, { kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "rains" }, { id: "q7-no", label: "rain" }, { id: "q7-no2", label: "raining" }] }, { kind: "text", value: " a lot in summer." }] },
        { id: "q8", parts: [{ kind: "text", value: "Nam " }, { kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "plays" }, { id: "q8-no", label: "play" }, { id: "q8-no2", label: "playing" }] }, { kind: "text", value: " games after school." }] },
        { id: "q9", parts: [{ kind: "text", value: "My father " }, { kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "works" }, { id: "q9-no", label: "work" }, { id: "q9-no2", label: "working" }] }, { kind: "text", value: " in Hanoi." }] },
        { id: "q10", parts: [{ kind: "text", value: "The bus " }, { kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "stops" }, { id: "q10-no", label: "stop" }, { id: "q10-no2", label: "stopping" }] }, { kind: "text", value: " here." }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction:
        "Put the lines in order. Nam and Lan talk about family and school — he/she + verb-s (goes, studies, watches…).\nSắp xếp hội thoại — hai bạn nói về người khác; chú ý động từ thêm -s/-es.",
      fixedFirst: true,
      lines: [
        { id: "r1", text: "Lan: Hi Nam! What does your brother do every day?" },
        { id: "r2", text: "Nam: He goes to school. He studies English with me." },
        { id: "r3", text: "Lan: What does your sister like?" },
        { id: "r4", text: "Nam: She likes music. She plays football on Sunday." },
        { id: "r5", text: "Lan: What does your teacher teach?" },
        { id: "r6", text: "Nam: My teacher teaches English and math. She works hard." },
        { id: "r7", text: "Lan: Does he watch TV at night?" },
        { id: "r8", text: "Nam: Yes. He watches TV, but he doesn't play games much." },
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8"],
    },
    {
      type: "reading-fill",
      title: "He and She.\nHe và She.",
      instruction:
        "Read the passage and fill in a verb (goes, studies, watches, likes, plays, works, teaches).\nĐọc đoạn văn và điền động từ (V) (goes, studies, watches, likes, plays, works, teaches).",
      passage:
        "Lan talks about her friends. He goes to school every day. She studies English with Nam. My teacher teaches math and English. He watches TV at night. She likes music and plays football on Sunday. It often rains in summer. Remember: he, she, it → verb + s or es.",
      prompts: [
        {
          id: "rf1",
          label: "He ___ to school.",
          correctAnswers: ["goes"],
        },
        {
          id: "rf2",
          label: "She ___ English.",
          correctAnswers: ["studies"],
        },
        {
          id: "rf3",
          label: "My teacher ___ English.",
          correctAnswers: ["teaches"],
        },
        {
          id: "rf4",
          label: "He ___ TV at night.",
          correctAnswers: ["watches"],
        },
        {
          id: "rf5",
          label: "She ___ music.",
          correctAnswers: ["likes"],
        },
        {
          id: "rf6",
          label: "She ___ football on Sunday.",
          correctAnswers: ["plays"],
        },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read about Lan's friends. Notice he / she + verb-s.\nĐọc đoạn văn. Chú ý he / she + động tủ -s.",
      passageTitle: "Lan's friends",
      passage:
        "Lan is in class 9A. Her friend Nam goes to school every day. Lan studies English with him after class. Their teacher teaches math and English.\n\n" +
        "Nam watches TV at night. Lan likes music. She plays football on Sunday. In summer it often rains, so they stay home and read books.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "How often does Nam go to school?",
          options: [
            { id: "rc1-a", label: "On Sunday only" },
            { id: "rc1-b", label: "Every day" },
            { id: "rc1-c", label: "Never" },
            { id: "rc1-d", label: "At night" },
          ],
          correctOptionId: "rc1-b",
          explanation: "Nam goes to school every day.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "What does their teacher teach?",
          options: [
            { id: "rc2-a", label: "Music and football" },
            { id: "rc2-b", label: "Math and English" },
            { id: "rc2-c", label: "TV and games" },
            { id: "rc2-d", label: "Only English" },
          ],
          correctOptionId: "rc2-b",
          explanation: "Their teacher teaches math and English.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "When does Nam watch TV?",
          options: [
            { id: "rc3-a", label: "In the morning" },
            { id: "rc3-b", label: "At night" },
            { id: "rc3-c", label: "At school" },
            { id: "rc3-d", label: "On Monday only" },
          ],
          correctOptionId: "rc3-b",
          explanation: "He watches TV at night.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What does Lan play on Sunday?",
          options: [
            { id: "rc4-a", label: "Music" },
            { id: "rc4-b", label: "Football" },
            { id: "rc4-c", label: "Math" },
            { id: "rc4-d", label: "TV" },
          ],
          correctOptionId: "rc4-b",
          explanation: "She plays football on Sunday.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What does Lan study with Nam? (short answer)",
          correctAnswers: ["English.", "English", "She studies English.", "She studies English with him."],
          alternatives: ["Studies English"],
          explanation: "Lan studies English with him after class.",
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
          text: "He goes to school.",
          hint: "Anh ấy đi học.",
        },
        {
          id: "dic-2",
          text: "She studies English.",
          hint: "Cô ấy học tiếng Anh.",
        },
        {
          id: "dic-3",
          text: "It rains a lot.",
          hint: "Trời mưa nhiều.",
        },
        {
          id: "dic-4",
          text: "My teacher teaches English.",
          hint: "Cô giáo dạy tiếng Anh.",
        },
        {
          id: "dic-5",
          text: "He watches TV at night.",
          hint: "Anh ấy xem TV buổi tối.",
        },
        {
          id: "dic-6",
          text: "She likes music.",
          hint: "Cô ấy thích âm nhạc.",
        },
      ],
    },
    {
      type: "self-writing",
      title: "He / She in your family.\nHe / She trong gia đình.",
      instruction: "Write 4 sentences about your father, mother, brother, or sister. He/She + verb with -s or -es.\nViết 4 câu về bố, mẹ, anh/chị/em: He/She + động tủ (V) có -s/-es.",
      promptHints: [
        "He goes to work.",
        "She studies English.",
        "He likes football.",
        "She watches TV at night."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "My father goes to work every day.\nMy mother studies English.\nMy brother likes football.\nShe watches TV at night.",
    },
  ],
};
