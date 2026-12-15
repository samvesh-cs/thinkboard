
import { Star, Calendar, Pencil, Trash } from "lucide-react";
import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";
import DeleteConfirmation from "./DeleteConfirmation";

const formatDateExact = (isoString) => {
  const date = new Date(isoString);

  const datePart = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const timePart = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return `${datePart}`;
};

export default function NoteCard({ data }) {

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { handleDeleteNote } = useContext(NotesContext);

  async function handleDelete() {
    try {
      setIsDeleting(true);
      await handleDeleteNote(data._id);
      setIsDeleteOpen(false);
    } catch (error) {
      console.error("Failed to delete note:", error);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-xl border border-border bg-card p-4 text-foreground transition-colors hover:border-primary/50 sm:p-5">

      {/* Card Header */}
      <div className="flex min-w-0 items-start justify-between gap-3">
        <h2 className="min-w-0 flex-1 wrap-break-words text-base font-semibold sm:text-lg">
          {data.title}
        </h2>

        <Star
          size={20}
          className="mt-0.5 shrink-0 fill-amber-400 text-amber-400"
        />
      </div>

      {/* Note Content */}
      <p className="line-clamp-3 wrap-break-words text-sm leading-relaxed text-muted-foreground">
        {data.content}
      </p>

      {/* Card Footer */}
      <div className="flex min-w-0 items-center justify-between gap-2 border-t border-border pt-3">
        <p className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground sm:text-sm">
          <Calendar size={16} className="shrink-0" />
          <span className="truncate">
            {formatDateExact(data.createdAt)}
          </span>
        </p>

        <div className="flex items-center">

          <button
            type="button"
            aria-label="More note options"
            className="shrink-0 rounded-md p-1.5 text-muted-foreground transition hover:text-foreground  active:scale-95"
          >
            <Pencil size={20} />
          </button>



          <button
            onClick={() => setIsDeleteOpen(true)}
            type="button"
            aria-label="More note options"
            className="shrink-0 rounded-md p-1.5 text-muted-foreground transition hover:text-foreground  active:scale-95"
          >
            <Trash size={20} />
          </button>
        </div>
      </div>
      <DeleteConfirmation
        isOpen={isDeleteOpen}
        onCancel={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        isDeleting={isDeleting}
      />
    </div>

  );
}
