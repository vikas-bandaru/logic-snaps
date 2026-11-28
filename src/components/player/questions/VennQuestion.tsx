import { useState } from "react";
import type { VennQuestion as VnQuestion, VennRegion } from "../../../types/curriculum";

interface Props {
  question: VnQuestion;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

export function VennQuestion({ question, locked, onAnswerChange }: Props) {
  const zones: readonly [VennRegion, string][] = [
    ["left", `${question.labels[0]} only`],
    ["both", "Both"],
    ["right", `${question.labels[1]} only`],
    ["neither", "Neither"],
  ];

  const [placed, setPlaced] = useState<Record<number, VennRegion>>({});
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const updatePlaced = (nextPlaced: Record<number, VennRegion>) => {
    setPlaced(nextPlaced);
    if (Object.keys(nextPlaced).length === question.items.length) {
      onAnswerChange(question.items.every((item, idx) => nextPlaced[idx] === item[1]));
    } else {
      onAnswerChange(null);
    }
  };

  const handleZoneClick = (region: VennRegion) => {
    if (locked) return;
    if (selectedIndex !== null) {
      const next = { ...placed, [selectedIndex]: region };
      setSelectedIndex(null);
      updatePlaced(next);
    } else {
      const next: Record<number, VennRegion> = {};
      Object.entries(placed).forEach(([k, v]) => {
        if (v !== region) {
          next[Number(k)] = v;
        }
      });
      updatePlaced(next);
    }
  };

  return (
    <div>
      <p className="small muted">
        Tap a name, then tap its group. Tap an empty group to clear it.
      </p>
      <div className="vitems">
        {question.items.map((item, index) => {
          if (placed[index]) return null;
          return (
            <button
              key={`${index}-${item[0]}`}
              type="button"
              className={`chip ${selectedIndex === index ? "pick" : ""}`}
              aria-pressed={selectedIndex === index}
              onClick={() => {
                if (locked) return;
                setSelectedIndex((prev) => (prev === index ? null : index));
              }}
            >
              {item[0]}
            </button>
          );
        })}
      </div>
      <div className="venn">
        {zones.map(([region, label]) => (
          <button
            key={region}
            type="button"
            className="zone"
            onClick={() => handleZoneClick(region)}
          >
            <b>{label}</b>
            {question.items.map((item, idx) =>
              placed[idx] === region ? (
                <span key={idx} className="chip venn-chip">
                  {item[0]}
                </span>
              ) : null,
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
