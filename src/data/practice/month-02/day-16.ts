import { getRulesForDay } from "@/data/curriculum/month-02/day-rules";
import { createPracticeMeta } from "@/data/practice/shared";
import type { PracticeLesson } from "@/types/practice";

export const practiceDay16: PracticeLesson = {
  meta: { ...createPracticeMeta(16, "Quá khứ đơn — Động từ có quy tắc thêm -ed", 2), totalScreens: 9 },
  hints: {
    rules: getRulesForDay(16, ""),
    vocabulary: [
      { en: "worked", vi: "đã làm việc" },
      { en: "lived", vi: "đã sống" },
      { en: "studied", vi: "đã học" },
      { en: "played", vi: "đã chơi" },
      { en: "stopped", vi: "đã dừng" }
    ],
    grammarNotes: [
      "Thường +ed. Kết -e: +d. Phụ âm+y: ied. CVC ngắn: gấp đôi.",
      "play → played, study → studied, live → lived, stop → stopped."
    ],
  },
  screens: [
    {
      type: "match",
      title: "Match the words (1).\nNối từ (1).",
      instruction: "Match past verbs.\nNối động từ quá khứ.",
      words: [
        { id: "w-worked", label: "worked" },
        { id: "w-lived", label: "lived" },
        { id: "w-studied", label: "studied" },
        { id: "w-played", label: "played" }
      ],
      pairs: [
        { id: "p-worked", imageAlt: "đã làm", label: "đã làm việc", correctWordId: "w-worked" },
        { id: "p-lived", imageAlt: "đã sống", label: "đã sống", correctWordId: "w-lived" },
        { id: "p-studied", imageAlt: "đã học", label: "đã học", correctWordId: "w-studied" },
        { id: "p-played", imageAlt: "đã chơi", label: "đã chơi", correctWordId: "w-played" }
      ],
    },
    {
      type: "match",
      title: "Match the words (2).\nNối từ (2).",
      instruction: "Match more -ed verbs.\nNối thêm động từ -ed.",
      words: [
        { id: "w-stopped", label: "stopped" },
        { id: "w-visited", label: "visited" },
        { id: "w-cleaned", label: "cleaned" }
      ],
      pairs: [
        { id: "p-stopped", imageAlt: "đã dừng", label: "đã dừng", correctWordId: "w-stopped" },
        { id: "p-visited", imageAlt: "đã thăm", label: "đã thăm", correctWordId: "w-visited" },
        { id: "p-cleaned", imageAlt: "đã dọn", label: "đã dọn", correctWordId: "w-cleaned" }
      ],
    },
    {
      type: "sentence-drag",
      title: "Past -ed in sentences.\n-ed trong câu.",
      instruction: "Drag the past verb.\nKéo động từ quá khứ.",
      wordBank: [
        { id: "v-played", label: "played" },
        { id: "v-studied", label: "studied" },
        { id: "v-lived", label: "lived" },
        { id: "v-stopped", label: "stopped" },
        { id: "v-watched", label: "watched" },
        { id: "v-tried", label: "tried" }
      ],
      sentences: [
        {
          id: "s1",
          parts: [
            { kind: "text", value: "We " },
            { kind: "blank", id: "b1", correctWordId: "v-played", width: "md" },
            { kind: "text", value: " badminton yesterday." }
          ],
        },
        {
          id: "s2",
          parts: [
            { kind: "text", value: "She " },
            { kind: "blank", id: "b2", correctWordId: "v-studied", width: "md" },
            { kind: "text", value: " English last night." }
          ],
        },
        {
          id: "s3",
          parts: [
            { kind: "text", value: "They " },
            { kind: "blank", id: "b3", correctWordId: "v-lived", width: "md" },
            { kind: "text", value: " in Hanoi." }
          ],
        },
        {
          id: "s4",
          parts: [
            { kind: "text", value: "He " },
            { kind: "blank", id: "b4", correctWordId: "v-stopped", width: "md" },
            { kind: "text", value: " at the door." }
          ],
        },
        {
          id: "s5",
          parts: [
            { kind: "text", value: "I " },
            { kind: "blank", id: "b5", correctWordId: "v-watched", width: "md" },
            { kind: "text", value: " a film." }
          ],
        },
        {
          id: "s6",
          parts: [
            { kind: "text", value: "My sister " },
            { kind: "blank", id: "b6", correctWordId: "v-tried", width: "md" },
            { kind: "text", value: " to help me." }
          ],
        }
      ],
    },
    {
      type: "dropdown",
      title: "Choose the past form.\nChọn dạng quá khứ.",
      instruction: "Pick the correct -ed spelling.\nChọn chính tả -ed đúng.",
      questions: [
        {
          id: "q1",
          parts: [
            { kind: "text", value: "I " },
            { kind: "select", id: "q1a", correctOptionId: "ok", options: [{ id: "ok", label: "worked" }, { id: "no", label: "work" }, { id: "no2", label: "workd" }] },
            { kind: "text", value: " hard." }
          ],
        },
        {
          id: "q2",
          parts: [
            { kind: "text", value: "She " },
            { kind: "select", id: "q2a", correctOptionId: "ok", options: [{ id: "ok", label: "lived" }, { id: "no", label: "liveed" }, { id: "no2", label: "livd" }] },
            { kind: "text", value: " in Hue." }
          ],
        },
        {
          id: "q3",
          parts: [
            { kind: "text", value: "We " },
            { kind: "select", id: "q3a", correctOptionId: "ok", options: [{ id: "ok", label: "studied" }, { id: "no", label: "studyed" }, { id: "no2", label: "studed" }] },
            { kind: "text", value: " English." }
          ],
        },
        {
          id: "q4",
          parts: [
            { kind: "text", value: "They " },
            { kind: "select", id: "q4a", correctOptionId: "ok", options: [{ id: "ok", label: "played" }, { id: "no", label: "plaied" }, { id: "no2", label: "playd" }] },
            { kind: "text", value: " football." }
          ],
        },
        {
          id: "q5",
          parts: [
            { kind: "text", value: "He " },
            { kind: "select", id: "q5a", correctOptionId: "ok", options: [{ id: "ok", label: "stopped" }, { id: "no", label: "stoped" }, { id: "no2", label: "stopd" }] },
            { kind: "text", value: " the bus." }
          ],
        },
        {
          id: "q6",
          parts: [
            { kind: "text", value: "Nam " },
            { kind: "select", id: "q6a", correctOptionId: "ok", options: [{ id: "ok", label: "visited" }, { id: "no", label: "visitted" }, { id: "no2", label: "visit" }] },
            { kind: "text", value: " his friend." }
          ],
        }
      ],
    },
    {
      type: "reorder",
      title: "Order the sentences.\nSắp xếp câu.",
      instruction: "Put yesterday's actions in order.\nSắp xếp việc hôm qua.",
      fixedFirst: false,
      lines: [
        { id: "r1", text: "I got up at 6." },
        { id: "r2", text: "I cleaned my room." },
        { id: "r3", text: "I studied English." },
        { id: "r4", text: "I played badminton." },
        { id: "r5", text: "I watched a film." },
        { id: "r6", text: "I stopped and went to bed." }
      ],
      correctOrder: ["r1", "r2", "r3", "r4", "r5", "r6"],
    },
    {
      type: "reading-fill",
      title: "Write the -ed form.\nViết dạng -ed.",
      instruction: "Type the past form.\nGõ dạng quá khứ.",
      passage: "Regular verbs: work, live, study, play, stop, watch.",
      prompts: [
        { id: "f1", label: "work →", correctAnswers: ["worked"] },
        { id: "f2", label: "live →", correctAnswers: ["lived"] },
        { id: "f3", label: "study →", correctAnswers: ["studied"] },
        { id: "f4", label: "play →", correctAnswers: ["played"] },
        { id: "f5", label: "stop →", correctAnswers: ["stopped"] },
        { id: "f6", label: "watch →", correctAnswers: ["watched"] }
      ],
    },
    {
      type: "reading-comprehension",
      title: "Read the passage.\nĐọc hiểu.",
      instruction: "Find regular past verbs.\nTìm động từ quá khứ có quy tắc.",
      passageTitle: "Nam yesterday",
      passage: "Yesterday Nam cleaned his room and studied English. In the afternoon he played badminton with friends. In the evening he watched a short film. He visited his grandmother last week.",
      questions: [
        {
          id: "rc1",
          kind: "choice",
          prompt: "What did Nam clean?",
          options: [
            { id: "a", label: "The kitchen." },
            { id: "b", label: "His room." },
            { id: "c", label: "The car." },
            { id: "d", label: "The garden." }
          ],
          correctOptionId: "b",
          explanation: "Nam cleaned his room.",
        },
        {
          id: "rc2",
          kind: "choice",
          prompt: "What did he study?",
          options: [
            { id: "a", label: "Math." },
            { id: "b", label: "Science." },
            { id: "c", label: "English." },
            { id: "d", label: "Music." }
          ],
          correctOptionId: "c",
          explanation: "He studied English.",
        },
        {
          id: "rc3",
          kind: "choice",
          prompt: "What did he play?",
          options: [
            { id: "a", label: "Football." },
            { id: "b", label: "Badminton." },
            { id: "c", label: "Chess." },
            { id: "d", label: "Tennis." }
          ],
          correctOptionId: "b",
          explanation: "He played badminton.",
        },
        {
          id: "rc4",
          kind: "choice",
          prompt: "What did he watch?",
          options: [
            { id: "a", label: "A short film." },
            { id: "b", label: "The news." },
            { id: "c", label: "Cartoons." },
            { id: "d", label: "A match." }
          ],
          correctOptionId: "a",
          explanation: "He watched a short film.",
        },
        {
          id: "rc5",
          kind: "text",
          prompt: "Who did he visit last week?",
          correctAnswers: ["His grandmother.", "He visited his grandmother."],
          explanation: "He visited his grandmother last week.",
        }
      ],
    },
    {
      type: "dictation",
      title: "Translate into English.\nDịch sang tiếng Anh.",
      instruction: "Read the Vietnamese sentence and write it in English. Press Check.\nĐọc câu tiếng Việt rồi viết câu tiếng Anh. Bấm Kiểm tra.",
      items: [
        { id: "d1", text: "We played badminton yesterday.", hint: "Hôm qua chúng tôi đã chơi cầu lông." },
        { id: "d2", text: "She studied English last night.", hint: "Tối qua cô ấy đã học tiếng Anh." },
        { id: "d3", text: "They visited their grandparents.", hint: "Họ đã thăm ông bà." },
        { id: "d4", text: "I lived in Hanoi.", hint: "Tôi đã sống ở Hà Nội." },
        { id: "d5", text: "He stopped at the door.", hint: "Anh ấy đã dừng ở cửa." },
        { id: "d6", text: "My sister tried to help me.", hint: "Chị tôi đã cố giúp tôi." }
      ],
    },
    {
      type: "self-writing",
      title: "Yesterday with -ed.\nHôm qua với -ed.",
      instruction: "Write 6 sentences about yesterday. Use at least 4 regular past verbs.\nViết 6 câu về hôm qua.",
      promptHints: [
        "I cleaned my room.",
        "I studied English.",
        "I played badminton."
      ],
      sampleTitle: "Bài gợi ý",
      sample: "Yesterday I cleaned my room.\nI studied English.\nI played badminton.\nI watched a film.\nI visited my friend.\nI helped my mother.",
    }
  ],
};
