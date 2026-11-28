import { useEffect, useRef } from "react";

interface FeedbackSheetProps {
  open: boolean;
  isCorrect: boolean;
  explanation: string;
  onNext: () => void;
}

export function FeedbackSheet({
  open,
  isCorrect,
  explanation,
  onNext,
}: FeedbackSheetProps) {
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      nextBtnRef.current?.focus();
    }
  }, [open]);

  return (
    <div
      className={`sheet ${open ? "show" : ""} ${open && !isCorrect ? "wrong" : ""}`}
      id="sheet"
      role="status"
      aria-live="polite"
      aria-hidden={!open}
    >
      <h2 id="sTitle">{isCorrect ? "✅ Correct!" : "❌ Not quite"}</h2>
      <p id="sWhy">{explanation}</p>
      <button
        ref={nextBtnRef}
        type="button"
        className="btn"
        id="sNext"
        tabIndex={open ? 0 : -1}
        onClick={onNext}
      >
        {isCorrect ? "CONTINUE" : "GOT IT"}
      </button>
    </div>
  );
}
