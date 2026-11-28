import { type FormEvent, useEffect, useRef, useState } from "react";
import { DAILY_PUZZLES } from "../../data/curriculum";
import { adaptDailyPuzzle } from "../../data/themeAdaptations";
import { DAILY_PUZZLE_XP } from "../../hooks/useProgress";
import type { ThemeId } from "../../types/curriculum";
import {
  buildDailyShareText,
  getDailyPuzzleIndex,
  isDailyGuessCorrect,
} from "../../utils/curriculum";
import { getTodayKey } from "../../utils/date";

const DAILY_TOPICS = [
  "Sequence",
  "Price Trap",
  "Matchstick",
  "Fibonacci",
  "Logic Gate",
  "Handshakes",
  "Clock Angle",
];

interface DailyPuzzleCardProps {
  theme: ThemeId;
  streak: number;
  solvedAttempts?: number;
  highlightOnMount?: boolean;
  onSolve: (attempts: number) => void;
}

export function DailyPuzzleCard({
  theme,
  streak,
  solvedAttempts,
  highlightOnMount = false,
  onSolve,
}: DailyPuzzleCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [guess, setGuess] = useState("");
  const [wrongCount, setWrongCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  const todayKey = getTodayKey();
  const puzzleIndex = getDailyPuzzleIndex(DAILY_PUZZLES.length, todayKey);
  const nextIndex = (puzzleIndex + 1) % DAILY_PUZZLES.length;
  const nextTopic = DAILY_TOPICS[nextIndex] ?? "Logic";
  const puzzle = adaptDailyPuzzle(puzzleIndex, DAILY_PUZZLES[puzzleIndex], theme);
  const isSolved = typeof solvedAttempts === "number" && solvedAttempts > 0;

  useEffect(() => {
    if (!highlightOnMount) return;
    cardRef.current?.scrollIntoView?.({ block: "nearest" });
    if (!isSolved && !revealed) {
      inputRef.current?.focus();
    }
  }, [highlightOnMount, isSolved, revealed]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (isSolved || !guess.trim()) return;

    const nextAttempt = wrongCount + 1;
    if (isDailyGuessCorrect(guess, puzzle.answer)) {
      onSolve(nextAttempt);
      setGuess("");
      setWrongCount(0);
    } else {
      setWrongCount(nextAttempt);
    }
  };

  const handleShare = async () => {
    if (!isSolved) return;
    const text = buildDailyShareText({
      puzzleNumber: puzzleIndex + 1,
      attempts: solvedAttempts,
      streak,
    });
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <section
      ref={cardRef}
      className={`daily ${highlightOnMount ? "daily--highlight" : ""} ${
        isSolved ? "daily--solved" : ""
      }`}
      aria-label="Daily puzzle"
    >
      <div className="daily-icon" aria-hidden="true">
        {isSolved ? "✅" : "🧠"}
      </div>
      <div className="daily-body">
        <div className="daily-top">
          <span className="daily-kicker">
            Daily puzzle {!isSolved && `· +${DAILY_PUZZLE_XP} XP`}
          </span>

          {isSolved ? (
            <div className="daily-actions">
              <span className="daily-solved-badge">
                Solved in {solvedAttempts} {solvedAttempts === 1 ? "try" : "tries"}
              </span>
              {theme !== "kids" && (
                <button
                  type="button"
                  className="daily-toggle daily-share"
                  onClick={handleShare}
                >
                  {copied ? "Copied!" : "Share"}
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              className="daily-toggle"
              id="dailyBtn"
              aria-expanded={revealed}
              onClick={() => setRevealed((prev) => !prev)}
            >
              {revealed ? "Hide answer" : "Reveal answer"}
            </button>
          )}
        </div>

        <p id="dailyQ">
          {isSolved || revealed ? (
            <>
              {puzzle.q} <strong className="daily-ans">→ {puzzle.answer}</strong>
            </>
          ) : (
            puzzle.q
          )}
        </p>

        {isSolved && (
          <p className="daily-teaser">
            🔮 Up tomorrow: Daily #{nextIndex + 1} ({nextTopic})
          </p>
        )}

        {!isSolved && !revealed && (
          <form className="daily-form" onSubmit={handleSubmit}>
            <label htmlFor="dailyInput" className="visually-hidden">
              Your answer for today&apos;s daily puzzle
            </label>
            <input
              ref={inputRef}
              id="dailyInput"
              type="text"
              className="daily-input"
              placeholder="Type your answer…"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
            />
            <button
              type="submit"
              className="daily-check"
              disabled={!guess.trim()}
            >
              Check
            </button>
          </form>
        )}

        {!isSolved && !revealed && wrongCount > 0 && (
          <p className="daily-feedback" role="status">
            Not quite — try again or reveal the answer.
          </p>
        )}
      </div>
    </section>
  );
}
