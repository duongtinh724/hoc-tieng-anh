import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay09: PracticeLesson = {
  meta: { ...createPracticeMeta(9, "Quy tắc thêm -ing", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(9, ""),
    vocabulary: [
      { en: "writing", vi: "đang viết" },
      { en: "swimming", vi: "đang bơi" },
      { en: "running", vi: "đang chạy" },
      { en: "lying", vi: "đang nằm" },
      { en: "making", vi: "đang làm/tạo" },
      { en: "driving", vi: "đang lái xe" },
      { en: "stopping", vi: "đang dừng" },
    ],
    grammarNotes: [
      "Thường: play → playing. Bỏ e: write → writing.",
      "Gấp đôi CVC: run → running, sit → sitting.",
      "-ie → y: lie → lying.",
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match the -ing word with its meaning.\nNối từ -ing với nghĩa tiếng Việt.",
      words: [
        { id: "w-writing", label: "writing" },
        { id: "w-swimming", label: "swimming" },
        { id: "w-running", label: "running" },
        { id: "w-lying", label: "lying" },
      ],
      pairs: [
        { id: "p-writing", imageAlt: "đang viết", label: "đang viết", correctWordId: "w-writing" },
        { id: "p-swimming", imageAlt: "đang bơi", label: "đang bơi", correctWordId: "w-swimming" },
        { id: "p-running", imageAlt: "đang chạy", label: "đang chạy", correctWordId: "w-running" },
        { id: "p-lying", imageAlt: "đang nằm", label: "đang nằm", correctWordId: "w-lying" },
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match the -ing word with its meaning.\nNối từ -ing với nghĩa.",
      words: [
        { id: "w-making", label: "making" },
        { id: "w-driving", label: "driving" },
        { id: "w-stopping", label: "stopping" },
      ],
      pairs: [
        { id: "p-making", imageAlt: "đang làm", label: "đang làm/tạo", correctWordId: "w-making" },
        { id: "p-driving", imageAlt: "đang lái", label: "đang lái xe", correctWordId: "w-driving" },
        { id: "p-stopping", imageAlt: "đang dừng", label: "đang dừng", correctWordId: "w-stopping" },
      ],
    },
    {
      type: "sentence-drag",
      title: "Correct -ing form.\nDạng -ing đúng.",
      instruction:
        "Drag the correct -ing word into the sentence.\nKéo dạng -ing đúng vào câu (hiện tại tiếp diễn).",
      wordBank: [
        { id: "ing-writing", label: "writing" },
        { id: "ing-swimming", label: "swimming" },
        { id: "ing-running", label: "running" },
        { id: "ing-making", label: "making" },
        { id: "ing-sitting", label: "sitting" },
        { id: "ing-lying", label: "lying" },
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "She is " },
            { kind: "blank", id: "b1", correctWordId: "ing-writing", width: "md" },
            { kind: "text", value: " a letter." },
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "They are " },
            { kind: "blank", id: "b2", correctWordId: "ing-swimming", width: "md" },
            { kind: "text", value: " in the pool." },
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "The boy is " },
            { kind: "blank", id: "b3", correctWordId: "ing-running", width: "md" },
            { kind: "text", value: " in the park." },
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "My mother is " },
            { kind: "blank", id: "b4", correctWordId: "ing-making", width: "md" },
            { kind: "text", value: " dinner." },
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "He is " },
            { kind: "blank", id: "b5", correctWordId: "ing-sitting", width: "md" },
            { kind: "text", value: " on the chair." },
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "The cat is " },
            { kind: "blank", id: "b6", correctWordId: "ing-lying", width: "md" },
            { kind: "text", value: " on the sofa." },
          ],
        },
      ],
    },
    {
      type: "dropdown",
      title: "Choose the correct -ing.\nChọn V-ing đúng.",
      instruction: "Pick the correct spelling (not writeing, swiming…).\nChọn chính tả -ing đúng.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "She is " },
            {
              kind: "select",
              id: "q1a",
              options: [
                { id: "q1-ok", label: "writing" },
                { id: "q1-bad", label: "writeing" },
                { id: "q1-base", label: "write" },
              ],
              correctOptionId: "q1-ok",
            },
            { kind: "text", value: " a letter." },
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "They are " },
            {
              kind: "select",
              id: "q2a",
              options: [
                { id: "q2-ok", label: "swimming" },
                { id: "q2-bad", label: "swiming" },
                { id: "q2-base", label: "swim" },
              ],
              correctOptionId: "q2-ok",
            },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "He is " },
            {
              kind: "select",
              id: "q3a",
              options: [
                { id: "q3-ok", label: "running" },
                { id: "q3-bad", label: "runing" },
                { id: "q3-base", label: "run" },
              ],
              correctOptionId: "q3-ok",
            },
            { kind: "text", value: "." },
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "I am " },
            {
              kind: "select",
              id: "q4a",
              options: [
                { id: "q4-ok", label: "studying" },
                { id: "q4-bad", label: "studing" },
                { id: "q4-base", label: "study" },
              ],
              correctOptionId: "q4-ok",
            },
            { kind: "text", value: " English." },
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "My father is " },
            {
              kind: "select",
              id: "q5a",
              options: [
                { id: "q5-ok", label: "driving" },
                { id: "q5-bad", label: "driveing" },
                { id: "q5-base", label: "drive" },
              ],
              correctOptionId: "q5-ok",
            },
            { kind: "text", value: " a car." },
          ],
        },
        { id: "q6", parts: [{ kind: "text", value: "They are " }, { kind: "select", id: "q6a", correctOptionId: "q6-ok", options: [{ id: "q6-ok", label: "playing" }, { id: "q6-bad", label: "plaing" }, { id: "q6-base", label: "play" }] }, { kind: "text", value: " football." }] },
        { id: "q7", parts: [{ kind: "text", value: "She is " }, { kind: "select", id: "q7a", correctOptionId: "q7-ok", options: [{ id: "q7-ok", label: "making" }, { id: "q7-bad", label: "makeing" }, { id: "q7-base", label: "make" }] }, { kind: "text", value: " dinner." }] },
        { id: "q8", parts: [{ kind: "text", value: "He is " }, { kind: "select", id: "q8a", correctOptionId: "q8-ok", options: [{ id: "q8-ok", label: "stopping" }, { id: "q8-bad", label: "stoping" }, { id: "q8-base", label: "stop" }] }, { kind: "text", value: "." }] },
        { id: "q9", parts: [{ kind: "text", value: "The cat is " }, { kind: "select", id: "q9a", correctOptionId: "q9-ok", options: [{ id: "q9-ok", label: "lying" }, { id: "q9-bad", label: "lieing" }, { id: "q9-base", label: "lie" }] }, { kind: "text", value: " down." }] },
        { id: "q10", parts: [{ kind: "text", value: "We are " }, { kind: "select", id: "q10a", correctOptionId: "q10-ok", options: [{ id: "q10-ok", label: "coming" }, { id: "q10-bad", label: "comeing" }, { id: "q10-base", label: "come" }] }, { kind: "text", value: " home." }] },
      ],
    },
    {
      type: "reorder",
      title: "Order the sentences.\nSắp xếp câu.",
      instruction:
        "Put the -ing sentences in order.\nSắp xếp các câu có V-ing.",
      fixedFirst: false,
      lines: [
        { id: "r1", text: "He is playing football." },
        { id: "r2", text: "She is writing a letter." },
        { id: "r3", text: "My father is driving a car." },
        { id: "r4", text: "The boy is running." },
        { id: "r5", text: "They are swimming." },
        { id: "r6", text: "The cat is lying on the sofa." },
      ],
      correctOrder: ["r2", "r3", "r4", "r5", "r1", "r6"],
    },
    {
      type: "reading-fill",
      title: "Spelling -ing.\nChính tả -ing.",
      instruction:
        "Type the correct -ing form.\nGõ dạng -ing đúng (play, write, swim, run, sit, lie).",
      passage:
        "Nam practices spelling: play, write, swim, run, make, sit, study, lie, stop, have, drive, watch, come.",
      prompts: [
        { id: "rf1", label: "play →", correctAnswers: ["playing"] },
        { id: "rf2", label: "write →", correctAnswers: ["writing"] },
        { id: "rf3", label: "swim →", correctAnswers: ["swimming"] },
        { id: "rf4", label: "run →", correctAnswers: ["running"] },
        { id: "rf5", label: "make →", correctAnswers: ["making"] },
        { id: "rf6", label: "lie →", correctAnswers: ["lying"] },
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction:
        "Read and find the -ing verbs.\nĐọc và tìm động từ -ing.",
      passageTitle: "Saturday morning",
      passage:
        "On Saturday morning Nam's family is busy. His mother is making breakfast. His father is driving to the market. Nam is studying English at the desk. His sister is swimming at the pool with friends.\n\n" +
        "Their cat is lying on the sofa. Nam is not running outside today — he is writing sentences about -ing spelling rules.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What is Nam's mother doing?",
          options: [
            { id: "rc1-a", label: "Swimming." },
            { id: "rc1-b", label: "Making breakfast." },
            { id: "rc1-c", label: "Driving." },
            { id: "rc1-d", label: "Lying on the sofa." },
          ],
          correctOptionId: "rc1-b",
          explanation: "His mother is making breakfast.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "What is Nam doing?",
          options: [
            { id: "rc2-a", label: "Running outside." },
            { id: "rc2-b", label: "Studying English and writing." },
            { id: "rc2-c", label: "Playing football only." },
            { id: "rc2-d", label: "Sleeping." },
          ],
          correctOptionId: "rc2-b",
          explanation: "Nam is studying English… he is writing sentences.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "Where is the cat?",
          options: [
            { id: "rc3-a", label: "At the pool." },
            { id: "rc3-b", label: "On the sofa." },
            { id: "rc3-c", label: "In the car." },
            { id: "rc3-d", label: "At the market." },
          ],
          correctOptionId: "rc3-b",
          explanation: "Their cat is lying on the sofa.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What is his sister doing?",
          options: [
            { id: "rc4-a", label: "Swimming." },
            { id: "rc4-b", label: "Driving." },
            { id: "rc4-c", label: "Making dinner." },
            { id: "rc4-d", label: "Running." },
          ],
          correctOptionId: "rc4-a",
          explanation: "His sister is swimming at the pool.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "What is his father doing? (short answer)",
          correctAnswers: ["He is driving to the market.", "Driving to the market.", "driving to the market"],
          explanation: "His father is driving to the market.",
        },
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction:
        "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "dic-1", text: "He is playing football.", hint: "Cậu ấy đang chơi bóng." },
        { id: "dic-2", text: "She is writing a letter.", hint: "Cô ấy đang viết thư." },
        { id: "dic-3", text: "My father is driving a car.", hint: "Bố đang lái xe." },
        { id: "dic-4", text: "The boy is running.", hint: "Cậu bé đang chạy." },
        { id: "dic-5", text: "They are swimming.", hint: "Họ đang bơi." },
        { id: "dic-6", text: "The cat is lying on the sofa.", hint: "Mèo đang nằm trên ghế sofa." },
      ],
    },
    {
      type: "self-writing",
      title: "Write, swim, run.\nViết, bơi, chạy.",
      instruction:
        "Write 3 sentences with write, swim, run (am/is/are + correct -ing).\nViết 3 câu dùng write, swim, run (dạng -ing đúng).",
      promptHints: [
        "She is writing a letter.",
        "They are swimming.",
        "He is running in the park.",
      ],
      sampleTitle: "Bài gợi ý",
      sample:
        "I am writing in my notebook.\nMy friends are swimming at the pool.\nNam is running after school.",
    },
  ],
};