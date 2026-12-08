import { createInitialScreenStates } from "@/lib/practice/create-screen-state";
import { validateScreen } from "@/lib/practice/validate-screen";
import type { PracticeScreenConfig, ScreenState } from "@/types/practice";

/** Khôi phục trạng thái quiz/exam đã nộp — chỉ áp dụng màn đã checked. */
export function mergeSavedSubmissionStates(
  screens: PracticeScreenConfig[],
  saved: ScreenState[] | null | undefined,
): ScreenState[] {
  const initial = createInitialScreenStates(screens);
  if (!saved?.length || saved.length !== initial.length) {
    return initial;
  }

  return initial.map((base, index) => {
    const stored = saved[index];
    const screen = screens[index];
    if (!stored?.checked) return base;
    if (screen.type !== "quiz" && screen.type !== "exam") return base;

    const merged: ScreenState = {
      ...base,
      answers: stored.answers ?? base.answers,
      order: stored.order ?? base.order,
      orders: stored.orders ?? base.orders,
      feedback: stored.feedback ?? base.feedback,
      checked: true,
      passed: stored.passed ?? base.passed,
      lockedIds: stored.lockedIds ?? base.lockedIds,
      wrongAttempts: stored.wrongAttempts ?? base.wrongAttempts,
      attemptCounts: stored.attemptCounts ?? base.attemptCounts,
      answerKeyRevealed: stored.answerKeyRevealed ?? base.answerKeyRevealed,
    };

    if (screen.type === "quiz") {
      const validated = validateScreen(screen, merged);
      return {
        ...merged,
        feedback: validated.feedback,
        lockedIds: validated.lockedIds,
        passed: validated.allCorrect,
      };
    }

    return merged;
  });
}

export function isSubmittedTestScreen(
  screen: PracticeScreenConfig | undefined,
  state: ScreenState | undefined,
): boolean {
  if (!screen || !state?.checked) return false;
  return screen.type === "quiz" || screen.type === "exam";
}