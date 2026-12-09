import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay11: PracticeLesson = {
  meta: { ...createPracticeMeta(11, "now, right now, at the moment", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(11, ""),
    vocabulary: [
      { en: "now", vi: "bây giờ" },
      { en: "right now", vi: "ngay bây giờ" },
      { en: "at the moment", vi: "vào lúc này" },
      { en: "Look!", vi: "Nhìn kìa!" },
      { en: "Listen!", vi: "Nghe này!" },
      { en: "Be quiet!", vi: "Hãy im lặng!" },
    ],
    grammarNotes: [
      "now · right now · at the moment → thì hiện tại tiếp diễn.",
      "Look! / Listen! / Be quiet! → thường dùng am/is/are + V-ing.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match time signals with Vietnamese.\nNối dấu hiệu thời gian với tiếng Việt.",
      words: [
        { id: "w-now", label: "now" },
        { id: "w-right", label: "right now" },
        { id: "w-moment", label: "at the moment" },
        { id: "w-look", label: "Look!" },
      ],
      pairs: [
        { id: "p-now", imageAlt: "bây giờ", label: "bây giờ", correctWordId: "w-now" },
        { id: "p-right", imageAlt: "ngay bây giờ", label: "ngay bây giờ", correctWordId: "w-right" },
        { id: "p-moment", imageAlt: "vào lúc này", label: "vào lúc này", correctWordId: "w-moment" },
        { id: "p-look", imageAlt: "Nhìn kìa", label: "Nhìn kìa!", correctWordId: "w-look" },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match signals with Vietnamese.\nNối từ.",
      words: [
        { id: "w-listen", label: "Listen!" },
        { id: "w-quiet", label: "Be quiet!" },
      ],
      pairs: [
        { id: "p-listen", imageAlt: "Nghe này", label: "Nghe này!", correctWordId: "w-listen" },
        { id: "p-quiet", imageAlt: "Im lặng", label: "Hãy im lặng!", correctWordId: "w-quiet" },
      ],
    },
    {
      type: "sentence-drag",
      title: "Signals + PC.\nDấu hiệu + hiện tại tiếp diễn.",
      instruction:
        "Drag the correct phrase (am/is/are + V-ing).\nKéo cụm đúng (am/is/are + V-ing).",
      wordBank: [
        { id: "ph-study", label: "am studying" },
        { id: "ph-cook", label: "is cooking" },
        { id: "ph-play", label: "are playing" },
        { id: "ph-sing", label: "is singing" },
        { id: "ph-sleep", label: "is sleeping" },
        { id: "ph-rain", label: "is raining" },
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "b1", correctWordId: "ph-study", width: "lg" },
            { kind: "text", value: " English now." },
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "b2", correctWordId: "ph-cook", width: "lg" },
            { kind: "text", value: " at the moment." },
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "Look! The boys " },
            { kind: "blank", id: "b3", correctWordId: "ph-play", width: "lg" },
            { kind: "text", value: " football." },
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "Listen! Someone " },
            { kind: "blank", id: "b4", correctWordId: "ph-sing", width: "lg" },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "Be quiet! The baby " },
            { kind: "blank", id: "b5", correctWordId: "ph-sleep", width: "lg" },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "Look! It " },
            { kind: "blank", id: "b6", correctWordId: "ph-rain", width: "lg" },
            { kind: "text", value: "." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose the correct sentence.\nChọn câu đúng.",
      instruction: "Pick the sentence with correct Present Continuous.\nChọn câu hiện tại tiếp diễn đúng.",
      questions: [
        {
          id: "q1",
          parts: [
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1-ok", label: "They are playing football now." },
                { id: "q1-bad", label: "They are play football now." },
                { id: "q1-ps", label: "They play football now." },
              ],
              correctOptionId: "q1-ok",
            },
          ],
        },
        {
          id: "q2",
          parts: [
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2-ok", label: "Look! The cat is running." },
                { id: "q2-bad", label: "Look! The cat runs." },
                { id: "q2-bad2", label: "Look! The cat is run." },
              ],
              correctOptionId: "q2-ok",
            },
          ],
        },
        {
          id: "q3",
          parts: [
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3-ok", label: "I am studying at the moment." },
                { id: "q3-bad", label: "I studying at the moment." },
                { id: "q3-bad2", label: "I am study at the moment." },
              ],
              correctOptionId: "q3-ok",
            },
          ],
        },
        {
          id: "q4",
          parts: [
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4-ok", label: "He is sleeping now." },
                { id: "q4-bad", label: "He is sleep now." },
                { id: "q4-bad2", label: "He sleeps now." },
              ],
              correctOptionId: "q4-ok",
            },
          ],
        },
        { id: "q5", parts: [{ kind: "select", id: "q5a", correctOptionId: "q5-ok", options: [{ id: "q5-ok", label: "She is listening to music right now." }, { id: "q5-bad", label: "She listening music right now." }, { id: "q5-bad2", label: "She is listen music right now." }] }] },
        { id: "q6", parts: [{ kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "Listen! My mother is singing." }, { id: "q6-bad", label: "Listen! My mother sings." }, { id: "q6-bad2", label: "Listen! My mother is sing." }] }] },
        { id: "q7", parts: [{ kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "We are doing homework now." }, { id: "q7-bad", label: "We doing homework now." }, { id: "q7-bad2", label: "We do homework now." }] }] },
        { id: "q8", parts: [{ kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "The children are running in the garden." }, { id: "q8-bad", label: "The children is running." }, { id: "q8-bad2", label: "The children run in the garden now." }] }] },
        { id: "q9", parts: [{ kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "Nam is riding his bike now." }, { id: "q9-bad", label: "Nam is ride his bike now." }, { id: "q9-bad2", label: "Nam rides his bike now." }] }] },
        { id: "q10", parts: [{ kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "They are swimming in the pool now." }, { id: "q10-bad", label: "They swimming in the pool." }, { id: "q10-bad2", label: "They swim in the pool now." }] }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the sentences.\nSắp xếp câu.",
      instruction:
        "Put sentences with now / Look! / Listen! in order.\nSắp xếp câu có now, Look!, Listen!",
      fixedFirst: false,
      lines: [
        { id: "l1", text: "I am doing my homework now." },
        { id: "l2", text: "She is listening to music at the moment." },
        { id: "l3", text: "They are playing basketball right now." },
        { id: "l4", text: "Look! The children are running in the garden." },
        { id: "l5", text: "Listen! My mother is singing." },
        { id: "l6", text: "Be quiet! The baby is sleeping." },
      ],
      correctOrder: ["l1", "l2", "l3", "l4", "l5", "l6"],
    },
    {
      type: "reading-fill",
      title: "Fill in the verb.\nĐiền động tủ.",
      instruction: "Fill in the Present Continuous form.\nĐiền dạng hiện tại tiếp diễn.",
      passage:
        "I am studying English now. She is cooking at the moment. Look! The boys are playing. Listen! Someone is singing. My father is watching TV right now.",
      prompts: [
        { id: "rf1", label: "I am ___ English now.", correctAnswers: ["studying"] },
        { id: "rf2", label: "She is ___ at the moment.", correctAnswers: ["cooking"] },
        { id: "rf3", label: "Look! The boys are ___.", correctAnswers: ["playing"] },
        { id: "rf4", label: "Listen! Someone is ___.", correctAnswers: ["singing"] },
        { id: "rf5", label: "My father is ___ TV right now.", correctAnswers: ["watching"] },
        { id: "rf6", label: "Be quiet! The baby is ___.", correctAnswers: ["sleeping"] },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Read about now and at the moment.\nĐọc đoạn có now / at the moment.",
      passageTitle: "In the classroom",
      passage:
        "The teacher says: Be quiet! The class is studying English now. Lan is writing in her notebook at the moment. Nam is not talking — he is listening.\n\n" +
        "Look! Outside the window the students are playing football. Listen! Someone is singing in the hall. Right now the bell isn't ringing yet.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What is the class doing now?",
          options: [
            { id: "rc1-a", label: "Playing football." },
            { id: "rc1-b", label: "Studying English." },
            { id: "rc1-c", label: "Singing in the hall." },
            { id: "rc1-d", label: "Ringing the bell." },
          ],
          correctOptionId: "rc1-b",
          explanation: "The class is studying English now.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "What is Lan doing at the moment?",
          options: [
            { id: "rc2-a", label: "Talking." },
            { id: "rc2-b", label: "Writing in her notebook." },
            { id: "rc2-c", label: "Playing outside." },
            { id: "rc2-d", label: "Cooking." },
          ],
          correctOptionId: "rc2-b",
          explanation: "Lan is writing in her notebook at the moment.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "What are the students doing outside?",
          options: [
            { id: "rc3-a", label: "Playing football." },
            { id: "rc3-b", label: "Sleeping." },
            { id: "rc3-c", label: "Studying math only." },
            { id: "rc3-d", label: "Watching TV." },
          ],
          correctOptionId: "rc3-a",
          explanation: "Look! Outside… students are playing football.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What is Nam doing?",
          options: [
            { id: "rc4-a", label: "Talking." },
            { id: "rc4-b", label: "Listening." },
            { id: "rc4-c", label: "Singing." },
            { id: "rc4-d", label: "Running outside." },
          ],
          correctOptionId: "rc4-b",
          explanation: "He is listening.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "Who is singing? (Where do you hear it?)",
          correctAnswers: ["Someone in the hall.", "In the hall.", "Someone is singing in the hall."],
          explanation: "Listen! Someone is singing in the hall.",
        },
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction:
        "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "dic-1", text: "I am doing my homework now.", hint: "Tôi đang làm bài bây giờ." },
        { id: "dic-2", text: "My sister is taking a shower at the moment.", hint: "Chị/em gái đang tắm lúc này." },
        { id: "dic-3", text: "Look! The children are dancing.", hint: "Nhìn kìa! Các em đang nhảy." },
        { id: "dic-4", text: "Listen! The birds are singing.", hint: "Nghe này! Chim đang hát." },
        { id: "dic-5", text: "Be quiet! The baby is sleeping.", hint: "Im lặng! Em bé đang ngủ." },
        { id: "dic-6", text: "They are playing basketball right now.", hint: "Họ đang chơi bóng rổ ngay bây giờ." },
      ],
    },
    {
      type: "self-writing",
      title: "Five situations.\nNăm tình huống.",
      instruction:
        "Write 5 PC sentences. Use now, at the moment, or Look! in at least 3 sentences.\nViết 5 câu như bài D trên Lesson.",
      promptHints: [
        "I am studying English now.",
        "My mother is cooking at the moment.",
        "Look! It is raining.",
      ],
      sampleTitle: "Bài gợi ý",
      sample:
        "I am studying English now.\nMy mother is cooking dinner at the moment.\nMy brother is playing football right now.\nLook! The dog is running in the park.\nListen! Someone is singing.",
    },
  ],
};