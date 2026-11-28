import { useMemo, useState } from "react";
import type { MatchQuestion as MtchQuestion } from "../../../types/curriculum";

interface Props {
  question: MtchQuestion;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

export function MatchQuestion({ question, locked, onAnswerChange }: Props) {
  const options = useMemo(() => {
    const unique: string[] = [];
    question.pairs.forEach(([, right]) => {
      if (!unique.includes(right)) {
        unique.push(right);
      }
    });
    return unique;
  }, [question.pairs]);

  const [chosen, setChosen] = useState<Record<number, string>>({});

  const handlePick = (rowIndex: number, option: string) => {
    if (locked) return;
    const next = { ...chosen, [rowIndex]: option };
    setChosen(next);
    if (Object.keys(next).length === question.pairs.length) {
      onAnswerChange(question.pairs.every((pair, idx) => next[idx] === pair[1]));
    } else {
      onAnswerChange(null);
    }
  };

  return (
    <div>
      {question.pairs.map(([left], rowIndex) => (
        <div key={`${rowIndex}-${left}`} className="mrow">
          <div className="lt">{left}</div>
          <div className="pickers">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={chosen[rowIndex] === option}
                onClick={() => handlePick(rowIndex, option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
