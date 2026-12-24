import { useState } from "react";
import { Star, Pencil, Trash, RotateCcw } from "lucide-react";
import { formatDate } from "../utils/formatDate.js";

const iconBtnBase =
  "group flex size-9 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";

const revealOnHoverClass =
  "opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover/card:opacity-100 sm:group-focus-within/card:opacity-100";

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

  // Toggle favourite.
  async function handleToggleFavorite(event) {
    event.stopPropagation();

    if (isToggling) return;

    setIsToggling(true);

    try {
      await onToggleFavorite?.(data._id);
    } catch {
      // NotesContext already handles the error toast.
    } finally {
      setIsToggling(false);
    }
  }

  function handleRestore(event) {
    event.stopPropagation();
    onRestore?.(data._id);
  }

  function handlePermanentDelete(event) {
    event.stopPropagation();
    onDelete?.(data);
  }

  const dateValue = isTrash ? data.deletedAt : data.createdAt;

  const formattedDate = isTrash
    ? `Deleted: ${formatDate(data.deletedAt)}`
    : formatDate(data.createdAt);

  return (
    <article
      onClick={!isTrash ? () => onOpen?.(data) : undefined}
      className={`group/card card flex min-w-0 flex-col gap-2.5 rounded-md border border-border bg-card p-3 text-foreground transition-colors duration-200 sm:p-4 ${!isTrash
        ? "cursor-pointer hover:border-primary/50 hover:bg-muted/40"
        : "hover:border-border/80 hover:bg-muted/20"
        }`}
    >
      {/* Header */}
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <h2 className="min-w-0 flex-1 wrap-break-word text-base font-semibold sm:text-lg">
          {!isTrash ? (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onOpen?.(data);
              }}
              aria-label={`Open note: ${data.title}`}
              className="w-full wrap-break-word text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {data.title}
            </button>
          ) : (
            data.title
          )}
        </h2>

        {/* Actions and Date */}
        <div className="flex min-w-0 shrink-0 items-center gap-1">
          {isTrash ? (
            <div className={`flex items-center gap-1 ${revealOnHoverClass}`}>
              <button
                type="button"
                onClick={handleRestore}
                aria-label="Restore note"
                className={`${iconBtnBase} hover:text-primary focus-visible:outline-primary`}
              >
                <RotateCcw
                  size={19}
                  className="transition-transform duration-300 group-hover:-rotate-45"
                />
              </button>

              <button
                type="button"
                onClick={handlePermanentDelete}
                aria-label="Delete permanently"
                className={`${iconBtnBase} hover:text-destructive focus-visible:outline-destructive`}
              >
                <Trash
                  size={19}
                  className="transition-transform duration-200 group-hover:scale-110"
                />
              </button>
            </div>
          ) : (
            <>
              {/* Edit and Delete */}
              <div className={`flex items-center gap-1 ${revealOnHoverClass}`}>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onEdit?.(data);
                  }}
                  aria-label="Edit note"
                  className={`${iconBtnBase} hover:text-primary focus-visible:outline-primary`}
                >
                  <Pencil
                    size={19}
                    className="transition-transform duration-200 group-hover:scale-110"
                  />
                </button>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete?.(data);
                  }}
                  aria-label="Delete note"
                  className={`${iconBtnBase} hover:text-destructive focus-visible:outline-destructive`}
                >
                  <Trash
                    size={19}
                    className="transition-transform duration-200 group-hover:scale-110"
                  />
                </button>
              </div>

              {/* Favourite */}
              <button
                type="button"
                disabled={isToggling}
                onClick={handleToggleFavorite}
                aria-label={
                  data.isFavorite
                    ? "Remove from favourites"
                    : "Add to favourites"
                }
                aria-pressed={Boolean(data.isFavorite)}
                className={`${iconBtnBase} hover:text-primary focus-visible:outline-primary ${data.isFavorite ? "opacity-100" : revealOnHoverClass
                  }`}
              >
                <Star
                  size={19}
                  className={`transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110 ${data.isFavorite
                    ? "fill-primary text-primary"
                    : "group-hover:text-primary"
                    }`}
                />
              </button>
            </>
          )}

          {/* Desktop Date */}
          <div
            aria-hidden="true"
            className={`mx-1 hidden h-5 border-l-2 border-border sm:block ${revealOnHoverClass}`}
          />

          <time
            dateTime={dateValue}
            className="hidden whitespace-nowrap font-mono text-sm text-muted-foreground sm:inline"
          >
            {formattedDate}
          </time>
        </div>
      </div>

      {/* Note Content */}
      {data.content && (
        <p className="line-clamp-3 wrap-break-word text-sm leading-relaxed text-muted-foreground">
          {data.content}
        </p>
      )}

      {/* Mobile Date */}
      <div className="mt-0.5 flex items-center sm:hidden">
        <time
          dateTime={dateValue}
          className="font-mono text-xs text-muted-foreground"
        >
          {formattedDate}
        </time>
      </div>
    </article>
  );
}
