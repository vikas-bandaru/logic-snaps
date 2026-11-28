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
  onSolveDaily: (attempts: number) => void;
  onStartLesson: (unitIndex: number, lessonIndex: number, key: string) => void;
}

export function LearnView({
  theme,
  streak,
  done,
  dailySolvedAttempts,
  highlightDaily,
  onSolveDaily,
  onStartLesson,
}: LearnViewProps) {
  const totalLessons = UNITS.reduce((sum, u) => sum + u.lessons.length, 0);
  const completedLessons = Object.values(done).filter(Boolean).length;

  return (
    <section className="view view--learn" id="vLearn">
      <div className="roadmap-header">
        <h1>Your Roadmap</h1>
        <span className="roadmap-count">
          {completedLessons}/{totalLessons} snaps
        </span>
      </div>
      <DailyPuzzleCard
        theme={theme}
        streak={streak}
        solvedAttempts={dailySolvedAttempts}
        highlightOnMount={highlightDaily}
        onSolve={onSolveDaily}
      />
      <LearningPath done={done} onStartLesson={onStartLesson} />
    </section>
  );
}
