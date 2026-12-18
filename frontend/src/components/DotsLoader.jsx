export default function DotsLoader({
  message = "Loading your notes...",
  showMessage = true,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-100 flex-col items-center justify-center gap-4"
    >
      <div className="flex items-center gap-2">
        <span className="loading-dot" />
        <span className="loading-dot" />
        <span className="loading-dot" />
      </div>

      {showMessage && (
        <p className="text-base font-medium text-muted-foreground">
          {message}
        </p>
      )}
    </div>

  );
}
