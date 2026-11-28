import { useState } from "react";
import { DAILY_PUZZLES } from "../../data/curriculum";
import { adaptDailyPuzzle } from "../../data/themeAdaptations";
import type { ThemeId } from "../../types/curriculum";
import { getDailyPuzzleIndex } from "../../utils/curriculum";
import { getTodayKey } from "../../utils/date";

interface DailyPuzzleCardProps {
  theme: ThemeId;
}

export function DailyPuzzleCard({ theme }: DailyPuzzleCardProps) {
  const [revealed, setRevealed] = useState(false);
  const puzzleIndex = getDailyPuzzleIndex(DAILY_PUZZLES.length, getTodayKey());
  const puzzle = adaptDailyPuzzle(puzzleIndex, DAILY_PUZZLES[puzzleIndex], theme);

  return (
    <section className="daily" aria-label="Daily puzzle">
      <div className="daily-icon" aria-hidden="true">
        🧠
      </div>
      <div className="daily-body">
        <div className="daily-top">
          <span className="daily-kicker">Daily puzzle</span>
          <button
            type="button"
            className="daily-toggle"
            id="dailyBtn"
            aria-expanded={revealed}
            onClick={() => setRevealed((prev) => !prev)}
          >
            {revealed ? "Hide answer" : "Reveal answer"}
          </button>
        </div>
        <p id="dailyQ">
          {revealed ? (
            <>
              {puzzle.q} <strong className="daily-ans">→ {puzzle.answer}</strong>
            </>
          ) : (
            puzzle.q
          )}
        </p>
      </div>
    </section>
  );
}
