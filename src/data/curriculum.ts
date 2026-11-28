import rawCurriculum from "./curriculum.json";
import type { Curriculum, Question } from "../types/curriculum";

const parsed = rawCurriculum as Curriculum;

export const CURRICULUM: Curriculum = {
  ...parsed,
  units: parsed.units.map((unit, unitIndex) => ({
    ...unit,
    lessons: unit.lessons.map((lesson, lessonIndex) => ({
      ...lesson,
      questions: lesson.questions.map(
        (question, questionIndex): Question => ({
          ...question,
          id: `${unitIndex}-${lessonIndex}-${questionIndex}`,
        }),
      ),
    })),
  })),
};

export const UNITS = CURRICULUM.units;
export const DAILY_PUZZLES = CURRICULUM.daily_puzzles;
