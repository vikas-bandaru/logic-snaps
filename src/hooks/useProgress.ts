import { useCallback, useEffect, useState } from "react";
import type { DailyXpGoal, UserProgress } from "../types/curriculum";
import { getTodayKey, getYesterdayKey } from "../utils/date";

export const PROGRESS_STORAGE_KEY = "logic-snaps-v1";
export const MAX_HEARTS = 5;
export const DAILY_XP_GOAL: DailyXpGoal = 30;
export const DAILY_XP_GOAL_OPTIONS: readonly DailyXpGoal[] = [15, 30, 50];
export const MAX_STREAK_SHIELDS = 2;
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
    dailyGoal: DAILY_XP_GOAL,
    streakShields: 0,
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
      const shields = base.streakShields ?? 0;
      if (base.streak > 0 && shields > 0) {
        base.streakShields = shields - 1;
        base.shieldProtectedDay = today;
      } else {
        base.streak = 0;
      }
    }
    base.day = today;
    base.todayXp = 0;
  } else if (
    base.lastShieldDay !== today &&
    base.todayXp >= (base.dailyGoal ?? DAILY_XP_GOAL)
  ) {
    base.streakShields = Math.min(MAX_STREAK_SHIELDS, (base.streakShields ?? 0) + 1);
    base.lastShieldDay = today;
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

  const setDailyGoal = useCallback((goal: DailyXpGoal) => {
    const today = getTodayKey();
    setProgress((prev) => {
      const earnedToday = prev.lastShieldDay === today;
      const shouldAward = !earnedToday && prev.todayXp >= goal;
      return {
        ...prev,
        dailyGoal: goal,
        streakShields: shouldAward
          ? Math.min(MAX_STREAK_SHIELDS, (prev.streakShields ?? 0) + 1)
          : (prev.streakShields ?? 0),
        lastShieldDay: shouldAward ? today : prev.lastShieldDay,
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
        const goal = prev.dailyGoal ?? DAILY_XP_GOAL;
        const nextTodayXp = prev.todayXp + params.xpEarned;
        const earnedShield = prev.lastShieldDay !== today && nextTodayXp >= goal;
        const nextShields = earnedShield
          ? Math.min(MAX_STREAK_SHIELDS, (prev.streakShields ?? 0) + 1)
          : (prev.streakShields ?? 0);

        return {
          ...prev,
          xp: prev.xp + params.xpEarned,
          todayXp: nextTodayXp,
          streak: computedStreak,
          lastPlay: today,
          done: nextDone,
          hearts: params.refillHearts ? MAX_HEARTS : prev.hearts,
          streakShields: nextShields,
          lastShieldDay: earnedShield ? today : prev.lastShieldDay,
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
      const goal = prev.dailyGoal ?? DAILY_XP_GOAL;
      const nextTodayXp = prev.todayXp + DAILY_PUZZLE_XP;
      const earnedShield = prev.lastShieldDay !== today && nextTodayXp >= goal;
      const nextShields = earnedShield
        ? Math.min(MAX_STREAK_SHIELDS, (prev.streakShields ?? 0) + 1)
        : (prev.streakShields ?? 0);

      return {
        ...prev,
        xp: prev.xp + DAILY_PUZZLE_XP,
        todayXp: nextTodayXp,
        streak: computedStreak,
        lastPlay: today,
        streakShields: nextShields,
        lastShieldDay: earnedShield ? today : prev.lastShieldDay,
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
    setDailyGoal,
    recordCompletion,
    recordDailySolve,
  } as const;
}
