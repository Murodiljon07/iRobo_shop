"use client";

import { useEffect } from "react";
import HappyRobot from "@/components/HappyRobot";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Bekor qilish",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  // Escape bosilsa yopiladi, oyna ochiq paytda sahifa scroll bo'lmaydi
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm"
      onClick={onCancel}
    >
      <style>{`
        @keyframes cd-pop {
          0% { opacity: 0; transform: scale(0.9) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .cd-pop { animation: cd-pop 0.25s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .cd-pop { animation: none; }
        }
      `}</style>

      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="cd-title"
        aria-describedby="cd-desc"
        className="cd-pop w-full max-w-sm rounded-3xl border border-white/70 bg-white p-6 text-center shadow-[0_24px_64px_rgba(0,0,0,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex justify-center">
          <HappyRobot size="sm" />
        </div>

        <h2 id="cd-title" className="text-lg font-bold text-neutral-900">
          {title}
        </h2>
        <p id="cd-desc" className="mt-2 text-sm text-neutral-600">
          {description}
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            autoFocus
            className="flex-1 rounded-full bg-neutral-100 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-full bg-rose-500 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rose-600"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
