"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getPracticeLesson } from "@/data/practice";
import { createInitialScreenState } from "@/lib/practice/create-screen-state";
import {
  shufflePracticeScreens,
  shuffleScreen,
} from "@/lib/practice/shuffle-screen";
import type { PracticeScreenConfig } from "@/types/practice";
import { applyAnswerKey } from "@/lib/practice/apply-answer-key";
import {
  playCompleteSound,
  playCorrectSound,
  playWrongSound,
} from "@/lib/practice-sound";
import {
  getPendingCount,
  isInstantCorrect,
  matchesDictation,
  validateScreen,
} from "@/lib/practice/validate-screen";
import {
  isSubmittedTestScreen,
  mergeSavedSubmissionStates,
} from "@/lib/practice/restore-submission";
import type { ItemState, PracticeLesson, ScreenState } from "@/types/practice";

function moveItem<T>(items: T[], from: number, to: number): T[] {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function buildShuffledSession(
  month: number,
  day: number,
  savedStates?: ScreenState[] | null,
) {
  const lesson = getPracticeLesson(month, day);
  if (!lesson) {
    return { screens: [] as PracticeScreenConfig[], states: [] as ScreenState[] };
  }

  const screens = shufflePracticeScreens(lesson.screens);
  return {
    screens,
    states: mergeSavedSubmissionStates(screens, savedStates),
  };
}

export function usePracticeSession(
  month: number,
  day: number,
  savedStates?: ScreenState[] | null,
) {
  const lesson = useMemo(() => getPracticeLesson(month, day), [month, day]);
  const skipDayChangeEffectRef = useRef(true);
  const [{ screens: shuffledScreens, states: screenStates }, setSession] =
    useState(() => buildShuffledSession(month, day, savedStates));
  const [currentScreen, setCurrentScreen] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  useEffect(() => {
    if (skipDayChangeEffectRef.current) {
      skipDayChangeEffectRef.current = false;
      return;
    }

    setSession(buildShuffledSession(month, day, savedStates));
    setCurrentScreen(0);
    setSelectedWordId(null);
    setShowAnswerKey(false);
    setHintOpen(false);
  }, [month, day, savedStates]);

  const screen = shuffledScreens[currentScreen];
  const state = screenStates[currentScreen];

  const validation = useMemo(() => {
    if (!screen || !state) {
      return {
        allCorrect: false,
        pendingCount: 0,
        feedback: {},
        lockedIds: [],
      };
    }
    return validateScreen(screen, state);
  }, [screen, state]);

  const updateCurrentState = useCallback(
    (updater: (prev: ScreenState) => ScreenState) => {
      setSession((prev) => ({
        ...prev,
        states: prev.states.map((entry, index) =>
          index === currentScreen ? updater(entry) : entry,
        ),
      }));
    },
    [currentScreen],
  );

  const assignAnswer = useCallback(
    (itemId: string, value: string) => {
      if (!screen) return;

      updateCurrentState((prev) => {
        if (prev.passed || ((screen.type === "quiz" || screen.type === "exam") && prev.checked)) return prev;

        const instant = isInstantCorrect(screen, itemId, value);
        const gradedNow = screen.type !== "quiz" && screen.type !== "exam";
        if (gradedNow && instant && prev.feedback[itemId] !== "correct") {
          playCorrectSound();
        } else if (gradedNow && !instant) {
          playWrongSound();
        }
        const feedback: Record<string, ItemState> = {
          ...prev.feedback,
          [itemId]: instant ? "correct" : "filled",
        };

        return {
          ...prev,
          answers: { ...prev.answers, [itemId]: value },
          feedback,
          checked: false,
        };
      });
      setSelectedWordId(null);
    },
    [screen, updateCurrentState],
  );

  const clearAnswer = useCallback(
    (itemId: string) => {
      updateCurrentState((prev) => {
        if (prev.passed) return prev;

        const answers = { ...prev.answers };
        const feedback = { ...prev.feedback };
        delete answers[itemId];
        delete feedback[itemId];
        return { ...prev, answers, feedback, checked: false };
      });
    },
    [updateCurrentState],
  );

  const setTextAnswer = useCallback(
    (itemId: string, value: string) => {
      if (!screen) return;

      updateCurrentState((prev) => {
        if (prev.passed) return prev;

        if (screen.type === "self-writing" || screen.type === "exam") {
          return {
            ...prev,
            answers: { ...prev.answers, [itemId]: value },
            feedback: {
              ...prev.feedback,
              [itemId]: value.trim() ? "filled" : "empty",
            },
            checked: false,
          };
        }

        const instant =
          value.trim().length > 0 && isInstantCorrect(screen, itemId, value);
        if (instant && prev.feedback[itemId] !== "correct") {
          playCorrectSound();
        }
        return {
          ...prev,
          answers: { ...prev.answers, [itemId]: value },
          feedback: {
            ...prev.feedback,
            [itemId]: instant ? "correct" : value ? "filled" : "empty",
          },
          checked: false,
        };
      });
    },
    [screen, updateCurrentState],
  );

  const reorderLines = useCallback(
    (fromIndex: number, toIndex: number, sentenceId?: string) => {
      updateCurrentState((prev) => {
        if (prev.passed) return prev;

        if (sentenceId && prev.orders) {
          const order = prev.orders[sentenceId];
          if (!order) return prev;

          const movingId = order[fromIndex];
          if (prev.lockedIds.includes(movingId)) return prev;

          return {
            ...prev,
            orders: {
              ...prev.orders,
              [sentenceId]: moveItem(order, fromIndex, toIndex),
            },
            checked: false,
          };
        }

        if (!prev.order) return prev;

        const movingId = prev.order[fromIndex];
        if (prev.lockedIds.includes(movingId)) return prev;

        return {
          ...prev,
          order: moveItem(prev.order, fromIndex, toIndex),
          checked: false,
        };
      });
    },
    [updateCurrentState],
  );

  const checkAnswers = useCallback(() => {
    if (!screen) return;

    if (screen.type === "exam") {
      updateCurrentState((prev) => {
        if (prev.passed || prev.checked) return prev;
        playCompleteSound();
        return {
          ...prev,
          checked: true,
          passed: true,
          lockedIds: screen.questions.map((question) => question.id),
        };
      });
      return;
    }

    if (screen.type === "dictation") {
      updateCurrentState((prev) => {
        if (prev.passed) return prev;
        const active = screen.items.find((item) => !prev.lockedIds.includes(item.id));
        if (!active) return prev;
        const value = prev.answers[active.id] ?? "";
        if (!value.trim()) return prev;

        if (matchesDictation(value, active.text)) {
          playCorrectSound();
          const lockedIds = [...prev.lockedIds, active.id];
          return {
            ...prev,
            lockedIds,
            checked: true,
            passed: lockedIds.length === screen.items.length,
            feedback: { ...prev.feedback, [active.id]: "locked" },
          };
        }

        playWrongSound();
        const attempts = (prev.attemptCounts?.[active.id] ?? 0) + 1;
        return {
          ...prev,
          checked: true,
          attemptCounts: { ...prev.attemptCounts, [active.id]: attempts },
          feedback: { ...prev.feedback, [active.id]: "incorrect" },
        };
      });
      return;
    }

    const isLastScreen = currentScreen === shuffledScreens.length - 1;

    updateCurrentState((prev) => {
      if (prev.passed || (screen.type === "quiz" && prev.checked)) return prev;

      const result = validateScreen(screen, { ...prev, checked: true });
      const isSelfWriting = screen.type === "self-writing";

      if (result.allCorrect) {
        if (isLastScreen || screen.type === "quiz") playCompleteSound();
        else if (screen.type === "reorder") playCorrectSound();
      } else if (
        screen.type === "reorder" ||
        screen.type === "reading-fill" ||
        screen.type === "extended-reading" ||
        screen.type === "reading-comprehension" ||
        screen.type === "quiz"
      ) {
        playWrongSound();
      }

      return {
        ...prev,
        checked: true,
        passed: result.allCorrect,
        feedback: result.feedback,
        lockedIds: result.lockedIds,
        wrongAttempts:
          isSelfWriting || result.allCorrect || screen.type === "quiz"
            ? prev.wrongAttempts
            : prev.wrongAttempts + 1,
      };
    });
  }, [currentScreen, screen, shuffledScreens.length, updateCurrentState]);

  const revealAnswerKey = useCallback(() => {
    if (!screen) return;

    updateCurrentState((prev) => applyAnswerKey(screen, prev));
    setShowAnswerKey(true);
    setSelectedWordId(null);
  }, [screen, updateCurrentState]);

  const resetScreen = useCallback(() => {
    if (!lesson) return;
    if (isSubmittedTestScreen(screen, state)) return;

    const reshuffled = shuffleScreen(lesson.screens[currentScreen]);
    setSession((prev) => ({
      screens: prev.screens.map((entry, index) =>
        index === currentScreen ? reshuffled : entry,
      ),
      states: prev.states.map((entry, index) =>
        index === currentScreen
          ? createInitialScreenState(reshuffled)
          : entry,
      ),
    }));
    setSelectedWordId(null);
    setShowAnswerKey(false);
  }, [currentScreen, lesson, screen, state]);

  const goToScreen = useCallback((index: number) => {
    if (!lesson) return;
    setCurrentScreen(
      Math.max(0, Math.min(index, shuffledScreens.length - 1)),
    );
    setSelectedWordId(null);
    setShowAnswerKey(false);
  }, [lesson, shuffledScreens.length]);

  const goNext = useCallback(() => {
    if (!screenStates[currentScreen]?.passed) return;
    goToScreen(currentScreen + 1);
  }, [currentScreen, goToScreen, screenStates]);

  const goPrev = useCallback(() => {
    goToScreen(currentScreen - 1);
  }, [currentScreen, goToScreen]);

  const completedScreens = useMemo(
    () =>
      screenStates
        .map((entry, index) => (entry.passed ? index + 1 : null))
        .filter((value): value is number => value !== null),
    [screenStates],
  );

  const canCheck =
    screen?.type === "quiz" || screen?.type === "exam"
      ? Boolean(state && !state.checked && !state.passed)
      : validation.pendingCount === 0 && !state?.passed;
  const canNext =
    Boolean(state?.passed) && currentScreen < shuffledScreens.length - 1;
  const isSelfWriting = screen?.type === "self-writing";
  const isExam = screen?.type === "exam";
  const isSubmittedTest = isSubmittedTestScreen(screen, state);
  const canRevealAnswerKey = Boolean(
    !isSelfWriting &&
      !isExam &&
      screen?.type !== "dictation" &&
      screen?.type !== "quiz" &&
      state &&
      !state.passed &&
      !state.answerKeyRevealed &&
      state.wrongAttempts >= 3,
  );

  const allScreensPassed = useMemo(
    () =>
      screenStates.length > 0 && screenStates.every((entry) => entry.passed),
    [screenStates],
  );

  return {
    lesson: lesson as PracticeLesson | null,
    screen,
    state,
    currentScreen,
    totalScreens: shuffledScreens.length,
    validation,
    hintOpen,
    selectedWordId,
    showAnswerKey,
    completedScreens,
    pendingCount: screen && state ? getPendingCount(screen, state) : 0,
    canCheck,
    canNext,
    canRevealAnswerKey,
    isSelfWriting,
    isQuiz: screen?.type === "quiz",
    isExam,
    isSubmittedTest,
    screenStates,
    allScreensPassed,
    setHintOpen,
    setSelectedWordId,
    setShowAnswerKey,
    assignAnswer,
    clearAnswer,
    setTextAnswer,
    reorderLines,
    checkAnswers,
    revealAnswerKey,
    resetScreen,
    goNext,
    goPrev,
    goToScreen,
  };
}
