"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { DiagonalCard } from "@/components/ui/DiagonalCard";
import {
  type QuizId,
  useCourseProgress,
} from "@/context/CourseProgressContext";
import { QUIZZES, TOTAL_QUIZ_QUESTIONS } from "@/data/quizzesData";
import { youtubeTimestampUrl } from "@/data/videoData";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function QuizModule() {
  const {
    hydrated,
    state,
    selectQuizOption,
    setQuizStepIndex,
    completeQuiz,
    resetQuiz,
    communityStats,
    authConfigured,
    user,
  } = useCourseProgress();
  const [activeQuizId, setActiveQuizId] = useState<QuizId>("quiz-1");

  const activeQuiz = QUIZZES.find((q) => q.id === activeQuizId) ?? QUIZZES[0];
  const answers = hydrated ? state.quizAnswers[activeQuiz.id] : {};
  const rawStep = hydrated ? state.quizStep[activeQuiz.id] : 0;
  const currentStep = Math.min(Math.max(0, rawStep), activeQuiz.questions.length - 1);
  const isCompleted = hydrated ? state.quizCompleted[activeQuiz.id] : false;

  const currentQuestion = activeQuiz.questions[currentStep];
  const selectedOption = Object.prototype.hasOwnProperty.call(answers, currentQuestion.id)
    ? answers[currentQuestion.id]
    : undefined;
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === currentQuestion.correctIndex;

  // Score calculation for active quiz
  const activeAnsweredCount = Object.keys(answers).length;
  const activeCorrectCount = activeQuiz.questions.reduce((sum, q) => {
    const picked = answers[q.id];
    return picked === q.correctIndex ? sum + 1 : sum;
  }, 0);
  const activePct = Math.round((activeCorrectCount / activeQuiz.questions.length) * 100);

  // Global stats across all 3 quizzes
  const totalAnswered = hydrated
    ? QUIZZES.reduce((sum, quiz) => sum + Object.keys(state.quizAnswers[quiz.id]).length, 0)
    : 0;
  const totalCorrect = hydrated
    ? QUIZZES.reduce(
        (sum, quiz) =>
          sum +
          quiz.questions.reduce(
            (qSum, q) => (state.quizAnswers[quiz.id][q.id] === q.correctIndex ? qSum + 1 : qSum),
            0
          ),
        0
      )
    : 0;

  const handleNext = () => {
    if (currentStep + 1 < activeQuiz.questions.length) {
      setQuizStepIndex(activeQuiz.id, currentStep + 1);
    } else {
      completeQuiz(activeQuiz.id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="micro-label rounded-full border border-charcoal bg-ochre px-3 py-1 text-charcoal">
            Assessment Hub
          </span>
          <span className="micro-label rounded-full border border-hairline bg-ivory px-3 py-1 text-stone">
            3 Separate Quizzes · {TOTAL_QUIZ_QUESTIONS} Approved Questions
          </span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
              Test Your Moral Psychology Intuition
            </h1>
            <p className="text-sm leading-relaxed text-stone sm:text-base">
              Every distractor is crafted to sound partly true—just like real-world debates. Once
              you pick an answer, it locks so the tailored feedback is earned. Retake any quiz
              whenever you like.
            </p>
          </div>

          <div className="border border-charcoal bg-ivory px-5 py-3 text-right callout-diag">
            <div className="micro-label text-pine">Combined Score</div>
            <div className="text-2xl font-extrabold text-charcoal">
              {totalCorrect} / {TOTAL_QUIZ_QUESTIONS}
            </div>
            <div className="text-[11px] font-semibold text-stone">
              {totalAnswered} answered so far
            </div>
          </div>
        </div>
      </header>

      {/* 3-Quiz Selector Capsule Dashboard */}
      <div className="grid gap-4 md:grid-cols-3">
        {QUIZZES.map((quiz) => {
          const qAnswers = hydrated ? state.quizAnswers[quiz.id] : {};
          const qDoneCount = Object.keys(qAnswers).length;
          const qCorrectCount = quiz.questions.reduce(
            (sum, q) => (qAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
            0
          );
          const qPct = Math.round((qDoneCount / quiz.questions.length) * 100);
          const isActive = activeQuizId === quiz.id;
          const qCompleted = hydrated && state.quizCompleted[quiz.id];

          return (
            <button
              key={quiz.id}
              type="button"
              onClick={() => setActiveQuizId(quiz.id)}
              className={`cursor-pointer border p-4 text-left transition-colors ${
                quiz.id === "quiz-2" ? "card-diag-b" : "card-diag-a"
              } ${
                isActive
                  ? "border-charcoal bg-pine text-ivory"
                  : "border-hairline bg-ivory text-charcoal hover:border-charcoal hover:bg-ochre-soft"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`micro-label ${isActive ? "text-ochre" : "text-pine"}`}
                >
                  {quiz.shortLabel} · {quiz.questions.length} Qs
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? "border-ochre bg-pine-dark text-ochre"
                      : qCompleted
                        ? "border-pine bg-pine-soft text-pine"
                        : "border-hairline bg-parchment text-stone"
                  }`}
                >
                  {qCompleted
                    ? `Done · ${qCorrectCount}/${quiz.questions.length}`
                    : `${qDoneCount}/${quiz.questions.length}`}
                </span>
              </div>
              <div className="mt-2 text-base font-extrabold leading-snug">
                {quiz.title}
              </div>
              <div
                className={`mt-1 text-xs ${isActive ? "text-ivory/85" : "text-stone"}`}
              >
                {quiz.actRange}
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full border border-charcoal bg-parchment">
                <div
                  className={`h-full transition-all duration-300 ${
                    isActive ? "bg-ochre" : "bg-pine"
                  }`}
                  style={{ width: `${qPct}%` }}
                />
              </div>
              {communityStats.quizzes[quiz.id].completions > 0 && (
                <div
                  className={`mt-2 text-[11px] font-semibold ${
                    isActive ? "text-ivory/85" : "text-stone"
                  }`}
                >
                  Community avg: {communityStats.quizzes[quiz.id].averagePct}% ·{" "}
                  {communityStats.quizzes[quiz.id].completions} completed
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Quiz Container */}
      {!isCompleted ? (
        <DiagonalCard variant="sage" corner="a" border="charcoal" className="p-5 sm:p-8">
          {/* Top Quiz Status Strip */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/30 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-charcoal bg-ochre px-3.5 py-1 text-xs font-extrabold text-charcoal">
                {activeQuiz.shortLabel}: Q{currentQuestion.number} of{" "}
                {activeQuiz.questions.length}
              </span>
              <span className="rounded-full border border-hairline bg-ivory px-3 py-1 text-xs font-bold text-pine">
                Live Score: {activeCorrectCount} / {activeAnsweredCount}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={youtubeTimestampUrl(currentQuestion.timestampSeconds)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-xs font-bold text-charcoal hover:border-charcoal"
              >
                {currentQuestion.chapter} · {currentQuestion.timestampLabel}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => resetQuiz(activeQuiz.id)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-xs font-semibold text-stone hover:border-charcoal hover:text-charcoal"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset Quiz
              </button>
            </div>
          </div>

          {/* Horizontal Sequential Step Dots */}
          <div
            className="mb-6 flex flex-wrap items-center gap-1.5"
            aria-label="Question progress"
          >
            {activeQuiz.questions.map((q, idx) => {
              const picked = answers[q.id];
              const qAnswered = picked !== undefined;
              const qRight = qAnswered && picked === q.correctIndex;
              const isCurrent = idx === currentStep;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuizStepIndex(activeQuiz.id, idx)}
                  aria-label={`Jump to question ${idx + 1}`}
                  className={`h-7 min-w-[28px] cursor-pointer rounded-full border px-2 text-xs font-bold transition-colors ${
                    isCurrent
                      ? "border-charcoal bg-charcoal text-ivory"
                      : qRight
                        ? "border-pine bg-pine text-ivory"
                        : qAnswered
                          ? "border-terracotta bg-terracotta text-ivory"
                          : "border-hairline bg-ivory text-stone hover:border-charcoal"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Horizontal Question Layout (Left: Stem, Right: Choices) */}
          <div
            key={currentQuestion.id}
            className="grid gap-6 lg:grid-cols-12 animate-slide-reveal"
          >
            <div className="flex flex-col justify-between gap-4 border border-charcoal bg-ivory p-5 lg:col-span-5 callout-diag">
              <div className="space-y-2.5">
                <div className="micro-label text-pine">
                  {currentQuestion.title}
                </div>
                <h2 className="text-lg font-extrabold leading-snug text-charcoal sm:text-xl">
                  {currentQuestion.stem}
                </h2>
              </div>

              <div className="space-y-2 border-t border-hairline pt-3">
                <div className="flex justify-between text-[11px] font-bold text-stone">
                  <span>Quiz progress</span>
                  <span>
                    {activeAnsweredCount} / {activeQuiz.questions.length} answered
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full border border-charcoal bg-parchment">
                  <div
                    className="h-full bg-pine transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        (activeAnsweredCount / activeQuiz.questions.length) * 100
                      )}%`,
                    }}
                  />
                </div>
                <p className="text-[11px] text-stone">
                  Select one choice on the right to lock your answer and reveal specific feedback.
                </p>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {currentQuestion.options.map((optText, idx) => {
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentQuestion.correctIndex;

                let stateClasses =
                  "border-charcoal bg-ivory text-charcoal hover:bg-ochre-soft";
                if (isAnswered) {
                  if (isSelected && isRightOption) {
                    stateClasses = "border-pine bg-pine-soft text-charcoal";
                  } else if (isSelected && !isRightOption) {
                    stateClasses = "border-terracotta bg-terracotta-soft text-charcoal";
                  } else if (isRightOption) {
                    stateClasses = "border-pine bg-ivory text-charcoal";
                  } else {
                    stateClasses = "border-hairline bg-parchment/80 text-stone";
                  }
                }

                return (
                  <button
                    key={OPTION_LETTERS[idx]}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => selectQuizOption(activeQuiz.id, currentQuestion.id, idx)}
                    className={`flex w-full items-start gap-3 border p-4 text-left transition-colors callout-diag ${stateClasses} ${
                      isAnswered ? "cursor-default" : "cursor-pointer"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-extrabold ${
                        isAnswered && isRightOption
                          ? "border-pine bg-pine text-ivory"
                          : isAnswered && isSelected && !isRightOption
                            ? "border-terracotta bg-terracotta text-ivory"
                            : "border-charcoal bg-ochre-soft text-charcoal"
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="flex-1 text-sm font-medium leading-relaxed">
                      {optText}
                    </span>
                    {isAnswered && isRightOption && (
                      <CheckCircle2
                        className="mt-1 h-5 w-5 shrink-0 text-pine"
                        aria-label="Correct option"
                      />
                    )}
                    {isAnswered && isSelected && !isRightOption && (
                      <XCircle
                        className="mt-1 h-5 w-5 shrink-0 text-terracotta"
                        aria-label="Incorrect selection"
                      />
                    )}
                  </button>
                );
              })}

              {/* Specific Per-Option Feedback Callout */}
              {isAnswered && selectedOption !== undefined && (
                <div
                  className={`border p-4 callout-diag animate-slide-reveal ${
                    isCorrect
                      ? "border-pine bg-ivory"
                      : "border-terracotta bg-ivory"
                  }`}
                >
                  <div
                    className={`micro-label ${
                      isCorrect ? "text-pine" : "text-terracotta"
                    }`}
                  >
                    {isCorrect
                      ? `Correct! You chose ${OPTION_LETTERS[selectedOption]}`
                      : `You chose ${OPTION_LETTERS[selectedOption]} · Correct answer is ${OPTION_LETTERS[currentQuestion.correctIndex]}`}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal">
                    {currentQuestion.feedback[selectedOption]}
                  </p>
                  {!isCorrect && (
                    <p className="mt-2 border-t border-hairline pt-2 text-xs leading-relaxed text-pine">
                      <strong>Why {OPTION_LETTERS[currentQuestion.correctIndex]} is right:</strong>{" "}
                      {currentQuestion.feedback[currentQuestion.correctIndex]}
                    </p>
                  )}
                </div>
              )}

              {/* Sequential Nav */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  disabled={currentStep === 0}
                  onClick={() => setQuizStepIndex(activeQuiz.id, currentStep - 1)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                    currentStep === 0
                      ? "cursor-not-allowed border-hairline bg-parchment text-stone/60"
                      : "cursor-pointer border-charcoal bg-ivory text-charcoal hover:bg-ochre-soft"
                  }`}
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={!isAnswered}
                  onClick={handleNext}
                  className={`inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-bold transition-colors ${
                    !isAnswered
                      ? "cursor-not-allowed border-hairline bg-parchment text-stone/70"
                      : "cursor-pointer border-charcoal bg-pine text-ivory hover:bg-pine-dark"
                  }`}
                >
                  {currentStep + 1 < activeQuiz.questions.length
                    ? "Next Question"
                    : "Finish & See Summary"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </DiagonalCard>
      ) : (
        /* Completed Summary View */
        <DiagonalCard variant="ochre" corner="b" border="charcoal" className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/30 pb-5">
            <div>
              <span className="micro-label text-pine">
                {activeQuiz.shortLabel} Complete
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-charcoal sm:text-3xl">
                {activeQuiz.title}
              </h2>
              <p className="mt-1 text-sm text-stone">
                You scored{" "}
                <strong className="text-charcoal">
                  {activeCorrectCount} out of {activeQuiz.questions.length} ({activePct}%)
                </strong>
                .{" "}
                {activePct >= 80
                  ? "Sharp rider—you spotted the subtle partial-truth traps."
                  : "Solid run! Review any missed items below and retake to lock them in."}
              </p>
              {communityStats.quizzes[activeQuiz.id].completions > 0 && (
                <div className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-full border border-charcoal bg-ivory px-3.5 py-1 text-xs font-bold text-charcoal">
                  <span>Your score: {activePct}%</span>
                  <span className="text-stone">vs.</span>
                  <span className="text-pine">
                    Community avg: {communityStats.quizzes[activeQuiz.id].averagePct}% (
                    {communityStats.quizzes[activeQuiz.id].completions} completed)
                  </span>
                </div>
              )}
              {authConfigured && !user && (
                <p className="mt-2 text-xs font-medium text-stone">
                  Sign in from the header to include your score in the community average.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => resetQuiz(activeQuiz.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-charcoal bg-ivory px-5 py-2.5 text-sm font-bold text-charcoal hover:bg-sage"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Retake {activeQuiz.shortLabel}
              </button>
              {activeQuizId !== "quiz-3" && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveQuizId(activeQuizId === "quiz-1" ? "quiz-2" : "quiz-3")
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-charcoal bg-pine px-5 py-2.5 text-sm font-bold text-ivory hover:bg-pine-dark"
                >
                  Next Quiz
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {activeQuiz.questions.map((q) => {
              const picked = answers[q.id];
              const right = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`border p-4 callout-diag ${
                    right ? "border-pine bg-ivory" : "border-terracotta bg-ivory"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="micro-label text-pine">
                      Q{q.number} · {q.chapter}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        right
                          ? "border-pine bg-pine-soft text-pine"
                          : "border-terracotta bg-terracotta-soft text-terracotta"
                      }`}
                    >
                      {right ? "Correct" : `Missed (${OPTION_LETTERS[q.correctIndex]})`}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-charcoal">{q.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-stone">
                    {q.feedback[q.correctIndex]}
                  </p>
                </div>
              );
            })}
          </div>
        </DiagonalCard>
      )}

      <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
        <Link
          href="/act-3"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-ivory px-5 py-2.5 text-sm font-bold text-charcoal hover:bg-ochre-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Act III
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-ochre px-5 py-2.5 text-sm font-bold text-charcoal hover:bg-ochre-soft"
        >
          Return to Overview
        </Link>
      </nav>
    </div>
  );
}
