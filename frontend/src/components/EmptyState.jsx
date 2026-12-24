import { Plus } from "lucide-react";

export default function EmptyState({
  icon: Icon,
  title = "Nothing here yet",
  description = "There is nothing to display right now.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center px-4 text-center">
      {Icon && (
        <div className="mb-4 flex rounded-md items-center justify-center border border-border bg-card p-4 text-muted-foreground">
          <Icon size={28} />
        </div>
      )}

      <h2 className="text-lg font-semibold text-primary">
        {title}
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 sm:mt-5 rounded-md inline-flex gap-2 items-center justify-center w-full sm:w-auto cursor-pointer bg-primary px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-base font-medium text-black transition-colors hover:bg-primary-300"
        > <Plus />
          {actionLabel}
        </button>

      )}
    </div>
  );
}
