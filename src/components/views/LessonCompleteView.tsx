import type { LessonResult } from "../../types/curriculum";

interface LessonCompleteViewProps {
  result: LessonResult;
  onContinue: () => void;
}

export function LessonCompleteView({ result, onContinue }: LessonCompleteViewProps) {
  const title = result.won
    ? result.costHearts
      ? "Lesson complete!"
      : "Practice done — hearts refilled!"
    : "Out of hearts";

  const subtitle = result.won
    ? result.title
    : "Run a practice set to refill your hearts and try again.";

  return (
    <section className="view" id="vDone">
      <div className="done">
        <div className="big" aria-hidden="true">
          {result.won ? "🏆" : "💔"}
        </div>
        <h1 id="dTitle">{title}</h1>
        <p className="muted" id="dSub">
          {subtitle}
        </p>
        <div className="statrow">
          <div>
            <b id="dXp">+{result.xpEarned}</b>
            <span>XP earned</span>
          </div>
          <div>
            <b id="dAcc">{result.accuracy}%</b>
            <span>Accuracy</span>
          </div>
          <div>
            <b id="dStreak">{result.streak}</b>
            <span>Day streak</span>
          </div>
        </div>
        <button
          type="button"
          className="btn done-btn"
          id="dBack"
          onClick={onContinue}
        >
          Continue
        </button>
      </div>
    </section>
  );
}
