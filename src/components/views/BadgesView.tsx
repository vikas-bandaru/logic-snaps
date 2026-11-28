import { UNITS } from "../../data/curriculum";
import {
  DAILY_XP_GOAL,
  DAILY_XP_GOAL_OPTIONS,
  MAX_STREAK_SHIELDS,
} from "../../hooks/useProgress";
import type { DailyXpGoal, UserProgress } from "../../types/curriculum";
import { isUnitDone } from "../../utils/curriculum";
import { getTodayKey } from "../../utils/date";

interface BadgesViewProps {
  progress: UserProgress;
  onSetDailyGoal: (goal: DailyXpGoal) => void;
}

const RING_CIRCUMFERENCE = 264;

export function BadgesView({ progress, onSetDailyGoal }: BadgesViewProps) {
  const dailyGoal = progress.dailyGoal ?? DAILY_XP_GOAL;
  const shields = progress.streakShields ?? 0;
  const shieldProtectedToday = progress.shieldProtectedDay === getTodayKey();
  const level = Math.floor(progress.xp / 100) + 1;
  const pct = Math.min(100, Math.round((progress.todayXp / dailyGoal) * 100));
  const strokeDashoffset = RING_CIRCUMFERENCE - (RING_CIRCUMFERENCE * pct) / 100;

  return (
    <section className="view" id="vBadges">
      <div className="hero">
        <h1>Your progress</h1>
      </div>
      <div className="card ring card-spaced">
        <svg
          viewBox="0 0 100 100"
          width="96"
          height="96"
          role="img"
          aria-label={`Daily goal progress: ${pct}%`}
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="var(--ring-track)"
            strokeWidth="11"
          />
          <circle
            id="goalArc"
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="var(--cy)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 50 50)"
          />
          <text
            id="goalPct"
            x="50"
            y="56"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="20"
            fontFamily="var(--mono)"
          >
            {pct}%
          </text>
        </svg>
        <div className="goal-meta">
          <h2 className="card-title">Daily goal · {dailyGoal} XP</h2>
          <p className="muted small card-meta" id="goalLine">
            {progress.todayXp} of {dailyGoal} XP today
          </p>
          <p className="muted small card-meta-sub" id="levelLine">
            Level {level} · {progress.xp} XP total · {progress.xp % 100}/100 to next
          </p>
          <div className="goal-picker" role="group" aria-label="Daily XP goal">
            {DAILY_XP_GOAL_OPTIONS.map((goal) => (
              <button
                key={goal}
                type="button"
                className="goal-chip"
                aria-pressed={dailyGoal === goal}
                onClick={() => onSetDailyGoal(goal)}
              >
                {goal} XP
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="card card-spaced shield-card">
        <div className="practice-hero-top">
          <h2 className="card-title">Streak Shields</h2>
          <span className="unit-pill unit-pill--shield">
            🛡️ {shields}/{MAX_STREAK_SHIELDS}
          </span>
        </div>
        <p className="muted small card-meta">
          {shieldProtectedToday
            ? "Your Streak Shield protected your streak after a missed day!"
            : "Hit your daily XP goal to earn a Streak Shield (max 2). It automatically protects your streak if you miss a day."}
        </p>
      </div>
      <div className="card">
        <h2 className="card-title">Unit badges</h2>
        <p className="muted small card-meta">
          Finish every lesson in a unit to earn its badge.
        </p>
        <div className="badges" id="badgeGrid">
          {UNITS.map((unit, unitIndex) => {
            const earned = isUnitDone(unit, unitIndex, progress.done);
            return (
              <div
                key={unit.id}
                className={`badge2 ${earned ? "got" : ""}`}
                aria-label={`${unit.title}: ${earned ? "earned" : "locked"}`}
              >
                <em aria-hidden="true">{unit.emoji}</em>
                <span>{unit.title}</span>
              </div>
            );
          })}
        </div>
      </div>
      <footer className="foot">
        <span>Made with ❤️ by Vikas Bandaru</span>
        <span className="foot-sep" aria-hidden="true">
          ·
        </span>
        <a
          href="https://www.instagram.com/logic.snaps/"
          target="_blank"
          rel="noopener noreferrer"
          className="foot-link"
          aria-label="Follow @logic.snaps on Instagram for daily puzzles"
        >
          <svg
            className="foot-ig"
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          <span>@logic.snaps</span>
        </a>
      </footer>
    </section>
  );
}
