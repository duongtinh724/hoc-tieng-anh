import type { RuleItem, WordPair } from "@/types/lesson";

export type ItemState = "empty" | "filled" | "correct" | "incorrect" | "locked";

export interface WordBankItem {
  id: string;
  label: string;
}

export interface PracticeBreadcrumbItem {
  label: string;
  highlight?: boolean;
}

export interface PracticeLessonMeta {
  id: string;
  month: number;
  day: number;
  title: string;
  breadcrumb: PracticeBreadcrumbItem[];
  totalScreens: number;
}

export interface PracticeHints {
  rules?: RuleItem[];
  vocabulary?: WordPair[];
  grammarNotes?: string[];
}

export interface MatchPair {
  id: string;
  imageUrl?: string;
  imageAlt: string;
  label?: string;
  correctWordId: string;
}

export interface MatchExerciseConfig {
  type: "match";
  title: string;
  instruction: string;
  pairs: MatchPair[];
  words: WordBankItem[];
}

export interface DialogueSegmentText {
  kind: "text";
  value: string;
}

export interface DialogueSegmentBlank {
  kind: "blank";
  id: string;
  correctWordId: string;
  width?: "sm" | "md" | "lg";
}

export interface DialogueLine {
  speaker: string;
  segments: Array<DialogueSegmentText | DialogueSegmentBlank>;
}

export interface DialogueFillExerciseConfig {
  type: "dialogue-fill";
  title: string;
  instruction: string;
  image?: { url: string; alt: string };
  wordBank: WordBankItem[];
  lines: DialogueLine[];
}

export interface SentenceWithBlank {
  id: string;
  /** Gợi ý mức độ (vd. %) — hiển thị dưới câu, không trên word bank. */
  hint?: string;
  parts: Array<
    | { kind: "text"; value: string }
    | { kind: "blank"; id: string; correctWordId: string; width?: "sm" | "md" | "lg" }
  >;
}

export interface SentenceDragExerciseConfig {
  type: "sentence-drag";
  title: string;
  instruction: string;
  wordBank: WordBankItem[];
  sentences: SentenceWithBlank[];
}

export interface CategoryColumn {
  id: string;
  label: string;
}

export interface CategorizeItem {
  id: string;
  label: string;
  correctCategoryId: string;
}

export interface CategorizeExerciseConfig {
  type: "categorize";
  title: string;
  instruction: string;
  categories: CategoryColumn[];
  items: CategorizeItem[];
}

export interface SelectOption {
  id: string;
  label: string;
}

export interface DropdownQuestion {
  id: string;
  parts: Array<
    | { kind: "text"; value: string }
    | { kind: "select"; id: string; options: SelectOption[]; correctOptionId: string }
  >;
}

export interface DropdownExerciseConfig {
  type: "dropdown";
  title: string;
  instruction: string;
  image?: { url: string; alt: string };
  questions: DropdownQuestion[];
}

export interface ReorderLine {
  id: string;
  text: string;
}

export interface ReorderSentence {
  id: string;
  label?: string;
  lines: ReorderLine[];
  correctOrder: string[];
  fixedFirst?: boolean;
}

export interface ReorderExerciseConfig {
  type: "reorder";
  title: string;
  instruction: string;
  image?: { url: string; alt: string };
  /** `horizontal` = kéo từ theo hàng ngang; mặc định `vertical` (hội thoại / câu dọc). */
  layout?: "horizontal" | "vertical";
  /** Nhiều câu trên cùng một màn — dùng với `layout: "horizontal"`. */
  sentences?: ReorderSentence[];
  lines: ReorderLine[];
  correctOrder: string[];
  fixedFirst?: boolean;
}

export interface ReadingPrompt {
  id: string;
  label: string;
  correctAnswers: string[];
  alternatives?: string[];
}

export interface ReadingFillExerciseConfig {
  type: "reading-fill";
  title: string;
  instruction: string;
  image?: { url: string; alt: string };
  passage: string;
  prompts: ReadingPrompt[];
}

export interface ExtendedReadingExerciseConfig {
  type: "extended-reading";
  title: string;
  instruction: string;
  image?: { url: string; alt: string };
  passage: string;
  prompts: ReadingPrompt[];
}

