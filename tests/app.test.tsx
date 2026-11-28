import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "../src/App";
import { DAILY_PUZZLES, UNITS } from "../src/data/curriculum";
import { adaptQuestion } from "../src/data/themeAdaptations";
import { PROGRESS_STORAGE_KEY } from "../src/hooks/useProgress";
import {
  getDailyPuzzleIndex,
  getTrickyQuestions,
  isDailyGuessCorrect,
} from "../src/utils/curriculum";
import { getTodayKey } from "../src/utils/date";
import { CircuitQuestion } from "../src/components/player/questions/CircuitQuestion";
import { MatchQuestion } from "../src/components/player/questions/MatchQuestion";
import { OrderQuestion } from "../src/components/player/questions/OrderQuestion";
import { TruthTableQuestion } from "../src/components/player/questions/TruthTableQuestion";
import { VennQuestion } from "../src/components/player/questions/VennQuestion";

describe("Logic Snaps Learn", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute("data-theme", "classic");
  });

  afterEach(() => {
    cleanup();
  });

  it("persists theme switching across Kids, Classic, and Grown-ups in order", () => {
    render(<App />);
    const styleGroup = screen.getByRole("group", { name: "Choose your style" });
    const styleButtons = within(styleGroup).getAllByRole("button");
    expect(styleButtons.map((b) => b.textContent)).toEqual([
      "Kids",
      "Classic",
      "Grown-ups",
    ]);

    const kidsBtn = screen.getByRole("button", { name: "Kids" });
    fireEvent.click(kidsBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("kids");
    expect(localStorage.getItem("lsl-theme")).toBe("kids");
    expect(kidsBtn).toHaveAttribute("aria-pressed", "true");

    const grownBtn = screen.getByRole("button", { name: "Grown-ups" });
    fireEvent.click(grownBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("grown");
    expect(localStorage.getItem("lsl-theme")).toBe("grown");
  });

  it("adapts question framing and context for Kids and Grown-ups while keeping the same learning objective", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Number patterns/i }));

    // Classic framing
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/bus leaves at 7:00/i);

    // Switch to Kids mid-lesson -> playful toy train framing, still answer 15
    fireEvent.click(screen.getByRole("button", { name: "Kids" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/toy train whistles/i);

    // Switch to Grown-ups -> cron job framing, still answer 15
    fireEvent.click(screen.getByRole("button", { name: "Grown-ups" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/cron job runs/i);

    fireEvent.click(screen.getByRole("button", { name: "1" }));
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    expect(screen.getByText("✅ Correct!")).toBeInTheDocument();
  });

  it("provides distinct Kids and Grown-ups adaptations for every question in the curriculum", () => {
    UNITS.forEach((unit) => {
      unit.lessons.forEach((lesson) => {
        lesson.questions.forEach((question) => {
          const kidsQ = adaptQuestion(question, "kids");
          const grownQ = adaptQuestion(question, "grown");
          expect(kidsQ.q).not.toBe(question.q);
          expect(grownQ.q).not.toBe(question.q);
          expect(kidsQ.q).not.toBe(grownQ.q);
        });
      });
    });
  });

  it("toggles the daily puzzle answer", () => {
    render(<App />);
    const btn = screen.getByRole("button", { name: "Reveal answer" });
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: "Hide answer" })).toBeInTheDocument();
    expect(screen.getByText(/→/)).toBeInTheDocument();
  });

  it("solves the daily puzzle interactively, awards +5 XP, and gates Share for Kids", () => {
    const todayPuzzle =
      DAILY_PUZZLES[getDailyPuzzleIndex(DAILY_PUZZLES.length, getTodayKey())];

    render(<App />);
    const input = screen.getByLabelText(/Your answer for today's daily puzzle/i);
    const checkBtn = screen.getByRole("button", { name: "Check" });

    // Wrong guess
    fireEvent.change(input, { target: { value: "wrong-answer" } });
    fireEvent.click(checkBtn);
    expect(screen.getByRole("status")).toHaveTextContent(/Not quite/i);

    // Correct guess
    fireEvent.change(input, { target: { value: todayPuzzle.answer } });
    fireEvent.click(checkBtn);
    expect(screen.getByText("Solved in 2 tries")).toBeInTheDocument();
    expect(document.getElementById("mXp")).toHaveTextContent("5");

    // Share is visible in Classic
    expect(screen.getByRole("button", { name: "Share" })).toBeInTheDocument();
    // Tomorrow's teaser appears once solved
    expect(screen.getByText(/Up tomorrow: Daily #/i)).toBeInTheDocument();

    // Share is hidden in Kids mode
    fireEvent.click(screen.getByRole("button", { name: "Kids" }));
    expect(screen.queryByRole("button", { name: "Share" })).not.toBeInTheDocument();
  });

  it("highlights and focuses the daily puzzle when opened with ?daily=1", () => {
    window.history.replaceState({}, "", "/?daily=1");
    render(<App />);
    const dailyCard = screen.getByRole("region", { name: "Daily puzzle" });
    expect(dailyCard).toHaveClass("daily--highlight");
    expect(
      screen.getByLabelText(/Your answer for today's daily puzzle/i),
    ).toHaveFocus();
    window.history.replaceState({}, "", "/");
  });

  it("normalizes daily puzzle guesses accurately", () => {
    expect(isDailyGuessCorrect("42", "42")).toBe(true);
    expect(isDailyGuessCorrect("5", "₹5")).toBe(true);
    expect(isDailyGuessCorrect("5k", "₹5k")).toBe(true);
    expect(isDailyGuessCorrect("9-7=2", "9 − 7 = 2")).toBe(true);
    expect(isDailyGuessCorrect("yes", "YES")).toBe(true);
    expect(isDailyGuessCorrect("90", "90°")).toBe(true);
    expect(isDailyGuessCorrect("12", "13")).toBe(false);
  });

  it("renders all 6 units on the roadmap with current, upcoming, and completed states and no lock icons", () => {
    const { container } = render(<App />);
    const unitCards = container.querySelectorAll("[data-unit-state]");
    expect(unitCards).toHaveLength(6);
    expect(unitCards[0]).toHaveAttribute("data-unit-state", "current");
    expect(unitCards[1]).toHaveAttribute("data-unit-state", "upcoming");
    expect(unitCards[5]).toHaveAttribute("data-unit-state", "upcoming");
    expect(screen.queryByText("🔒")).not.toBeInTheDocument();

    cleanup();

    localStorage.setItem(
      "logic-snaps-v1",
      JSON.stringify({
        xp: 60,
        streak: 1,
        hearts: 5,
        done: { "0-0": true, "0-1": true, "0-2": true },
        day: new Date().toISOString().slice(0, 10),
        todayXp: 30,
      }),
    );
    const completedRender = render(<App />);
    const updatedCards = completedRender.container.querySelectorAll("[data-unit-state]");
    expect(updatedCards[0]).toHaveAttribute("data-unit-state", "completed");
    expect(updatedCards[1]).toHaveAttribute("data-unit-state", "current");
    expect(updatedCards[2]).toHaveAttribute("data-unit-state", "upcoming");
  });

  it("completes the first lesson, awards XP, and unlocks the next lesson", () => {
    render(<App />);
    const firstLessonBtn = screen.getByRole("button", { name: /Number patterns/i });
    fireEvent.click(firstLessonBtn);

    // Q1: answer 15
    fireEvent.click(screen.getByRole("button", { name: "1" }));
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    expect(screen.getByText("✅ Correct!")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "CONTINUE" }));

    // Q2: answer 160
    fireEvent.click(screen.getByRole("button", { name: "1" }));
    fireEvent.click(screen.getByRole("button", { name: "6" }));
    fireEvent.click(screen.getByRole("button", { name: "0" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    fireEvent.click(screen.getByRole("button", { name: "CONTINUE" }));

    // Q3: mc "25"
    fireEvent.click(screen.getByRole("button", { name: "25" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    fireEvent.click(screen.getByRole("button", { name: "CONTINUE" }));

    // Q4: mc "60"
    fireEvent.click(screen.getByRole("button", { name: "60" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    fireEvent.click(screen.getByRole("button", { name: "CONTINUE" }));

    // Q5: tf TRUE
    fireEvent.click(screen.getByRole("button", { name: "TRUE" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    fireEvent.click(screen.getByRole("button", { name: "CONTINUE" }));

    expect(screen.getByRole("heading", { name: "Lesson complete!" })).toBeInTheDocument();
    expect(screen.getByText("+20")).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("button", { name: /Number patterns \(complete\)/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Growing gaps \(start now\)/i })).not.toBeDisabled();
  });

  it("loses a heart and re-queues wrong answers, and opens dialog when out of hearts", () => {
    localStorage.setItem(
      "logic-snaps-v1",
      JSON.stringify({
        xp: 0,
        streak: 0,
        hearts: 1,
        done: {},
        day: new Date().toISOString().slice(0, 10),
        todayXp: 0,
      }),
    );

    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Number patterns/i }));

    // Answer Q1 wrong (9 instead of 0)
    fireEvent.click(screen.getByRole("button", { name: "9" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    expect(screen.getByText("❌ Not quite")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "GOT IT" }));

    expect(screen.getByRole("heading", { name: "Out of hearts" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    // Trying to start a lesson with 0 hearts opens the dialog
    fireEvent.click(screen.getByRole("button", { name: /Number patterns/i }));
    expect(screen.getByRole("heading", { name: "Out of hearts!" })).toBeInTheDocument();
  });

  it("navigates across Learn, Practice, and Badges tabs and reflects accurate practice counts", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    fireEvent.click(within(nav).getByRole("button", { name: /Practice/i }));
    expect(screen.getByRole("heading", { name: "Practice Arena" })).toBeInTheDocument();
    // Before completing any lesson, only the 5 puzzles in Lesson 1 are unlocked
    expect(screen.getByRole("button", { name: "Start 5 puzzles" })).toBeInTheDocument();
    expect(screen.getAllByText("5 puzzles unlocked").length).toBeGreaterThanOrEqual(1);

    fireEvent.click(within(nav).getByRole("button", { name: /Badges/i }));
    expect(screen.getByRole("heading", { name: "Your progress" })).toBeInTheDocument();
    expect(screen.getByText(/Daily goal · 30 XP/i)).toBeInTheDocument();
    expect(screen.getByText(/Made with ❤️ by Vikas Bandaru/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /@logic\.snaps/i })).toHaveAttribute(
      "href",
      "https://www.instagram.com/logic.snaps/",
    );

    cleanup();
    localStorage.setItem(
      "logic-snaps-v1",
      JSON.stringify({
        xp: 20,
        streak: 1,
        hearts: 3,
        done: { "0-0": true },
        day: new Date().toISOString().slice(0, 10),
        todayXp: 20,
      }),
    );
    render(<App />);
    const nav2 = screen.getByRole("navigation", { name: "Primary" });
    fireEvent.click(within(nav2).getByRole("button", { name: /Practice/i }));
    expect(screen.getByRole("button", { name: "Start 8 puzzles" })).toBeInTheDocument();
    expect(screen.getAllByText("10 puzzles unlocked").length).toBeGreaterThanOrEqual(1);
  });

  it("getTrickyQuestions resolves unique existing question IDs in order", () => {
    const resolved = getTrickyQuestions(UNITS, ["0-0-2", "missing-id", "0-0-0", "0-0-2"]);
    expect(resolved.map((q) => q.id)).toEqual(["0-0-2", "0-0-0"]);
  });

  it("saves missed puzzles into Tricky Snaps and clears them when solved there", () => {
    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Primary" });

    // Vault starts empty in Practice view
    fireEvent.click(within(nav).getByRole("button", { name: /Practice/i }));
    expect(screen.getByText("Vault clear")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Clear .* tricky/i })).toBeNull();

    // Return to Learn, start Lesson 1, and miss the first numeric puzzle ("0-0-0")
    fireEvent.click(within(nav).getByRole("button", { name: /Learn/i }));
    fireEvent.click(screen.getByRole("button", { name: /Number patterns/i }));

    fireEvent.click(screen.getByRole("button", { name: "9" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    expect(screen.getByText("❌ Not quite")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "GOT IT" }));
    fireEvent.click(screen.getByRole("button", { name: "Quit lesson" }));

    const savedAfterMiss = JSON.parse(
      localStorage.getItem(PROGRESS_STORAGE_KEY) || "{}",
    );
    expect(savedAfterMiss.trickyIds).toEqual(["0-0-0"]);
    expect(savedAfterMiss.hearts).toBe(4);

    // Go to Practice and launch Tricky Snaps
    const navBack = screen.getByRole("navigation", { name: "Primary" });
    fireEvent.click(within(navBack).getByRole("button", { name: /Practice/i }));
    expect(screen.getByText("1 puzzle saved")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Clear 1 tricky puzzle/i }));

    expect(screen.getByText(/Tricky Snaps · puzzle 1 of 1/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "1" }));
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    expect(screen.getByText("✅ Correct!")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "CONTINUE" }));

    expect(
      screen.getByRole("heading", { name: "Practice done — hearts refilled!" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Tricky Snaps")).toBeInTheDocument();

    const savedAfterClear = JSON.parse(
      localStorage.getItem(PROGRESS_STORAGE_KEY) || "{}",
    );
    expect(savedAfterClear.trickyIds).toEqual([]);
    expect(savedAfterClear.xp).toBe(25);
    expect(savedAfterClear.hearts).toBe(5);

    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    const navFinal = screen.getByRole("navigation", { name: "Primary" });
    fireEvent.click(within(navFinal).getByRole("button", { name: /Practice/i }));
    expect(screen.getByText("Vault clear")).toBeInTheDocument();
  });

  it("shows a spoiler-free nudge toggle in LessonPlayer and resets it on next puzzle", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Number patterns/i }));

    const nudgeBtn = screen.getByRole("button", { name: /Need a nudge\?/i });
    expect(nudgeBtn).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("note")).toBeNull();

    fireEvent.click(nudgeBtn);
    expect(screen.getByRole("button", { name: /Hide nudge/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("note")).toHaveTextContent(/Nudge:/i);

    // Switching to Kids switches the button & label to Hint
    fireEvent.click(screen.getByRole("button", { name: "Kids" }));
    expect(screen.getByRole("button", { name: /Hide hint/i })).toBeInTheDocument();
    expect(screen.getByRole("note")).toHaveTextContent(/Hint:/i);
    fireEvent.click(screen.getByRole("button", { name: /Hide hint/i }));
    expect(screen.getByRole("button", { name: /Need a hint\?/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Classic" }));

    // Solve Q1 (15) and advance -> nudge resets to closed on Q2
    fireEvent.click(screen.getByRole("button", { name: "1" }));
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    fireEvent.click(screen.getByRole("button", { name: "CONTINUE" }));

    expect(screen.getByRole("button", { name: /Need a nudge\?/i })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.queryByRole("note")).toBeNull();
  });

  it("enables Kids Shield Mode with unlimited tries and zero heart lockouts", () => {
    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        xp: 0,
        streak: 0,
        hearts: 0,
        done: {},
        day: getTodayKey(),
        todayXp: 0,
      }),
    );

    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Kids" }));

    // TopBar shows Kids Shield instead of hearts
    expect(screen.getByLabelText("Kids Shield: unlimited tries")).toBeInTheDocument();

    // Practice view shows Kids Shield active
    const nav = screen.getByRole("navigation", { name: "Primary" });
    fireEvent.click(within(nav).getByRole("button", { name: /Practice/i }));
    expect(screen.getByText("Kids Shield active · zero lockouts")).toBeInTheDocument();

    // Starting a lesson with 0 hearts succeeds without OutOfHeartsDialog in Kids mode
    fireEvent.click(within(nav).getByRole("button", { name: /Learn/i }));
    fireEvent.click(screen.getByRole("button", { name: /Number patterns/i }));
    expect(screen.queryByRole("heading", { name: "Out of hearts!" })).toBeNull();
    expect(screen.getAllByLabelText("Kids Shield: unlimited tries")).toHaveLength(2);

    // Missing a puzzle keeps the learner in the lesson with zero lockout
    fireEvent.click(screen.getByRole("button", { name: "9" }));
    fireEvent.click(screen.getByRole("button", { name: "CHECK" }));
    expect(screen.getByText("❌ Not quite")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "GOT IT" }));
    expect(screen.queryByRole("heading", { name: "Out of hearts" })).toBeNull();
    expect(screen.getByText(/Number patterns · puzzle 2 of 6/i)).toBeInTheDocument();
  });

  it("allows unlocking and launching any unit lesson in dev mode", () => {
    render(<App />);

    const vennLesson = screen.getByRole("button", {
      name: /Groups and overlaps \(locked\)/i,
    });
    expect(vennLesson).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /Dev: Unlock all/i }));
    const unlockedVenn = screen.getByRole("button", {
      name: /Groups and overlaps \(dev unlocked\)/i,
    });
    expect(unlockedVenn).not.toBeDisabled();

    fireEvent.click(unlockedVenn);
    expect(screen.getByText(/Groups and overlaps · puzzle 1 of 5/i)).toBeInTheDocument();
  });

  it("supports custom Daily XP Goal (15/30/50) and Streak Shield auto-protection", () => {
    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        xp: 15,
        streak: 4,
        hearts: 5,
        done: {},
        day: "2020-01-01",
        todayXp: 15,
        lastPlay: "2020-01-01",
        dailyGoal: 15,
        streakShields: 1,
      }),
    );

    render(<App />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    fireEvent.click(within(nav).getByRole("button", { name: /Badges/i }));

    // Shield protected the 4-day streak across missed days and consumed 1 shield -> 0/2
    expect(document.getElementById("mStreak")).toHaveTextContent("4");
    expect(screen.getByText("🛡️ 0/2")).toBeInTheDocument();
    expect(
      screen.getByText(/Your Streak Shield protected your streak after a missed day!/i),
    ).toBeInTheDocument();

    // Custom Daily XP goal switches between 15 / 30 / 50 XP and persists
    expect(screen.getByText("Daily goal · 15 XP")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "50 XP" }));
    expect(screen.getByText("Daily goal · 50 XP")).toBeInTheDocument();

    const saved = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || "{}");
    expect(saved.dailyGoal).toBe(50);
    expect(saved.streakShields).toBe(0);
    expect(saved.streak).toBe(4);

    // Lowering daily goal when todayXp already meets the new goal awards 1 shield once/day
    cleanup();
    localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        xp: 20,
        streak: 1,
        hearts: 5,
        done: {},
        day: getTodayKey(),
        todayXp: 20,
        lastPlay: getTodayKey(),
        dailyGoal: 30,
        streakShields: 0,
      }),
    );

    render(<App />);
    const nav2 = screen.getByRole("navigation", { name: "Primary" });
    fireEvent.click(within(nav2).getByRole("button", { name: /Badges/i }));
    expect(screen.getByText("🛡️ 0/2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "15 XP" }));
    expect(screen.getByText("🛡️ 1/2")).toBeInTheDocument();

    // Toggling goal again on the same day does not double-award shields
    fireEvent.click(screen.getByRole("button", { name: "30 XP" }));
    fireEvent.click(screen.getByRole("button", { name: "15 XP" }));
    expect(screen.getByText("🛡️ 1/2")).toBeInTheDocument();
  });
});

