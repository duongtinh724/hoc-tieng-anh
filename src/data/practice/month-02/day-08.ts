import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay08: PracticeLesson = {
  meta: {
    ...createPracticeMeta(8, "Hiện tại tiếp diễn — am/is/are + V-ing", 2),
    totalScreens: 9,
  },
  hints: {
    rules: getRulesForDay(8, ""),
    vocabulary: [
      { en: "study", vi: "học" },
      { en: "eat", vi: "ăn" },
      { en: "drink", vi: "uống" },
      { en: "listen", vi: "nghe" },
      { en: "sleep", vi: "ngủ" },
      { en: "watch", vi: "xem" },
      { en: "play", vi: "chơi" },
    ],
    grammarNotes: [
      "Thì hiện tại tiếp diễn (Present Continuous): S + am/is/are + V-ing.",
      "I → am · he/she/it → is · you/we/they → are.",
      "I am doing my homework. · She is reading a book.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-study", label: "study" },
        { id: "w-eat", label: "eat" },
        { id: "w-watch", label: "watch" },
        { id: "w-play", label: "play" },
      ],
      pairs: [
        { id: "p-study", imageAlt: "học", label: "học", correctWordId: "w-study" },
        { id: "p-eat", imageAlt: "ăn", label: "ăn", correctWordId: "w-eat" },
        { id: "p-watch", imageAlt: "xem", label: "xem", correctWordId: "w-watch" },
        { id: "p-play", imageAlt: "chơi", label: "chơi", correctWordId: "w-play" },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match the English word with its meaning.\nNối từ tiếng Anh với nghĩa tiếng Việt.",
      words: [
        { id: "w-drink", label: "drink" },
        { id: "w-listen", label: "listen" },
        { id: "w-sleep", label: "sleep" },
      ],
      pairs: [
        { id: "p-drink", imageAlt: "uống", label: "uống", correctWordId: "w-drink" },
        { id: "p-listen", imageAlt: "nghe", label: "nghe", correctWordId: "w-listen" },
        { id: "p-sleep", imageAlt: "ngủ", label: "ngủ", correctWordId: "w-sleep" },
      ],
    },
    {
      type: "sentence-drag",
      title: "V-ing in the sentence.\nV-ing trong câu.",
      instruction:
        "Drag the -ing verb into the blank.\nKéo động từ -ing vào chỗ trống (am/is/are + V-ing).",
      wordBank: [
        { id: "v-reading", label: "reading" },
        { id: "v-cooking", label: "cooking" },
        { id: "v-playing", label: "playing" },
        { id: "v-writing", label: "writing" },
        { id: "v-learning", label: "learning" },
        { id: "v-watching", label: "watching" },
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "I am " },
            { kind: "blank", id: "b1", correctWordId: "v-reading", width: "md" },
            { kind: "text", value: " a book." },
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "My mother is " },
            { kind: "blank", id: "b2", correctWordId: "v-cooking", width: "md" },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "The boys are " },
            { kind: "blank", id: "b3", correctWordId: "v-playing", width: "md" },
            { kind: "text", value: " football." },
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "My teacher is " },
            { kind: "blank", id: "b4", correctWordId: "v-writing", width: "md" },
            { kind: "text", value: " on the board." },
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "We are " },
            { kind: "blank", id: "b5", correctWordId: "v-learning", width: "md" },
            { kind: "text", value: " English." },
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "She is " },
            { kind: "blank", id: "b6", correctWordId: "v-watching", width: "md" },
            { kind: "text", value: " TV." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose am, is, or are.\nChọn am, is hoặc are.",
      instruction:
        "Choose am, is, or are for Present Continuous (thì hiện tại tiếp diễn).\nChọn am, is hoặc are.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "I " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1-am", label: "am" },
                { id: "q1-is", label: "is" },
                { id: "q1-are", label: "are" },
              ],
              correctOptionId: "q1-am",
            },
            { kind: "text", value: " reading a book." },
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
                { id: "q2-am", label: "am" },
                { id: "q2-is", label: "is" },
                { id: "q2-are", label: "are" },
              ],
              correctOptionId: "q2-is",
            },
            { kind: "text", value: " watching TV." },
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
                { id: "q3-am", label: "am" },
                { id: "q3-is", label: "is" },
                { id: "q3-are", label: "are" },
              ],
              correctOptionId: "q3-are",
            },
            { kind: "text", value: " playing badminton." },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "My father " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4-am", label: "am" },
                { id: "q4-is", label: "is" },
                { id: "q4-are", label: "are" },
              ],
              correctOptionId: "q4-is",
            },
            { kind: "text", value: " working." },
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "We " },
            {
              kind: "select",
              id: "q5a",
              options: [
                { id: "q5-am", label: "am" },
                { id: "q5-is", label: "is" },
                { id: "q5-are", label: "are" },
              ],
              correctOptionId: "q5-are",
            },
            { kind: "text", value: " learning English." },
          ],
        },
        {
          id: "q6",
          parts: [
            { kind: "text", value: "The dog " },
            {
              kind: "select",
              id: "q6a",
              options: [
                { id: "q6-am", label: "am" },
                { id: "q6-is", label: "is" },
                { id: "q6-are", label: "are" },
              ],
              correctOptionId: "q6-is",
            },
            { kind: "text", value: " sleeping." },
          ],
        },
        {
          id: "q7",
          parts: [
            { kind: "text", value: "You " },
            {
              kind: "select",
              id: "q7a",
              options: [
                { id: "q7-am", label: "am" },
                { id: "q7-is", label: "is" },
                { id: "q7-are", label: "are" },
              ],
              correctOptionId: "q7-are",
            },
            { kind: "text", value: " listening to music." },
          ],
        },
        {
          id: "q8",
          parts: [
            { kind: "text", value: "Nam and Lan " },
            {
              kind: "select",
              id: "q8a",
              options: [
                { id: "q8-am", label: "am" },
                { id: "q8-is", label: "is" },
                { id: "q8-are", label: "are" },
              ],
              correctOptionId: "q8-are",
            },
            { kind: "text", value: " doing homework." },
          ],
        },
        {
          id: "q9",
          parts: [
            { kind: "text", value: "My friends " },
            {
              kind: "select",
              id: "q9a",
              options: [
                { id: "q9-am", label: "am" },
                { id: "q9-is", label: "is" },
                { id: "q9-are", label: "are" },
              ],
              correctOptionId: "q9-are",
            },
            { kind: "text", value: " swimming." },
          ],
        },
        {
          id: "q10",
          parts: [
            { kind: "text", value: "It " },
            {
              kind: "select",
              id: "q10a",
              options: [
                { id: "q10-am", label: "am" },
                { id: "q10-is", label: "is" },
                { id: "q10-are", label: "are" },
              ],
              correctOptionId: "q10-is",
            },
            { kind: "text", value: " raining outside." },
          ],
        },
      ],
    },
    {
      type: "reorder",
      title: "Order the sentences.\nSắp xếp câu.",
      instruction:
        "Put the Present Continuous sentences in a logical order — a family at home.\nSắp xếp các câu hiện tại tiếp diễn (cả nhà đang ở nhà).",
      fixedFirst: false,
      lines: [
        { id: "r1", text: "I am doing my homework." },
        { id: "r2", text: "My mother is cooking." },
        { id: "r3", text: "The boys are playing football." },
        { id: "r4", text: "We are learning English." },
        { id: "r5", text: "She is reading a book." },
        { id: "r6", text: "My teacher is writing on the board." },
      ],
      correctOrder: ["r1", "r2", "r3", "r5", "r4", "r6"],
    },
    {
      type: "reading-fill",
      title: "Family at home now.\nCả nhà ở nhà bây giờ.",
      instruction:
        "Read and fill in am, is, are or an -ing verb.\nĐọc và điền am, is, are hoặc động từ -ing.",
      passage:
        "Right now at Nam's house: I am doing my homework. My mother is cooking. My father is working on his laptop. My sister is listening to music. The boys next door are playing football. We are learning English together.",
      prompts: [
        { id: "rf1", label: "I ___ doing my homework.", correctAnswers: ["am"] },
        { id: "rf2", label: "My mother is ___.", correctAnswers: ["cooking"] },
        { id: "rf3", label: "My sister ___ listening to music.", correctAnswers: ["is"] },
        { id: "rf4", label: "The boys ___ playing football.", correctAnswers: ["are"] },
        { id: "rf5", label: "We ___ learning English.", correctAnswers: ["are"] },
        { id: "rf6", label: "My father ___ working.", correctAnswers: ["is"] },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read about what people are doing now. Notice am / is / are + V-ing.\nĐọc việc đang xảy ra. Chú ý am/is/are + V-ing.",
      passageTitle: "After school today",
      passage:
        "It is four o'clock after school. Lan is at home. She is doing her homework in her bedroom. Her mother is cooking in the kitchen. Her father is watching the news on TV.\n\n" +
        "Lan's brother is playing football in the garden. Their dog is sleeping under the table. Lan and her mother are not watching TV — they are busy now.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What is Lan doing?",
          options: [
            { id: "rc1-a", label: "Cooking in the kitchen." },
            { id: "rc1-b", label: "Doing her homework." },
            { id: "rc1-c", label: "Playing football." },
            { id: "rc1-d", label: "Watching the news." },
          ],
          correctOptionId: "rc1-b",
          explanation: "She is doing her homework in her bedroom.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "What is her mother doing?",
          options: [
            { id: "rc2-a", label: "Sleeping." },
            { id: "rc2-b", label: "Cooking." },
            { id: "rc2-c", label: "Studying English." },
            { id: "rc2-d", label: "Playing games." },
          ],
          correctOptionId: "rc2-b",
          explanation: "Her mother is cooking in the kitchen.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "Where is the dog?",
          options: [
            { id: "rc3-a", label: "In the garden." },
            { id: "rc3-b", label: "Under the table." },
            { id: "rc3-c", label: "On TV." },
            { id: "rc3-d", label: "At school." },
          ],
          correctOptionId: "rc3-b",
          explanation: "Their dog is sleeping under the table.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What is Lan's brother doing?",
          options: [
            { id: "rc4-a", label: "Playing football." },
            { id: "rc4-b", label: "Reading a book." },
            { id: "rc4-c", label: "Writing on the board." },
            { id: "rc4-d", label: "Working." },
          ],
          correctOptionId: "rc4-a",
          explanation: "Her brother is playing football in the garden.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What is her father watching? (short answer)",
          correctAnswers: ["The news.", "the news", "He is watching the news."],
          alternatives: ["News"],
          explanation: "Her father is watching the news on TV.",
        },
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction:
        "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "dic-1", text: "I am doing my homework.", hint: "Tôi đang làm bài tập." },
        { id: "dic-2", text: "My mother is cooking.", hint: "Mẹ tôi đang nấu ăn." },
        { id: "dic-3", text: "The boys are playing football.", hint: "Các cậu bé đang đá bóng." },
        { id: "dic-4", text: "We are learning English.", hint: "Chúng tôi đang học tiếng Anh." },
        { id: "dic-5", text: "She is reading a book.", hint: "Cô ấy đang đọc sách." },
        { id: "dic-6", text: "My teacher is writing on the board.", hint: "Giáo viên đang viết lên bảng." },
      ],
    },
    {
      type: "self-writing",
      title: "What is happening now?\nĐang làm gì bây giờ?",
      instruction:
        "Write 5 sentences about what people around you are doing now. Use am / is / are + V-ing.\nViết 5 câu thì hiện tại tiếp diễn về hoạt động quanh em.",
      promptHints: [
        "My brother is watching TV.",
        "I am studying English.",
        "My mother is cooking dinner.",
      ],
      sampleTitle: "Bài gợi ý",
      sample:
        "I am studying English now.\nMy mother is cooking dinner.\nMy father is reading the news.\nMy sister is listening to music.\nThe dog is sleeping on the floor.",
    },
  ],
};