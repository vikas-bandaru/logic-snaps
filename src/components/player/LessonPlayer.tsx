import { useCallback, useEffect, useMemo, useState } from "react";
import { adaptQuestion } from "../../data/themeAdaptations";
import { MAX_HEARTS } from "../../hooks/useProgress";
import type { LessonContext, Question, ThemeId } from "../../types/curriculum";
import { formatHearts } from "../../utils/curriculum";
import { getQuestionNudge } from "../../utils/nudge";
import { FeedbackSheet } from "./FeedbackSheet";
import { QuestionRenderer } from "./questions/QuestionRenderer";

interface LessonPlayerProps {
  theme: ThemeId;
  context: LessonContext;
  initialQuestions: Question[];
  hearts: number;
  onLoseHeart: () => void;
  onMissQuestion?: (questionId: string) => void;
  onClearTricky?: (questionId: string) => void;
  onQuit: () => void;
  onFinish: (stats: { won: boolean; asked: number; right: number }) => void;
}

export function LessonPlayer({
  theme,
  context,
  initialQuestions,
  hearts,
  onLoseHeart,
  onMissQuestion,
  onClearTricky,
  onQuit,
  onFinish,
}: LessonPlayerProps) {
  const [queue, setQueue] = useState<Question[]>(() => initialQuestions.slice());
  const [questionIndex, setQuestionIndex] = useState(0);
  const [initialCount] = useState(() => initialQuestions.length);
  const [asked, setAsked] = useState(0);
  const [right, setRight] = useState(0);

  const [answerCorrect, setAnswerCorrect] = useState<boolean | null>(null);
  const [locked, setLocked] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [lastOutcome, setLastOutcome] = useState(true);
  const [heartsRemaining, setHeartsRemaining] = useState(hearts);
  const [nudgeOpen, setNudgeOpen] = useState(false);

  const isKidsShield = theme === "kids";
  const losesHearts = context.costHearts && !isKidsShield;

  const rawQuestion = queue[questionIndex];
  const currentQuestion = useMemo(
    () => (rawQuestion ? adaptQuestion(rawQuestion, theme) : undefined),
    [rawQuestion, theme],
  );
  const nudgeText = useMemo(
    () => (currentQuestion ? getQuestionNudge(currentQuestion, theme) : ""),
    [currentQuestion, theme],
  );

  useEffect(() => {
    if (!locked && currentQuestion?.type !== "circuit") {
      setAnswerCorrect(null);
    }
  }, [theme, locked, currentQuestion?.type]);

  const progressPct = Math.round(
    (questionIndex / Math.max(initialCount, queue.length)) * 100,
  );

  const handleAnswerChange = useCallback((isCorrect: boolean | null) => {
    setAnswerCorrect(isCorrect);
  }, []);

  const handleCheck = () => {
    if (locked || answerCorrect === null || !rawQuestion) return;

    const ok = answerCorrect;
    setLocked(true);
    setAsked((prev) => prev + 1);
    if (ok) {
      setRight((prev) => prev + 1);
      if (context.mode === "tricky" && rawQuestion.id) {
        onClearTricky?.(rawQuestion.id);
      }
    } else {
      if (rawQuestion.id) {
        onMissQuestion?.(rawQuestion.id);
      }
      if (losesHearts) {
        setHeartsRemaining((prev) => Math.max(0, prev - 1));
        onLoseHeart();
      }
      setQueue((prev) => [...prev, rawQuestion]);
    }
    setLastOutcome(ok);
    setSheetOpen(true);
  };

  const handleNext = () => {
    setSheetOpen(false);
    if (losesHearts && heartsRemaining === 0) {
      onFinish({ won: false, asked, right });
      return;
    }

    const nextIndex = questionIndex + 1;
    if (nextIndex >= queue.length) {
      onFinish({ won: true, asked, right });
    } else {
      setQuestionIndex(nextIndex);
      setLocked(false);
      setAnswerCorrect(null);
      setNudgeOpen(false);
    }
  };

  if (!currentQuestion) return null;

  return (
    <>
      <section className="player-shell" id="vPlay" inert={sheetOpen}>
        <div className="pbar">
          <button
            type="button"
            id="quit"
            className="quit-btn"
            aria-label="Quit lesson"
            onClick={onQuit}
          >
            ✕
          </button>
          <div
            className="track"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="fill" id="pfill" style={{ width: `${progressPct}%` }} />
          </div>
          {isKidsShield ? (
            <span
              className="meter shield"
              id="pHearts"
              aria-label="Kids Shield: unlimited tries"
            >
              🛡️ Shield
            </span>
          ) : (
            <span
              className="meter h"
              id="pHearts"
              aria-label={`Hearts: ${heartsRemaining} of ${MAX_HEARTS}`}
            >
              {formatHearts(heartsRemaining, MAX_HEARTS)}
            </span>
          )}
        </div>

        <div className="view player-body">
          <p className="small muted player-tag" id="pTag">
            {context.title} · puzzle {questionIndex + 1} of {queue.length}
          </p>
          <h1 className="q" id="pQ">
            {currentQuestion.q}
          </h1>
          <div className="nudge-row">
            <button
              type="button"
              className="nudge-btn"
              aria-expanded={nudgeOpen}
              onClick={() => setNudgeOpen((prev) => !prev)}
            >
              {nudgeOpen
                ? isKidsShield
                  ? "Hide hint"
                  : "Hide nudge"
                : isKidsShield
                  ? "💡 Need a hint?"
                  : "💡 Need a nudge?"}
            </button>
          </div>
          {nudgeOpen && (
            <p className="nudge-box" role="note">
              {nudgeText}
            </p>
          )}
          <div id="pBody">
            <QuestionRenderer
              key={`${questionIndex}-${theme}-${currentQuestion.q}`}
              question={currentQuestion}
              locked={locked}
              onAnswerChange={handleAnswerChange}
            />
          </div>
        </div>

        <div className="player-footer">
          <button
            type="button"
            className="btn check-btn"
            id="check"
            disabled={answerCorrect === null || locked}
            onClick={handleCheck}
          >
            CHECK
          </button>
        </div>
      </section>

      <FeedbackSheet
        open={sheetOpen}
        isCorrect={lastOutcome}
        explanation={currentQuestion.why ?? ""}
        onNext={handleNext}
      />
    </>
  );
}
