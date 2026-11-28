# Logic Snaps

Logic Snaps is a mobile-first interactive web app for practicing patterns, Boolean logic, decision rules, counting, and algorithmic thinking through bite-sized puzzles. This README is for developers and contributors setting up the project locally or exploring the codebase.

## Features

- **Single-screen mobile roadmap**: Displays all six units with distinct visual states for completed, current, and upcoming units.
- **Three context-aware modes**: Switches styling and rewrites puzzle framing across **Classic**, **Kids**, and **Grown-ups** while keeping the same learning objective and answer logic.
- **Eight interactive puzzle types**: Multiple choice (`mc`), true/false (`tf`), numeric keypad (`num`), step ordering (`order`), statement matching (`match`), interactive logic-gate circuits (`circuit`), truth tables (`truth`), and Venn sorting (`venn`).
- **Practice Arena**: Offers a mixed review drawn from unlocked puzzles (with zero heart loss and retry loops) plus focused per-unit drills.
- **Progress tracking**: Persists XP, daily goal progress (30 XP), streaks, hearts, and unit badges in `localStorage`.

## Before you begin

Install the following tools before setting up the repository:

- [Node.js](https://nodejs.org/) 20 or later (includes `npm`)
- Git

## Quick start

1. Clone the repository and open the project directory:

   ```sh
   git clone https://github.com/vikas-bandaru/logic-snaps.git
   cd logic-snaps
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the Vite development server:

   ```sh
   npm run dev
   ```

Confirm that Vite prints a local URL (by default `http://localhost:5173`) and loads the **Your Roadmap** screen in your browser.

## Available scripts

Run these commands from the repository root:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the local development server with hot reload |
| `npm run type-check` | Runs TypeScript type checking (`tsc --noEmit -p tsconfig.app.json`) |
| `npm test` | Runs the Vitest and Testing Library suite once |
| `npm run build` | Type-checks and builds the production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally |

## Project structure

- `index.html`: App entry HTML and mobile viewport configuration.
- `src/App.tsx`: Top-level state coordination across Learn, Practice, Badges, Player, and Complete views.
- `src/components/layout/`: App shell chrome (`TopBar`, `ThemePicker`, `BottomTabs`, `OutOfHeartsDialog`).
- `src/components/views/`: Primary screens (`LearnView`, `DailyPuzzleCard`, `LearningPath`, `PracticeView`, `BadgesView`, `LessonCompleteView`).
- `src/components/player/`: Active puzzle runner (`LessonPlayer`, `FeedbackSheet`, and `questions/` renderers).
- `src/data/`: Canonical curriculum (`curriculum.json`), loader (`curriculum.ts`), and Kids/Grown-ups framings (`adaptationsPart1.ts`, `adaptationsPart2.ts`, `themeAdaptations.ts`).
- `src/hooks/`: `useProgress.ts` (`logic-snaps-v1` persistence) and `useTheme.ts` (`lsl-theme` persistence).
- `src/styles/`: Layered Tailwind CSS v4 entry (`index.css`), design tokens (`tokens.css`), theme overrides (`themes.css`), and component styles (`components.css`).
- `tests/`: Automated Vitest tests (`app.test.tsx`, `setup.ts`).

## What's next

- Read the [Contributing Guide](CONTRIBUTING.md) to add puzzles, refine UI components, or submit a pull request.
