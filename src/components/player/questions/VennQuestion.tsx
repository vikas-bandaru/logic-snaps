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

  const counts: Record<VennRegion, number> = {
    left: 0,
    right: 0,
    both: 0,
    neither: 0,
  };
  Object.values(placed).forEach((region) => {
    counts[region] += 1;
  });

  return (
    <div>
      <p className="small muted">
        Tap a name, then tap its group. Tap any filled group to clear it.
      </p>
      <svg
        className="venn-svg"
        viewBox="0 0 320 132"
        role="img"
        aria-label={`Venn diagram for ${question.labels[0]} and ${question.labels[1]}`}
      >
        <rect className="venn-frame" x="4" y="4" width="312" height="124" rx="14" />
        <circle
          className={`venn-circle venn-circle--left ${counts.left > 0 || counts.both > 0 ? "venn-circle--active" : ""}`}
          cx="122"
          cy="68"
          r="44"
        />
        <circle
          className={`venn-circle venn-circle--right ${counts.right > 0 || counts.both > 0 ? "venn-circle--active" : ""}`}
          cx="198"
          cy="68"
          r="44"
        />
        <text className="venn-svg-lbl" x="98" y="20" textAnchor="middle">
          {question.labels[0]}
        </text>
        <text className="venn-svg-lbl" x="222" y="20" textAnchor="middle">
          {question.labels[1]}
        </text>
        <text className="venn-svg-count" x="98" y="73" textAnchor="middle">
          {counts.left}
        </text>
        <text className="venn-svg-count venn-svg-count--both" x="160" y="73" textAnchor="middle">
          {counts.both}
        </text>
        <text className="venn-svg-count" x="222" y="73" textAnchor="middle">
          {counts.right}
        </text>
        <text className="venn-svg-neither" x="306" y="118" textAnchor="end">
          Outside: {counts.neither}
        </text>
      </svg>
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
            className={`zone ${counts[region] > 0 ? "zone--filled" : ""}`}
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
