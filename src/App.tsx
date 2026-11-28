import { Analytics } from "@vercel/analytics/react";
import { useEffect, useState } from "react";
import { ConfettiOverlay } from "./components/common/ConfettiOverlay";
import { BottomTabs } from "./components/layout/BottomTabs";
import { OutOfHeartsDialog } from "./components/layout/OutOfHeartsDialog";
import { ThemePicker } from "./components/layout/ThemePicker";
import { TopBar } from "./components/layout/TopBar";
import { LessonPlayer } from "./components/player/LessonPlayer";
import { BadgesView } from "./components/views/BadgesView";
import { LearnView } from "./components/views/LearnView";
import { LessonCompleteView } from "./components/views/LessonCompleteView";
import { PracticeView } from "./components/views/PracticeView";
import { UNITS } from "./data/curriculum";
import { useProgress } from "./hooks/useProgress";
import { useTheme } from "./hooks/useTheme";
import type {
  AppView,
  LessonContext,
  LessonResult,
  Question,
  TabId,
} from "./types/curriculum";
import {
  buildPracticeQuestions,
  buildUnitPracticeQuestions,
  getFirstOpenLessonKey,
  getTrickyQuestions,
  shuffle,
} from "./utils/curriculum";
import { getTodayKey } from "./utils/date";

function hasDailyQueryFlag(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("daily") === "1";
}

function hasDevQueryFlag(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("dev") === "1";
}

