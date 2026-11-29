import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay01: PracticeLesson = {
  meta: { ...createPracticeMeta(1, "Don't / Doesn't", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(1, ""),
    vocabulary: [
      { en: "don't", vi: "không (I/you/we/they)" },
      { en: "doesn't", vi: "không (he/she/it)" },
      { en: "never", vi: "không bao giờ" },
      { en: "hate", vi: "ghét" },
      { en: "love", vi: "yêu thích" },
      { en: "enjoy", vi: "thích thú" },
      { en: "prefer", vi: "thích hơn" },
    ],
    grammarNotes: [
      "I/You/We/They + don't + động từ (V).",
      "He/She/It + doesn't + động từ (V) nguyên mẫu.",
      "I don't like coffee. · She doesn't play games.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-dont", label: "don't" },
        { id: "w-doesnt", label: "doesn't" },
        { id: "w-never", label: "never" },
        { id: "w-hate", label: "hate" },
      ],
      pairs: [
        {
          id: "p-dont",
          imageAlt: "không (I/you/we/they)",
          label: "không (I/you/we/they)",
          correctWordId: "w-dont",
        },
        {
          id: "p-doesnt",
          imageAlt: "không (he/she/it)",
          label: "không (he/she/it)",
          correctWordId: "w-doesnt",
        },
        {
          id: "p-never",
          imageAlt: "không bao giờ",
          label: "không bao giờ",
          correctWordId: "w-never",
        },
        {
          id: "p-hate",
          imageAlt: "ghét",
          label: "ghét",
          correctWordId: "w-hate",
        },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-love", label: "love" },
        { id: "w-enjoy", label: "enjoy" },
        { id: "w-prefer", label: "prefer" },
      ],
      pairs: [
        {
          id: "p-love",
          imageAlt: "yêu thích",
          label: "yêu thích",
          correctWordId: "w-love",
        },
        {
          id: "p-enjoy",
          imageAlt: "thích thú",
          label: "thích thú",
          correctWordId: "w-enjoy",
        },
        {
          id: "p-prefer",
          imageAlt: "thích hơn",
          label: "thích hơn",
          correctWordId: "w-prefer",
        },
      ],
    },
    {
      type: "sentence-drag",
      title: "Fill in don't or doesn't.\nĐiền don't hoặc doesn't.",
      instruction: "Drag don't or doesn't into the blank.\nKéo don't hoặc doesn't vào chỗ trống.",
      wordBank: [
        { id: "s-dont", label: "don't" },
        { id: "s-doesnt", label: "doesn't" },
      ],
      sentences: [
        {
          id: "sent-1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "sd1", correctWordId: "s-dont", width: "sm" },
            { kind: "text", value: " like coffee." },
          ],
        },
        {
          id: "sent-2",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "sd2", correctWordId: "s-doesnt", width: "sm" },
            { kind: "text", value: " play games." },
          ],
        },
        {
          id: "sent-3",
          parts: [
            { kind: "text", value: "We " },
            { kind: "blank", id: "sd3", correctWordId: "s-dont", width: "sm" },
            { kind: "text", value: " watch TV much." },
          ],
        },
        {
          id: "sent-4",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "sd4", correctWordId: "s-doesnt", width: "sm" },
            { kind: "text", value: " eat meat." },
          ],
        },
        {
          id: "sent-5",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "sd5", correctWordId: "s-dont", width: "sm" },
            { kind: "text", value: " study on Sunday." },
          ],
        },
        {
          id: "sent-6",
          parts: [
            { kind: "text", value: "Nam " },
            { kind: "blank", id: "sd6", correctWordId: "s-doesnt", width: "sm" },
            { kind: "text", value: " go to bed late." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose don't or doesn't.\nChọn don't hoặc doesn't.",
      instruction: "Complete the negative Present Simple sentence.\nHoàn thành câu phủ định Present Simple.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "I " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1a-dont", label: "don't" },
                { id: "q1a-doesnt", label: "doesn't" },
                { id: "q1a-not", label: "not" },
              ],
              correctOptionId: "q1a-dont",
            },
            { kind: "text", value: " like coffee." },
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
                { id: "q2a-dont", label: "don't" },
                { id: "q2a-doesnt", label: "doesn't" },
                { id: "q2a-not", label: "not" },
              ],
              correctOptionId: "q2a-doesnt",
            },
            { kind: "text", value: " play games." },
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "We " },
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3a-dont", label: "don't" },
                { id: "q3a-doesnt", label: "doesn't" },
                { id: "q3a-didnt", label: "didn't" },
              ],
              correctOptionId: "q3a-dont",
            },
            { kind: "text", value: " watch TV much." },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "He " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4a-dont", label: "don't" },
                { id: "q4a-doesnt", label: "doesn't" },
                { id: "q4a-didnt", label: "didn't" },
              ],
              correctOptionId: "q4a-doesnt",
            },
            { kind: "text", value: " eat meat." },
          ],
        },
        { id: "q5", parts: [{ kind: "text", value: "They " }, { kind: "select", id: "q5a", correctOptionId: "q5-ok", options: [{ id: "q5-ok", label: "don't" }, { id: "q5-no", label: "doesn't" }, { id: "q5-no2", label: "didn't" }] }, { kind: "text", value: " live here." }] },
        { id: "q6", parts: [{ kind: "text", value: "My mother " }, { kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "doesn't" }, { id: "q6-no", label: "don't" }, { id: "q6-no2", label: "didn't" }] }, { kind: "text", value: " drive." }] },
        { id: "q7", parts: [{ kind: "text", value: "You " }, { kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "don't" }, { id: "q7-no", label: "doesn't" }, { id: "q7-no2", label: "not" }] }, { kind: "text", value: " eat fish." }] },
        { id: "q8", parts: [{ kind: "text", value: "It " }, { kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "doesn't" }, { id: "q8-no", label: "don't" }, { id: "q8-no2", label: "didn't" }] }, { kind: "text", value: " work." }] },
        { id: "q9", parts: [{ kind: "text", value: "Nam " }, { kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "doesn't" }, { id: "q9-no", label: "don't" }, { id: "q9-no2", label: "not" }] }, { kind: "text", value: " like coffee." }] },
        { id: "q10", parts: [{ kind: "text", value: "We " }, { kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "don't" }, { id: "q10-no", label: "doesn't" }, { id: "q10-no2", label: "not" }] }, { kind: "text", value: " go out on Monday." }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction:
        "Put the negative lines in order. Nam and Lan are talking.\nSắp xếp các câu phủ định theo đúng thứ tự hội thoại giữa Nam và Lan.",
      fixedFirst: true,
      lines: [
        { id: "r1", text: "Nam: I don't like coffee." },
        { id: "r2", text: "Lan: She doesn't play games." },
        { id: "r3", text: "Nam: We don't watch TV much." },
        { id: "r4", text: "Lan: He doesn't eat meat." },
        { id: "r5", text: "Nam: I never go to bed late." },
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5"],
    },
    {
      type: "reading-fill",
      title: "Likes and habits.\nSở thích và thói quen.",
      instruction:
        "Read the passage and fill in don't, doesn't, never, hate, love, enjoy, or prefer.\nĐọc đoạn văn và điền don't, doesn't, never, hate, love, enjoy hoặc prefer.",
      passage:
        "Nam talks about likes and dislikes. I don't like coffee — I prefer tea. She doesn't play games. We don't watch TV much. He doesn't eat meat. They don't study on Sunday. I never go to bed late. Some students love music and enjoy football. Nam hates getting up early.",
      prompts: [
        {
          id: "rf1",
          label: "I ___ like coffee.",
          correctAnswers: ["don't"],
        },
        {
          id: "rf2",
          label: "She ___ play games.",
          correctAnswers: ["doesn't"],
        },
        {
          id: "rf3",
          label: "We ___ watch TV much.",
          correctAnswers: ["don't"],
        },
        {
          id: "rf4",
          label: "He ___ eat meat.",
          correctAnswers: ["doesn't"],
        },
        {
          id: "rf5",
          label: "I ___ go to bed late.",
          correctAnswers: ["never"],
        },
        {
          id: "rf6",
          label: "I ___ tea.",
          correctAnswers: ["prefer"],
        },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read about likes and dislikes. Notice don't / doesn't.\nĐọc sở thích. Chú ý don't / doesn't.",
      passageTitle: "Likes and dislikes",
      passage:
        "Nam talks about food and hobbies. I don't like coffee — I prefer tea. My sister doesn't play games on her phone. We don't watch TV much in the evening.\n\n" +
        "My father doesn't eat meat. On Sunday they don't study — they rest. I never go to bed late. Many students love music and enjoy football. Nam hates getting up early.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What does Nam prefer?",
          options: [
            { id: "rc1-a", label: "Coffee" },
            { id: "rc1-b", label: "Tea" },
            { id: "rc1-c", label: "Meat" },
            { id: "rc1-d", label: "Games" },
          ],
          correctOptionId: "rc1-b",
          explanation: "I don't like coffee — I prefer tea.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "What doesn't Nam's sister do on her phone?",
          options: [
            { id: "rc2-a", label: "She doesn't study." },
            { id: "rc2-b", label: "She doesn't play games." },
            { id: "rc2-c", label: "She doesn't drink tea." },
            { id: "rc2-d", label: "She doesn't sleep." },
          ],
          correctOptionId: "rc2-b",
          explanation: "My sister doesn't play games on her phone.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "What doesn't Nam's father eat?",
          options: [
            { id: "rc3-a", label: "Tea" },
            { id: "rc3-b", label: "Meat" },
            { id: "rc3-c", label: "Rice" },
            { id: "rc3-d", label: "Fruit" },
          ],
          correctOptionId: "rc3-b",
          explanation: "My father doesn't eat meat.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What do many students enjoy?",
          options: [
            { id: "rc4-a", label: "Coffee" },
            { id: "rc4-b", label: "Football" },
            { id: "rc4-c", label: "Getting up early" },
            { id: "rc4-d", label: "Meat only" },
          ],
          correctOptionId: "rc4-b",
          explanation: "Many students love music and enjoy football.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What does Nam hate? (short answer)",
          correctAnswers: ["Getting up early.", "getting up early", "He hates getting up early."],
          alternatives: ["Get up early"],
          explanation: "Nam hates getting up early.",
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
          text: "I don't like coffee.",
          hint: "Tôi không thích cà phê.",
        },
        {
          id: "dic-2",
          text: "She doesn't play games.",
          hint: "Cô ấy không chơi game.",
        },
        {
          id: "dic-3",
          text: "We don't watch TV much.",
          hint: "Chúng tôi không xem TV nhiều.",
        },
        {
          id: "dic-4",
          text: "He doesn't eat meat.",
          hint: "Anh ấy không ăn thịt.",
        },
        {
          id: "dic-5",
          text: "They don't study on Sunday.",
          hint: "Họ không học vào Chủ nhật.",
        },
        {
          id: "dic-6",
          text: "I never go to bed late.",
          hint: "Tôi không bao giờ đi ngủ muộn.",
        },
      ],
    },
    {
      type: "self-writing",
      title: "Negative sentences about habits.\nCâu phủ định về thói quen.",
      instruction: "Write 4 sentences: what you or family don't / doesn't do (don't like, doesn't eat…).\nViết 4 câu phủ định về thói quen bạn hoặc gia đình (don't / doesn't).",
      promptHints: [
        "I don't like coffee.",
        "My sister doesn't play games.",
        "We don't watch TV much.",
        "He doesn't eat fast food."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "I don't like coffee.\nMy sister doesn't play computer games.\nWe don't watch TV on weekdays.\nMy father doesn't eat much at night.",
    },
  ],
};
