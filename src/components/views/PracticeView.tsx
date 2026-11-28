import { UNITS } from "../../data/curriculum";
import { MAX_HEARTS } from "../../hooks/useProgress";
import type { ThemeId, UserProgress } from "../../types/curriculum";
import {
  formatHearts,
  getFirstOpenLessonKey,
  getPracticeSummary,
  getTrickyQuestions,
  getUnlockedUnitQuestions,
  isUnitDone,
} from "../../utils/curriculum";

interface PracticeViewProps {
  theme: ThemeId;
  progress: UserProgress;
  devUnlockAll?: boolean;
  onStartPractice: () => void;
  onStartTrickyPractice: () => void;
  onStartUnitPractice: (unitIndex: number) => void;
}

export function PracticeView({
  theme,
  progress,
  devUnlockAll = false,
  onStartPractice,
  onStartTrickyPractice,
  onStartUnitPractice,
}: PracticeViewProps) {
  const summary = getPracticeSummary(UNITS, progress.done, 8);
  const openKey = getFirstOpenLessonKey(UNITS, progress.done);
  const heartsNeeded = MAX_HEARTS - progress.hearts;
  const trickyCount = getTrickyQuestions(UNITS, progress.trickyIds ?? []).length;
  const isKidsShield = theme === "kids";

  return (
    <section className="view view--practice" id="vPractice">
      <div className="roadmap-header">
        <h1>Practice Arena</h1>
        <span className="roadmap-count">
          {summary.unlockedPool.length} puzzles unlocked
        </span>
      </div>

      {/* Status strip */}
      <div className="practice-stats">
        <div className="practice-stat">
          <span className="practice-stat-lbl">
            {isKidsShield ? "Kids Shield" : "Hearts"}
          </span>
          {isKidsShield ? (
            <>
              <strong
                className="practice-shield"
                aria-label="Kids Shield: unlimited tries"
              >
                🛡️ Unlimited
              </strong>
              <small>Kids Shield active · zero lockouts</small>
            </>
          ) : (
            <>
              <strong
                className="practice-hearts"
                aria-label={`${progress.hearts} of ${MAX_HEARTS} hearts`}
              >
                {formatHearts(progress.hearts, MAX_HEARTS)}
              </strong>
              <small>
                {heartsNeeded === 0
                  ? "Full hearts"
                  : `${heartsNeeded} missing · finish a set to refill`}
              </small>
            </>
          )}
        </div>
        <div className="practice-stat">
          <span className="practice-stat-lbl">Unlocked pool</span>
          <strong>
            {summary.unlockedLessonCount}/{summary.totalLessonCount} lessons
          </strong>
          <small>
            {summary.completedLessonCount === 0
              ? "Starter lesson ready"
              : `${summary.completedLessonCount} completed`}
          </small>
        </div>
      </div>

      {/* Tricky Snaps mistake vault */}
      <article
        className={`card practice-tricky ${trickyCount === 0 ? "practice-tricky--clear" : ""}`}
        aria-label="Tricky Snaps mistake vault"
      >
        <div className="practice-hero-top">
          <h2>Tricky Snaps</h2>
          <span
            className={`unit-pill ${trickyCount > 0 ? "unit-pill--tricky" : "unit-pill--done"}`}
          >
            {trickyCount === 0
              ? "Vault clear"
              : `${trickyCount} ${trickyCount === 1 ? "puzzle" : "puzzles"} saved`}
          </span>
        </div>
        <p className="muted small practice-hero-desc">
          {trickyCount === 0
            ? "Missed puzzles from lessons and drills land here automatically so you can master them later."
            : `Revisit the ${trickyCount} ${trickyCount === 1 ? "puzzle" : "puzzles"} you slipped on. Solve one here to clear it from your vault.`}
        </p>
        {trickyCount > 0 && (
          <button
            type="button"
            className="btn practice-tricky-cta"
            id="startTrickyPractice"
            onClick={onStartTrickyPractice}
          >
            Clear {trickyCount} tricky{" "}
            {trickyCount === 1 ? "puzzle" : "puzzles"}
          </button>
        )}
      </article>

      {/* Primary mixed practice card */}
      <article className="card practice-hero">
        <div className="practice-hero-top">
          <h2>Mixed Review</h2>
          <span className="unit-pill unit-pill--current">
            {summary.mixedCount} {summary.mixedCount === 1 ? "puzzle" : "puzzles"}
          </span>
        </div>
        <p className="muted small practice-hero-desc">
          {summary.completedLessonCount === 0
            ? `You haven't completed a lesson yet, so this starter warm-up mixes all ${summary.mixedCount} puzzles from Lesson 1. Unlock more lessons to grow the mix up to 8!`
            : `Shuffles ${summary.mixedCount} puzzles from your ${summary.unlockedLessonCount} unlocked lessons. Missed puzzles loop back until you solve them.`}
        </p>
        <div className="practice-perks" aria-label="Practice benefits">
          <span>♥ No heart loss</span>
          <span>🔄 Retry misses</span>
          <span>⚡ +15 XP &amp; refill</span>
        </div>
        <button
          type="button"
          className="btn practice-cta"
          id="startPractice"
          onClick={onStartPractice}
        >
          Start {summary.mixedCount}{" "}
          {summary.mixedCount === 1 ? "puzzle" : "puzzles"}
        </button>
      </article>

      {/* Unit-specific drills */}
      <div className="practice-section-head">
        <h2>Drill by Unit</h2>
        <span className="small muted">5-puzzle focused sets</span>
      </div>
      <div className="practice-units">
        {UNITS.map((unit, unitIndex) => {
          const unlocked = getUnlockedUnitQuestions(
            unit,
            unitIndex,
            progress.done,
            openKey,
          );
          const completed = isUnitDone(unit, unitIndex, progress.done);
          const poolCount = devUnlockAll
            ? unit.lessons.reduce((sum, l) => sum + l.questions.length, 0)
            : unlocked.length;
          const isAvailable = poolCount > 0;
          const drillCount = Math.min(5, poolCount);

          return (
            <div
              key={unit.id}
              className={`practice-unit-row ${
                !isAvailable
                  ? "practice-unit-row--disabled"
                  : completed
                    ? "practice-unit-row--done"
                    : ""
              }`}
              aria-disabled={!isAvailable ? "true" : undefined}
            >
              <span className="practice-unit-emoji" aria-hidden="true">
                {unit.emoji}
              </span>
              <div className="practice-unit-info">
                <strong>
                  Unit {unit.id} · {unit.title}
                </strong>
                <small>
                  {isAvailable
                    ? `${poolCount} puzzles unlocked`
                    : "Complete earlier units to unlock"}
                </small>
              </div>
              {isAvailable ? (
                <button
                  type="button"
                  className="btn btn--ghost practice-drill-btn"
                  aria-label={`Drill Unit ${unit.id}: ${unit.title} (${drillCount} puzzles)`}
                  onClick={() => onStartUnitPractice(unitIndex)}
                >
                  {drillCount} puzzles
                </button>
              ) : (
                <span className="unit-pill unit-pill--upcoming">Upcoming</span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
