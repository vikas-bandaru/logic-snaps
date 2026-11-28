import { useState } from "react";
import type { NumericQuestion as NumQuestion } from "../../../types/curriculum";

interface Props {
  question: NumQuestion;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "C"] as const;

export function NumericQuestion({ question, locked, onAnswerChange }: Props) {
  const [value, setValue] = useState("");

  const handleKey = (key: (typeof KEYS)[number]) => {
    if (locked) return;
    let next = value;
    if (key === "⌫") {
      next = value.slice(0, -1);
    } else if (key === "C") {
      next = "";
    } else if (value.length < 7) {
      next = value + key;
    }
    setValue(next);
    onAnswerChange(next === "" ? null : Number(next) === Number(question.answer));
  };

  return (
    <div>
      <div className="numout" aria-live="polite" aria-label={`Entered number: ${value || "empty"}`}>
        {value}
      </div>
      <div className="pad">
        {KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-label={key === "⌫" ? "Backspace" : key === "C" ? "Clear" : key}
            onClick={() => handleKey(key)}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
