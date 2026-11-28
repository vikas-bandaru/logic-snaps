import { UNITS } from "../../data/curriculum";
import {
  getFirstOpenLessonKey,
  isUnitDone,
  lessonKey,
} from "../../utils/curriculum";

interface LearningPathProps {
  done: Record<string, boolean>;
  devUnlockAll?: boolean;
  onStartLesson: (unitIndex: number, lessonIndex: number, key: string) => void;
}

type UnitState = "completed" | "current" | "upcoming";

export function LearningPath({
  done,
  devUnlockAll = false,
  onStartLesson,
}: LearningPathProps) {
  const openKey = getFirstOpenLessonKey(UNITS, done);
  const openUnitIndex = openKey ? Number(openKey.split("-")[0]) : -1;

  return (
    <div id="path" className="roadmap" aria-label="Learning roadmap">
      {UNITS.map((unit, unitIndex) => {
        const unitCompleted = isUnitDone(unit, unitIndex, done);
        const unitCurrent = !unitCompleted && unitIndex === openUnitIndex;
        const unitState: UnitState = unitCompleted
          ? "completed"
          : unitCurrent
            ? "current"
            : "upcoming";

        const doneCount = unit.lessons.filter((_, li) =>
          Boolean(done[lessonKey(unitIndex, li)]),
        ).length;

        const currentLesson = unitCurrent
          ? unit.lessons.find((_, li) => lessonKey(unitIndex, li) === openKey)
          : undefined;

        return (
          <article
            key={unit.id}
            className={`unit-card unit-card--${unitState} ${devUnlockAll ? "unit-card--dev" : ""}`}
            data-unit-state={unitState}
            aria-disabled={!devUnlockAll && unitState === "upcoming" ? "true" : undefined}
          >
            <div className="unit-rail" aria-hidden="true">
              <span className="unit-badge-dot">
                {unitState === "completed" ? "✓" : unit.id}
              </span>
              {unitIndex < UNITS.length - 1 && <span className="unit-rail-line" />}
            </div>

            <div className="unit-content">
              <header className="unit-head">
                <span className="unit-emoji" aria-hidden="true">
                  {unit.emoji}
                </span>
                <div className="unit-titles">
                  <h2>
                    Unit {unit.id} · {unit.title}
                  </h2>
                  {unitCurrent && currentLesson && (
                    <p className="unit-active-lesson">
                      Up next: <strong>{currentLesson.title}</strong>
                    </p>
                  )}
                </div>
                <span className={`unit-pill unit-pill--${unitState}`}>
                  {unitState === "completed"
                    ? "Done"
                    : unitState === "current"
                      ? `${doneCount}/${unit.lessons.length}`
                      : "Upcoming"}
                </span>
              </header>

              <div className="unit-track" role="list">
                {unit.lessons.map((lesson, lessonIndex) => {
                  const key = lessonKey(unitIndex, lessonIndex);
                  const isDone = Boolean(done[key]);
                  const isCurrent = key === openKey;
                  const isDisabled = !devUnlockAll && !isDone && !isCurrent;
                  const statusText = isDone
                    ? "complete"
                    : isCurrent
                      ? "start now"
                      : devUnlockAll
                        ? "dev unlocked"
                        : "locked";

                  return (
                    <div
                      key={key}
                      role="listitem"
                      className={`step-node ${
                        isDone
                          ? "step-node--done"
                          : isCurrent
                            ? "step-node--on"
                            : "step-node--disabled"
                      }`}
                    >
                      {isCurrent && (
                        <span className="start-tag" aria-hidden="true">
                          START
                        </span>
                      )}
                      <button
                        type="button"
                        className="dotbtn"
                        data-go={key}
                        disabled={isDisabled}
                        aria-label={`${lesson.title} (${statusText})`}
                        onClick={() => {
                          if (!isDisabled) {
                            onStartLesson(unitIndex, lessonIndex, key);
                          }
                        }}
                      >
                        <span aria-hidden="true">
                          {isDone ? "★" : isCurrent ? "▶" : lessonIndex + 1}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
