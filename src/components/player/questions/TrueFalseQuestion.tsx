import { useState } from "react";
import type { TrueFalseQuestion as TfQuestion } from "../../../types/curriculum";

interface Props {
  question: TfQuestion;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

const CHOICES: readonly { label: string; value: boolean }[] = [
  { label: "TRUE", value: true },
  { label: "FALSE", value: false },
];

export function TrueFalseQuestion({ question, locked, onAnswerChange }: Props) {
  const [selected, setSelected] = useState<boolean | null>(null);

  const handleSelect = (value: boolean) => {
    if (locked) return;
    setSelected(value);
    onAnswerChange(value === question.answer);
  };

  return (
    <div className="tfrow">
      {CHOICES.map((choice) => (
        <button
          key={choice.label}
          type="button"
          className="opt"
          aria-pressed={selected === choice.value}
          onClick={() => handleSelect(choice.value)}
        >
          {choice.label}
        </button>
      ))}
    </div>
  );
}
