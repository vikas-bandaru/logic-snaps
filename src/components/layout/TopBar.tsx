import { MAX_HEARTS } from "../../hooks/useProgress";
import type { ThemeId } from "../../types/curriculum";

interface TopBarProps {
  theme: ThemeId;
  streak: number;
  xp: number;
  hearts: number;
}

export function TopBar({ theme, streak, xp, hearts }: TopBarProps) {
  const isKidsShield = theme === "kids";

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
        {isKidsShield ? (
          <div
            className="meter shield"
            id="mHearts"
            aria-label="Kids Shield: unlimited tries"
          >
            <span aria-hidden="true">🛡️</span> <b>∞</b>
          </div>
        ) : (
          <div
            className="meter h"
            id="mHearts"
            aria-label={`Hearts: ${hearts} of ${MAX_HEARTS}`}
          >
            <span aria-hidden="true">♥</span> <b>{hearts}</b>
          </div>
        )}
      </div>
    </header>
  );
}
