import { UNITS } from "../../data/curriculum";
import type { ThemeId } from "../../types/curriculum";
import { DailyPuzzleCard } from "./DailyPuzzleCard";
import { LearningPath } from "./LearningPath";

interface LearnViewProps {
  theme: ThemeId;
  streak: number;
  done: Record<string, boolean>;
  dailySolvedAttempts?: number;
  highlightDaily?: boolean;
  canUseDevMode?: boolean;
  devUnlockAll?: boolean;
  onToggleDevUnlock?: () => void;
  onSolveDaily: (attempts: number) => void;
  onStartLesson: (unitIndex: number, lessonIndex: number, key: string) => void;
}

export function LearnView({
  theme,
  streak,
  done,
  dailySolvedAttempts,
  highlightDaily,
  canUseDevMode = false,
  devUnlockAll = false,
  onToggleDevUnlock,
  onSolveDaily,
  onStartLesson,
}: LearnViewProps) {
  const totalLessons = UNITS.reduce((sum, u) => sum + u.lessons.length, 0);
  const completedLessons = Object.values(done).filter(Boolean).length;

  return (
    <section className="view view--learn" id="vLearn">
      <div className="roadmap-header">
        <h1>Your Roadmap</h1>
        <div className="roadmap-actions">
          {canUseDevMode && onToggleDevUnlock && (
            <button
              type="button"
              className={`dev-unlock-btn ${devUnlockAll ? "dev-unlock-btn--on" : ""}`}
              aria-pressed={devUnlockAll}
              onClick={onToggleDevUnlock}
            >
              {devUnlockAll ? "🧪 Dev: Unlocked" : "🧪 Dev: Unlock all"}
            </button>
          )}
          <span className="roadmap-count">
            {completedLessons}/{totalLessons} snaps
          </span>
        </div>
      </div>
      <DailyPuzzleCard
        theme={theme}
        streak={streak}
        solvedAttempts={dailySolvedAttempts}
        highlightOnMount={highlightDaily}
        onSolve={onSolveDaily}
      />
      <LearningPath
        done={done}
        devUnlockAll={devUnlockAll}
        onStartLesson={onStartLesson}
      />
    </section>
  );
}
