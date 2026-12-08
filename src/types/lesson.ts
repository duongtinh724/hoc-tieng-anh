import type { ScreenState } from "@/types/practice";

export interface WordPair {
  en: string;
  vi: string;
}

export interface ListenItem {
  en: string;
  vi: string;
}

export interface RuleExample {
  en: string;
  vi?: string;
}

export interface RuleTable {
  headers: string[];
  rows: string[][];
}

export interface RuleItem {
  text: string;
  example: string;
  exampleVi?: string;
  /** Ví dụ thêm. `example` vẫn là ví dụ đầu. */
  examples?: RuleExample[];
  /** Giải thích hiện khi mở quy tắc (giữ xuống dòng). */
  detail?: string;
  table?: RuleTable;
  note?: string;
}

export interface LessonVideo {
  youtubeId: string;
  title: string;
}

export interface DayLesson {
  day: number;
  week: number;
  title: string;
  /** Video YouTube gắn kèm bài, nếu có. */
  video?: LessonVideo;
  aim: string;
  rule: string;
  words: WordPair[];
  listen: ListenItem[];
  copy: string[];
  exercise: string[];
  answers?: string[];
  recall: string;
}

export interface WeekOption {
  id: number;
  label: string;
}

export type MonthStatus = "available" | "coming-soon";

export interface MonthConfig {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  totalDays: number;
  totalWeeks: number;
  status: MonthStatus;
  goal: string;
}

/** Bài quiz/exam đã nộp — lưu để xem lại, không làm lại. */
export interface PracticeSubmissionRecord {
  states: ScreenState[];
  submittedAt: number;
}

export interface LessonState {
  month: number;
  week: number;
  selectedDay: number;
  progress: Record<string, number[]>;
  /** Số lần hoàn thành luyện tập — key: "tháng-ngày" (vd. "1-3") */
  practiceCompletions?: Record<string, number>;
  /** Điểm bài kiểm tra trên thang 10 — key: "tháng-ngày" */
  quizScores?: Record<string, number>;
  /** Trạng thái bài kiểm tra đã nộp — key: "tháng-ngày" */
  practiceSubmissions?: Record<string, PracticeSubmissionRecord>;
  /** Tab đang mở — khôi phục sau reload */
  activeSection?: AppSection;
  /** Ngày đang mở màn luyện tập full-screen. null = không mở. */
  openPracticeDay?: number | null;
  /** Ngày đang học từ vựng. null = trang danh sách. */
  vocabDay?: number | null;
}

export type AppSection =
  | "overview"
  | "lesson"
  | "practice"
  | "review"
  | "guide"
  | "roadmap"
  | "tenses"
  | "vocab"
  | "b1";

export type StepVariant = "vocab" | "listen" | "copy" | "exercise" | "recall";

export interface SessionStepMeta {
  step: number;
  title: string;
  time: string;
  hint: string;
  variant: StepVariant;
}
