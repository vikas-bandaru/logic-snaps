import { useState } from "react";
import type { TruthTableQuestion as TtQuestion } from "../../../types/curriculum";

interface Props {
  question: TtQuestion;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

const ROWS: readonly [boolean, boolean][] = [
  [true, true],
  [true, false],
  [false, true],
  [false, false],
];

type CellValue = "" | "Yes" | "No";

export function TruthTableQuestion({ question, locked, onAnswerChange }: Props) {
  const [picks, setPicks] = useState<Record<number, CellValue>>({});

  const cycleCell = (rowIndex: number) => {
    if (locked) return;
    const current = picks[rowIndex] ?? "";
    const nextVal: CellValue = current === "Yes" ? "No" : current === "No" ? "" : "Yes";
    const nextPicks = { ...picks, [rowIndex]: nextVal };
    setPicks(nextPicks);

    const allFilled = ROWS.every((_, idx) => Boolean(nextPicks[idx]));
    if (!allFilled) {
      onAnswerChange(null);
      return;
    }

    const correct = ROWS.every((row, idx) => {
      const expected = question.gate === "AND" ? row[0] && row[1] : row[0] || row[1];
      return nextPicks[idx] === (expected ? "Yes" : "No");
    });
    onAnswerChange(correct);
  };

  return (
    <div>
      <table className="tt">
        <thead>
          <tr>
            <th scope="col">A</th>
            <th scope="col">B</th>
            <th scope="col">Bulb</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, rowIndex) => {
            const val = picks[rowIndex] ?? "";
            return (
              <tr key={rowIndex}>
                <td>{row[0] ? "Yes" : "No"}</td>
                <td>{row[1] ? "Yes" : "No"}</td>
                <td>
                  <button
                    type="button"
                    data-v={val || undefined}
                    aria-label={`Row ${rowIndex + 1} (${row[0] ? "Yes" : "No"}, ${row[1] ? "Yes" : "No"}): ${val || "empty"}`}
                    onClick={() => cycleCell(rowIndex)}
                  >
                    {val || "—"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="small muted">Tap a cell to cycle Yes / No.</p>
    </div>
  );
}
