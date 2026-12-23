"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Right-hand sheet on the native dialog: focus trap, Escape and focus return come from the browser. */
export function Sheet({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={label}
      onClose={onClose}
      onMouseDown={(e) => {
        // The content fills the dialog, so a press on the dialog itself is a press on the backdrop.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full flex-col">{children}</div>
    </dialog>
  );
}
