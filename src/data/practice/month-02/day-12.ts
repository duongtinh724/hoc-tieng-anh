import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay12: PracticeLesson = {
  meta: { ...createPracticeMeta(12, "Hiện tại đơn vs hiện tại tiếp diễn", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(12, ""),
    vocabulary: [
      { en: "every day", vi: "mỗi ngày" },
      { en: "usually", vi: "thường" },
      { en: "often", vi: "thường xuyên" },
      { en: "on Sundays", vi: "vào Chủ nhật" },
      { en: "now", vi: "bây giờ" },
      { en: "at the moment", vi: "lúc này" },
    ],
    grammarNotes: [
      "PS: every day, usually → V / V-s.",
      "PC (hiện tại tiếp diễn): now, Look! → am/is/are + V-ing.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match habit words with Vietnamese.\nNối từ thói quen.",
      words: [
        { id: "w-every", label: "every day" },
        { id: "w-usually", label: "usually" },
        { id: "w-often", label: "often" },
        { id: "w-sundays", label: "on Sundays" },
      ],
      pairs: [
        { id: "p-every", imageAlt: "mỗi ngày", label: "mỗi ngày", correctWordId: "w-every" },
        { id: "p-usually", imageAlt: "thường", label: "thường", correctWordId: "w-usually" },
        { id: "p-often", imageAlt: "thường xuyên", label: "thường xuyên", correctWordId: "w-often" },
        { id: "p-sundays", imageAlt: "Chủ nhật", label: "vào Chủ nhật", correctWordId: "w-sundays" },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match 'now' signals.\nNối dấu hiệu bây giờ.",
      words: [
        { id: "w-now", label: "now" },
        { id: "w-moment", label: "at the moment" },
        { id: "w-habit", label: "habit" },
      ],
      pairs: [
        { id: "p-now", imageAlt: "bây giờ", label: "bây giờ", correctWordId: "w-now" },
        { id: "p-moment", imageAlt: "lúc này", label: "vào lúc này", correctWordId: "w-moment" },
        { id: "p-habit", imageAlt: "thói quen", label: "thói quen", correctWordId: "w-habit" },
      ],
    },
    {
      type: "sentence-drag",
      title: "PS or PC verb.\nĐộng tủ PS hay PC.",
      instruction: "Drag the correct verb form.\nKéo dạng động tủ đúng.",
      wordBank: [
        { id: "v-goes", label: "goes" },
        { id: "v-going", label: "is going" },
        { id: "v-studies", label: "studies" },
        { id: "v-studying", label: "is studying" },
        { id: "v-play", label: "play" },
        { id: "v-playing", label: "are playing" },
      ],
      sentences: [
        {
          id: "x1",
          hint: "every day → PS",
          parts: [
            { kind: "text", value: "She usually " },
            { kind: "blank", id: "xb0", correctWordId: "v-goes", width: "md" },
            { kind: "text", value: " to school by bike." },
          ],
        },
        {
          id: "x2",
          hint: "now → PC",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "xb1", correctWordId: "v-going", width: "lg" },
            { kind: "text", value: " to school now." },
          ],
        },
        {
          id: "x3",
          hint: "every day",
          parts: [
            { kind: "text", value: "Nam " },
            { kind: "blank", id: "xb2", correctWordId: "v-studies", width: "md" },
            { kind: "text", value: " English every day." },
          ],
        },
        {
          id: "x4",
          hint: "at the moment",
          parts: [
            { kind: "text", value: "Nam " },
            { kind: "blank", id: "xb3", correctWordId: "v-studying", width: "lg" },
            { kind: "text", value: " English at the moment." },
          ],
        },
        {
          id: "x5",
          hint: "on Sundays → PS",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "xb4", correctWordId: "v-play", width: "md" },
            { kind: "text", value: " badminton on Sundays." },
          ],
        },
        {
          id: "x6",
          hint: "Look! → PC",
          parts: [
            { kind: "text", value: "Look! The boys " },
            { kind: "blank", id: "xb5", correctWordId: "v-playing", width: "lg" },
            { kind: "text", value: " football." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose the verb form.\nChọn dạng động từ.",
      instruction: "Present Simple or Continuous?\nHiện tại đơn hay tiếp diễn?",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "She usually " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1-goes", label: "goes" },
                { id: "q1-going", label: "is going" },
                { id: "q1-go", label: "go" },
              ],
              correctOptionId: "q1-goes",
            },
            { kind: "text", value: " to school by bike." },
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "Look! The boys " },
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2-play", label: "play" },
                { id: "q2-playing", label: "are playing" },
                { id: "q2-plays", label: "plays" },
              ],
              correctOptionId: "q2-playing",
            },
            { kind: "text", value: " football." },
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "My father " },
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3-watches", label: "watches" },
                { id: "q3-watch", label: "watch" },
                { id: "q3-ings", label: "is watching" },
              ],
              correctOptionId: "q3-watches",
            },
            { kind: "text", value: " TV every evening." },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "I " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4-am", label: "am doing" },
                { id: "q4-do", label: "do" },
                { id: "q4-does", label: "does" },
              ],
              correctOptionId: "q4-am",
            },
            { kind: "text", value: " my homework now." },
          ],
        },
        { id: "q5", parts: [{ kind: "text", value: "They often " }, { kind: "select", id: "q5a", correctOptionId: "q5-ok", options: [{ id: "q5-ok", label: "play" }, { id: "q5-no", label: "are playing" }, { id: "q5-no2", label: "plays" }] }, { kind: "text", value: " badminton on Sundays." }] },
        { id: "q6", parts: [{ kind: "text", value: "Listen! Someone " }, { kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "is singing" }, { id: "q6-no", label: "sings" }, { id: "q6-no2", label: "sing" }] }, { kind: "text", value: "." }] },
        { id: "q7", parts: [{ kind: "text", value: "Nam " }, { kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "studies" }, { id: "q7-no", label: "is studying" }, { id: "q7-no2", label: "study" }] }, { kind: "text", value: " English every day." }] },
        { id: "q8", parts: [{ kind: "text", value: "My mother " }, { kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "is cooking" }, { id: "q8-no", label: "cooks" }, { id: "q8-no2", label: "cook" }] }, { kind: "text", value: " dinner right now." }] },
        { id: "q9", parts: [{ kind: "text", value: "We " }, { kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "are not watching" }, { id: "q9-no", label: "don't watch" }, { id: "q9-no2", label: "not watch" }] }, { kind: "text", value: " TV now." }] },
        { id: "q10", parts: [{ kind: "text", value: "He " }, { kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "does not like" }, { id: "q10-no", label: "is not liking" }, { id: "q10-no2", label: "don't like" }] }, { kind: "text", value: " coffee." }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the pairs.\nSắp xếp cặp câu.",
      instruction:
        "Habit sentence first, then now sentence.\nCâu thói quen trước, câu bây giờ sau.",
      fixedFirst: false,
      lines: [
        { id: "p1", text: "I go to school every day." },
        { id: "p2", text: "I am going to school now." },
        { id: "p3", text: "She watches TV every evening." },
        { id: "p4", text: "She is watching TV now." },
        { id: "p5", text: "They play badminton on Sundays." },
        { id: "p6", text: "They are playing badminton at the moment." },
      ],
      correctOrder: ["p1", "p2", "p3", "p4", "p5", "p6"],
    },
    {
      type: "reading-fill",
      title: "PS and PC.\nĐơn và tiếp diễn.",
      instruction: "Type the correct verb (study / studies / am studying / is playing…).\nGõ động tủ đúng.",
      passage: "Compare habits and now.",
      prompts: [
        { id: "vf1", label: "He ___ football every day. (play)", correctAnswers: ["plays"] },
        { id: "vf2", label: "Look! He ___ football now.", correctAnswers: ["is playing"] },
        { id: "vf3", label: "I ___ English every morning. (study)", correctAnswers: ["study"] },
        { id: "vf4", label: "I ___ English right now.", correctAnswers: ["am studying"] },
        { id: "vf5", label: "She usually ___ to school. (go)", correctAnswers: ["goes"] },
        { id: "vf6", label: "She ___ to school now.", correctAnswers: ["is going"] },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Read PS and PC in one story.\nĐọc cả hiện tại đơn và tiếp diễn.",
      passageTitle: "Tom's Monday",
      passage:
        "Tom usually plays football after school on Mondays. Today is different. Look! It is raining now, so Tom is staying at home. He is doing his homework at the moment.\n\n" +
        "His mother usually cooks dinner at six. Right now she is cooking early because Tom is hungry. Tom watches cartoons every evening, but today he is not watching TV.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What does Tom usually do after school on Mondays?",
          options: [
            { id: "rc1-a", label: "Does homework only." },
            { id: "rc1-b", label: "Plays football." },
            { id: "rc1-c", label: "Cooks dinner." },
            { id: "rc1-d", label: "Watches TV now." },
          ],
          correctOptionId: "rc1-b",
          explanation: "Tom usually plays football after school on Mondays.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "What is Tom doing at the moment?",
          options: [
            { id: "rc2-a", label: "Playing football." },
            { id: "rc2-b", label: "Doing homework." },
            { id: "rc2-c", label: "Watching cartoons." },
            { id: "rc2-d", label: "Going to school." },
          ],
          correctOptionId: "rc2-b",
          explanation: "He is doing his homework at the moment.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "Why is Tom staying at home today?",
          options: [
            { id: "rc3-a", label: "Because it is raining." },
            { id: "rc3-b", label: "Because school starts at six." },
            { id: "rc3-c", label: "Because he usually cooks." },
            { id: "rc3-d", label: "Because he never plays football." },
          ],
          correctOptionId: "rc3-a",
          explanation: "It is raining now, so Tom is staying at home.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What is his mother doing right now?",
          options: [
            { id: "rc4-a", label: "Playing football." },
            { id: "rc4-b", label: "Cooking." },
            { id: "rc4-c", label: "Doing homework." },
            { id: "rc4-d", label: "Sleeping." },
          ],
          correctOptionId: "rc4-b",
          explanation: "Right now she is cooking early.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What does Tom usually do every evening? (short answer)",
          correctAnswers: ["He watches cartoons.", "Watches cartoons.", "watches cartoons"],
          explanation: "Tom watches cartoons every evening.",
        },
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction:
        "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "dic-1", text: "I go to school every day.", hint: "Tôi đi học mỗi ngày. (thói quen)" },
        { id: "dic-2", text: "I am going to school now.", hint: "Tôi đang đi học bây giờ." },
        { id: "dic-3", text: "She watches TV every evening.", hint: "Cô ấy xem TV mỗi tối." },
        { id: "dic-4", text: "She is watching TV now.", hint: "Cô ấy đang xem TV bây giờ." },
        { id: "dic-5", text: "Look! The boys are playing football.", hint: "Nhìn kìa! Các cậu đang đá bóng." },
        { id: "dic-6", text: "They play badminton on Sundays.", hint: "Họ chơi cầu lông vào Chủ nhật." },
      ],
    },
    {
      type: "self-writing",
      title: "Routine and now.\nThói quen và bây giờ.",
      instruction:
        "Write 6–8 sentences: My Daily Routine and What I Am Doing Now (≥3 PS, ≥3 PC).\nViết như bài D trong Lesson.",
      promptHints: [
        "I usually get up at 6 a.m.",
        "I go to school every day.",
        "Now, I am studying English.",
        "My mother is cooking at the moment.",
      ],
      sampleTitle: "Bài gợi ý",
      sample:
        "I usually get up at six. I go to school every day. I often study English in the evening. My mother usually cooks at six.\n\nNow, I am studying English. My mother is cooking at the moment. My brother is playing games. We are not watching TV now.",
    },
  ],
};