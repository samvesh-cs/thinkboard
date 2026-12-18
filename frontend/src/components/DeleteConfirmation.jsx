import { Trash2, X } from "lucide-react";
import { useState } from "react";

export default function DeleteConfirmation({
  isOpen,
  onCancel,
  onConfirm,
  title = "Delete Note?",
  description = "Are you sure you want to delete this note? It will be moved to Trash, where you can restore it later.",
  confirmLabel = "Delete",
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleConfirm() {
    try {
      setIsDeleting(true);
      await onConfirm();
      onCancel();
    } catch (error) {
      console.error("Delete confirmation error:", error);
    } finally {
      setIsDeleting(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#171717] p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onCancel}
          disabled={isDeleting}
          className="absolute right-5 top-5 text-gray-400 transition hover:text-white"
          aria-label="Close dialog"
        >
          <X size={22} />
        </button>

        <div className="mx-auto mb-4 flex h-18 w-18 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground">
          <Trash2 size={30} strokeWidth={1.8} />
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-semibold text-primary">
            {title}
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            {description}
          </p>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={onCancel}
            disabled={isDeleting}
            className="flex-1 rounded-xl border border-white/15 px-5 py-3 font-medium text-white transition hover:bg-white/5 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={handleConfirm}
            disabled={isDeleting}
            className="flex-1 rounded-xl bg-green-400 px-5 py-3 font-semibold text-black transition hover:bg-green-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
