import type { DailyPuzzle, Question, ThemeId } from "../types/curriculum";
import { ADAPTATIONS_PART_1, DAILY_PUZZLE_ADAPTATIONS } from "./adaptationsPart1";
import { ADAPTATIONS_PART_2 } from "./adaptationsPart2";

const ALL_QUESTION_ADAPTATIONS = {
  ...ADAPTATIONS_PART_1,
  ...ADAPTATIONS_PART_2,
};

export function adaptQuestion(question: Question, theme: ThemeId): Question {
  if (theme === "classic" || !question.id) {
    return question;
  }

  const entry = ALL_QUESTION_ADAPTATIONS[question.id]?.[theme];
  if (!entry) {
    return question;
  }

  return {
    ...question,
    ...(entry.q !== undefined ? { q: entry.q } : {}),
    ...(entry.why !== undefined ? { why: entry.why } : {}),
    ...(question.type === "mc" && entry.options ? { options: entry.options } : {}),
    ...(question.type === "order" && entry.steps ? { steps: entry.steps } : {}),
    ...(question.type === "match" && entry.pairs ? { pairs: entry.pairs } : {}),
    ...(question.type === "venn" && entry.labels ? { labels: entry.labels } : {}),
    ...(question.type === "venn" && entry.items ? { items: entry.items } : {}),
  } as Question;
}

export function adaptDailyPuzzle(
  index: number,
  defaultPuzzle: DailyPuzzle,
  theme: ThemeId,
): DailyPuzzle {
  if (theme === "classic") {
    return defaultPuzzle;
  }
  return DAILY_PUZZLE_ADAPTATIONS[theme][index] ?? defaultPuzzle;
}
