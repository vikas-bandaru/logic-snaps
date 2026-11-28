import { useCallback, useEffect, useState } from "react";
import type { UserProgress } from "../types/curriculum";
import { getTodayKey, getYesterdayKey } from "../utils/date";

export const PROGRESS_STORAGE_KEY = "logic-snaps-v1";
export const MAX_HEARTS = 5;
export const DAILY_XP_GOAL = 30;
export const DAILY_PUZZLE_XP = 5;

function createInitialProgress(): UserProgress {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const base: UserProgress = {
    xp: 0,
    streak: 0,
    hearts: MAX_HEARTS,
    done: {},
    day: "",
    todayXp: 0,
    dailySolved: {},
    trickyIds: [],
  };

  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw) {
      Object.assign(base, JSON.parse(raw) as Partial<UserProgress>);
    }
  } catch {
    // Ignore malformed or inaccessible storage
  }

  if (base.day !== today) {
    if (base.lastPlay !== yesterday && base.lastPlay !== today) {
      base.streak = 0;
    }
    base.day = today;
    base.todayXp = 0;
  }

  return base;
}

export function getNextStreak(progress: UserProgress, today: string): number {
  return progress.lastPlay !== today ? progress.streak + 1 : progress.streak;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(createInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage write failures
    }
  }, [progress]);

  const loseHeart = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1),
    }));
  }, []);

  const recordMissedPuzzle = useCallback((questionId: string) => {
    if (!questionId) return;
    setProgress((prev) => {
      const current = Array.isArray(prev.trickyIds) ? prev.trickyIds : [];
      if (current.includes(questionId)) return prev;
      return {
        ...prev,
        trickyIds: [...current, questionId],
      };
    });
  }, []);

  const clearTrickyPuzzle = useCallback((questionId: string) => {
    if (!questionId) return;
    setProgress((prev) => {
      const current = Array.isArray(prev.trickyIds) ? prev.trickyIds : [];
      if (!current.includes(questionId)) return prev;
      return {
        ...prev,
        trickyIds: current.filter((id) => id !== questionId),
      };
    });
  }, []);

  const recordCompletion = useCallback(
    (params: { xpEarned: number; lessonKey: string | null; refillHearts: boolean }): number => {
      const today = getTodayKey();
      const nextStreak = getNextStreak(progress, today);

      setProgress((prev) => {
        const computedStreak = getNextStreak(prev, today);
        const nextDone = params.lessonKey
          ? { ...prev.done, [params.lessonKey]: true }
          : prev.done;

        return {
          ...prev,
          xp: prev.xp + params.xpEarned,
          todayXp: prev.todayXp + params.xpEarned,
          streak: computedStreak,
          lastPlay: today,
          done: nextDone,
          hearts: params.refillHearts ? MAX_HEARTS : prev.hearts,
        };
      });

      return nextStreak;
    },
    [progress],
  );

  const recordDailySolve = useCallback((attempts: number) => {
    const today = getTodayKey();
    setProgress((prev) => {
      if (prev.dailySolved?.[today]) {
        return prev;
      }
      const computedStreak = getNextStreak(prev, today);
      return {
        ...prev,
        xp: prev.xp + DAILY_PUZZLE_XP,
        todayXp: prev.todayXp + DAILY_PUZZLE_XP,
        streak: computedStreak,
        lastPlay: today,
        dailySolved: {
          ...(prev.dailySolved ?? {}),
          [today]: Math.max(1, attempts),
        },
      };
    });
  }, []);

  return {
    progress,
    loseHeart,
    recordMissedPuzzle,
    clearTrickyPuzzle,
    recordCompletion,
    recordDailySolve,
  } as const;
}
