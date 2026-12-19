import { Star, Calendar, Pencil, Trash, RotateCcw } from "lucide-react";
import { formatDate } from "../utils/formatDate.js";
import { useState } from "react";

export default function NoteCard({
  data,
  onDelete,
  onOpen,
  onEdit,
  onRestore,
  onToggleFavorite,
  variant = "default",
}) {
  const isTrash = variant === "trash";
  const [isToggling, setIsToggling] = useState(false);

  async function handleToggleFavorite() {
    if (isToggling) return;

    setIsToggling(true);

    try {
      await onToggleFavorite(data._id);
    } catch {
      // NotesContext already handles the error toast
    } finally {
      setIsToggling(false);
    }
  }

  return (
    <div
      role={isTrash ? undefined : "button"}
      tabIndex={isTrash ? undefined : 0}
      onClick={() => !isTrash && onOpen?.(data)}
      onKeyDown={(event) => {
        // Only handle keyboard events on the card itself
        if (event.target !== event.currentTarget) return;

        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen?.(data);
        }
      }}
      aria-label={!isTrash ? `Open note: ${data.title}` : undefined}
      className={`flex card min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-xl border border-border bg-card p-4 text-foreground transition-all duration-200 hover:bg-[#292929] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 sm:p-5 ${isTrash ? "" : "cursor-pointer hover:border-primary/50"
        }`}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <h2 className="min-w-0 flex-1 break-words [overflow-wrap:anywhere] text-base font-semibold sm:text-lg">
          {data.title}
        </h2>

        {!isTrash && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              handleToggleFavorite();
            }}
            aria-label={
              data.isFavorite
                ? "Remove from favourites"
                : "Add to favourites"
            }
            className="group shrink-0 rounded-full p-1 transition-all duration-200  active:scale-90 disabled:cursor-not-allowed disabled:opacity-50"          >
            <Star
              size={20}
              className={`transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110 ${data.isFavorite
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground group-hover:text-amber-400"
                }`}
            />
          </button>

        )}
      </div>

      <p className="line-clamp-3 wrap-break-words text-sm leading-relaxed text-muted-foreground">
        {data.content}
      </p>

      <div className="flex min-w-0 items-center justify-between gap-2 border-t border-border pt-3">
        <p className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground sm:text-sm">
          <Calendar size={16} className="shrink-0" />
          <span className="truncate">
            {isTrash
              ? `Deleted: ${formatDate(data.deletedAt)}`
              : formatDate(data.createdAt)}
          </span>
        </p>

        <div className="flex items-center gap-1">
          {isTrash ? (
            <>

              <button
                type="button"
                onClick={() => onRestore(data._id)}
                aria-label="Restore note"
                className="shrink-0 group rounded-md p-1.5 text-muted-foreground transition duration-200 hover:bg-primary/15 hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
              >
                <RotateCcw size={20} className="transition-transform duration-300 group-hover:-rotate-45" />
              </button>

              <button
                type="button"
                onClick={() => onDelete(data)}
                aria-label="Delete permanently"
                className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-all duration-200 hover:bg-destructive/15 hover:text-destructive outline-none focus-visible:ring-2 focus-visible:ring-destructive active:scale-95"
              >
                <Trash size={20} />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onEdit(data);
                }}
                aria-label="Edit note"
                className="shrink-0 group rounded-md p-1.5 text-muted-foreground transition duration-200 hover:bg-primary/15 hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
              >
                <Pencil size={20} className="transition-transform duration-200 group-hover:scale-110" />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onDelete(data);
                }}
                aria-label="Delete note"
                className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-all duration-200 hover:bg-destructive/15 hover:text-destructive outline-none focus-visible:ring-2 focus-visible:ring-destructive active:scale-95"
              >
                <Trash size={20} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
