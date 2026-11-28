export type ThemeId = "classic" | "kids" | "grown";

export type TabId = "learn" | "practice" | "badges";

export type AppView = "learn" | "practice" | "badges" | "play" | "done";

interface BaseQuestion {
  id?: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: "mc";
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: "tf";
  q: string;
  answer: boolean;
  why: string;
}

export interface NumericQuestion extends BaseQuestion {
  type: "num";
  q: string;
  answer: number;
  why: string;
}

export interface OrderQuestion extends BaseQuestion {
  type: "order";
  q: string;
  steps: string[];
  why: string;
}

export interface MatchQuestion extends BaseQuestion {
  type: "match";
  q: string;
  pairs: [string, string][];
  why: string;
}

export interface CircuitQuestion extends BaseQuestion {
  type: "circuit";
  gate: "AND" | "OR" | "NOT";
  target?: "on" | "off";
  q: string;
  why: string;
}

export interface TruthTableQuestion extends BaseQuestion {
  type: "truth";
  gate: "AND" | "OR";
  q: string;
  why: string;
}

export type VennRegion = "left" | "right" | "both" | "neither";

export interface VennQuestion extends BaseQuestion {
  type: "venn";
  q: string;
  labels: [string, string];
  items: [string, VennRegion][];
  why: string;
}

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | NumericQuestion
  | OrderQuestion
  | MatchQuestion
  | CircuitQuestion
  | TruthTableQuestion
  | VennQuestion;

export interface QuestionAdaptation {
  q?: string;
  why?: string;
  options?: string[];
  steps?: string[];
  pairs?: [string, string][];
  labels?: [string, string];
  items?: [string, VennRegion][];
}

export interface Lesson {
  title: string;
  questions: Question[];
}

export interface Unit {
  id: number;
  title: string;
  emoji: string;
  lessons: Lesson[];
}

export interface DailyPuzzle {
  q: string;
  answer: string;
}

export interface Curriculum {
  types_note?: string;
  units: Unit[];
  daily_puzzles: DailyPuzzle[];
}

export type DailyXpGoal = 15 | 30 | 50;

export interface UserProgress {
  xp: number;
  streak: number;
  hearts: number;
  done: Record<string, boolean>;
  day: string;
  todayXp: number;
  lastPlay?: string;
  dailySolved?: Record<string, number>;
  trickyIds?: string[];
  dailyGoal?: DailyXpGoal;
  streakShields?: number;
  shieldProtectedDay?: string;
  lastShieldDay?: string;
}

export interface LessonContext {
  title: string;
  key: string | null;
  costHearts: boolean;
  mode?: "lesson" | "practice" | "tricky";
}

export interface LessonResult {
  won: boolean;
  title: string;
  xpEarned: number;
  accuracy: number;
  streak: number;
  costHearts: boolean;
}
