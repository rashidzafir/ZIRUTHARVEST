"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Dialog({
  id,
  title,
  onClose,
  children,
  className = "",
  heading,
}: {
  id: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  heading?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const focused = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      if (focused?.isConnected) focused.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      id={id}
      className={`shop-dialog ${className}`}
      aria-labelledby={id + "-title"}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } =
          event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < left ||
          event.clientX > right ||
          event.clientY < top ||
          event.clientY > bottom
        )
          onClose();
      }}
    >
      {heading ?? (
        <div className="dialog-heading">
          <h2 id={id + "-title"}>{title}</h2>
          <button type="button" onClick={onClose}>
            Close ×
          </button>
        </div>
      )}
      {children}
    </dialog>
  );
}
