import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay13: PracticeLesson = {
  meta: { ...createPracticeMeta(13, "A Busy Afternoon — mô tả tranh", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(13, ""),
    vocabulary: [
      { en: "cook dinner", vi: "nấu bữa tối" },
      { en: "do homework", vi: "làm bài tập" },
      { en: "read a newspaper", vi: "đọc báo" },
      { en: "watch cartoons", vi: "xem hoạt hình" },
      { en: "draw a picture", vi: "vẽ tranh" },
      { en: "water the plants", vi: "tưới cây" },
      { en: "cartoon", vi: "hoạt hình" },
    ],
    grammarNotes: [
      "The mother is cooking dinner.",
      "The father is reading a newspaper.",
      "What is Tom doing?",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match activities with Vietnamese.\nNối hoạt động với tiếng Việt.",
      words: [
        { id: "w-cook", label: "cook dinner" },
        { id: "w-hw", label: "do homework" },
        { id: "w-paper", label: "read a newspaper" },
        { id: "w-cartoon", label: "watch cartoons" },
      ],
      pairs: [
        { id: "p-cook", imageAlt: "nấu bữa tối", label: "nấu bữa tối", correctWordId: "w-cook" },
        { id: "p-hw", imageAlt: "làm bài", label: "làm bài tập", correctWordId: "w-hw" },
        { id: "p-paper", imageAlt: "đọc báo", label: "đọc báo", correctWordId: "w-paper" },
        { id: "p-cartoon", imageAlt: "xem hoạt hình", label: "xem hoạt hình", correctWordId: "w-cartoon" },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match more activities.\nNối thêm hoạt động.",
      words: [
        { id: "w-draw", label: "draw a picture" },
        { id: "w-clean", label: "clean the room" },
        { id: "w-water", label: "water the plants" },
      ],
      pairs: [
        { id: "p-draw", imageAlt: "vẽ tranh", label: "vẽ tranh", correctWordId: "w-draw" },
        { id: "p-clean", imageAlt: "dọn phòng", label: "dọn phòng", correctWordId: "w-clean" },
        { id: "p-water", imageAlt: "tưới cây", label: "tưới cây", correctWordId: "w-water" },
      ],
    },
    {
      type: "sentence-drag",
      title: "Describe the picture.\nMô tả tranh.",
      instruction:
        "Drag is/are + V-ing phrases (The mother is…).\nKéo cụm is/are + V-ing.",
      wordBank: [
        { id: "ph-cook", label: "is cooking dinner" },
        { id: "ph-read", label: "is reading a newspaper" },
        { id: "ph-hw", label: "is doing his homework" },
        { id: "ph-tv", label: "is watching cartoons" },
        { id: "ph-sleep", label: "is sleeping" },
        { id: "ph-draw", label: "is drawing a picture" },
      ],
      sentences: [
        {
          id: "fam1",
          parts: [
            { kind: "text", value: "The mother " },
            { kind: "blank", id: "f1", correctWordId: "ph-cook", width: "lg" },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "fam2",
          parts: [
            { kind: "text", value: "The father " },
            { kind: "blank", id: "f2", correctWordId: "ph-read", width: "lg" },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "fam3",
          parts: [
            { kind: "text", value: "Tom " },
            { kind: "blank", id: "f3", correctWordId: "ph-hw", width: "lg" },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "fam4",
          parts: [
            { kind: "text", value: "His sister " },
            { kind: "blank", id: "f4", correctWordId: "ph-tv", width: "lg" },
            { kind: "text", value: " on TV." },
          ],
        },
        {
          id: "fam5",
          parts: [
            { kind: "text", value: "Their dog " },
            { kind: "blank", id: "f5", correctWordId: "ph-sleep", width: "lg" },
            { kind: "text", value: " under the table." },
          ],
        },
        {
          id: "fam6",
          parts: [
            { kind: "text", value: "The girl " },
            { kind: "blank", id: "f6", correctWordId: "ph-draw", width: "lg" },
            { kind: "text", value: "." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "What are they doing?\nHọ đang làm gì?",
      instruction: "Choose the correct -ing phrase.\nChọn cụm -ing đúng.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "His mother " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1-ok", label: "is cooking dinner" },
                { id: "q1-bad", label: "cooks dinner now" },
                { id: "q1-bad2", label: "is cook dinner" },
              ],
              correctOptionId: "q1-ok",
            },
            { kind: "text", value: " in the kitchen." },
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "Tom " },
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2-ok", label: "is doing his homework" },
                { id: "q2-bad", label: "does homework now" },
                { id: "q2-bad2", label: "is do his homework" },
              ],
              correctOptionId: "q2-ok",
            },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "His father " },
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3-ok", label: "is reading a newspaper" },
                { id: "q3-bad", label: "reads a newspaper now" },
                { id: "q3-bad2", label: "is read a newspaper" },
              ],
              correctOptionId: "q3-ok",
            },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "The dog " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4-ok", label: "is sleeping" },
                { id: "q4-bad", label: "sleeps now" },
                { id: "q4-bad2", label: "is sleep" },
              ],
              correctOptionId: "q4-ok",
            },
            { kind: "text", value: " under the table." },
          ],
        },
        { id: "q5", parts: [{ kind: "text", value: "His sister " }, { kind: "select", id: "q5a", correctOptionId: "q5-ok", options: [{ id: "q5-ok", label: "is watching cartoons" }, { id: "q5-bad", label: "watches cartoons now" }, { id: "q5-bad2", label: "is watch cartoons" }] }, { kind: "text", value: " on TV." }] },
        { id: "q6", parts: [{ kind: "text", value: "The children " }, { kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "are playing in the garden" }, { id: "q6-bad", label: "play in the garden now" }, { id: "q6-bad2", label: "is playing in the garden" }] }, { kind: "text", value: "." }] },
        { id: "q7", parts: [{ kind: "text", value: "The boy " }, { kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "is playing with a toy" }, { id: "q7-bad", label: "plays with a toy now" }, { id: "q7-bad2", label: "are playing with a toy" }] }, { kind: "text", value: "." }] },
        { id: "q8", parts: [{ kind: "text", value: "The girl " }, { kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "is drawing a picture" }, { id: "q8-bad", label: "draws a picture now" }, { id: "q8-bad2", label: "is draw a picture" }] }, { kind: "text", value: "." }] },
        { id: "q9", parts: [{ kind: "text", value: "It " }, { kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "is raining" }, { id: "q9-bad", label: "rains now" }, { id: "q9-bad2", label: "is rain" }] }, { kind: "text", value: " outside." }] },
        { id: "q10", parts: [{ kind: "text", value: "We " }, { kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "are learning English" }, { id: "q10-bad", label: "learn English now" }, { id: "q10-bad2", label: "is learning English" }] }, { kind: "text", value: " at the moment." }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the story.\nSắp xếp câu chuyện.",
      instruction: "Put A Busy Afternoon facts in order.\nSắp xếp theo đoạn «A Busy Afternoon».",
      fixedFirst: true,
      lines: [
        { id: "t1", text: "It is 4 p.m. now." },
        { id: "t2", text: "Tom is at home with his family." },
        { id: "t3", text: "His mother is cooking dinner in the kitchen." },
        { id: "t4", text: "His father is reading a newspaper in the living room." },
        { id: "t5", text: "Tom is doing his homework in his bedroom." },
        { id: "t6", text: "His sister is watching cartoons on TV." },
        { id: "t7", text: "Their dog is sleeping under the table." },
        { id: "t8", text: "Today Tom is staying home because it is raining." },
      ],
      correctOrder: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8"],
    },
    {
      type: "reading-fill",
      title: "A Busy Afternoon.\nMột buổi chiều bận.",
      instruction: "Fill in from the passage.\nĐiền theo đoạn đọc Lesson.",
      passage:
        "It is 4 p.m. Tom is at home. Mother is cooking. Father is reading a newspaper. Tom is doing homework. Sister is watching cartoons. Dog is sleeping under the table. Tom usually plays football but today it is raining.",
      prompts: [
        { id: "af1", label: "What time is it? ___", correctAnswers: ["4 p.m.", "4pm", "4 p.m"] },
        { id: "af2", label: "Tom is ___ his homework.", correctAnswers: ["doing"] },
        { id: "af3", label: "His mother is ___ dinner.", correctAnswers: ["cooking"] },
        { id: "af4", label: "The dog is ___ under the table.", correctAnswers: ["sleeping"] },
        { id: "af5", label: "Today it is ___.", correctAnswers: ["raining", "rain"] },
        { id: "af6", label: "His sister is watching ___ on TV.", correctAnswers: ["cartoons", "cartoon"] },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Read A Busy Afternoon and answer.\nĐọc đoạn «A Busy Afternoon» và trả lời.",
      passageTitle: "A Busy Afternoon",
      passage:
        "It is 4 p.m. now. Tom is at home with his family. His mother is cooking dinner in the kitchen. His father is reading a newspaper in the living room. Tom is doing his homework in his bedroom. His younger sister is watching cartoons on TV. Their dog is sleeping under the table.\n\n" +
        "Tom usually plays football after school, but today he is staying at home because it is raining.",
      questions: [
        {
          id: "ba1",
          kind: "choice",
          prompt: "What time is it?",
          options: [
            { id: "ba1-a", label: "3 p.m." },
            { id: "ba1-b", label: "4 p.m." },
            { id: "ba1-c", label: "5 p.m." },
            { id: "ba1-d", label: "6 p.m." },
          ],
          correctOptionId: "ba1-b",
          explanation: "It is 4 p.m. now.",
        },
        {
          id: "ba2",
          kind: "choice",
          prompt: "Where is Tom?",
          options: [
            { id: "ba2-a", label: "At school." },
            { id: "ba2-b", label: "At home." },
            { id: "ba2-c", label: "At the park." },
            { id: "ba2-d", label: "In the kitchen only." },
          ],
          correctOptionId: "ba2-b",
          explanation: "Tom is at home with his family.",
        },
        {
          id: "ba3",
          kind: "choice",
          prompt: "What is his mother doing?",
          options: [
            { id: "ba3-a", label: "Reading a newspaper." },
            { id: "ba3-b", label: "Cooking dinner." },
            { id: "ba3-c", label: "Watching cartoons." },
            { id: "ba3-d", label: "Playing football." },
          ],
          correctOptionId: "ba3-b",
          explanation: "His mother is cooking dinner in the kitchen.",
        },
        {
          id: "ba4",
          kind: "choice",
          prompt: "Is his sister watching cartoons?",
          options: [
            { id: "ba4-a", label: "Yes, she is." },
            { id: "ba4-b", label: "No, she isn't." },
            { id: "ba4-c", label: "Yes, she does." },
            { id: "ba4-d", label: "No, she doesn't." },
          ],
          correctOptionId: "ba4-a",
          explanation: "His younger sister is watching cartoons on TV.",
        },
        {
          id: "ba5",
          kind: "text",
          prompt: "Why is Tom staying at home today? (short answer)",
          correctAnswers: ["Because it is raining.", "It is raining.", "because it is raining"],
          explanation: "Today he is staying at home because it is raining.",
        },
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction:
        "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "dic-1", text: "The mother is cooking dinner.", hint: "Mẹ đang nấu bữa tối." },
        { id: "dic-2", text: "The father is reading a newspaper.", hint: "Bố đang đọc báo." },
        { id: "dic-3", text: "Tom is doing his homework.", hint: "Tom đang làm bài." },
        { id: "dic-4", text: "His sister is watching cartoons on TV.", hint: "Em gái đang xem hoạt hình." },
        { id: "dic-5", text: "Their dog is sleeping under the table.", hint: "Chó đang ngủ dưới bàn." },
        { id: "dic-6", text: "It is 4 p.m. now.", hint: "Bây giờ là 4 giờ chiều." },
      ],
    },
    {
      type: "self-writing",
      title: "Your home at 4 p.m.\nNhà em lúc 4 giờ chiều.",
      instruction:
        "Write at least 4 sentences describing your family (The mother is… / I am…).\nViết ≥4 câu mô tả như bài B trên Lesson.",
      promptHints: [
        "The mother is cooking.",
        "I am doing my homework.",
        "My father is watching TV.",
        "The dog is sleeping.",
      ],
      sampleTitle: "Bài gợi ý",
      sample:
        "At 4 p.m. I am studying English.\nMy mother is cooking a snack.\nMy father is reading the news.\nMy little brother is playing with toys.\nOur cat is sleeping on the chair.",
    },
  ],
};