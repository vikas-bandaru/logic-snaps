import { useEffect, useRef } from "react";

interface OutOfHeartsDialogProps {
  open: boolean;
  onClose: () => void;
  onGoToPractice: () => void;
}

export function OutOfHeartsDialog({
  open,
  onClose,
  onGoToPractice,
}: OutOfHeartsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="hearts-dialog-title"
      onCancel={onClose}
    >
      <h2 id="hearts-dialog-title">Out of hearts!</h2>
      <p className="muted small">
        Finish a practice set to refill your hearts to five and continue learning.
      </p>
      <div className="modal-actions">
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          Close
        </button>
        <button type="button" className="btn" onClick={onGoToPractice}>
          Go to Practice
        </button>
      </div>
    </dialog>
  );
}
