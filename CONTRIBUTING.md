# Contributing to Logic Snaps

Thank you for contributing to Logic Snaps. This guide is for developers and curriculum authors modifying UI components, adding puzzles, or submitting pull requests.

## Before you begin

1. Set up the project locally by following the [README](README.md).
2. Confirm that baseline checks pass before you start editing:

   ```sh
   npm run type-check && npm test && npm run build
   ```

## Make a change

1. Create a short-lived branch from `main`:

   ```sh
   git checkout -b feat/SHORT_DESCRIPTION
   ```

   Replace `SHORT_DESCRIPTION` with a concise kebab-case topic, such as `improve-circuit-contrast`.

2. Edit the relevant files while following project conventions:
   - **UI and styling**: Prefer design tokens in `src/styles/tokens.css` and `src/styles/themes.css` or layered rules in `src/styles/components.css` so **Classic**, **Kids**, and **Grown-ups** themes stay consistent. Keep interactive touch targets at least `44px` (`--tap`).
   - **Terminology**: Use **puzzle** (not *question*) in all user-facing copy.
   - **Accessibility**: Use semantic HTML controls, preserve `:focus-visible` outlines, and keep decorative icons marked with `aria-hidden="true"`.

3. If you add or edit a curriculum puzzle:
   - Add the **Classic** puzzle entry in `src/data/curriculum.json`.
   - Add matching **Kids** and **Grown-ups** adaptations under the puzzle's `unitIndex-lessonIndex-questionIndex` key in `src/data/adaptationsPart1.ts` (Units 1–3) or `src/data/adaptationsPart2.ts` (Units 4–6).
   - Keep the learning objective, answer index/value, and grading rule identical across all three modes.

4. Add or update tests in `tests/app.test.tsx` to cover new behavior.

## Verify your changes

Run all three verification commands before committing:

```sh
npm run type-check
npm test
npm run build
```

Confirm that TypeScript reports zero errors, all Vitest suites pass, and `vite build` completes cleanly.

## Open a pull request

1. Commit your changes with a clear, imperative commit message.
2. Push your branch to GitHub and open a pull request against `main`.
3. Fill out the pull request checklist confirming type-checking, tests, build, and theme parity.