export function App() {
  const { theme, setTheme } = useTheme();
  const {
    progress,
    loseHeart,
    recordMissedPuzzle,
    clearTrickyPuzzle,
    setDailyGoal,
    recordCompletion,
    recordDailySolve,
  } = useProgress();
  const [highlightDaily] = useState(hasDailyQueryFlag);
  const canUseDevMode = import.meta.env.DEV || hasDevQueryFlag();
  const [devUnlockAll, setDevUnlockAll] = useState(false);

  const [activeTab, setActiveTab] = useState<TabId>("learn");
  const [view, setView] = useState<AppView>("learn");
  const [heartsDialogOpen, setHeartsDialogOpen] = useState(false);

  const [sessionId, setSessionId] = useState(0);
  const [lessonContext, setLessonContext] = useState<LessonContext | null>(null);
  const [lessonQuestions, setLessonQuestions] = useState<Question[]>([]);
  const [lessonResult, setLessonResult] = useState<LessonResult | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (view === "learn") {
      document.title = "Learn | Logic Snaps";
    } else if (view === "practice") {
      document.title = "Practice | Logic Snaps";
    } else if (view === "badges") {
      document.title = "Your Progress | Logic Snaps";
    } else if (view === "play" && lessonContext) {
      document.title = `${lessonContext.title} | Logic Snaps`;
    } else if (view === "done" && lessonResult) {
      document.title = `${lessonResult.won ? "Complete" : "Out of Hearts"} | Logic Snaps`;
    }
  }, [view, lessonContext, lessonResult]);

  useEffect(() => {
    if (!showConfetti) return;
    const timer = window.setTimeout(() => setShowConfetti(false), 2600);
    return () => window.clearTimeout(timer);
  }, [showConfetti]);

  const startSession = (
    questions: Question[],
    title: string,
    key: string | null,
    costHearts: boolean,
    mode: LessonContext["mode"] = key ? "lesson" : "practice",
  ) => {
    if (costHearts && theme !== "kids" && !devUnlockAll && progress.hearts <= 0) {
      setHeartsDialogOpen(true);
      return;
    }
    setShowConfetti(false);
    setLessonContext({ title, key, costHearts, mode });
    setLessonQuestions(questions.slice());
    setSessionId((prev) => prev + 1);
    setView("play");
  };

  const handleStartLesson = (unitIndex: number, lessonIndex: number, key: string) => {
    const lesson = UNITS[unitIndex]?.lessons[lessonIndex];
    if (!lesson) return;
    startSession(lesson.questions, lesson.title, key, true);
  };

  const handleStartPractice = () => {
    const practiceQuestions = buildPracticeQuestions(UNITS, progress.done, 8);
    startSession(practiceQuestions, "Practice", null, false, "practice");
  };

  const handleStartTrickyPractice = () => {
    const trickyQuestions = getTrickyQuestions(UNITS, progress.trickyIds ?? []);
    if (trickyQuestions.length === 0) return;
    startSession(trickyQuestions, "Tricky Snaps", null, false, "tricky");
  };

  const handleStartUnitPractice = (unitIndex: number) => {
    const unit = UNITS[unitIndex];
    if (!unit) return;
    const openKey = getFirstOpenLessonKey(UNITS, progress.done);
    const unitQuestions = devUnlockAll
      ? shuffle(unit.lessons.flatMap((lesson) => lesson.questions)).slice(0, 5)
      : buildUnitPracticeQuestions(
          unit,
          unitIndex,
          progress.done,
          openKey,
          5,
        );
    if (unitQuestions.length === 0) return;
    startSession(unitQuestions, `Unit ${unit.id} Drill`, null, false);
  };

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    setView(tab);
  };

  const handleFinishSession = (stats: { won: boolean; asked: number; right: number }) => {
    if (!lessonContext) return;
    const accuracy = stats.asked ? Math.round((stats.right / stats.asked) * 100) : 0;
    const xpEarned = stats.won
      ? (lessonContext.costHearts ? 10 : 15) + Math.round(accuracy / 10)
      : 0;

    let updatedStreak = progress.streak;
    if (stats.won) {
      updatedStreak = recordCompletion({
        xpEarned,
        lessonKey: lessonContext.key,
        refillHearts: !lessonContext.costHearts,
      });
      setShowConfetti(true);
    }

    setLessonResult({
      won: stats.won,
      title: lessonContext.title,
      xpEarned,
      accuracy,
      streak: updatedStreak,
      costHearts: lessonContext.costHearts,
    });
    setView("done");
  };

  const handleContinueFromDone = () => {
    setActiveTab("learn");
    setView("learn");
  };

  return (
    <div className="app" id="top">
      <TopBar
        theme={theme}
        streak={progress.streak}
        xp={progress.xp}
        hearts={progress.hearts}
      />
      <ThemePicker theme={theme} onSelectTheme={setTheme} />

      <main className="app-main">
        {view === "learn" && (
          <LearnView
            theme={theme}
            streak={progress.streak}
            done={progress.done}
            dailySolvedAttempts={progress.dailySolved?.[getTodayKey()]}
            highlightDaily={highlightDaily}
            canUseDevMode={canUseDevMode}
            devUnlockAll={devUnlockAll}
            onToggleDevUnlock={() => setDevUnlockAll((prev) => !prev)}
            onSolveDaily={recordDailySolve}
            onStartLesson={handleStartLesson}
          />
        )}
        {view === "practice" && (
          <PracticeView
            theme={theme}
            progress={progress}
            devUnlockAll={devUnlockAll}
            onStartPractice={handleStartPractice}
            onStartTrickyPractice={handleStartTrickyPractice}
            onStartUnitPractice={handleStartUnitPractice}
          />
        )}
        {view === "badges" && (
          <BadgesView progress={progress} onSetDailyGoal={setDailyGoal} />
        )}
        {view === "play" && lessonContext && (
          <LessonPlayer
            key={sessionId}
            theme={theme}
            context={lessonContext}
            initialQuestions={lessonQuestions}
            hearts={progress.hearts}
            onLoseHeart={loseHeart}
            onMissQuestion={recordMissedPuzzle}
            onClearTricky={clearTrickyPuzzle}
            onQuit={() => handleSelectTab("learn")}
            onFinish={handleFinishSession}
          />
        )}
        {view === "done" && lessonResult && (
          <LessonCompleteView
            result={lessonResult}
            onContinue={handleContinueFromDone}
          />
        )}
      </main>

      {view !== "play" && (
        <BottomTabs activeTab={activeTab} onSelectTab={handleSelectTab} />
      )}

      <OutOfHeartsDialog
        open={heartsDialogOpen}
        onClose={() => setHeartsDialogOpen(false)}
        onGoToPractice={() => {
          setHeartsDialogOpen(false);
          handleSelectTab("practice");
        }}
      />

      <ConfettiOverlay active={showConfetti} />
      <Analytics />
    </div>
  );
}

export default App;
