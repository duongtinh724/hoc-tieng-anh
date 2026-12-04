import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay03: PracticeLesson = {
  meta: { ...createPracticeMeta(3, "Trạng từ tần suất", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(3, ""),
    vocabulary: [
      { en: "always", vi: "luôn luôn (100%)" },
      { en: "usually", vi: "thường xuyên (80%)" },
      { en: "sometimes", vi: "thỉnh thoảng (50%)" },
      { en: "never", vi: "không bao giờ (0%)" },
      { en: "every day", vi: "mỗi ngày" },
    ],
    grammarNotes: [
      "Động từ thường: I always study. / She usually goes.",
      "To be: I am always busy. / She is usually happy.",
      "Mẹo: V thường → trạng từ trước · am/is/are → trạng từ sau.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match frequency words (1).\nNối tần suất (1).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-every", label: "every day" },
        { id: "w-always", label: "always" },
        { id: "w-usually", label: "usually" },
        { id: "w-sometimes", label: "sometimes" },
      ],
      pairs: [
        {
          id: "p-every",
          imageAlt: "mỗi ngày",
          label: "mỗi ngày",
          correctWordId: "w-every",
        },
        {
          id: "p-always",
          imageAlt: "luôn luôn",
          label: "luôn luôn",
          correctWordId: "w-always",
        },
        {
          id: "p-usually",
          imageAlt: "thường",
          label: "thường",
          correctWordId: "w-usually",
        },
        {
          id: "p-sometimes",
          imageAlt: "đôi khi",
          label: "đôi khi",
          correctWordId: "w-sometimes",
        },
      ],
    },
    {
      type: "match",
      title: "Match frequency words (2).\nNối tần suất (2).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-often", label: "often" },
        { id: "w-habit", label: "habit" },
        { id: "w-routine", label: "routine" },
      ],
      pairs: [
        {
          id: "p-often",
          imageAlt: "thường xuyên",
          label: "thường xuyên",
          correctWordId: "w-often",
        },
        {
          id: "p-habit",
          imageAlt: "thói quen",
          label: "thói quen",
          correctWordId: "w-habit",
        },
        {
          id: "p-routine",
          imageAlt: "thói quen hàng ngày",
          label: "thói quen hàng ngày",
          correctWordId: "w-routine",
        },
      ],
    },
    {
      type: "sentence-drag",
      title: "Fill in the frequency word.\nĐiền tần suất.",
      instruction:
        "Read the level (%) under each sentence, then drag the matching word.\nĐọc mức độ % dưới mỗi câu, rồi kéo từ đúng vào chỗ trống.",
      wordBank: [
        { id: "s-every", label: "every day" },
        { id: "s-always", label: "always" },
        { id: "s-usually", label: "usually" },
        { id: "s-often", label: "often" },
        { id: "s-sometimes", label: "sometimes" },
      ],
      sentences: [
        {
          id: "sent-1",
          hint: "Mức độ: mỗi ngày (lặp 100%)",
          parts: [
            { kind: "text", value: "I study English " },
            { kind: "blank", id: "sd1", correctWordId: "s-every", width: "md" },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "sent-2",
          hint: "Mức độ: 100%",
          parts: [
            { kind: "text", value: "Nam " },
            { kind: "blank", id: "sd2", correctWordId: "s-always", width: "md" },
            { kind: "text", value: " studies hard." },
          ],
        },
        {
          id: "sent-3",
          hint: "Mức độ: 50%",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "sd3", correctWordId: "s-sometimes", width: "md" },
            { kind: "text", value: " reads books." },
          ],
        },
        {
          id: "sent-4",
          hint: "Mức độ: ~65%",
          parts: [
            { kind: "text", value: "They play football " },
            { kind: "blank", id: "sd4", correctWordId: "s-often", width: "md" },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "sent-5",
          hint: "Mức độ: 80%",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "sd5", correctWordId: "s-usually", width: "md" },
            { kind: "text", value: " get up at 6." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose the frequency word.\nChọn trạng từ tần suất.",
      instruction:
        "Pick always / usually / sometimes / never, every day, or the correct verb form after the adverb.\nChọn trạng từ tần suất hoặc động từ đúng (sau trạng từ với he/she).",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "I study English " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1a-every", label: "every day" },
                { id: "q1a-now", label: "now" },
                { id: "q1a-yesterday", label: "yesterday" },
              ],
              correctOptionId: "q1a-every",
            },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "I " },
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2a-always", label: "always" },
                { id: "q2a-usual", label: "usual" },
                { id: "q2a-all", label: "all" },
              ],
              correctOptionId: "q2a-always",
            },
            { kind: "text", value: " drink coffee in the morning." },
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "I " },
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3a-usually", label: "usually" },
                { id: "q3a-usual", label: "usual" },
                { id: "q3a-use", label: "use" },
              ],
              correctOptionId: "q3a-usually",
            },
            { kind: "text", value: " get up at 6." },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "She " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4a-sometimes", label: "sometimes" },
                { id: "q4a-sometime", label: "sometime" },
                { id: "q4a-some", label: "some" },
              ],
              correctOptionId: "q4a-sometimes",
            },
            { kind: "text", value: " reads books after school." },
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "She " },
            {
              kind: "select",
              id: "q5a",
              options: [
                { id: "q5a-never", label: "never" },
                { id: "q5a-not", label: "not" },
                { id: "q5a-no", label: "no" },
              ],
              correctOptionId: "q5a-never",
            },
            { kind: "text", value: " drinks coffee." },
          ],
        },
        {
          id: "q6",
          parts: [
            { kind: "text", value: "She is " },
            {
              kind: "select",
              id: "q6a",
              options: [
                { id: "q6a-usually", label: "usually" },
                { id: "q6a-usual", label: "usual" },
                { id: "q6a-use", label: "use" },
              ],
              correctOptionId: "q6a-usually",
            },
            { kind: "text", value: " happy." },
          ],
        },
        {
          id: "q7",
          parts: [
            { kind: "text", value: "I am " },
            {
              kind: "select",
              id: "q7a",
              options: [
                { id: "q7a-always", label: "always" },
                { id: "q7a-all", label: "all" },
                { id: "q7a-also", label: "also" },
              ],
              correctOptionId: "q7a-always",
            },
            { kind: "text", value: " busy on Monday." },
          ],
        },
        {
          id: "q8",
          parts: [
            { kind: "text", value: "They are " },
            {
              kind: "select",
              id: "q8a",
              options: [
                { id: "q8a-sometimes", label: "sometimes" },
                { id: "q8a-sometime", label: "sometime" },
                { id: "q8a-some", label: "some" },
              ],
              correctOptionId: "q8a-sometimes",
            },
            { kind: "text", value: " late." },
          ],
        },
        {
          id: "q9",
          parts: [
            { kind: "text", value: "He is " },
            {
              kind: "select",
              id: "q9a",
              options: [
                { id: "q9a-never", label: "never" },
                { id: "q9a-not", label: "not" },
                { id: "q9a-no", label: "no" },
              ],
              correctOptionId: "q9a-never",
            },
            { kind: "text", value: " tired after school." },
          ],
        },
        {
          id: "q10",
          parts: [
            { kind: "text", value: "Nam " },
            {
              kind: "select",
              id: "q10a",
              options: [
                { id: "q10a-always", label: "always" },
                { id: "q10a-usually", label: "usually" },
                { id: "q10a-sometimes", label: "sometimes" },
              ],
              correctOptionId: "q10a-always",
            },
            { kind: "text", value: " " },
            {
              kind: "select",
              id: "q10b",
              options: [
                { id: "q10b-studies", label: "studies" },
                { id: "q10b-study", label: "study" },
                { id: "q10b-studying", label: "studying" },
              ],
              correctOptionId: "q10b-studies",
            },
            { kind: "text", value: " hard." },
          ],
        },
      ],
    },
    {
      type: "reorder",
      title: "Order the dialogue.\nSắp xếp hội thoại.",
      instruction:
        "Put the lines in order. Nam and Lan talk after school about habits and frequency words (always, usually, sometimes, never).\nSắp xếp các câu — hai bạn nói chuyện sau giờ học về thói quen và trạng từ tần suất.",
      fixedFirst: true,
      lines: [
        { id: "r1", text: "Lan: Hi Nam! Do you study English every day?" },
        { id: "r2", text: "Nam: Yes, I always study for half an hour after school." },
        { id: "r3", text: "Lan: I usually get up at 6. What time do you get up?" },
        { id: "r4", text: "Nam: I usually get up at 6:30. I sometimes play badminton at weekends." },
        { id: "r5", text: "Lan: My sister never drinks coffee. She is usually happy in the morning." },
        { id: "r6", text: "Nam: I am never late for class. I always walk to school with my friends." },
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Nam's habits.\nThói quen của Nam.",
      instruction:
        "Read the passage and fill in a word (every day, usually, sometimes, often, habit, routine).\nĐọc đoạn văn và điền từ (every day, usually, sometimes, often, habit, routine).",
      passage:
        "Nam is a student in class 9A. He has a good study habit. Every day he studies English. He usually gets up at 6 a.m. School starts at 7 a.m. — that is his morning routine. She sometimes reads books after class. They often play football on Sunday. Present Simple describes habits and facts.",
      prompts: [
        {
          id: "rf1",
          label: "Nam studies English ___.",
          correctAnswers: ["every day"],
        },
        {
          id: "rf2",
          label: "He ___ gets up at 6.",
          correctAnswers: ["usually"],
        },
        {
          id: "rf3",
          label: "She ___ reads books.",
          correctAnswers: ["sometimes"],
        },
        {
          id: "rf4",
          label: "They ___ play football on Sunday.",
          correctAnswers: ["often"],
        },
        {
          id: "rf5",
          label: "Nam has a good study ___.",
          correctAnswers: ["habit"],
        },
        {
          id: "rf6",
          label: "That is his morning ___.",
          correctAnswers: ["routine"],
        },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read about Nam's habits and answer every question.\nĐọc thói quen của Nam rồi trả lời hết các câu.",
      passageTitle: "Nam's morning routine",
      passage:
        "Nam is a student in class 9A. He has a good study habit. Every day he studies English. He usually gets up at six o'clock. School starts at seven — that is his morning routine.\n\n" +
        "He sometimes reads books after class. He and his friends often play football on Sunday. Nam knows Present Simple is good for habits and facts.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "How often does Nam study English?",
          options: [
            { id: "rc1-a", label: "Sometimes" },
            { id: "rc1-b", label: "Every day" },
            { id: "rc1-c", label: "On Sunday only" },
            { id: "rc1-d", label: "Never" },
          ],
          correctOptionId: "rc1-b",
          explanation: "Every day he studies English.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "When does he usually get up?",
          options: [
            { id: "rc2-a", label: "At 5 a.m." },
            { id: "rc2-b", label: "At 6 a.m." },
            { id: "rc2-c", label: "At 7 a.m." },
            { id: "rc2-d", label: "At 10 p.m." },
          ],
          correctOptionId: "rc2-b",
          explanation: "He usually gets up at six o'clock.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "What time does school start?",
          options: [
            { id: "rc3-a", label: "At six" },
            { id: "rc3-b", label: "At seven" },
            { id: "rc3-c", label: "At five" },
            { id: "rc3-d", label: "At nine" },
          ],
          correctOptionId: "rc3-b",
          explanation: "School starts at seven.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "When do Nam and his friends often play football?",
          options: [
            { id: "rc4-a", label: "Every morning" },
            { id: "rc4-b", label: "On Sunday" },
            { id: "rc4-c", label: "At school start" },
            { id: "rc4-d", label: "Never" },
          ],
          correctOptionId: "rc4-b",
          explanation: "They often play football on Sunday.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What does Nam sometimes do after class? (short answer)",
          correctAnswers: ["He reads books.", "He reads books", "reads books"],
          alternatives: ["Read books"],
          explanation: "He sometimes reads books after class.",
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
          text: "I study English every day.",
          hint: "Tôi học tiếng Anh mỗi ngày.",
        },
        {
          id: "dic-2",
          text: "Nam is a student.",
          hint: "Nam là học sinh (sự thật).",
        },
        {
          id: "dic-3",
          text: "School starts at 7 a.m.",
          hint: "Trường bắt đầu lúc 7 giờ sáng.",
        },
        {
          id: "dic-4",
          text: "I usually get up at 6.",
          hint: "Tôi thường dậy lúc 6 giờ.",
        },
        {
          id: "dic-5",
          text: "She sometimes reads books.",
          hint: "Cô ấy đôi khi đọc sách.",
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
      title: "Write about habits.\nViết về thói quen.",
      instruction: "Write 4 sentences about your and your family's habits. Use every day, usually, sometimes, often.\nViết 4 câu về thói quen của bạn và gia đình. Dùng every day, usually, sometimes, often.",
      promptHints: [
        "I study English every day.",
        "I usually get up at 6.",
        "My mother sometimes cooks.",
        "We often play football."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "I study English every day.\nI usually get up at 6 a.m.\nMy sister sometimes reads books.\nWe play football on Sunday.",
    },
  ],
};
