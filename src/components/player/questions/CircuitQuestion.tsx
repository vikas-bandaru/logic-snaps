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

  const switchAY = twoSwitches ? 45 : 70;

  return (
    <div className="circ">
      <svg
        viewBox="0 0 320 140"
        role="img"
        aria-label="Circuit with switches and a bulb"
        data-energized={bulbOn ? "true" : "false"}
      >
        <rect
          className="circ-frame"
          x="6"
          y="6"
          width="308"
          height="128"
          rx="14"
        />

        {/* Input supply wires */}
        <path className="wire wire--live" d={`M30 ${switchAY} H99`} />
        {twoSwitches && <path className="wire wire--live" d="M30 95 H99" />}

        {/* Post-switch wires */}
        {twoSwitches ? (
          <>
            <path
              className={`wire ${switches.a ? "wire--live" : ""}`}
              d="M121 45 H162 V70"
            />
            <path
              className={`wire ${switches.b ? "wire--live" : ""}`}
              d="M121 95 H162 V70"
            />
          </>
        ) : (
          <path
            className={`wire ${switches.a ? "wire--live" : ""}`}
            d="M121 70 H154"
          />
        )}

        {/* Output wire from gate to bulb */}
        <path
          className={`wire ${bulbOn ? "wire--live" : ""}`}
          d="M194 70 H226"
        />

        {/* Switches */}
        <circle
          id="sA"
          cx="110"
          cy={switchAY}
          r="11"
          fill={switches.a ? "#2F855A" : "#C2410C"}
        />
        <text
          x="110"
          y={twoSwitches ? 27 : 52}
          fill="#57606A"
          fontSize="12"
          fontWeight="600"
          textAnchor="middle"
        >
          A
        </text>

        {twoSwitches && (
          <>
            <circle
              id="sB"
              cx="110"
              cy="95"
              r="11"
              fill={switches.b ? "#2F855A" : "#C2410C"}
            />
            <text
              x="110"
              y="122"
              fill="#57606A"
              fontSize="12"
              fontWeight="600"
              textAnchor="middle"
            >
              B
            </text>
          </>
        )}

        {/* Logic gate badge */}
        <rect
          className={`gate-box ${bulbOn ? "gate-box--live" : ""}`}
          x="152"
          y="55"
          width="44"
          height="30"
          rx="8"
        />
        <text className="gate-label" x="174" y="74" textAnchor="middle">
          {question.gate}
        </text>

        {/* Bulb + glow halo */}
        <circle
          className={`bulb-halo ${bulbOn ? "bulb-halo--on" : ""}`}
          cx="250"
          cy="70"
          r="28"
        />
        <circle
          id="bulb"
          cx="250"
          cy="70"
          r="20"
          fill={bulbOn ? "#0F766E" : "#ECEBE6"}
          stroke={bulbOn ? "#0F766E" : "#57606A"}
          strokeWidth="2"
        />
        <text id="bulbT" x="250" y="76" fontSize="18" textAnchor="middle">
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
