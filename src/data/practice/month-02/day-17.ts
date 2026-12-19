import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay17: PracticeLesson = {
  meta: { ...createPracticeMeta(17, "Quá khứ đơn — Động từ bất quy tắc thông dụng", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(17, ""),
    vocabulary: [
      { en: "went", vi: "đã đi" },
      { en: "ate", vi: "đã ăn" },
      { en: "saw", vi: "đã thấy" },
      { en: "bought", vi: "đã mua" },
      { en: "wrote", vi: "đã viết" }
    ],
    grammarNotes: [
      "Bất quy tắc không thêm -ed.",
      "go→went, eat→ate, see→saw, buy→bought, write→wrote."
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match irregular past verbs.\nNối động từ bất quy tắc.",
      words: [
        { id: "w-went", label: "went" },
        { id: "w-ate", label: "ate" },
        { id: "w-saw", label: "saw" },
        { id: "w-bought", label: "bought" }
      ],
      pairs: [
        { id: "p-went", imageAlt: "đã đi", label: "đã đi", correctWordId: "w-went" },
        { id: "p-ate", imageAlt: "đã ăn", label: "đã ăn", correctWordId: "w-ate" },
        { id: "p-saw", imageAlt: "đã thấy", label: "đã thấy", correctWordId: "w-saw" },
        { id: "p-bought", imageAlt: "đã mua", label: "đã mua", correctWordId: "w-bought" }
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match more V2 forms.\nNối thêm dạng V2.",
      words: [
        { id: "w-wrote", label: "wrote" },
        { id: "w-came", label: "came" },
        { id: "w-had", label: "had" }
      ],
      pairs: [
        { id: "p-wrote", imageAlt: "đã viết", label: "đã viết", correctWordId: "w-wrote" },
        { id: "p-came", imageAlt: "đã đến", label: "đã đến", correctWordId: "w-came" },
        { id: "p-had", imageAlt: "đã có/ăn", label: "đã có / đã ăn", correctWordId: "w-had" }
      ],
    },
    {
      type: "sentence-drag",
      title: "Irregular verbs in sentences.\nBất quy tắc trong câu.",
      instruction: "Drag the V2 form.\nKéo dạng quá khứ.",
      wordBank: [
        { id: "v-went", label: "went" },
        { id: "v-ate", label: "ate" },
        { id: "v-saw", label: "saw" },
        { id: "v-bought", label: "bought" },
        { id: "v-wrote", label: "wrote" },
        { id: "v-came", label: "came" }
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "b1", correctWordId: "v-went", width: "md" },
            { kind: "text", value: " to school yesterday." }
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "b2", correctWordId: "v-ate", width: "md" },
            { kind: "text", value: " noodles." }
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "We " },
            { kind: "blank", id: "b3", correctWordId: "v-saw", width: "md" },
            { kind: "text", value: " a film last night." }
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "b4", correctWordId: "v-bought", width: "md" },
            { kind: "text", value: " a new book." }
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "Nam " },
            { kind: "blank", id: "b5", correctWordId: "v-wrote", width: "md" },
            { kind: "text", value: " a letter." }
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "My parents " },
            { kind: "blank", id: "b6", correctWordId: "v-came", width: "md" },
            { kind: "text", value: " home late." }
          ],
        }
      ],
    },
    {
      type: "dropdown",
      title: "Choose V2.\nChọn dạng quá khứ.",
      instruction: "Pick the irregular past form.\nChọn V2 đúng.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "select", id: "q1a", correctOptionId: "ok", options: [{ id: "ok", label: "went" }, { id: "no", label: "goed" }, { id: "no2", label: "go" }] },
            { kind: "text", value: " home." }
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "She " },
            { kind: "select", id: "q2a", correctOptionId: "ok", options: [{ id: "ok", label: "ate" }, { id: "no", label: "eated" }, { id: "no2", label: "eat" }] },
            { kind: "text", value: " breakfast." }
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "We " },
            { kind: "select", id: "q3a", correctOptionId: "ok", options: [{ id: "ok", label: "saw" }, { id: "no", label: "seed" }, { id: "no2", label: "see" }] },
            { kind: "text", value: " a bird." }
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "They " },
            { kind: "select", id: "q4a", correctOptionId: "ok", options: [{ id: "ok", label: "bought" }, { id: "no", label: "buyed" }, { id: "no2", label: "buy" }] },
            { kind: "text", value: " fruit." }
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "He " },
            { kind: "select", id: "q5a", correctOptionId: "ok", options: [{ id: "ok", label: "wrote" }, { id: "no", label: "writed" }, { id: "no2", label: "write" }] },
            { kind: "text", value: " a note." }
          ],
        },
        {
          id: "q6",
          parts: [
            { kind: "text", value: "Lan " },
            { kind: "select", id: "q6a", correctOptionId: "ok", options: [{ id: "ok", label: "had" }, { id: "no", label: "haved" }, { id: "no2", label: "have" }] },
            { kind: "text", value: " a test." }
          ],
        }
      ],
    },
    {
      type: "reorder",
      title: "Order the story.\nSắp xếp câu chuyện.",
      instruction: "Put Nam's day in order.\nSắp xếp một ngày của Nam.",
      fixedFirst: false,
      lines: [
        { id: "r1", text: "I got up at 6." },
        { id: "r2", text: "I ate breakfast." },
        { id: "r3", text: "I went to school." },
        { id: "r4", text: "I saw my friends." },
        { id: "r5", text: "I came home at 5." },
        { id: "r6", text: "I wrote my homework." }
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Write V2.\nViết V2.",
      instruction: "Type the irregular past form.\nGõ dạng quá khứ bất quy tắc.",
      passage: "Irregular verbs: go, have, see, buy, eat, write.",
      prompts: [
        { id: "f1", label: "go →", correctAnswers: ["went"] },
        { id: "f2", label: "have →", correctAnswers: ["had"] },
        { id: "f3", label: "see →", correctAnswers: ["saw"] },
        { id: "f4", label: "buy →", correctAnswers: ["bought"] },
        { id: "f5", label: "eat →", correctAnswers: ["ate"] },
        { id: "f6", label: "write →", correctAnswers: ["wrote"] }
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Find irregular past verbs.\nTìm động từ bất quy tắc.",
      passageTitle: "A day last week",
      passage: "Last Monday Nam went to school by bike. He ate bread for breakfast. After school he saw his friend Tom. They bought some drinks. In the evening Nam wrote a short email. He came home at 6.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "How did Nam go to school?",
          options: [
            { id: "a", label: "By bus." },
            { id: "b", label: "By bike." },
            { id: "c", label: "On foot." },
            { id: "d", label: "By car." }
          ],
          correctOptionId: "b",
          explanation: "He went to school by bike.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "What did he eat?",
          options: [
            { id: "a", label: "Noodles." },
            { id: "b", label: "Rice." },
            { id: "c", label: "Bread." },
            { id: "d", label: "Fruit." }
          ],
          correctOptionId: "c",
          explanation: "He ate bread.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "Who did he see?",
          options: [
            { id: "a", label: "His teacher." },
            { id: "b", label: "Tom." },
            { id: "c", label: "His aunt." },
            { id: "d", label: "Lan." }
          ],
          correctOptionId: "b",
          explanation: "He saw his friend Tom.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What did they buy?",
          options: [
            { id: "a", label: "Books." },
            { id: "b", label: "Drinks." },
            { id: "c", label: "Tickets." },
            { id: "d", label: "Food." }
          ],
          correctOptionId: "b",
          explanation: "They bought some drinks.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What did Nam write?",
          correctAnswers: ["A short email.", "He wrote a short email."],
          explanation: "Nam wrote a short email.",
        }
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction: "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "d1", text: "I went to school yesterday.", hint: "Tôi đã đi học hôm qua." },
        { id: "d2", text: "She ate noodles for breakfast.", hint: "Cô ấy đã ăn mì lúc sáng." },
        { id: "d3", text: "We saw a film last night.", hint: "Chúng tôi đã xem phim tối qua." },
        { id: "d4", text: "He bought a new book.", hint: "Anh ấy đã mua một quyển sách mới." },
        { id: "d5", text: "My parents came home late.", hint: "Bố mẹ tôi về nhà muộn." },
        { id: "d6", text: "Nam wrote a letter two days ago.", hint: "Nam đã viết thư hai ngày trước." }
      ],
    },
    {
      type: "self-writing",
      title: "Irregular past verbs.\nĐộng từ bất quy tắc.",
      instruction: "Write 6 past sentences. Use at least 4 irregular verbs.\nViết 6 câu quá khứ.",
      promptHints: [
        "I went to school.",
        "I ate breakfast.",
        "I saw my friends."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "Yesterday I went to school.\nI ate breakfast at 6.\nI saw my friends.\nI bought a notebook.\nI wrote my homework.\nI came home at 5.",
    }
  ],
};
