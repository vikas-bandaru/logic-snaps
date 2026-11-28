import { useMemo, useState } from "react";
import type { OrderQuestion as OrdQuestion } from "../../../types/curriculum";
import { shuffle } from "../../../utils/curriculum";

interface Props {
  question: OrdQuestion;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

export function OrderQuestion({ question, locked, onAnswerChange }: Props) {
  const pool = useMemo(() => shuffle(question.steps), [question]);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);

  const updatePicked = (next: number[]) => {
    setPickedIndices(next);
    if (next.length === question.steps.length) {
      const ordered = next.map((idx) => pool[idx]).join("|");
      onAnswerChange(ordered === question.steps.join("|"));
    } else {
      onAnswerChange(null);
    }
  };

  const handleRemove = (slotIndex: number) => {
    if (locked) return;
    const next = pickedIndices.slice();
    next.splice(slotIndex, 1);
    updatePicked(next);
  };

  const handleAdd = (poolIndex: number) => {
    if (locked) return;
    updatePicked([...pickedIndices, poolIndex]);
  };

  return (
    <div>
      <div className="chips chips-slot" aria-label="Selected order">
        {pickedIndices.map((poolIndex, slotIndex) => (
          <button
            key={`slot-${poolIndex}`}
            type="button"
            className="chip pick"
            onClick={() => handleRemove(slotIndex)}
          >
            {slotIndex + 1}. {pool[poolIndex]}
          </button>
        ))}
      </div>
      <div className="chips" aria-label="Available steps">
        {pool.map((step, poolIndex) => {
          if (pickedIndices.includes(poolIndex)) return null;
          return (
            <button
              key={`bank-${poolIndex}`}
              type="button"
              className="chip"
              onClick={() => handleAdd(poolIndex)}
            >
              {step}
            </button>
          );
        })}
      </div>
    </div>
  );
}
