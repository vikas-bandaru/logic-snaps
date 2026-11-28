import { useEffect, useState } from "react";
import type { CircuitQuestion as CircQuestion } from "../../../types/curriculum";

interface Props {
  question: CircQuestion;
  locked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
}

function evalGate(gate: CircQuestion["gate"], a: boolean, b: boolean): boolean {
  if (gate === "AND") return a && b;
  if (gate === "OR") return a || b;
  return !a;
}

function getInitialSwitches(question: CircQuestion): { a: boolean; b: boolean } {
  const want = question.target !== "off";
  const two = question.gate !== "NOT";
  let a = false;
  let b = false;
  if (evalGate(question.gate, a, b) === want) {
    a = true;
    b = two;
    if (evalGate(question.gate, a, b) === want) {
      a = false;
      b = false;
    }
  }
  return { a, b };
}

export function CircuitQuestion({ question, locked, onAnswerChange }: Props) {
  const twoSwitches = question.gate !== "NOT";
  const want = question.target !== "off";
  const [switches, setSwitches] = useState(() => getInitialSwitches(question));

  const bulbOn = evalGate(question.gate, switches.a, switches.b);

  useEffect(() => {
    onAnswerChange(bulbOn === want);
  }, [bulbOn, want, onAnswerChange]);

  const toggleSwitch = (target: "a" | "b") => {
    if (locked) return;
    setSwitches((prev) => ({
      ...prev,
      [target]: !prev[target],
    }));
  };

  return (
    <div className="circ">
      <svg viewBox="0 0 320 140" role="img" aria-label="Circuit with switches and a bulb">
        <rect
          x="6"
          y="6"
          width="308"
          height="128"
          rx="14"
          fill="rgba(255,255,255,.05)"
          stroke="rgba(255,255,255,.16)"
        />
        <path
          d="M30 45 H95 M30 95 H95 M150 45 H175 M150 95 H175 M175 70 H215"
          stroke="#57606A"
          strokeWidth="3"
          fill="none"
        />
        <path d="M175 45 V95" stroke="#57606A" strokeWidth="3" />
        <circle id="sA" cx="110" cy="45" r="11" fill={switches.a ? "#2F855A" : "#C2410C"} />
        <text x="110" y="28" fill="#57606A" fontSize="12" textAnchor="middle">
          A
        </text>
        <circle
          id="sB"
          cx="110"
          cy="95"
          r="11"
          fill={switches.b ? "#2F855A" : "#C2410C"}
          style={twoSwitches ? undefined : { display: "none" }}
        />
        <text x="110" y="120" fill="#57606A" fontSize="12" textAnchor="middle">
          B
        </text>
        <text x="243" y="36" fill="#57606A" fontSize="12" textAnchor="middle">
          {question.gate}
        </text>
        <circle
          id="bulb"
          cx="243"
          cy="70"
          r="20"
          fill={bulbOn ? "#0F766E" : "#ECEBE6"}
          stroke="#57606A"
          strokeWidth="2"
        />
        <text id="bulbT" x="243" y="76" fontSize="18" textAnchor="middle">
          {bulbOn ? "💡" : "🔅"}
        </text>
      </svg>
      <div className="sw">
        <button
          type="button"
          aria-pressed={switches.a}
          onClick={() => toggleSwitch("a")}
        >
          Switch A
        </button>
        {twoSwitches && (
          <button
            type="button"
            aria-pressed={switches.b}
            onClick={() => toggleSwitch("b")}
          >
            Switch B
          </button>
        )}
      </div>
    </div>
  );
}
