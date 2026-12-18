import { Star, Calendar, Pencil, Trash } from "lucide-react";
import { useContext } from "react";
import { NotesContext } from "../context/NotesContext";

const formatDateExact = (isoString) => {
  if (!isoString) return "Date unavailable";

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

export default function NoteCard({ data, onDelete, onOpen, onEdit }) {

  const { toggleFavorite } = useContext(NotesContext);
  return (
    <div
      onClick={() => onOpen(data)}
      className="flex min-w-0 flex-col cursor-pointer justify-between gap-4 overflow-hidden rounded-xl border border-border bg-card p-4 text-foreground transition-colors hover:border-primary/50  sm:p-5"
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <h2 className="min-w-0 flex-1 wrap-break-words text-base font-semibold sm:text-lg">
          {data.title}
        </h2>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            toggleFavorite(data._id);
          }}
          aria-label={
            data.isFavorite
              ? "Remove from favourites"
              : "Add to favourites"
          }
          className="shrink-0 rounded-md p-1 text-muted-foreground transition hover:text-amber-400"
        >
          <Star
            size={20}

            className={`cursor-pointer transition-colors ${data.isFavorite 
              ? "fill-amber-400 text-amber-400" 
              : "text-muted-foreground"
              }`}

          />
        </button>
      </div>

      <p className="line-clamp-3 wrap-break-words text-sm leading-relaxed text-muted-foreground">
        {data.content}
      </p>

      <div className="flex min-w-0 items-center justify-between gap-2 border-t border-border pt-3">
        <p className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground sm:text-sm">
          <Calendar size={16} className="shrink-0" />
          <span className="truncate">{formatDateExact(data.createdAt)}</span>
        </p>

        <div className="flex items-center">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onEdit(data);
            }}
            aria-label="Edit note"
            className="cursor-pointer shrink-0 rounded-md p-1.5 text-muted-foreground transition hover:text-foreground  active:scale-95"
          >
            <Pencil size={20} />
          </button>

          <button
            onClick={(event) => {
              event.stopPropagation();
              onDelete(data);
            }}
            type="button"
            aria-label="Delete note"
            className="cursor-pointer  shrink-0 rounded-md p-1.5 text-muted-foreground transition hover:text-foreground  active:scale-95"
          >
            <Trash size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
