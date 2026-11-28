import { MAX_HEARTS } from "../../hooks/useProgress";

interface TopBarProps {
  streak: number;
  xp: number;
  hearts: number;
}

export function TopBar({ streak, xp, hearts }: TopBarProps) {
  return (
    <header className="top">
      <div className="brand">
        Logic <span>Snaps</span>
      </div>
      <div className="meters">
        <div className="meter" aria-label={`Streak: ${streak} days`}>
          <span aria-hidden="true">🔥</span> <b id="mStreak">{streak}</b>
        </div>
        <div className="meter x" aria-label={`XP: ${xp}`}>
          <span aria-hidden="true">⚡</span> <b id="mXp">{xp}</b>
        </div>
        <div
          className="meter h"
          id="mHearts"
          aria-label={`Hearts: ${hearts} of ${MAX_HEARTS}`}
        >
          <span aria-hidden="true">♥</span> <b>{hearts}</b>
        </div>
      </div>
    </header>
  );
}