export interface ReadingComprehensionChoice {
  id: string;
  kind: "choice";
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface ReadingComprehensionText {
  id: string;
  kind: "text";
  prompt: string;
  correctAnswers: string[];
  alternatives?: string[];
  explanation: string;
}

export type ReadingComprehensionQuestion = ReadingComprehensionChoice | ReadingComprehensionText;

export interface ReadingComprehensionExerciseConfig {
  type: "reading-comprehension";
  title: string;
  instruction: string;
  passageTitle?: string;
  /** Một đoạn hoặc nhiều đoạn (xuống dòng \\n\\n trong string). */
  passage: string;
  questions: ReadingComprehensionQuestion[];
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  /** Vì sao đáp án đúng — hiện khi câu sai hoặc bỏ trống. */
  explanation: string;
  /** Câu được đọc, không hiện chữ trước khi nộp bài. */
  listenText?: string;
  section: "grammar" | "listen" | "reading";
  passageId?: string;
}

export interface QuizPassage {
  id: string;
  title: string;
  text: string;
}

export interface QuizExerciseConfig {
  type: "quiz";
  title: string;
  instruction: string;
  /** Số câu đúng tối thiểu để qua. */
  passScore?: number;
  /** Thời gian làm bài, tính bằng giây. */
  timeLimitSeconds: number;
  passages?: QuizPassage[];
  questions: QuizQuestion[];
}

export interface DictationItem {
  id: string;
  /** Câu tiếng Anh học sinh phải viết. */
  text: string;
  /** Câu tiếng Việt cho sẵn. */
  hint: string;
}

export interface DictationExerciseConfig {
  type: "dictation";
  title: string;
  instruction: string;
  /** Nhãn câu cho sẵn. Mặc định: câu tiếng Việt. */
  promptLabel?: string;
  /** Placeholder ô viết. */
  inputPlaceholder?: string;
  /** Câu khi làm xong hết. */
  doneMessage?: string;
  items: DictationItem[];
}

export interface SelfWritingExerciseConfig {
  type: "self-writing";
  title: string;
  instruction: string;
  promptHints?: string[];
  sampleTitle: string;
  sample: string;
}

export type ExamQuestionKind =
  | "multiple_choice"
  | "error_correction"
  | "reading"
  | "transformation"
  | "writing";

export interface ExamChoice {
  id: string;
  label: string;
}

export interface ExamQuestion {
  id: string;
  number: number;
  kind: ExamQuestionKind;
  prompt: string;
  /** Extra line under the prompt, such as a source sentence. */
  source?: string;
  points: number;
  topic: string;
  options?: ExamChoice[];
  passageId?: string;
  /** Optional auto-marking rubric for writing questions. */
  writingRubric?: "intro" | "family" | "routine" | "present" | "past";
  writingWordRange?: { min: number; max: number };
  writingPlaceholder?: string;
}

export interface ExamSection {
  id: string;
  title: string;
  titleVi: string;
  instruction: string;
  instructionVi: string;
  /** What this part tests, shown on the start page. */
  purpose: string;
  maxScore: number;
  questionIds: string[];
}

export interface ExamPassage {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface ExamAnswerKey {
  /** Option id, accepted sentences, or writing marker. */
  answers: Record<string, string | string[]>;
  explanations: Record<string, string>;
}

export interface ExamExerciseConfig {
  type: "exam";
  title: string;
  subtitle: string;
  level: string;
  instruction: string;
  timeLimitSeconds: number;
  maxScore: number;
  passScore: number;
  sections: ExamSection[];
  passages: ExamPassage[];
  questions: ExamQuestion[];
  key: ExamAnswerKey;
}

export type PracticeScreenConfig =
  | MatchExerciseConfig
  | DialogueFillExerciseConfig
  | SentenceDragExerciseConfig
  | CategorizeExerciseConfig
  | DropdownExerciseConfig
  | ReorderExerciseConfig
  | ReadingFillExerciseConfig
  | ExtendedReadingExerciseConfig
  | ReadingComprehensionExerciseConfig
  | DictationExerciseConfig
  | QuizExerciseConfig
  | SelfWritingExerciseConfig
  | ExamExerciseConfig;

export interface PracticeLesson {
  meta: PracticeLessonMeta;
  hints: PracticeHints;
  screens: PracticeScreenConfig[];
}

export interface ScreenState {
  answers: Record<string, string>;
  order?: string[];
  /** Thứ tự từ theo từng câu — dùng cho reorder ngang nhiều câu. */
  orders?: Record<string, string[]>;
  feedback: Record<string, ItemState>;
  checked: boolean;
  passed: boolean;
  lockedIds: string[];
  wrongAttempts: number;
  /** Số lần sai theo từng câu — dùng cho nghe chép. */
  attemptCounts?: Record<string, number>;
  answerKeyRevealed: boolean;
}

export interface ScreenValidation {
  allCorrect: boolean;
  pendingCount: number;
  feedback: Record<string, ItemState>;
  lockedIds: string[];
}