describe("Interactive Question Components", () => {
  afterEach(() => {
    cleanup();
  });

  it("grades OrderQuestion accurately", () => {
    let latest: boolean | null = null;
    render(
      <OrderQuestion
        question={{ type: "order", q: "Order", steps: ["First", "Second", "Third"], why: "" }}
        locked={false}
        onAnswerChange={(v) => {
          latest = v;
        }}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "First" }));
    expect(latest).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Second" }));
    fireEvent.click(screen.getByRole("button", { name: "Third" }));
    expect(latest).toBe(true);
  });

  it("grades MatchQuestion accurately", () => {
    let latest: boolean | null = null;
    render(
      <MatchQuestion
        question={{
          type: "match",
          q: "Match",
          pairs: [
            ["Sun rises east", "YES"],
            ["10 is odd", "NO"],
          ],
          why: "",
        }}
        locked={false}
        onAnswerChange={(v) => {
          latest = v;
        }}
      />,
    );

    const yesButtons = screen.getAllByRole("button", { name: "YES" });
    const noButtons = screen.getAllByRole("button", { name: "NO" });
    fireEvent.click(yesButtons[0]);
    expect(latest).toBeNull();
    fireEvent.click(noButtons[1]);
    expect(latest).toBe(true);
  });

  it("grades CircuitQuestion for AND gate", () => {
    let latest: boolean | null = null;
    render(
      <CircuitQuestion
        question={{ type: "circuit", gate: "AND", target: "on", q: "Turn on", why: "" }}
        locked={false}
        onAnswerChange={(v) => {
          latest = v;
        }}
      />,
    );

    expect(latest).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Switch A" }));
    expect(latest).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Switch B" }));
    expect(latest).toBe(true);
  });

  it("grades TruthTableQuestion for AND gate", () => {
    let latest: boolean | null = null;
    render(
      <TruthTableQuestion
        question={{ type: "truth", gate: "AND", q: "Fill", why: "" }}
        locked={false}
        onAnswerChange={(v) => {
          latest = v;
        }}
      />,
    );

    const row1 = screen.getByRole("button", { name: /Row 1/i });
    const row2 = screen.getByRole("button", { name: /Row 2/i });
    const row3 = screen.getByRole("button", { name: /Row 3/i });
    const row4 = screen.getByRole("button", { name: /Row 4/i });

    fireEvent.click(row1); // Yes
    fireEvent.click(row2); // Yes
    fireEvent.click(row2); // No
    fireEvent.click(row3); // Yes
    fireEvent.click(row3); // No
    fireEvent.click(row4); // Yes
    fireEvent.click(row4); // No

    expect(latest).toBe(true);
  });

  it("grades VennQuestion accurately", () => {
    let latest: boolean | null = null;
    render(
      <VennQuestion
        question={{
          type: "venn",
          q: "Sort",
          labels: ["Cricket", "Football"],
          items: [
            ["Ravi", "left"],
            ["Arjun", "both"],
          ],
          why: "",
        }}
        locked={false}
        onAnswerChange={(v) => {
          latest = v;
        }}
      />,
    );

    const vennSvg = screen.getByRole("img", {
      name: "Venn diagram for Cricket and Football",
    });
    expect(vennSvg).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ravi" }));
    fireEvent.click(screen.getByRole("button", { name: "Cricket only" }));
    expect(latest).toBeNull();
    expect(vennSvg.querySelectorAll(".venn-circle--active")).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Arjun" }));
    fireEvent.click(screen.getByRole("button", { name: "Both" }));
    expect(latest).toBe(true);
    expect(vennSvg.querySelectorAll(".venn-circle--active")).toHaveLength(2);
  });
});
