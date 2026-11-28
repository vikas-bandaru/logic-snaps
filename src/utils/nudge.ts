import type { Question, ThemeId } from "../types/curriculum";

/**
 * Returns a gentle, spoiler-free scaffolded nudge for any puzzle type.
 */
export function getQuestionNudge(question: Question, theme: ThemeId): string {
  const prefix = theme === "kids" ? "💡 Hint:" : "💡 Nudge:";

  switch (question.type) {
    case "mc": {
      const decoy = question.options.find((_, i) => i !== question.answer);
      if (decoy && question.options.length > 2) {
        return `${prefix} You can rule out "${decoy}" first — look closely at what changes each step.`;
      }
      return `${prefix} Compare the options against the rule in the puzzle one by one.`;
    }
    case "tf":
      return `${prefix} Test the statement with one concrete example before choosing TRUE or FALSE.`;
    case "num":
      return `${prefix} Work step-by-step from the last number given and check how each step changes.`;
    case "order":
      return question.steps.length > 0
        ? `${prefix} Start by placing what must happen first ("${question.steps[0]}"), then build from there.`
        : `${prefix} Look for the step that everything else depends on first.`;
    case "match":
      return question.pairs.length > 0
        ? `${prefix} Lock in the clearest pair first — start with "${question.pairs[0][0]}".`
        : `${prefix} Match the pair you are most sure about first to narrow the rest.`;
    case "circuit": {
      const targetOff = question.target === "off";
      if (question.gate === "AND") {
        return targetOff
          ? `${prefix} To keep an AND gate OFF, at least one switch needs to be OFF.`
          : `${prefix} An AND gate only lights up when BOTH switches are ON.`;
      }
      if (question.gate === "OR") {
        return targetOff
          ? `${prefix} To keep an OR gate OFF, BOTH switches must be OFF.`
          : `${prefix} An OR gate lights up if AT LEAST ONE switch is ON.`;
      }
      return `${prefix} A NOT gate flips the switch: ON becomes OFF, and OFF becomes ON.`;
    }
    case "truth":
      return question.gate === "AND"
        ? `${prefix} For AND, output is Yes only when both A and B are Yes.`
        : `${prefix} For OR, output is Yes whenever A, B, or both are Yes.`;
    case "venn":
      return question.items.length > 0
        ? `${prefix} Place "${question.items[0][0]}" first — check if it belongs to ${question.labels[0]}, ${question.labels[1]}, both, or neither.`
        : `${prefix} Check each item against both circles one at a time.`;
  }
}
