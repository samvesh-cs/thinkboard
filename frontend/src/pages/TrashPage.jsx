import { useEffect, useContext } from "react";
import { NotesContext } from "../context/NotesContext.jsx";
import { Trash2, RotateCcw } from "lucide-react";
import EmptyState from "../components/EmptyState.jsx";
import DotsLoader from "../components/DotsLoader.jsx";

export default function TrashPage() {
  const {
    trashNotes,
    trashLoading,
    fetchTrashNotes,
    restoreNote,
    permanentlyDeleteNote,
  } = useContext(NotesContext);

  useEffect(() => {
    fetchTrashNotes();
  }, []);

  async function handlePermanentDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this note?"
    );

    if (!confirmed) return;

    await permanentlyDeleteNote(id);
  }

  if (trashLoading) {
    return <DotsLoader message="Loading trash..." />;
  }

  if (!trashNotes || trashNotes.length === 0) {
    return (
      <EmptyState
        icon={Trash2}
        title="Trash is empty"
        description="Notes you delete will appear here. You can restore them or permanently delete them."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {trashNotes.map((note) => (
          <div
            key={note._id}
            className="flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-xl border border-border bg-card p-4 text-foreground sm:p-5"
          >
            <div>
              <h2 className="wrap-break-words text-base font-semibold sm:text-lg">
                {note.title}
              </h2>

              <p className="mt-3 line-clamp-4 wrap-break-words text-sm leading-relaxed text-muted-foreground">
                {note.content}
              </p>
            </div>

            <div className="border-t border-border pt-3">
              <p className="mb-3 text-xs text-muted-foreground">
                Deleted: {new Date(note.deletedAt).toLocaleDateString()}
              </p>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => restoreNote(note._id)}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-green-400 transition-colors hover:bg-green-400/10"
                >
                  <RotateCcw size={16} />
                  Restore
                </button>

                <button
                  type="button"
                  onClick={() => handlePermanentDelete(note._id)}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-400/10"
                >
                  <Trash2 size={16} />
                  Delete forever
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
