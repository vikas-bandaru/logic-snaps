import { useState } from "react";
import type { MultipleChoiceQuestion as McQuestion } from "../../../types/curriculum";

interface Props {
  question: McQuestion;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

export function MultipleChoiceQuestion({ question, locked, onAnswerChange }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    if (locked) return;
    setSelected(index);
    onAnswerChange(index === question.answer);
  };

  return (
    <div className="opts">
      {question.options.map((option, index) => (
        <button
          key={`${index}-${option}`}
          type="button"
          className="opt"
          aria-pressed={selected === index}
          onClick={() => handleSelect(index)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
