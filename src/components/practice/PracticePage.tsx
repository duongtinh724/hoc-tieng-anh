"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Result } from "antd";
import { HintDrawer } from "@/components/practice/shell/HintDrawer";
import { PracticeFooter } from "@/components/practice/shell/PracticeFooter";
import { PracticeHeader } from "@/components/practice/shell/PracticeHeader";
import { PracticeAntdProvider } from "@/components/practice/PracticeAntdProvider";
import { ScreenRenderer } from "@/components/practice/exercises/ScreenRenderer";
import { hasPracticeLesson } from "@/data/practice";
import { usePracticeSession } from "@/hooks/usePracticeSession";
import { gradeExam } from "@/lib/practice/grade-exam";
import {
  isPracticeSessionOpen,
  PRACTICE_LOCKED_MESSAGE,
} from "@/lib/practice/practice-unlock";

interface PracticePageProps {
  month: number;
  day: number;
  onClose: () => void;
  onComplete?: () => void;
  onQuizScore?: (score: number) => void;
}

export function PracticePage({ month, day, onClose, onComplete, onQuizScore }: PracticePageProps) {
  const locked = hasPracticeLesson(month, day) && !isPracticeSessionOpen(month, day);
  const session = usePracticeSession(month, day);
  const completionRecordedRef = useRef(false);
  const quizRecordedRef = useRef(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const onQuizScoreRef = useRef(onQuizScore);
  onCompleteRef.current = onComplete;
  onQuizScoreRef.current = onQuizScore;

  const totalScreens = session.totalScreens || session.lesson?.meta.totalScreens || 0;

  useEffect(() => {
    completionRecordedRef.current = false;
    quizRecordedRef.current = false;
    setQuizStarted(false);
  }, [month, day]);

  useEffect(() => {
    if (!session.allScreensPassed || completionRecordedRef.current) return;
    completionRecordedRef.current = true;
    onCompleteRef.current?.();
  }, [session.allScreensPassed]);

  useEffect(() => {
    const screen = session.screen;
    const state = session.state;
    if (!screen || !state?.checked || (screen.type !== "quiz" && screen.type !== "exam")) {
      quizRecordedRef.current = false;
      return;
    }
    if (quizRecordedRef.current) return;
    quizRecordedRef.current = true;
    if (screen.type === "exam") {
      onQuizScoreRef.current?.(gradeExam(screen, state).total);
      return;
    }
    const correct = screen.questions.filter(
      (question) => state.answers[question.id] === question.correctOptionId,
    ).length;
    const score = Math.round((correct / screen.questions.length) * 100) / 10;
    onQuizScoreRef.current?.(score);
  }, [
    session.screen,
    session.state?.checked,
    session.state?.passed,
    session.screen?.type,
  ]);

  return (
    <PracticeAntdProvider>
      {locked ? (
        <div className="practice-overlay">
          <Result
            status="warning"
            title={PRACTICE_LOCKED_MESSAGE}
            extra={
              <Button type="primary" onClick={onClose}>
                Quay lại
              </Button>
            }
          />
        </div>
      ) : !hasPracticeLesson(month, day) || !session.lesson || !session.screen || !session.state ? (
        <div className="practice-overlay">
          <Result
            status="info"
            title="Bài luyện tập cho ngày này chưa có."
            extra={
              <Button type="primary" onClick={onClose}>
                Quay lại bài học
              </Button>
            }
          />
        </div>
      ) : (
        <div className="practice-overlay">
          <div className={`practice-app${session.hintOpen ? " hint-open" : ""}`}>
            <PracticeHeader
              breadcrumb={session.lesson.meta.breadcrumb}
              currentScreen={session.currentScreen + 1}
              totalScreens={totalScreens}
              completedScreens={session.completedScreens}
              onGoToScreen={(screenNumber) =>
                session.goToScreen(screenNumber - 1)
              }
              onClose={onClose}
            />

            <main className="practice-main">
              <ScreenRenderer
                screen={session.screen}
                state={session.state}
                selectedWordId={session.selectedWordId}
                onSelectWord={session.setSelectedWordId}
                onAssign={session.assignAnswer}
                onClear={session.clearAnswer}
                onTextChange={session.setTextAnswer}
                onReorder={session.reorderLines}
                onCheck={session.checkAnswers}
                quizStarted={quizStarted}
                onQuizStart={() => setQuizStarted(true)}
                onReset={() => {
                  setQuizStarted(false);
                  session.resetScreen();
                }}
              />
            </main>

            <PracticeFooter
              currentScreen={session.currentScreen + 1}
              totalScreens={totalScreens}
              pendingCount={session.pendingCount}
              canCheck={session.isQuiz ? session.canCheck && quizStarted : session.canCheck}
              canNext={session.canNext}
              canRevealAnswerKey={session.canRevealAnswerKey}
              isSelfWriting={session.isSelfWriting}
              isQuiz={session.isQuiz}
              showSubmit={
                session.isExam
                  ? false
                  : !session.isQuiz || quizStarted || Boolean(session.state.passed)
              }
              passed={session.state.passed}
              answerKeyRevealed={session.state.answerKeyRevealed}
              showAnswerKey={session.showAnswerKey}
              onReset={() => {
                setQuizStarted(false);
                session.resetScreen();
              }}
              onToggleHint={() => session.setHintOpen(!session.hintOpen)}
              onCheck={session.checkAnswers}
              onRevealAnswerKey={session.revealAnswerKey}
              onNext={session.goNext}
              onPrev={session.goPrev}
              onShowAnswerKey={() => session.setShowAnswerKey(!session.showAnswerKey)}
            />

            <HintDrawer
              open={session.hintOpen}
              hints={session.lesson.hints}
              onClose={() => session.setHintOpen(false)}
            />
          </div>
        </div>
      )}
    </PracticeAntdProvider>
  );
}
