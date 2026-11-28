import type { Question, Unit } from "../types/curriculum";

export function lessonKey(unitIndex: number, lessonIndex: number): string {
  return `${unitIndex}-${lessonIndex}`;
}

export function isUnitDone(
  unit: Unit,
  unitIndex: number,
  done: Record<string, boolean>,
): boolean {
  return unit.lessons.every((_, lessonIndex) => Boolean(done[lessonKey(unitIndex, lessonIndex)]));
}

export function getFirstOpenLessonKey(
  units: Unit[],
  done: Record<string, boolean>,
): string | null {
  for (let u = 0; u < units.length; u++) {
    for (let l = 0; l < units[u].lessons.length; l++) {
      const key = lessonKey(u, l);
      if (!done[key]) return key;
    }
  }
  return null;
}

export function shuffle<T>(items: readonly T[]): T[] {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export interface PracticeSummary {
  unlockedPool: Question[];
  unlockedLessonCount: number;
  completedLessonCount: number;
  totalLessonCount: number;
  mixedCount: number;
}

export function getPracticeSummary(
  units: Unit[],
  done: Record<string, boolean>,
  maxCount: number = 8,
): PracticeSummary {
  const open = getFirstOpenLessonKey(units, done);
  const unlockedPool: Question[] = [];
  let unlockedLessonCount = 0;
  let completedLessonCount = 0;
  let totalLessonCount = 0;

  units.forEach((unit, ui) => {
    unit.lessons.forEach((lesson, li) => {
      totalLessonCount++;
      const key = lessonKey(ui, li);
      if (done[key]) completedLessonCount++;
      if (done[key] || key === open) {
        unlockedLessonCount++;
        unlockedPool.push(...lesson.questions);
      }
    });
  });

  return {
    unlockedPool,
    unlockedLessonCount,
    completedLessonCount,
    totalLessonCount,
    mixedCount: Math.min(maxCount, unlockedPool.length),
  };
}

export function buildPracticeQuestions(
  units: Unit[],
  done: Record<string, boolean>,
  count: number = 8,
): Question[] {
  const { unlockedPool } = getPracticeSummary(units, done, count);
  return shuffle(unlockedPool).slice(0, count);
}

export function getUnlockedUnitQuestions(
  unit: Unit,
  unitIndex: number,
  done: Record<string, boolean>,
  openKey: string | null,
): Question[] {
  const pool: Question[] = [];
  unit.lessons.forEach((lesson, li) => {
    const key = lessonKey(unitIndex, li);
    if (done[key] || key === openKey) {
      pool.push(...lesson.questions);
    }
  });
  return pool;
}

export function buildUnitPracticeQuestions(
  unit: Unit,
  unitIndex: number,
  done: Record<string, boolean>,
  openKey: string | null,
  count: number = 5,
): Question[] {
  const pool = getUnlockedUnitQuestions(unit, unitIndex, done, openKey);
  return shuffle(pool).slice(0, count);
}

export function getDailyPuzzleIndex(puzzleCount: number, dateKey: string): number {
  if (puzzleCount <= 0) return 0;
  return Math.floor(Date.parse(dateKey) / 864e5) % puzzleCount;
}

function normalizeDailyAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[−–—]/g, "-")
    .replace(/[₹°]/g, "")
    .replace(/\s+/g, "");
}

export function isDailyGuessCorrect(guess: string, expected: string): boolean {
  const normalizedGuess = normalizeDailyAnswer(guess);
  if (!normalizedGuess) return false;

  const normalizedExpected = normalizeDailyAnswer(expected);
  if (normalizedGuess === normalizedExpected) return true;

  if (normalizedExpected === "yes" && normalizedGuess === "true") return true;
  if (normalizedExpected === "no" && normalizedGuess === "false") return true;

  // Handle "₹5k" when user enters "5k" (covered above) or "5"
  if (normalizedExpected.endsWith("k") && normalizedGuess === normalizedExpected.slice(0, -1)) {
    return true;
  }

  return false;
}

export function buildDailyShareText(params: {
  puzzleNumber: number;
  attempts: number;
  streak: number;
}): string {
  const tryLabel = params.attempts === 1 ? "try" : "tries";
  return `🧠 Logic Snaps · Daily #${params.puzzleNumber} · Solved in ${params.attempts} ${tryLabel} · 🔥 ${params.streak}\nhttps://logic-snaps.vercel.app/?daily=1`;
}

export function formatHearts(hearts: number, maxHearts: number = 5): string {
  const clamped = Math.max(0, Math.min(maxHearts, hearts));
  return "♥".repeat(clamped) + "♡".repeat(maxHearts - clamped);
}

export function getTrickyQuestions(
  units: Unit[],
  trickyIds: readonly string[] = [],
): Question[] {
  if (trickyIds.length === 0) return [];
  const byId = new Map<string, Question>();
  for (const unit of units) {
    for (const lesson of unit.lessons) {
      for (const q of lesson.questions) {
        if (q.id) byId.set(q.id, q);
      }
    }
  }
  const questions: Question[] = [];
  const seen = new Set<string>();
  for (const id of trickyIds) {
    if (seen.has(id)) continue;
    const match = byId.get(id);
    if (match) {
      seen.add(id);
      questions.push(match);
    }
  }
  return questions;
}
