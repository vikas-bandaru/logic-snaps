import { useMemo } from "react";

interface ConfettiOverlayProps {
  active: boolean;
}

const COLORS = ["#0F766E", "#2F855A", "#C2410C", "#FFFFFF"];

export function ConfettiOverlay({ active }: ConfettiOverlayProps) {
  const pieces = useMemo(() => {
    if (!active) return [];
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return [];
    }
    return Array.from({ length: 40 }, (_, index) => ({
      id: index,
      left: `${((index * 23) % 97) + 1}%`,
      background: COLORS[index % COLORS.length],
      delay: `${((index % 7) * 0.09).toFixed(2)}s`,
    }));
  }, [active]);

  if (!active || pieces.length === 0) {
    return null;
  }

  return (
    <div className="conf" aria-hidden="true">
      {pieces.map((piece) => (
        <i
          key={piece.id}
          style={{
            left: piece.left,
            background: piece.background,
            animationDelay: piece.delay,
          }}
        />
      ))}
    </div>
  );
}
